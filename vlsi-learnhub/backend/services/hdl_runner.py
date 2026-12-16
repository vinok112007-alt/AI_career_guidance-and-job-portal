import os
import re
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from typing import Any, Dict, Optional, Tuple


FORBIDDEN_VERILOG_PATTERNS = [
    r"\$system\b",
    r"\$fopen\b",
    r"\$fwrite\b",
    r"\$fdisplay\b",
    r"\$readmem[bh]\b",
    r"`include\b",
]


def locate_iverilog_binaries() -> Tuple[Optional[str], Optional[str]]:
    """Locate iverilog and vvp executables on PATH or common Windows install paths."""
    iverilog = shutil.which("iverilog")
    vvp = shutil.which("vvp")
    if iverilog and vvp:
        return iverilog, vvp

    common_dirs = [
        Path("C:/iverilog/bin"),
        Path("C:/Program Files/iverilog/bin"),
        Path("C:/Program Files (x86)/iverilog/bin"),
        Path("/usr/bin"),
        Path("/usr/local/bin"),
    ]
    for folder in common_dirs:
        iv_candidate = folder / ("iverilog.exe" if os.name == "nt" else "iverilog")
        vvp_candidate = folder / ("vvp.exe" if os.name == "nt" else "vvp")
        if iv_candidate.exists() and vvp_candidate.exists():
            return str(iv_candidate), str(vvp_candidate)
    return None, None


def get_simulator_status() -> Dict[str, Any]:
    """Return real availability of Icarus Verilog on the host machine."""
    iverilog, vvp = locate_iverilog_binaries()
    if iverilog and vvp:
        version_text = "Icarus Verilog installed"
        try:
            proc = subprocess.run(
                [iverilog, "-V"],
                capture_output=True,
                text=True,
                timeout=3,
            )
            first_line = (proc.stdout or "").splitlines()[0:1]
            if first_line:
                version_text = first_line[0].strip()
        except Exception:
            pass
        return {
            "simulator_available": True,
            "simulator_name": "Icarus Verilog (iverilog + vvp)",
            "version": version_text,
            "iverilog_path": iverilog,
            "setup_instructions": [],
        }

    return {
        "simulator_available": False,
        "simulator_name": "Icarus Verilog (not installed)",
        "version": None,
        "iverilog_path": None,
        "message": (
            "Icarus Verilog (iverilog & vvp) is not installed on this server. "
            "No fake simulation results are shown. Install Icarus Verilog to execute real HDL simulations."
        ),
        "setup_instructions": [
            "Windows: Download the official Icarus Verilog installer from https://bleyer.org/icarus/ and install to C:\\iverilog (check 'Add executable folder(s) to the user PATH').",
            "Ubuntu / Debian / WSL: Run 'sudo apt update && sudo apt install -y iverilog'.",
            "macOS (Homebrew): Run 'brew install icarus-verilog'.",
            "Restart the FastAPI backend server after installation so PATH changes take effect.",
        ],
    }


def _validate_user_hdl(code: str) -> Optional[str]:
    """Reject unsafe Verilog system tasks or filesystem directives."""
    for pattern in FORBIDDEN_VERILOG_PATTERNS:
        if re.search(pattern, code, re.IGNORECASE):
            return f"Security policy: disallowed directive or system task matching `{pattern}`."
    return None


def _truncate(text: str, limit: int = 8000) -> str:
    if not text:
        return ""
    if len(text) <= limit:
        return text
    return text[:limit] + "\n... [output truncated for safety]"


def run_verilog_simulation(user_code: str, testbench_code: str, timeout_sec: int = 5) -> Dict[str, Any]:
    """
    Compile and simulate Verilog code using Icarus Verilog (iverilog + vvp)
    inside an isolated temporary directory with strict timeouts.
    """
    policy_err = _validate_user_hdl(user_code)
    if policy_err:
        return {
            "simulator_available": True,
            "status": "compile_error",
            "passed": False,
            "stdout": "",
            "stderr": policy_err,
            "execution_ms": 0,
        }

    iverilog, vvp = locate_iverilog_binaries()
    if not iverilog or not vvp:
        sim_info = get_simulator_status()
        return {
            "simulator_available": False,
            "status": "simulator_missing",
            "passed": False,
            "stdout": "",
            "stderr": sim_info["message"],
            "setup_instructions": sim_info["setup_instructions"],
            "execution_ms": 0,
        }

    start_ts = time.perf_counter()
    with tempfile.TemporaryDirectory(prefix="vlsi_sim_") as tmpdir:
        tmp_path = Path(tmpdir)
        design_file = tmp_path / "design.v"
        tb_file = tmp_path / "tb.v"
        out_vvp = tmp_path / "sim.vvp"

        design_file.write_text(user_code, encoding="utf-8")
        tb_file.write_text(testbench_code, encoding="utf-8")

        try:
            compile_proc = subprocess.run(
                [iverilog, "-g2012", "-o", str(out_vvp), str(design_file), str(tb_file)],
                cwd=tmpdir,
                capture_output=True,
                text=True,
                timeout=timeout_sec,
            )
        except subprocess.TimeoutExpired:
            elapsed = int((time.perf_counter() - start_ts) * 1000)
            return {
                "simulator_available": True,
                "status": "timeout",
                "passed": False,
                "stdout": "",
                "stderr": f"Compilation timed out after {timeout_sec}s.",
                "execution_ms": elapsed,
            }

        if compile_proc.returncode != 0:
            elapsed = int((time.perf_counter() - start_ts) * 1000)
            return {
                "simulator_available": True,
                "status": "compile_error",
                "passed": False,
                "stdout": _truncate(compile_proc.stdout),
                "stderr": _truncate(compile_proc.stderr or "iverilog compilation failed."),
                "execution_ms": elapsed,
            }

        try:
            sim_proc = subprocess.run(
                [vvp, str(out_vvp)],
                cwd=tmpdir,
                capture_output=True,
                text=True,
                timeout=timeout_sec,
            )
        except subprocess.TimeoutExpired:
            elapsed = int((time.perf_counter() - start_ts) * 1000)
            return {
                "simulator_available": True,
                "status": "timeout",
                "passed": False,
                "stdout": "",
                "stderr": f"Simulation timed out after {timeout_sec}s (check for combinational loops or missing $finish).",
                "execution_ms": elapsed,
            }

        elapsed = int((time.perf_counter() - start_ts) * 1000)
        stdout_txt = _truncate(sim_proc.stdout)
        stderr_txt = _truncate(sim_proc.stderr)
        passed = sim_proc.returncode == 0 and "ALL_TESTS_PASSED" in stdout_txt and "FAIL" not in stdout_txt
        return {
            "simulator_available": True,
            "status": "passed" if passed else "failed",
            "passed": passed,
            "stdout": stdout_txt,
            "stderr": stderr_txt,
            "execution_ms": elapsed,
        }

