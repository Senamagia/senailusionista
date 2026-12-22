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
var E=['Boda','Cumpleaños','Comunión','Evento de empresa','Evento privado','Otra cosa'],I=['Menos de 30','30 a 60','60 a 100','100 a 200','Más de 200'],A=['Magia entre los invitados','Espectáculo de salón','Espectáculo en escenario','Magia entre invitados y espectáculo'],ED=['Menos de 5','De 5 a 8','De 9 a 12','Adolescentes'];function ix(L,v){var k=L.indexOf(v);return k<0?'9':''+k}function codifica(d){var n=d.n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');var f=d.f?d.f.slice(2).replace(/-/g,''):'';var m=0;(d.ed||'').split(', ').forEach(function(x){var j=ED.indexOf(x);if(j>=0)m|=1<<j});var k=d.k==='No'?'n':d.k==='Sí'?(m?m.toString(16):'s'):'x';return n+'.'+f+'.'+ix(E,d.e)+ix(I,d.i)+ix(A,d.a)+k+(d.p?'.'+d.p.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,''):'')}function decodifica(h){h=decodeURIComponent(h);if(h.indexOf('.')<0)return deb64(h);var p=h.split('.'),c=p[2]||'',f=p[1]||'',k=c.charAt(3),m=parseInt(k,16),ed=[];if(/^[1-9a-f]$/.test(k))ED.forEach(function(x,j){if(m&1<<j)ed.push(x)});return{n:p[0].replace(/-/g,' '),f:f.length===6?'20'+f.slice(0,2)+'-'+f.slice(2,4)+'-'+f.slice(4):'',e:E[c.charAt(0)]||'',i:I[c.charAt(1)]||'',a:A[c.charAt(2)]||'',k:k==='n'?'No':(k==='x'||!k)?'':'Sí',ed:ed.join(', '),p:(p[3]||'').replace(/-/g,' ')}}window.F={codifica:codifica,decodifica:decodifica,txt:txt,valor:valor,b64:b64,deb64:deb64,fechaBonita:fechaBonita,fechaCorta:fechaCorta,CLAVE:CLAVE,WA_SENA:WA_SENA};
})();
(function(){var F=window.F,txt=F.txt,valor=F.valor,b64=F.b64,deb64=F.deb64,fechaBonita=F.fechaBonita,fechaCorta=F.fechaCorta,CLAVE=F.CLAVE,WA_SENA=F.WA_SENA;
var nueva = document.getElementById('nueva');
if (nueva) {var PL={'Boda':'¿Quién se casa?','Cumpleaños':'¿Quién cumple años?','Comunión':'¿Quién hace la comunión?','Evento de empresa':'Nombre de la empresa','Evento privado':'¿De quién es la fiesta?','Otra cosa':'¿De quién es el evento?'},PH={'Boda':'Ej.: Laura y Dani','Cumpleaños':'Ej.: Lucía','Comunión':'Ej.: Hugo','Evento de empresa':'Ej.: Binter','Evento privado':'Ej.: la familia Pérez','Otra cosa':'Ej.: Ana'};nueva.querySelector('[data-nombre="e"]').addEventListener('click',function(){var v=valor(this);if(!v)return;document.getElementById('quien').classList.remove('oculto');document.getElementById('quien-l').textContent=PL[v]+' (opcional)';nueva.p.placeholder=PH[v]});
document.getElementById('crear').addEventListener('click', function () {
var q = function (n) { return nueva.querySelector('[data-nombre="' + n + '"]'); };
var d = {
n: nueva.n.value.trim(), f: nueva.f.value,
e: valor(q('e')), i: valor(q('i')), k: valor(q('k')), ed: valor(q('ed')), a: valor(q('a')), p: nueva.p.value.trim()
};
var enlace = location.origin + '/ficha/#' + F.codifica(d);
var nombre = d.n.split(' ')[0];
var msg = '¡Hola' + (nombre ? ', ' + nombre : '') + '! Soy Sena 😊 Te dejo la ficha de tu evento con lo que hablamos. Solo tienes que confirmar y completar 4 datos de logística (hora, dirección, acceso…). Se hace en un minuto desde el móvil y me ayuda a que ese día todo salga perfecto:\n' + enlace;
var tel = nueva.tel.value.replace(/\D/g, ''); if (tel.length === 9) tel = '34' + tel;
location.href = 'https://wa.me/' + tel + '?text=' + encodeURIComponent(msg);
});
}
})();
