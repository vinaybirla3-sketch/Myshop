"""
Maa Bhagwati Beej Bhandar — Static & Admin Photo Upload Server
Zero-dependency Python 3 standard-library server supporting:
- Static site hosting
- Admin authentication (PBKDF2-HMAC-SHA256 + HttpOnly session cookie / Bearer token)
- Persistent photo upload & deletion stored in assets/uploads/ and data/photos.json
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
UPLOADS_DIR = BASE_DIR / "assets" / "uploads"
ADMIN_FILE = DATA_DIR / "admin.json"
PHOTOS_FILE = DATA_DIR / "photos.json"

MAX_IMAGE_BYTES = 4 * 1024 * 1024  # 4 MB
SESSION_TTL_SECONDS = 60 * 60 * 12  # 12 hours
DEFAULT_ADMIN_USER = os.environ.get("ADMIN_USERNAME", "admin")
DEFAULT_ADMIN_PASS = os.environ.get("ADMIN_PASSWORD")

DATA_LOCK = threading.Lock()
SESSIONS: dict[str, dict] = {}


def _hash_password(password: str, salt_hex: str | None = None) -> tuple[str, str]:
    if not salt_hex:
        salt_hex = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        bytes.fromhex(salt_hex),
        120_000,
    ).hex()
    return salt_hex, digest


def _ensure_storage() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

    if not ADMIN_FILE.exists():
        if not DEFAULT_ADMIN_PASS or len(DEFAULT_ADMIN_PASS) < 12:
            raise RuntimeError(
                "Set ADMIN_PASSWORD to a private password of at least 12 characters "
                "before the first local server start."
            )
        salt, pw_hash = _hash_password(DEFAULT_ADMIN_PASS)
        ADMIN_FILE.write_text(
            json.dumps(
                {
                    "username": DEFAULT_ADMIN_USER,
                    "salt": salt,
                    "password_hash": pw_hash,
                },
                indent=2,
            ),
            encoding="utf-8",
        )

    if not PHOTOS_FILE.exists():
        PHOTOS_FILE.write_text("[]", encoding="utf-8")


def _load_admin() -> dict:
    with DATA_LOCK:
        return json.loads(ADMIN_FILE.read_text(encoding="utf-8"))


def _save_admin(data: dict) -> None:
    with DATA_LOCK:
        ADMIN_FILE.write_text(json.dumps(data, indent=2), encoding="utf-8")


def _load_photos() -> list[dict]:
    with DATA_LOCK:
        try:
            data = json.loads(PHOTOS_FILE.read_text(encoding="utf-8"))
            return data if isinstance(data, list) else []
        except (json.JSONDecodeError, OSError):
            return []


def _save_photos(items: list[dict]) -> None:
    with DATA_LOCK:
        PHOTOS_FILE.write_text(json.dumps(items, indent=2), encoding="utf-8")


def _detect_image_ext(raw: bytes) -> str | None:
    if raw.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if raw.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if len(raw) >= 12 and raw[:4] == b"RIFF" and raw[8:12] == b"WEBP":
        return "webp"
    return None


class ShopRequestHandler(BaseHTTPRequestHandler):
    server_version = "MaaBhagwatiShopServer/1.0"

    def log_message(self, format: str, *args) -> None:
        # Keep logs concise
        pass

    def _send_json(
        self,
        status: int,
        payload: dict | list,
        extra_headers: dict[str, str] | None = None,
    ) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self, max_bytes: int = 8 * 1024 * 1024) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length <= 0 or length > max_bytes:
            return None
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else None
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def _get_session_token(self) -> str | None:
        auth = self.headers.get("Authorization", "")
        if auth.startswith("Bearer "):
            return auth[7:].strip()

        cookie_header = self.headers.get("Cookie", "")
        for part in cookie_header.split(";"):
            k, _, v = part.strip().partition("=")
            if k == "mb_admin_session" and v:
                return v
        return None

    def _require_admin(self) -> tuple[str | None, dict | None]:
        token = self._get_session_token()
        if not token:
            return None, None
        session = SESSIONS.get(token)
        if not session or session["expires_at"] < time.time():
            SESSIONS.pop(token, None)
            return None, None
        return token, session

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        if path == "/api/health":
            self._send_json(200, {"ok": True})
            return

        if path == "/api/session":
            _, session = self._require_admin()
            self._send_json(
                200,
                {
                    "authenticated": session is not None,
                    "username": session["username"] if session else None,
                },
            )
            return

        if path == "/api/photos":
            self._send_json(200, {"photos": _load_photos()})
            return

        # Serve static files safely from BASE_DIR
        if path == "/":
            rel_path = "index.html"
        else:
            rel_path = path.lstrip("/")

        # Block direct access to internal backend files and credential store
        if (
            rel_path.startswith("data/")
            or rel_path == "server.py"
            or "/." in rel_path
            or rel_path.startswith(".")
        ):
            self.send_error(403, "Forbidden")
            return

        target = (BASE_DIR / rel_path).resolve()
        try:
            target.relative_to(BASE_DIR)
        except ValueError:
            self.send_error(403, "Forbidden")
            return

        if not target.is_file():
            self.send_error(404, "Not Found")
            return

        mime_type, _ = mimetypes.guess_type(str(target))
        if not mime_type:
            mime_type = "application/octet-stream"

        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", mime_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        if path == "/api/login":
            body = self._read_json_body(max_bytes=16_384)
            if not body:
                self._send_json(400, {"error": "Invalid JSON request body."})
                return

            username = str(body.get("username", "")).strip()
            password = str(body.get("password", ""))
            admin = _load_admin()

            _, expected_hash = _hash_password(password, admin["salt"])
            valid_user = hmac.compare_digest(username, admin["username"])
            valid_pass = hmac.compare_digest(expected_hash, admin["password_hash"])

            if not (valid_user and valid_pass):
                self._send_json(401, {"error": "Invalid username or password."})
                return

            token = secrets.token_urlsafe(32)
            SESSIONS[token] = {
                "username": admin["username"],
                "expires_at": time.time() + SESSION_TTL_SECONDS,
            }
            cookie = f"mb_admin_session={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={SESSION_TTL_SECONDS}"
            self._send_json(
                200,
                {"authenticated": True, "username": admin["username"], "token": token},
                extra_headers={"Set-Cookie": cookie},
            )
            return

        if path == "/api/logout":
            token = self._get_session_token()
            if token:
                SESSIONS.pop(token, None)
            cookie = "mb_admin_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
            self._send_json(200, {"authenticated": False}, extra_headers={"Set-Cookie": cookie})
            return

        if path == "/api/change-password":
            _, session = self._require_admin()
            if not session:
                self._send_json(401, {"error": "Admin login required."})
                return

            body = self._read_json_body(max_bytes=16_384)
            if not body:
                self._send_json(400, {"error": "Invalid JSON request body."})
                return

            current_pw = str(body.get("currentPassword", ""))
            new_pw = str(body.get("newPassword", ""))
            if len(new_pw) < 12:
                self._send_json(400, {"error": "New password must be at least 12 characters."})
                return

            admin = _load_admin()
            _, check_hash = _hash_password(current_pw, admin["salt"])
            if not hmac.compare_digest(check_hash, admin["password_hash"]):
                self._send_json(401, {"error": "Current password is incorrect."})
                return

            new_salt, new_hash = _hash_password(new_pw)
            admin["salt"] = new_salt
            admin["password_hash"] = new_hash
            _save_admin(admin)
            self._send_json(200, {"ok": True, "message": "Password updated successfully."})
            return

        if path == "/api/photos":
            _, session = self._require_admin()
            if not session:
                self._send_json(401, {"error": "Admin login required to upload photos."})
                return

            body = self._read_json_body(max_bytes=8 * 1024 * 1024)
            if not body:
                self._send_json(400, {"error": "Invalid or oversized upload payload."})
                return

            title = str(body.get("title", "")).strip()[:120]
            category = str(body.get("category", "Shop & Counter")).strip()[:60]
            product_id = str(body.get("productId", "")).strip()[:80]
            caption = str(body.get("caption", "")).strip()[:300]
            image_data = str(body.get("imageData", ""))

            if not title:
                self._send_json(400, {"error": "Photo title is required."})
                return

            match = re.match(r"^data:image/[a-zA-Z0-9.+-]+;base64,(.+)$", image_data, re.DOTALL)
            if not match:
                self._send_json(400, {"error": "Invalid image data format."})
                return

            try:
                raw_bytes = base64.b64decode(match.group(1), validate=True)
            except Exception:
                self._send_json(400, {"error": "Corrupted base64 image data."})
                return

            if len(raw_bytes) > MAX_IMAGE_BYTES:
                self._send_json(400, {"error": "Image exceeds 4 MB maximum size."})
                return

            ext = _detect_image_ext(raw_bytes)
            if not ext:
                self._send_json(400, {"error": "Only PNG, JPG/JPEG, or WEBP images are allowed."})
                return

            photo_id = f"photo_{int(time.time())}_{secrets.token_hex(4)}"
            filename = f"{photo_id}.{ext}"
            file_path = UPLOADS_DIR / filename
            file_path.write_bytes(raw_bytes)

            new_entry = {
                "id": photo_id,
                "title": title,
                "category": category or "Shop & Counter",
                "productId": product_id,
                "caption": caption,
                "url": f"assets/uploads/{filename}",
                "createdAt": time.strftime("%Y-%m-%d %H:%M"),
                "uploadedBy": session["username"],
            }

            photos = _load_photos()
            photos.insert(0, new_entry)
            _save_photos(photos)

            self._send_json(201, {"photo": new_entry})
            return

        self._send_json(404, {"error": "Endpoint not found."})

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        if path.startswith("/api/photos/"):
            _, session = self._require_admin()
            if not session:
                self._send_json(401, {"error": "Admin login required to delete photos."})
                return

            photo_id = path[len("/api/photos/"):].strip()
            photos = _load_photos()
            target = next((p for p in photos if p.get("id") == photo_id), None)
            if not target:
                self._send_json(404, {"error": "Photo not found."})
                return

            remaining = [p for p in photos if p.get("id") != photo_id]
            _save_photos(remaining)

            rel_url = str(target.get("url", ""))
            if rel_url.startswith("assets/uploads/"):
                img_path = (BASE_DIR / rel_url).resolve()
                try:
                    img_path.relative_to(UPLOADS_DIR.resolve())
                    if img_path.is_file():
                        img_path.unlink()
                except ValueError:
                    pass

            self._send_json(200, {"deleted": photo_id})
            return

        self._send_json(404, {"error": "Endpoint not found."})


def main() -> None:
    _ensure_storage()
    port = int(os.environ.get("PORT", "8765"))
    server = ThreadingHTTPServer(("127.0.0.1", port), ShopRequestHandler)
    print(f"Maa Bhagwati Beej Bhandar server listening on http://localhost:{port}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
