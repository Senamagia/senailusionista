# Crea las páginas por zonas a partir de la página de Eventos (misma cabecera, pie y estilos).
# Uso: python3 paginas.py <carpeta de la web>
import json, os, re, sys, urllib.parse
raiz = sys.argv[1]
aqui = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(aqui, 'paginas.json'), encoding='utf-8'))
base = open(os.path.join(raiz, 'magia-para-eventos/index.html'), encoding='utf-8').read()
icono = re.search(r'<a class="btn"[^>]*>(<svg.*?</svg>)', base, re.S).group(1)
TAM = {'boda_cartas': (1600, 1066, [480, 800, 1200, 1600]), 'cerca_bar': (1600, 1068, [480, 800, 1200, 1600]),
       'terraza': (1196, 798, [480, 800, 1196]), 'voluntario_risa': (800, 1200, [480, 800]),
       'publico_familias': (900, 601, [480, 800, 900]), 'escena_sonrisa': (1200, 1800, [480, 800, 1200]),
       'retrato': (912, 1280, [480, 800, 912]), 'gala': (1280, 854, [480, 800, 1200, 1280]),
       'teatro': (1600, 800, [480, 800, 1200, 1600]), 'teatro_fuego': (1064, 598, [480, 800, 1064]),
       'gorra_escena': (900, 1200, [480, 800, 900])}
def foto(m):
    n, alt, pos = (m.group(1).split('|') + ['50% 50%'])[:3]
    w, h, ws = TAM[n]
    src = lambda ext: ', '.join(f'../assets/img/{n}-{x}.{ext} {x}w' for x in ws)
    s = '(min-width:900px) 45vw, 100vw'
    return (f'<picture><source type="image/avif" srcset="{src("avif")}" sizes="{s}"><source type="image/webp" srcset="{src("webp")}" sizes="{s}">'
            f'<img src="../assets/img/{n}-800.jpg" srcset="{src("jpg")}" sizes="{s}" width="{w}" height="{h}" alt="{alt}" loading="lazy" decoding="async" style="object-position:{pos}"></picture>')
def wa(m):
    texto, etiqueta, evento = m.group(1).split('|')
    url = 'https://wa.me/34677343555?text=' + urllib.parse.quote(texto, safe='')
    return f'<a class="btn" href="{url}" target="_blank" rel="noopener" data-evento="{evento}">{icono}{etiqueta}</a>'
for p in P:
    t = base
    url = 'https://senailusionista.com/' + p['ruta'] + '/'
    t = re.sub(r'<title>.*?</title>', '<title>' + p['titulo'] + '</title>', t)
    for prop in ['og:title', 'og:image:alt']:
        t = re.sub(r'(<meta property="' + prop + '" content=")[^"]*', lambda m: m.group(1) + p['titulo'], t)
    t = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + p['descripcion'], t)
    t = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + p['descripcion'], t)
    t = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + url, t)
    t = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + url, t)
    t = re.sub(r'<link rel="preload" as="image"[^>]*>\n', '', t)
    t = t.replace(' aria-current="page"', '')
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://senailusionista.com/"},
            {"@type": "ListItem", "position": 2, "name": "Magia para eventos", "item": "https://senailusionista.com/magia-para-eventos/"},
            {"@type": "ListItem", "position": 3, "name": p['miga'], "item": url}]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p['faq']]}]}
    t = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>', t, count=1, flags=re.S)
    cuerpo = re.sub(r'\{\{FOTO (.*?)\}\}', foto, p['cuerpo'])
    cuerpo = re.sub(r'\{\{WA (.*?)\}\}', wa, cuerpo, flags=re.S)
    faq = ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in p['faq'])
    cuerpo = cuerpo.replace('{{FAQ}}', '<div class="faq">' + faq + '</div>')
    t = re.sub(r'<main id="contenido">.*?</main>', lambda m: '<main id="contenido">\n' + cuerpo + '\n</main>', t, flags=re.S)
    os.makedirs(os.path.join(raiz, p['ruta']), exist_ok=True)
    open(os.path.join(raiz, p['ruta'], 'index.html'), 'w', encoding='utf-8').write(t)
    print('creada', p['ruta'])
