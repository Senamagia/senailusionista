# Crea hola/sena.vcf (ficha de contacto con foto) a partir de la foto de la web.
# Uso: python3 hola.py <carpeta de la web>
import base64, io, os, sys
from PIL import Image, ImageOps
raiz = sys.argv[1]
im = ImageOps.exif_transpose(Image.open(os.path.join(raiz, 'assets/img/retrato-480.jpg'))).convert('RGB')
w, h = im.size
lado = min(w, h)
top = int((h - lado) * 0.28)
im = im.crop(((w - lado) // 2, top, (w - lado) // 2 + lado, top + lado)).resize((320, 320), Image.LANCZOS)
buf = io.BytesIO(); im.save(buf, 'JPEG', quality=80, optimize=True)
b = base64.b64encode(buf.getvalue()).decode()
foto = 'PHOTO;ENCODING=b;TYPE=JPEG:' + b
plegada = '\r\n '.join([foto[:75]] + [foto[i:i + 74] for i in range(75, len(foto), 74)])
lineas = ['BEGIN:VCARD', 'VERSION:3.0', 'N:Sena;Mago;;;', 'FN:Mago Sena', 'ORG:Sena · Ilusionista',
          'TITLE:Magia para bodas\\, empresas y eventos', 'TEL;TYPE=CELL,VOICE:+34677343555',
          'EMAIL;TYPE=INTERNET:info@senailusionista.com', 'URL:https://senailusionista.com/',
          'X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/sena.ilusionista/',
          'NOTE:Magia de cerca y espectáculo con comedia. Madrid\\, Canarias y donde me llames.',
          plegada, 'END:VCARD']
os.makedirs(os.path.join(raiz, 'hola'), exist_ok=True)
open(os.path.join(raiz, 'hola', 'sena.vcf'), 'w', encoding='utf-8', newline='').write('\r\n'.join(lineas) + '\r\n')
print('ficha creada', len(b))
