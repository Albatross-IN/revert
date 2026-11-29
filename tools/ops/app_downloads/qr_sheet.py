"""Revert app download QR code: one A4 PDF sheet (print, put up at the office or on site) and one PNG card
(WhatsApp). The code opens the APK directly: no page, no login. The address is STABLE, so a printed code keeps
working when a new version is uploaded under the same file name (/var/www/revert_download/Revert.apk on the
server, served by revert_download.conf).

usage: /opt/odoo20/odoo20-venv/bin/python tools/ops/app_downloads/qr_sheet.py OUT_DIR VERSION
"""
import datetime
import os
import re
import sys

import qrcode
from PIL import Image, ImageDraw, ImageFont
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

OUT, VERSION = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
FE = os.environ.get("FE", "/opt/odoo20/custom/revert_fe")
LOGO = os.path.join(FE, "app/assets/logo_gold.png")                                # 920x228, gold, transparent
ICON = os.path.join(FE, "app/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png")
URL = "https://erp.revert.co.in/download/Revert.apk"
DATE = datetime.date.today().strftime("%d %b %Y").lstrip("0")

# design tokens (revert_fe/design/src/styles.css): navy ink, gold, teal, cream
NAVY, INK, INK2, MUTED, LINE = "#121A2C", "#182033", "#3A445C", "#7A849C", "#E7E1D6"
CREAM, CARD, GOLD1, GOLD2, GOLDINK, TEAL = "#FBF8F3", "#FFFFFF", "#F8D074", "#E2A534", "#9A6A12", "#0B7A68"
WHO = [
    ("Office team", ["Your login and password", "from the office."], TEAL),
    ("Agencies", ["Your mobile number.", "A code comes on WhatsApp."], GOLDINK),
    ("Clients", ["Your mobile number, or the", "link the office sends you."], "#2C5E8F"),
]
STEPS = [
    "Scan the code with the camera of an Android phone and open the link.",
    "The download starts. If the phone warns about the file, tap Download anyway.",
    "Open the downloaded file. If asked, allow Install unknown apps, then tap Install.",
    "Open Revert and sign in (see the box above).",
]
NOTES = [
    "One app for everyone: it shows each person only their own sites, drawings, points and bills.",
    "Agencies see the app in Gujarati, Hindi or English.",
    "Voice notes on a point use the microphone: allow it when the app asks.",
    "Phone says \"App not installed\"? Uninstall the older Revert app first, then install again.",
    "Android phones only for now. The same code always gives the latest version.",
]
FONT = {k: os.path.join(HERE, "fonts", "PlusJakartaSans-%s.ttf" % w) for k, w in (("R", 400), ("S", 600), ("B", 700), ("X", 800))}
FONT["M"] = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
for key, path in FONT.items():
    pdfmetrics.registerFont(TTFont("F" + key, path))


def qr_matrix(text):
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0)
    q.add_data(text)
    q.make(fit=True)
    return q.get_matrix()


def blend(c1, c2, t):
    a, b = HexColor(c1), HexColor(c2)
    return (a.red + (b.red - a.red) * t, a.green + (b.green - a.green) * t, a.blue + (b.blue - a.blue) * t)


