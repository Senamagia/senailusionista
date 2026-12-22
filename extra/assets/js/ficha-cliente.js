(function(){var F=window.F,txt=F.txt,valor=F.valor,b64=F.b64,deb64=F.deb64,fechaBonita=F.fechaBonita,fechaCorta=F.fechaCorta,CLAVE=F.CLAVE,WA_SENA=F.WA_SENA;
var form = document.getElementById('ficha'); if (!form) return;
var datos = {}; try { datos = F.decodifica(location.hash.slice(1)); } catch (e) {}
var nombre = (datos.n || '').split(' ')[0];
if (nombre) document.getElementById('hola').textContent = '¡Hola, ' + nombre + '!';
var esc = function (t) { return String(t || '').replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
var DE={'Boda':'Boda de','Cumpleaños':'Cumpleaños de','Comunión':'Comunión de','Evento privado':'Fiesta de','Otra cosa':'Evento de'}, tit = datos.p ? {a: DE[datos.e] || datos.e || 'Evento', b: datos.p} : {a: datos.e || 'Evento', b: datos.n || ''}; var fd = datos.f ? new Date(datos.f + 'T12:00') : null;
var mes = fd ? fd.toLocaleDateString('es-ES', { month: 'long' }) : '', dia = fd ? fd.getDate() : '–', ano = fd ? fd.getFullYear() : '', sem = fd ? fd.toLocaleDateString('es-ES', { weekday: 'long' }) : '';
var ninos = datos.k === 'Sí' ? (datos.ed ? datos.ed.split(', ').map(function (x, j) { x = /\d$/.test(x) ? x + ' años' : x; return j ? x.toLowerCase() : x; }).join(', ') : 'Sí') : (datos.k || '');
var celda = function (t, v, cls) { return v ? '<div' + (cls ? ' class="' + cls + '"' : '') + '><dt>' + t + '</dt><dd>' + esc(v) + '</dd></div>' : ''; };
document.getElementById('lo-hablado').innerHTML =
'<div class="t-cab"><span>Tu evento</span><b>Sena · Ilusionista</b></div>' +
'<div class="t-main"><div class="t-fecha"><span class="mes">' + esc(mes.slice(0, 3)) + '</span><span class="dia">' + dia + '</span><span class="ano">' + ano + '</span></div>' +
'<div class="t-tit"><small>' + esc(tit.a) + '</small><strong>' + esc(tit.b) + '</strong><span>' + esc(sem) + '</span></div></div>' +
'<div class="t-corte"></div><dl class="t-datos">' + celda('Invitados', datos.i ? (datos.i.charAt(0) > '9' ? datos.i : 'Unos ' + datos.i) : '') + celda('Niños', ninos) + celda('Actuación', datos.a, 'ancha') + '</dl>';
var pasos = [].slice.call(form.querySelectorAll('.paso')), i = 0,
barra = document.querySelector('.barra-p i'), num = document.querySelector('.num'),
atras = form.querySelector('.atras'), sigue = form.querySelector('.sigue');
function ver(n) {
pasos[i].classList.remove('activo'); i = n; pasos[i].classList.add('activo');
barra.style.width = ((i + 1) / pasos.length * 100) + '%'; num.textContent = (i + 1) + ' de ' + pasos.length;
atras.style.visibility = i ? 'visible' : 'hidden';
var ult = i === pasos.length - 1; sigue.textContent = ult ? 'Enviar ficha' : 'Siguiente'; sigue.classList.toggle('enviar', ult);
window.scrollTo(0, 0);
}
atras.addEventListener('click', function () { if (i) ver(i - 1); });
sigue.addEventListener('click', function () { if (i < pasos.length - 1) ver(i + 1); else enviar(); });
function enviar() {
var asunto = 'Ficha · ' + (datos.n || 'Sin nombre') + ' · ' + (fechaCorta(datos.f) || 'sin fecha') + (datos.p ? ' · ' + tit.a + ' ' + datos.p : '');
var cuerpo = { access_key: CLAVE, subject: asunto, from_name: 'Ficha web Sena',
'Cliente': datos.n, 'De quién es': datos.p, 'Celebración': datos.e, 'Fecha': fechaBonita(datos.f), 'Invitados': datos.i,
'Niños': datos.k + (datos.ed ? ' (' + datos.ed + ')' : ''), 'Actuación acordada': datos.a };
form.querySelectorAll('[data-nombre],input[name],textarea[name]').forEach(function (c) { if (c.closest('.oculto')) return; var n = c.getAttribute('data-nombre'); if (n) { var v = valor(c); if (v) cuerpo[n] = v; } else if (c.value.trim()) cuerpo[c.name] = c.value.trim(); });
var fin = function () {
form.classList.add('oculto'); document.querySelector('.progreso').classList.add('oculto');
document.getElementById('fin').classList.remove('oculto'); window.scrollTo(0, 0);
var aviso = 'Hola Sena, ya te he mandado la ficha del evento (' + (datos.n || '') + (datos.f ? ' · ' + fechaCorta(datos.f) : '') + ').';
setTimeout(function () { location.href = 'https://wa.me/' + WA_SENA + '?text=' + encodeURIComponent(aviso); }, 1200);
};
if (!CLAVE) { fin(); return; }
sigue.disabled = true; sigue.textContent = 'Enviando…';
fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(cuerpo) })
.then(function (r) { return r.json(); }).then(function (r) { if (r.success) fin(); else throw 0; })
.catch(function () { sigue.disabled = false; sigue.textContent = 'Enviar ficha'; alert('No se ha podido enviar. Prueba otra vez en un momento.'); });
}
ver(0);
})();
