# Crea la imagen que se ve al compartir senailusionista.com/ficha (WhatsApp, etc.)
import sys, math
from PIL import Image, ImageDraw, ImageFont
raiz, fuente = sys.argv[1], sys.argv[2]
W, H = 1200, 630
TINTA, PAPEL, LILA, ORO, ROJO = (22, 12, 26), (246, 235, 221), (205, 185, 238), (244, 180, 0), (195, 38, 59)
def f(t, peso):
    x = ImageFont.truetype(fuente, t)
    try: x.set_variation_by_axes([peso])
    except Exception: pass
    return x
def base(foto_nombre, desplaza):
    img = Image.new('RGB', (W, H), TINTA)
    foto = Image.open(raiz + '/assets/img/' + foto_nombre).convert('RGB')
    fw = 640
    r = max(fw / foto.width, H / foto.height)
    foto = foto.resize((round(foto.width * r), round(foto.height * r)), Image.LANCZOS)
    x0 = (foto.width - fw) // 2 + desplaza
    foto = foto.crop((max(0, x0), 0, max(0, x0) + fw, H))
    img.paste(foto, (0, 0))
    fade = Image.new('L', (160, H))
    for i in range(160): ImageDraw.Draw(fade).line([(i, 0), (i, H)], fill=int(255 * i / 159))
    img.paste(Image.new('RGB', (160, H), TINTA), (fw - 160, 0), fade)
    d = ImageDraw.Draw(img)
    d.text((fw + 34, 92), 'SENA · ILUSIONISTA', font=f(22, 700), fill=LILA)
    return img, d, fw + 34

# 2) Ficha del evento
img, d, x = base('cerca_bar-1200.jpg', -60)
d.multiline_text((x, 140), 'La ficha\nde tu\nevento', font=f(62, 800), fill=PAPEL, spacing=6)
d.rounded_rectangle((x, 392, x + 64, 398), radius=3, fill=ROJO)
d.multiline_text((x, 424), 'Un minuto y lo\ntengo todo listo', font=f(38, 600), fill=PAPEL, spacing=10)
img.save(raiz + '/assets/og/ficha.jpg', quality=86, optimize=True)
print('imagen ficha.jpg creada')
