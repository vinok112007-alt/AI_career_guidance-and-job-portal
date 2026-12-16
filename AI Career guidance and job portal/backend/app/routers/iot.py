from fastapi import APIRouter, Query
from datetime import datetime, timezone
import json
import time
import urllib.error
import urllib.parse
import urllib.request
from typing import Any, Dict, List, Optional, Tuple


router = APIRouter(
    prefix="/api/iot",
    tags=["IoT Real-Time Telemetry"],
)


CITY_PRESETS: Dict[str, Dict[str, Any]] = {
    "chennai": {"name": "Chennai, India", "lat": 13.0827, "lon": 80.2707, "node_id": "ESP32-CHN-01"},
    "bengaluru": {"name": "Bengaluru, India", "lat": 12.9716, "lon": 77.5946, "node_id": "ESP32-BLR-02"},
    "hyderabad": {"name": "Hyderabad, India", "lat": 17.3850, "lon": 78.4867, "node_id": "ESP32-HYD-03"},
    "mumbai": {"name": "Mumbai, India", "lat": 19.0760, "lon": 72.8777, "node_id": "ESP32-BOM-04"},
    "delhi": {"name": "New Delhi, India", "lat": 28.6139, "lon": 77.2090, "node_id": "ESP32-DEL-05"},
    "natick": {"name": "Natick, MA (MathWorks Lab)", "lat": 42.2997, "lon": -71.3505, "node_id": "TS-CH-12397"},
}

ECOSYSTEM_REPOS: List[Tuple[str, str]] = [
    ("espressif/esp-idf", "ESP-IDF Framework"),
    ("espressif/arduino-esp32", "Arduino ESP32 Core"),
    ("esphome/esphome", "ESPHome Firmware"),
    ("eclipse-mosquitto/mosquitto", "Eclipse Mosquitto MQTT"),
    ("thingsboard/thingsboard", "ThingsBoard IoT Platform"),
]

_GITHUB_CACHE: Dict[str, Any] = {"timestamp": 0.0, "data": []}
_TELEMETRY_CACHE: Dict[str, Tuple[float, Dict[str, Any]]] = {}


def _fetch_json(url: str, timeout: float = 8.0) -> Dict[str, Any]:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "CareerGuide-IoT-Portal/1.0",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _fetch_open_meteo_weather(lat: float, lon: float) -> Dict[str, Any]:
    params = urllib.parse.urlencode({
        "latitude": lat,
        "longitude": lon,
        "current": "temperature_2m,relative_humidity_2m,apparent_temperature,surface_pressure,wind_speed_10m,wind_direction_10m,weather_code",
        "timezone": "auto",
    })
    url = f"https://api.open-meteo.com/v1/forecast?{params}"
    data = _fetch_json(url)
    return {
        "source": "Open-Meteo Live Weather API",
        "sourceUrl": "https://open-meteo.com/",
        "live": True,
        "units": data.get("current_units", {}),
        "current": data.get("current", {}),
        "timezone": data.get("timezone", "UTC"),
    }


def _fetch_open_meteo_air(lat: float, lon: float) -> Dict[str, Any]:
    params = urllib.parse.urlencode({
        "latitude": lat,
        "longitude": lon,
        "current": "pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,us_aqi",
        "timezone": "auto",
    })
    url = f"https://air-quality-api.open-meteo.com/v1/air-quality?{params}"
    data = _fetch_json(url)
    return {
        "source": "Open-Meteo CAMS Air Quality API",
        "sourceUrl": "https://open-meteo.com/en/docs/air-quality-api",
        "live": True,
        "units": data.get("current_units", {}),
        "current": data.get("current", {}),
    }


def _fetch_thingspeak_channel(channel_id: int = 12397, results: int = 10) -> Dict[str, Any]:
    url = f"https://api.thingspeak.com/channels/{channel_id}/feeds.json?results={results}"
    data = _fetch_json(url)
    channel = data.get("channel", {})
    feeds = data.get("feeds", [])
    return {
        "source": f"MathWorks ThingSpeak Public Channel #{channel_id}",
        "sourceUrl": f"https://thingspeak.mathworks.com/channels/{channel_id}",
        "live": True,
        "channel": {
            "id": channel.get("id", channel_id),
            "name": channel.get("name", "WeatherStation"),
            "description": channel.get("description", ""),
            "updatedAt": channel.get("updated_at", ""),
            "fields": {
                k: v for k, v in channel.items() if k.startswith("field")
            },
        },
        "feeds": feeds,
        "latest": feeds[-1] if feeds else None,
    }