# ---------------------------------------------------------------- PDF sheet (A4)
def pdf(path):
    W, H = A4
    M = 40
    c = canvas.Canvas(path, pagesize=A4)
    c.setTitle("Revert app - download")
    c.setAuthor("Revert Architects")
    c.setCreator("Revert Architects")
    c.setProducer("Revert Architects")
    c.setSubject("Scan to download the Revert app for Android")
    c.setKeywords("")
    c.setFillColor(HexColor(CREAM))
    c.rect(0, 0, W, H, stroke=0, fill=1)

    # navy band with the gold logo, a thin gold rule under it
    band = 118
    c.setFillColor(HexColor(NAVY))
    c.rect(0, H - band, W, band, stroke=0, fill=1)
    c.setStrokeColor(HexColor("#26304A"))
    c.setLineWidth(0.4)
    for gx in range(0, int(W) + 1, 22):
        c.line(gx, H - band, gx, H)
    for gy in range(int(H - band), int(H) + 1, 22):
        c.line(0, gy, W, gy)
    steps = 80
    for s in range(steps):
        c.setFillColorRGB(*blend(GOLD1, GOLD2, s / (steps - 1)))
        c.rect(W * s / steps, H - band - 3, W / steps + 0.6, 3, stroke=0, fill=1)
    lw = 210
    c.drawImage(ImageReader(LOGO), M, H - band / 2 - lw * 228 / 920 / 2 - 4, width=lw, height=lw * 228 / 920, mask="auto")
    chip = "Android  ·  version " + VERSION
    c.setFont("FX", 8.6)
    tw = c.stringWidth(chip, "FX", 8.6)
    c.setFillColor(HexColor(NAVY))
    c.setStrokeColor(HexColor(GOLD2))
    c.roundRect(W - M - tw - 22, H - band / 2 - 10, tw + 22, 19, 9.5, stroke=1, fill=1)
    c.setFillColor(HexColor(GOLD1))
    c.drawString(W - M - tw - 11, H - band / 2 - 3.6, chip)

    c.setFillColor(HexColor(INK))
    c.setFont("FX", 25)
    c.drawString(M, H - band - 46, "Get the Revert app")
    c.setFillColor(HexColor(MUTED))
    c.setFont("FR", 11.2)
    c.drawString(M, H - band - 66, "Scan the code with an Android phone. The app downloads straight away.")

    # the card: icon, name, the code
    cw, ch = W - 2 * M, 300
    x, y = M, H - band - 86 - ch
    c.setFillColor(HexColor(CARD))
    c.setStrokeColor(HexColor(LINE))
    c.setLineWidth(1)
    c.roundRect(x, y, cw, ch, 18, stroke=1, fill=1)
    # left: icon, name, what it is for
    c.saveState()
    ip = c.beginPath()
    ip.roundRect(x + 26, y + ch - 86, 60, 60, 14)
    c.clipPath(ip, stroke=0, fill=0)
    c.drawImage(ImageReader(ICON), x + 26, y + ch - 86, width=60, height=60, mask="auto")
    c.restoreState()
    c.setFillColor(HexColor(INK))
    c.setFont("FX", 21)
    c.drawString(x + 100, y + ch - 52, "Revert")
    tag = "FOR THE OFFICE, AGENCIES AND CLIENTS"
    c.setFont("FX", 7.2)
    tw = c.stringWidth(tag, "FX", 7.2)
    c.setFillColor(HexColor("#FBEFD3"))
    c.roundRect(x + 100, y + ch - 76, tw + 14, 14, 7, stroke=0, fill=1)
    c.setFillColor(HexColor(GOLDINK))
    c.drawString(x + 107, y + ch - 72, tag)
    # the text keeps to the left of the code
    text_w = cw - 196 - 40 - 28 - 26 - 24
    words, line, ly = ("Every site of Revert Architects in one place: the work on each room, drawings, "
                       "MOM points with photos and voice notes, and bills.").split(), "", y + ch - 116
    c.setFillColor(HexColor(INK2))
    c.setFont("FR", 10.2)
    for w in words:
        t = (line + " " + w).strip()
        if c.stringWidth(t, "FR", 10.2) > text_w and line:
            c.drawString(x + 26, ly, line)
            ly -= 15
            line = w
        else:
            line = t
    c.drawString(x + 26, ly, line)
    # three features, as small rows
    feats = [("Work", "rooms and trades, stage by stage"), ("Drawings", "released, opened, questions"),
             ("Points", "raised on site, photo before and after")]
    fy = ly - 30
    for k, (head, rest) in enumerate(feats):
        c.setFillColor(HexColor((TEAL, GOLD2, "#2C5E8F")[k]))
        c.circle(x + 30, fy + 3.2 - k * 21, 3.2, stroke=0, fill=1)
        c.setFillColor(HexColor(INK))
        c.setFont("FB", 10)
        c.drawString(x + 40, fy - k * 21, head)
        c.setFillColor(HexColor(MUTED))
        c.setFont("FR", 10)
        c.drawString(x + 40 + c.stringWidth(head + "  ", "FB", 10), fy - k * 21, rest)
    c.setFont("FM", 6.6)
    c.setFillColor(HexColor("#98A0B4"))
    c.drawString(x + 26, y + 20, URL.replace("https://", ""))
    # right: the code (vector modules) in a white tile with a gold corner
    mat = qr_matrix(URL)
    n = len(mat)
    qs = 196
    mod = qs / n
    qx = x + cw - qs - 40
    qy = y + (ch - qs) / 2 + 8
    c.setFillColor(white)
    c.setStrokeColor(HexColor(LINE))
    c.roundRect(qx - 14, qy - 14, qs + 28, qs + 28, 14, stroke=1, fill=1)
    c.setFillColor(HexColor(INK))
    for r, row in enumerate(mat):
        for k, on in enumerate(row):
            if on:
                c.rect(qx + k * mod, qy + qs - (r + 1) * mod, mod + 0.02, mod + 0.02, stroke=0, fill=1)
    c.setFillColor(HexColor(GOLDINK))
    c.setFont("FX", 11)
    c.drawCentredString(qx + qs / 2, qy - 34, "Scan to download")

    # who signs in how
    bh = 66
    y = y - 16 - bh
    c.setFillColor(white)
    c.setStrokeColor(HexColor(LINE))
    c.roundRect(M, y, W - 2 * M, bh, 12, stroke=1, fill=1)
    third = (W - 2 * M) / 3
    for i, (head, ls, col) in enumerate(WHO):
        bx = M + 16 + i * third
        c.setFillColor(HexColor(col))
        c.circle(bx + 4, y + bh - 22 + 3.5, 4, stroke=0, fill=1)
        c.setFont("FX", 10.5)
        c.drawString(bx + 14, y + bh - 22, head)
        c.setFillColor(HexColor(INK2))
        c.setFont("FR", 9.2)
        c.drawString(bx + 14, y + bh - 37, ls[0])
        c.drawString(bx + 14, y + bh - 49, ls[1])
        if i:
            c.setStrokeColor(HexColor(LINE))
            c.line(M + i * third, y + 10, M + i * third, y + bh - 10)

    def para(text, px, py, width, font, size, lead, color):
        c.setFont(font, size)
        c.setFillColor(HexColor(color))
        line = ""
        for w in text.split():
            t = (line + " " + w).strip()
            if c.stringWidth(t, font, size) > width and line:
                c.drawString(px, py, line)
                py -= lead
                line = w
            else:
                line = t
        c.drawString(px, py, line)
        return py - lead

    y -= 34
    colw = (W - 2 * M - 24) / 2
    c.setFillColor(HexColor(INK))
    c.setFont("FX", 12.5)
    c.drawString(M, y, "How to install")
    c.drawString(M + colw + 24, y, "Good to know")
    ys = y - 22
    for i, s in enumerate(STEPS, 1):
        c.setFillColor(HexColor((TEAL, GOLD2, "#2C5E8F", NAVY)[i - 1]))
        c.circle(M + 8, ys + 3.4, 8, stroke=0, fill=1)
        c.setFillColor(white)
        c.setFont("FX", 8.8)
        c.drawCentredString(M + 8, ys + 0.5, str(i))
        ys = para(s, M + 24, ys, colw - 24, "FR", 9.8, 13.2, INK) - 6
    yn = y - 22
    for s in NOTES:
        c.setFillColor(HexColor(GOLD2))
        c.circle(M + colw + 24 + 3, yn + 3.3, 2.2, stroke=0, fill=1)
        yn = para(s, M + colw + 24 + 12, yn, colw - 12, "FR", 9.8, 13.2, INK) - 6

    c.setStrokeColor(HexColor(LINE))
    c.line(M, 50, W - M, 50)
    c.setFont("FR", 8.4)
    c.setFillColor(HexColor(MUTED))
    c.drawString(M, 36, "Version %s  ·  %s" % (VERSION, DATE))
    c.drawRightString(W - M, 36, "Revert Architects  ·  Architecture · Interior · Green building")
    c.showPage()
    c.save()
    data = open(path, "rb").read()
    for pat in (rb"ReportLab Generated PDF document http://www\.reportlab\.com",
                rb"ReportLab generated PDF document -- digest \(http://www\.reportlab\.com\)"):
        data = re.sub(pat, lambda m: b" " * len(m.group(0)), data)
    open(path, "wb").write(data)


