import os
import subprocess
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
import imageio.v2 as imageio
import imageio_ffmpeg

SRC_VIDEO = os.path.join("_media_backup", "assets", "videos", "tandur_tv.mp4")
OUT_VIDEO_DIR = os.path.join("public", "assets", "videos")
OUT_SEQ_DIR = os.path.join("public", "assets", "bar-sequence")

os.makedirs(OUT_VIDEO_DIR, exist_ok=True)
os.makedirs(OUT_SEQ_DIR, exist_ok=True)

ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()

# 1. Produce a lightweight, fast-start compressed showcase video (~3-5 MB) from usable highlights
out_mp4 = os.path.join(OUT_VIDEO_DIR, "tandur_tv_optimized.mp4")
filter_complex = (
    "[0:v]trim=start=0:end=9.5,setpts=PTS-STARTPTS,scale=540:960[v0];"
    "[0:v]trim=start=15.5:end=20.0,setpts=PTS-STARTPTS,scale=540:960[v1];"
    "[0:v]trim=start=86.0:end=98.0,setpts=PTS-STARTPTS,scale=540:960[v2];"
    "[v0][v1][v2]concat=n=3:v=1:a=0,format=yuv420p[v]"
)
cmd = [
    ffmpeg,
    "-y",
    "-i", SRC_VIDEO,
    "-filter_complex", filter_complex,
    "-map", "[v]",
    "-c:v", "libx264",
    "-crf", "26",
    "-preset", "medium",
    "-movflags", "+faststart",
    "-an",
    out_mp4,
]
print("Transcoding optimized reel MP4...")
subprocess.run(cmd, check=True)
print("Saved", out_mp4, "size_MB=", round(os.path.getsize(out_mp4) / 1024 / 1024, 2))

# Remove bloated unoptimized MP4s from public/assets/videos (originals preserved in _media_backup)
for raw_name in ["tandur_tv.mp4", "tandur_tv_2.mp4"]:
    p = os.path.join(OUT_VIDEO_DIR, raw_name)
    if os.path.exists(p):
        os.remove(p)
        print("Removed oversized public copy:", p)

# 2. Extract 72 graded atmospheric frames for Bar scroll-controlled canvas prototype
# Segments:
#   - 0.0s..4.5s (24 frames): cocktail + coasters glide
#   - 5.2s..9.4s (24 frames): rosemary cocktail & menu marble glide
#   - 86.0s..98.0s (24 frames): live charcoal ember tandoor craft
reader = imageio.get_reader(SRC_VIDEO)
fps = 30.0

segments = [
    (0.0, 4.5, 24, 0.72),   # slightly darkened for evening bar mood
    (5.2, 9.4, 24, 0.65),   # warm candlelit darkening over sunlit marble
    (86.0, 98.0, 24, 0.80), # glowing tandoor flames
]

# Prebuild radial dark vignette mask for 960x540 desktop cinema matte
W_D, H_D = 960, 540
yy, xx = np.mgrid[0:H_D, 0:W_D]
nx = (xx - W_D / 2) / (W_D / 2)
ny = (yy - H_D / 2) / (H_D / 2)
dist = np.sqrt(nx ** 2 + ny ** 2)
vignette = np.clip(1.0 - 0.55 * (dist ** 1.6), 0.25, 1.0)[..., None]

frame_idx = 0
for start_t, end_t, count, brightness in segments:
    times = np.linspace(start_t, end_t, count, endpoint=False)
    for t in times:
        frame_idx += 1
        raw = reader.get_data(int(t * fps))
        src_im = Image.fromarray(raw).convert("RGB")
        src_im = ImageEnhance.Brightness(src_im).enhance(brightness)
        src_im = ImageEnhance.Contrast(src_im).enhance(1.12)

        # Widescreen atmospheric background (blurred & dark-graded fill) + sharp centered cinema slice
        bg = src_im.resize((W_D, int(W_D * 1920 / 1080)), Image.Resampling.BILINEAR)
        top_crop = (bg.height - H_D) // 2
        bg = bg.crop((0, top_crop, W_D, top_crop + H_D)).filter(ImageFilter.GaussianBlur(18))
        bg = ImageEnhance.Brightness(bg).enhance(0.45)

        # Sharp vertical-center cinema frame (cropped cleanly to 16:10 or side-by-side rich framing)
        fg_h = H_D
        fg_w = int(fg_h * 1080 / 1350)  # 432x540
        # crop center 1080x1350 from 1080x1920
        crop_top = (1920 - 1350) // 2
        fg_crop = src_im.crop((0, crop_top, 1080, crop_top + 1350)).resize((fg_w, fg_h), Image.Resampling.LANCZOS)

        bg.paste(fg_crop, ((W_D - fg_w) // 2, 0))
        arr = (np.asarray(bg, dtype=np.float32) * vignette).clip(0, 255).astype(np.uint8)
        out_frame = Image.fromarray(arr)
        out_path = os.path.join(OUT_SEQ_DIR, f"frame_{frame_idx:03d}.webp")
        out_frame.save(out_path, "WEBP", quality=76, method=4)

        if frame_idx == 1:
            out_frame.save(os.path.join(OUT_SEQ_DIR, "poster.webp"), "WEBP", quality=82)

reader.close()
total_seq_bytes = sum(
    os.path.getsize(os.path.join(OUT_SEQ_DIR, f))
    for f in os.listdir(OUT_SEQ_DIR)
    if f.endswith(".webp")
)
print(f"Generated {frame_idx} bar frames + poster. Total sequence size: {round(total_seq_bytes/1024/1024, 2)} MB")

