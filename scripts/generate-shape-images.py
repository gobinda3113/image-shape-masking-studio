from PIL import Image, ImageDraw, ImageFilter
import math, subprocess, os, shutil

SAMPLE = r"D:\project\4.7\image-shape-masking-studio\public\sample-photo.webp"
OUT = r"D:\project\4.7\image-shape-masking-studio\public"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
TMP = r"D:\project\4.7\image-shape-masking-studio\tmp"

os.makedirs(TMP, exist_ok=True)

img = Image.open(SAMPLE).convert("RGBA")
size = 400

def render_mask_svg(svg_content, name):
    path = os.path.join(TMP, f"{name}.svg")
    with open(path, "w") as f:
        f.write(svg_content)
    out_png = os.path.join(TMP, f"{name}.png")
    subprocess.run([
        CHROME, "--headless", "--disable-gpu", f"--screenshot={out_png}",
        f"--window-size={size},{size}",
        f"file:///{path.replace(chr(92), '/')}"
    ], capture_output=True, timeout=15)
    if os.path.exists(out_png):
        return Image.open(out_png).convert("L")
    return None

def save_masked(mask, name):
    resized = img.resize((size, size), Image.LANCZOS)
    final = Image.composite(resized, Image.new("RGBA", (size, size), (0,0,0,0)), mask)
    out_path = os.path.join(OUT, f"{name}.webp")
    final.save(out_path, "WEBP", quality=80)
    print(f"  -> {out_path} ({os.path.getsize(out_path)} bytes)")

N = 4.0

# Triangle (green)
cx, cy, r = 50*N, 50*N, 48*N
pts = []
for i in range(3):
    a = -math.pi/2 + (i/3)*math.pi*2
    pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).polygon(pts, fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(2))
save_masked(mask, "triangle")

# Rectangle (orange) — M5,20 H95 V80 H5 Z
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).rectangle([5*N, 20*N, 95*N, 80*N], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(2))
save_masked(mask, "rectangle")

# Vertical Rectangle (orange) — M20,5 H80 V95 H20 Z
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).rectangle([20*N, 5*N, 80*N, 95*N], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(2))
save_masked(mask, "vertical-rectangle")

# Ellipse (orange) — center (50,50) rx=45 ry=30 → bbox (5,20)-(95,80)
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).ellipse([5*N, 20*N, 95*N, 80*N], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(2))
save_masked(mask, "ellipse")

# Vertical Ellipse (orange) — center (50,50) rx=30 ry=45 → bbox (20,5)-(80,95)
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).ellipse([20*N, 5*N, 80*N, 95*N], fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(2))
save_masked(mask, "vertical-ellipse")

# Squircle (orange) - use SVG mask
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="{size}" height="{size}">
<rect width="100" height="100" fill="black"/>
<path d="M50,5 C77,5 95,23 95,50 C95,77 77,95 50,95 C23,95 5,77 5,50 C5,23 23,5 50,5 Z" fill="white"/>
</svg>'''
mask = render_mask_svg(svg, "squircle")
if mask:
    mask = mask.filter(ImageFilter.GaussianBlur(1))
    save_masked(mask, "squircle")
else:
    print("  FAILED to render squircle mask via Chrome")

# Diamond (rhombus) — M50,5 L95,50 L50,95 L5,50 Z (300px thumb + 2048px full)
def save_diamond(out_size, name):
    resized = img.resize((out_size, out_size), Image.LANCZOS)
    ss = 4
    k = (out_size * ss) / 100.0
    mask = Image.new("L", (out_size * ss, out_size * ss), 0)
    ImageDraw.Draw(mask).polygon([(50*k, 5*k), (95*k, 50*k), (50*k, 95*k), (5*k, 50*k)], fill=255)
    mask = mask.resize((out_size, out_size), Image.LANCZOS)
    final = Image.composite(resized, Image.new("RGBA", (out_size, out_size), (0, 0, 0, 0)), mask)
    out_path = os.path.join(OUT, f"{name}.webp")
    final.save(out_path, "WEBP", quality=80, method=6)
    print(f"  -> {out_path} ({os.path.getsize(out_path)} bytes)")

save_diamond(300, "diamond-small")
save_diamond(2048, "diamond")

shutil.rmtree(TMP)
print("\nDone!")
