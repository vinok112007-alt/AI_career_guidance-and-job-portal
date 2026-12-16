import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

_BACKEND_ENV = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
    ".env",
)


def _load_smtp_config():
    if os.path.exists(_BACKEND_ENV):
        load_dotenv(_BACKEND_ENV, override=True)
    else:
        load_dotenv(override=True)
    host = os.getenv("SMTP_HOST", "smtp.gmail.com").strip()
    port = int(os.getenv("SMTP_PORT", "587"))
    user = (os.getenv("SMTP_USER") or "").strip()
    password = (os.getenv("SMTP_PASS") or "").replace(" ", "").strip()
    return host, port, user, password


def send_portal_email(
    to_email: str,
    subject: str,
    body: str,
    reply_to: str = None,
) -> tuple[bool, str]:
    """Send an email via configured Gmail/SMTP credentials without exposing secrets."""
    to_addr = (to_email or "").strip()
    if not to_addr or "@" not in to_addr:
        return False, "Missing or invalid recipient email"

    host, port, user, password = _load_smtp_config()
    if not user or not password:
        return False, "SMTP credentials not configured in backend/.env"

    try:
        msg = EmailMessage()
        msg["Subject"] = subject
        msg["From"] = f"VP Career Guidance <{user}>"
        msg["To"] = to_addr
        if reply_to and "@" in reply_to:
            msg["Reply-To"] = reply_to.strip()
        msg.set_content(body)

        with smtplib.SMTP(host, port, timeout=12) as server:
            server.starttls()
            server.login(user, password)
            server.send_message(msg)
        return True, f"Email delivered from {user} to {to_addr}"
    except Exception as exc:
        return False, f"SMTP error: {type(exc).__name__}"