def _fetch_github_ecosystem() -> List[Dict[str, Any]]:
    now = time.time()
    if _GITHUB_CACHE["data"] and (now - _GITHUB_CACHE["timestamp"] < 300):
        return _GITHUB_CACHE["data"]

    items: List[Dict[str, Any]] = []
    for slug, label in ECOSYSTEM_REPOS:
        try:
            repo = _fetch_json(f"https://api.github.com/repos/{slug}", timeout=6.0)
            items.append({
                "repo": slug,
                "label": label,
                "stars": repo.get("stargazers_count", 0),
                "forks": repo.get("forks_count", 0),
                "openIssues": repo.get("open_issues_count", 0),
                "language": repo.get("language") or "C",
                "pushedAt": repo.get("pushed_at", ""),
                "url": repo.get("html_url", f"https://github.com/{slug}"),
                "live": True,
            })
        except Exception as exc:
            items.append({
                "repo": slug,
                "label": label,
                "url": f"https://github.com/{slug}",
                "live": False,
                "error": str(exc),
            })

    if any(item.get("live") for item in items):
        _GITHUB_CACHE["timestamp"] = now
        _GITHUB_CACHE["data"] = items
    return items


@router.get("/telemetry")
def get_live_telemetry(
    city: str = Query("chennai", description="Preset city key"),
    lat: Optional[float] = Query(None),
    lon: Optional[float] = Query(None),
):
    city_key = city.strip().lower()
    preset = CITY_PRESETS.get(city_key, CITY_PRESETS["chennai"])
    target_lat = lat if lat is not None else preset["lat"]
    target_lon = lon if lon is not None else preset["lon"]

    cache_key = f"{city_key}:{round(target_lat, 3)}:{round(target_lon, 3)}"
    now = time.time()
    cached = _TELEMETRY_CACHE.get(cache_key)
    if cached and (now - cached[0] < 30):
        return cached[1]

    errors: Dict[str, str] = {}

    try:
        weather = _fetch_open_meteo_weather(target_lat, target_lon)
    except Exception as exc:
        errors["weather"] = str(exc)
        weather = {"live": False, "error": str(exc), "source": "Open-Meteo Live Weather API"}

    try:
        air_quality = _fetch_open_meteo_air(target_lat, target_lon)
    except Exception as exc:
        errors["airQuality"] = str(exc)
        air_quality = {"live": False, "error": str(exc), "source": "Open-Meteo CAMS Air Quality API"}

    try:
        thingspeak = _fetch_thingspeak_channel(12397, 10)
    except Exception as exc:
        errors["thingspeak"] = str(exc)
        thingspeak = {"live": False, "error": str(exc), "source": "MathWorks ThingSpeak Channel #12397"}

    payload = {
        "success": bool(weather.get("live") or air_quality.get("live") or thingspeak.get("live")),
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "location": {
            "key": city_key if city_key in CITY_PRESETS else "custom",
            "name": preset["name"] if (lat is None and lon is None) else f"Custom ({target_lat:.2f}, {target_lon:.2f})",
            "lat": target_lat,
            "lon": target_lon,
            "nodeId": preset["node_id"],
        },
        "cities": [
            {"key": key, "name": val["name"], "nodeId": val["node_id"]}
            for key, val in CITY_PRESETS.items()
        ],
        "weather": weather,
        "airQuality": air_quality,
        "thingspeak": thingspeak,
        "errors": errors,
    }

    if payload["success"]:
        _TELEMETRY_CACHE[cache_key] = (now, payload)

    return payload


@router.get("/ecosystem")
def get_iot_ecosystem():
    repos = _fetch_github_ecosystem()
    return {
        "success": any(item.get("live") for item in repos),
        "fetchedAt": datetime.now(timezone.utc).isoformat(),
        "repositories": repos,
    }

