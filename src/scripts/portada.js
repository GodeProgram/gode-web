// Marca en el menú la sección visible.
const enlaces = [...document.querySelectorAll('[data-seccion]')];
const secciones = enlaces.map((a) => document.getElementById(a.dataset.seccion));
let pendiente = false;
function marcar() {
  pendiente = false;
  const linea = innerHeight * 0.4;
  const alFinal = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  let actual = -1;
  secciones.forEach((s, i) => { if (s.getBoundingClientRect().top <= linea) actual = i; });
  if (alFinal) actual = secciones.length - 1;
  enlaces.forEach((a, i) => {
    if (i === actual) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}
function pedir() {
  if (!pendiente) { pendiente = true; requestAnimationFrame(marcar); }
}
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
marcar();

// Envío del formulario sin salir de la página. Sin JavaScript, el formulario se envía igual.
const form = document.getElementById('form-contacto');
const estado = document.getElementById('form-estado');
const boton = form.querySelector('button');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (boton.disabled) return;
  boton.disabled = true;
  estado.className = '';
  estado.textContent = 'Enviando…';
  try {
    const r = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const datos = await r.json();
    if (!r.ok || !datos.success) throw new Error('envío rechazado');
    form.reset();
    estado.className = 'bien';
    estado.textContent = 'Mensaje enviado. Te responderé pronto.';
  } catch {
    estado.className = 'mal';
    estado.textContent = 'No se ha podido enviar. Inténtalo de nuevo o escríbeme a godedev26@gmail.com.';
  } finally {
    boton.disabled = false;
  }
});