# ---------------------------------------------------------------- PNG card (WhatsApp, 1080x1350)
def png(path):
    Wd, Hd = 1080, 1350
    im = Image.new("RGB", (Wd, Hd), CREAM)
    d = ImageDraw.Draw(im)
    f = lambda k, s: ImageFont.truetype(FONT[k], s)
    # navy head with blueprint lines and the gold logo
    head = 300
    d.rectangle((0, 0, Wd, head), fill=NAVY)
    for gx in range(0, Wd, 54):
        d.line((gx, 0, gx, head), fill="#26304A", width=1)
    for gy in range(0, head, 54):
        d.line((0, gy, Wd, gy), fill="#26304A", width=1)
    g1, g2 = HexColor(GOLD1), HexColor(GOLD2)
    for xx in range(Wd):
        t = xx / (Wd - 1)
        d.line((xx, head, xx, head + 7), fill=(int(255 * (g1.red + (g2.red - g1.red) * t)), int(255 * (g1.green + (g2.green - g1.green) * t)),
                                               int(255 * (g1.blue + (g2.blue - g1.blue) * t))))
    logo = Image.open(LOGO).convert("RGBA")
    lw = 560
    logo = logo.resize((lw, int(lw * logo.height / logo.width)), Image.LANCZOS)
    im.paste(logo, ((Wd - lw) // 2, (head - logo.height) // 2), logo)
    # the card
    box = (60, head + 50, Wd - 60, Hd - 60)
    d.rounded_rectangle(box, 44, fill=CARD, outline=LINE, width=3)
    icon = Image.open(ICON).convert("RGBA").resize((104, 104), Image.LANCZOS)
    mask = Image.new("L", (104, 104), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, 103, 103), 24, fill=255)
    im.paste(icon, (110, head + 96), mask)
    d.text((236, head + 96), "Revert", font=f("X", 54), fill=INK)
    tag = "OFFICE · AGENCIES · CLIENTS"
    tf = f("X", 23)
    tw = d.textlength(tag, font=tf)
    d.rounded_rectangle((238, head + 166, 238 + tw + 34, head + 202), 18, fill="#FBEFD3")
    d.text((255, head + 169), tag, font=tf, fill=GOLDINK)
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=2, box_size=1)
    q.add_data(URL)
    q.make(fit=True)
    qi = q.make_image(fill_color=INK, back_color="white").convert("RGB")
    n = qi.width
    size = 500 // n * n
    qi = qi.resize((size, size), Image.NEAREST)
    qx, qy = (Wd - size) // 2, head + 250
    d.rounded_rectangle((qx - 24, qy - 24, qx + size + 24, qy + size + 24), 30, fill="white", outline=LINE, width=3)
    im.paste(qi, (qx, qy))
    yy = qy + size + 50
    t = "Scan to download"
    tf = f("X", 40)
    d.text(((Wd - d.textlength(t, font=tf)) / 2, yy), t, font=tf, fill=GOLDINK)
    t = "Android  ·  version %s" % VERSION
    tf = f("S", 28)
    d.text(((Wd - d.textlength(t, font=tf)) / 2, yy + 60), t, font=tf, fill=INK2)
    im.save(path, optimize=True)


os.makedirs(OUT, exist_ok=True)
pdf(os.path.join(OUT, "Revert_App_QR_Code.pdf"))
png(os.path.join(OUT, "Revert_App_QR_WhatsApp.png"))
print("\n".join(sorted(os.listdir(OUT))))
