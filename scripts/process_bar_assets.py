import base64
import io
import os
import shutil
from PIL import Image, ImageDraw, ImageFont

SRC_UPLOAD = r"C:\Users\LENOVO\.gemini\antigravity\brain\112cde6a-9a4d-45cb-927f-4377b266bd96\.user_uploaded\media_1796840462791_4c142eda.jpg"
BACKUP_PATH = "_media_backup/bar_source/instagram_bar_original.jpg"


def main():
    os.makedirs("_media_backup/bar_source", exist_ok=True)
    if os.path.exists(SRC_UPLOAD) and not os.path.exists(BACKUP_PATH):
        shutil.copy2(SRC_UPLOAD, BACKUP_PATH)

    im = Image.open(BACKUP_PATH).convert("RGB")

    # Exact photograph rectangle excluding top Instagram chrome (y<193) and bottom mute circle (y>=709)
    photo = im.crop((0, 193, 458, 709)).copy()
    os.makedirs("public/assets/bar", exist_ok=True)

    # 1. Full Bar interior (preserves timber canopy, Edison bulbs, shelves, chef arch neon, -BAR-, gold LED counter & seating)
    hero = photo.resize((1000, 1126), Image.Resampling.LANCZOS)
    hero.save("public/assets/bar/tandur-bar-interior.webp", "WEBP", quality=90, method=6)

    # 2. Timber Ceiling & Edison Bulbs + Upper Shelves (landscape 16:9-friendly)
    lights = im.crop((0, 193, 458, 435)).resize((1145, 605), Image.Resampling.LANCZOS)
    lights.save("public/assets/bar/tandur-bar-lights.webp", "WEBP", quality=90, method=6)

    # 3. Illuminated Bottle Shelves + Central Neon Chef Crest + -BAR- Sign
    crest = im.crop((14, 300, 444, 636)).resize((1075, 840), Image.Resampling.LANCZOS)
    crest.save("public/assets/bar/tandur-bar-crest-shelves.webp", "WEBP", quality=90, method=6)

    # 4. Illuminated Counter Strip, Draft Beer Tap Glow & Intimate Lounge Seating
    counter = im.crop((0, 460, 458, 709)).resize((1145, 622), Image.Resampling.LANCZOS)
    counter.save("public/assets/bar/tandur-bar-counter.webp", "WEBP", quality=90, method=6)

    # 5. OpenGraph 1200x630 Bar sharing card using real Tandur Bar interior
    og = Image.new("RGB", (1200, 630), (16, 12, 9))
    panel = Image.open("public/assets/bar/tandur-bar-crest-shelves.webp").convert("RGB")
    pw, ph = panel.size
    target_w = 780
    target_h = int(ph * (target_w / pw))
    panel = panel.resize((target_w, target_h), Image.Resampling.LANCZOS)
    crop_y = max(0, (target_h - 630) // 2)
    panel = panel.crop((0, crop_y, target_w, crop_y + 630))
    og.paste(panel, (420, 0))

    overlay = Image.new("RGBA", (1200, 630), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    for x in range(1200):
        if x < 420:
            alpha = 255
        elif x < 820:
            t = (x - 420) / 400.0
            alpha = int(255 * ((1 - t) ** 1.35))
        else:
            alpha = 35
        draw.line([(x, 0), (x, 630)], fill=(16, 12, 9, alpha))
    og = Image.alpha_composite(og.convert("RGBA"), overlay).convert("RGB")
    d = ImageDraw.Draw(og)
    d.rectangle([28, 28, 1172, 602], outline=(184, 138, 70), width=1)
    try:
        f_serif = ImageFont.truetype("C:/Windows/Fonts/georgiab.ttf", 56)
        f_sub = ImageFont.truetype("C:/Windows/Fonts/georgiai.ttf", 28)
        f_sans = ImageFont.truetype("C:/Windows/Fonts/arial.ttf", 18)
        f_tag = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 15)
    except Exception:
        f_serif = ImageFont.load_default()
        f_sub = f_serif
        f_sans = f_serif
        f_tag = f_serif
    d.text((64, 150), "TANDÙR CRAFT BAR & LOUNGE", fill=(217, 154, 67), font=f_tag)
    d.text((62, 198), "tandùr Bar", fill=(243, 232, 213), font=f_serif)
    d.text((64, 276), "Where Every Evening Finds Its Glow", fill=(184, 138, 70), font=f_sub)
    d.text((64, 345), "Craft Cocktails • Zero-Proof Mocktails\nSingle Malts • Wine • Draught Beer • Bar Bites", fill=(184, 168, 151), font=f_sans)
    d.text((64, 495), "2501 Third Line Unit # D4, Oakville, ON", fill=(217, 154, 67), font=f_sans)
    og.save("public/assets/branding/og-bar.jpg", "JPEG", quality=90)

    print("Blur data snippets:")
    for name in [
        "tandur-bar-interior.webp",
        "tandur-bar-lights.webp",
        "tandur-bar-crest-shelves.webp",
        "tandur-bar-counter.webp",
    ]:
        b_im = Image.open(f"public/assets/bar/{name}").convert("RGB")
        b_im.thumbnail((16, 16))
        buf = io.BytesIO()
        b_im.save(buf, format="WEBP", quality=40)
        b64 = base64.b64encode(buf.getvalue()).decode("ascii")
        print(f'  "/assets/bar/{name}": "data:image/webp;base64,{b64}",')


if __name__ == "__main__":
    main()
