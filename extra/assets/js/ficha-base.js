(function () {
var CLAVE = 'f8836737-da52-4670-a263-8699a6c93ef1';
var WA_SENA = '34677343555';
function txt(b) { var t = b.querySelector('span > :not(small)'); var c = b.cloneNode(true); var s = c.querySelector('small'); if (s) s.remove(); return c.textContent.trim(); }
function valor(g) { return [].map.call(g.querySelectorAll('.op.si'), txt).join(', '); }
document.querySelectorAll('[data-nombre]').forEach(function (g) {
var multi = g.classList.contains('multi');
g.addEventListener('click', function (e) {
var b = e.target.closest('.op'); if (!b) return;
if (multi) b.classList.toggle('si');
else { g.querySelectorAll('.op').forEach(function (o) { o.classList.remove('si'); }); b.classList.add('si'); }
var abre = g.getAttribute('data-abre');
if (abre) document.getElementById(abre).classList.toggle('oculto', txt(b) !== g.getAttribute('data-valor-abre'));
if (!multi && window.fichaAuto) window.fichaAuto(g);
});
});
function b64(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function deb64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(s)))); }
function fechaBonita(f) { if (!f) return ''; var d = new Date(f + 'T12:00'); return d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
function fechaCorta(f) { if (!f) return ''; var p = f.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
window.F={txt:txt,valor:valor,b64:b64,deb64:deb64,fechaBonita:fechaBonita,fechaCorta:fechaCorta,CLAVE:CLAVE,WA_SENA:WA_SENA};
})();
(function(){var F=window.F,txt=F.txt,valor=F.valor,b64=F.b64,deb64=F.deb64,fechaBonita=F.fechaBonita,fechaCorta=F.fechaCorta,CLAVE=F.CLAVE,WA_SENA=F.WA_SENA;
var nueva = document.getElementById('nueva');
if (nueva) {
document.getElementById('crear').addEventListener('click', function () {
var q = function (n) { return nueva.querySelector('[data-nombre="' + n + '"]'); };
var d = {
n: nueva.n.value.trim(), f: nueva.f.value,
e: valor(q('e')), i: valor(q('i')), k: valor(q('k')), ed: valor(q('ed')), a: valor(q('a'))
};
var enlace = location.origin + '/ficha/#' + b64(d);
var nombre = d.n.split(' ')[0];
var msg = '¡Hola' + (nombre ? ', ' + nombre : '') + '! Soy Sena 😊 Te dejo la ficha de tu evento con lo que hablamos. Solo tienes que confirmar y completar 4 datos de logística (hora, dirección, acceso…). Se hace en un minuto desde el móvil y me ayuda a que ese día todo salga perfecto:\n' + enlace;
var tel = nueva.tel.value.replace(/\D/g, ''); if (tel.length === 9) tel = '34' + tel;
location.href = 'https://wa.me/' + tel + '?text=' + encodeURIComponent(msg);
});
}
})();
