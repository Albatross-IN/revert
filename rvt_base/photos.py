"""Photos as they travel to a screen. A list shows a small copy and a photo opened to be looked at
a screen-size one: a phone on site should not fetch a camera file of several megabytes for a
thumbnail. The stored photo is never changed; it stays as it was taken."""
import base64
import binascii
import struct

from odoo.tools.image import image_process

# the longest side, in pixels
SIZES = {"thumb": 480, "view": 1600}


def sized(content, size=None):
    """``content`` (bytes) made no larger than the named size, as a JPEG. Without a known size,
    or when the file is not an image that can be read, it is returned as it is."""
    side = SIZES.get(size or "")
    if not side or not content:
        return content
    try:
        return image_process(content, size=(side, side), quality=82, output_format="JPEG") or content
    except Exception:  # noqa: BLE001  (not a readable image: it travels as it is)
        return content


def _head(value):
    """The first bytes of a file given as bytes, base64 text, or a stored binary value."""
    if not value:
        return b""
    if hasattr(value, "content"):
        return bytes(value.content[:32])
    if isinstance(value, str):
        value = value.encode()
    if isinstance(value, (bytes, bytearray)):
        head = bytes(value[:64])
        if head[4:8] == b"ftyp" or head[:4] == b"\x1aE\xdf\xa3":
            return head  # raw bytes already
        try:
            return base64.b64decode(head[:64] + b"=" * (-len(head[:64]) % 4))[:32]
        except (binascii.Error, ValueError):
            return head
    return b""


def video_type(value):
    """The type of a video file (MP4, MOV, WebM, 3GP), or "" for anything else (30 Nov 2026: a video
    can be added wherever a photo can). Read from the first bytes, so it costs nothing for a big file."""
    head = _head(value)
    if head[4:8] == b"ftyp":
        brand = head[8:12]
        if brand == b"qt  ":
            return "video/quicktime"
        if brand.startswith(b"3g"):
            return "video/3gpp"
        return "video/mp4"
    if head[:4] == b"\x1aE\xdf\xa3":
        return "video/webm"
    return ""


def _raw(value):
    if not value:
        return b""
    if hasattr(value, "content"):
        return bytes(value.content)
    if isinstance(value, str):
        value = value.encode()
    head = bytes(value[:16])
    if head[4:8] == b"ftyp" or head[:4] == b"\x1aE\xdf\xa3":
        return bytes(value)
    try:
        return base64.b64decode(value)
    except (binascii.Error, ValueError):
        return bytes(value)


def video_seconds(value):
    """How long an MP4 or MOV video lasts, in whole seconds, read from its header (the moov/mvhd box);
    0 when it cannot be told. The header is often at the end of a file recorded on a phone."""
    data = _raw(value)
    at = data.rfind(b"mvhd")
    if at < 4:
        return 0
    try:
        version = data[at + 4]
        body = at + 8
        if version == 1:
            timescale, duration = struct.unpack(">IQ", data[body + 16:body + 28])
        else:
            timescale, duration = struct.unpack(">II", data[body + 8:body + 16])
        return int(duration // timescale) if timescale else 0
    except (struct.error, IndexError):
        return 0

