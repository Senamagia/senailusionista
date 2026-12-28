# Aplica los cambios del 28-12-2026 a la web copiada desde Cloudflare.
# Si un archivo ya tiene los cambios o no encaja, se deja como está.
import json, os, re, sys
raiz = sys.argv[1]
aqui = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(aqui, 'cambios.json'), encoding='utf-8'))
for f, cambios in E.items():
    p = os.path.join(raiz, f)
    if not os.path.exists(p):
        print('falta', f); continue
    original = open(p, encoding='utf-8').read()
    if 'v=202612281815' in original:
        print('ya estaba', f); continue
    t = re.sub(r'(sena\.(?:css|js))\?v=\d+', r'\1?v=202612211400', original)
    bien = True
    for viejo, nuevo in cambios:
        if t.count(viejo) == 1:
            t = t.replace(viejo, nuevo)
        else:
            bien = False; print('no encaja', f, viejo[:60].replace('\n', ' ')); break
    if bien:
        open(p, 'w', encoding='utf-8').write(t); print('cambiado', f)
# Estilos nuevos: se añaden al final de sena.css una sola vez
css = os.path.join(raiz, 'assets/css/sena.css')
extra = open(os.path.join(aqui, 'cambios.css'), encoding='utf-8').read()
if os.path.exists(css):
    t = open(css, encoding='utf-8').read()
    if 'Ajustes 28-12-2026' not in t:
        open(css, 'a', encoding='utf-8').write('\n' + extra); print('estilos añadidos')
