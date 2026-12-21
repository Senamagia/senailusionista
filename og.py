# Crea la imagen que se ve al compartir senailusionista.com/gracias (WhatsApp, etc.)
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
raiz, fuente = sys.argv[1], sys.argv[2]
W, H = 1200, 630
TINTA, PAPEL, LILA, ORO = (22, 12, 26), (246, 235, 221), (205, 185, 238), (244, 180, 0)
def f(t, peso):
    x = ImageFont.truetype(fuente, t)
    try: x.set_variation_by_axes([peso])
    except Exception: pass
    return x
img = Image.new('RGB', (W, H), TINTA)
foto = Image.open(raiz + '/assets/img/boda_cartas-1200.jpg').convert('RGB')
fw = 640
r = max(fw / foto.width, H / foto.height)
foto = foto.resize((round(foto.width * r), round(foto.height * r)), Image.LANCZOS)
x0 = (foto.width - fw) // 2 - 40
foto = foto.crop((max(0, x0), 0, max(0, x0) + fw, H))
img.paste(foto, (0, 0))
# fundido suave de la foto al fondo oscuro
fade = Image.new('L', (160, H))
for i in range(160): ImageDraw.Draw(fade).line([(i, 0), (i, H)], fill=int(255 * i / 159))
img.paste(Image.new('RGB', (160, H), TINTA), (fw - 160, 0), fade)
d = ImageDraw.Draw(img)
x = fw + 34
d.text((x, 92), 'SENA · ILUSIONISTA', font=f(22, 700), fill=LILA, spacing=0)
t = f(62, 800)
d.multiline_text((x, 140), 'Gracias por\ncontar\nconmigo', font=t, fill=PAPEL, spacing=6)
import math
for k in range(5):
    cx, cy, R = x + 22 + k * 52, 418, 22
    pts = [(cx + (R if j % 2 == 0 else R * .45) * math.sin(math.pi * j / 5), cy - (R if j % 2 == 0 else R * .45) * math.cos(math.pi * j / 5)) for j in range(10)]
    d.polygon(pts, fill=ORO)
d.multiline_text((x, 458), '¿Me ayudan con\nuna reseña?', font=f(32, 600), fill=PAPEL, spacing=8)
img.save(raiz + '/assets/og/gracias.jpg', quality=86, optimize=True)
print('imagen gracias.jpg creada')
