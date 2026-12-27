'use strict';

const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

document.querySelectorAll('.anio').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Si un icono de Google Play no carga, se usa la copia local de img/
document.querySelectorAll('img[data-respaldo]').forEach((img) => {
  const usarRespaldo = () => { img.src = img.dataset.respaldo; };
  if (img.complete && img.naturalWidth === 0) usarRespaldo();
  else img.addEventListener('error', usarRespaldo, { once: true });
});

// Fondo de la barra al hacer scroll
const barra = document.querySelector('.barra');
const actualizarBarra = () => barra.classList.toggle('fija', scrollY > 10);
addEventListener('scroll', actualizarBarra, { passive: true });
actualizarBarra();

// Menú móvil
const boton = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');
if (boton && menu) {
  const alternar = (abrir) => {
    menu.classList.toggle('abierto', abrir);
    boton.setAttribute('aria-expanded', String(abrir));
  };
  boton.addEventListener('click', () => alternar(!menu.classList.contains('abierto')));
  menu.addEventListener('click', (e) => e.target.closest('a') && alternar(false));
}

// Aparición al hacer scroll
const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    entrada.target.classList.add('visible');
    observador.unobserve(entrada.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.revelar').forEach((el) => observador.observe(el));

// Inclinación 3D de las tarjetas (solo con mouse)
if (!sinMovimiento && matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.tarjeta').forEach((tarjeta) => {
    tarjeta.addEventListener('pointermove', (e) => {
      const r = tarjeta.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      tarjeta.style.setProperty('--rx', `${(0.5 - y) * 10}deg`);
      tarjeta.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
      tarjeta.style.setProperty('--mx', `${x * 100}%`);
      tarjeta.style.setProperty('--my', `${y * 100}%`);
    });
    tarjeta.addEventListener('pointerleave', () => {
      tarjeta.style.setProperty('--rx', '0deg');
      tarjeta.style.setProperty('--ry', '0deg');
    });
  });
}

// Copiar correo
const copiar = document.querySelector('#copiar');
if (copiar) {
  copiar.addEventListener('click', async () => {
    const aviso = document.querySelector('#aviso');
    try {
      await navigator.clipboard.writeText('crdrjuegos@gmail.com');
      aviso.textContent = 'Correo copiado.';
    } catch {
      aviso.textContent = 'No se pudo copiar. Selecciona el correo y cópialo manualmente.';
    }
  });
}

// Cielo de estrellas
const lienzo = document.querySelector('#estrellas');
if (lienzo) {
  const ctx = lienzo.getContext('2d');
  let estrellas = [];
  let ancho = 0;
  let alto = 0;

  const dibujar = (t) => {
    ctx.clearRect(0, 0, ancho, alto);
    for (const e of estrellas) {
      if (!sinMovimiento) e.y = (e.y + e.v) % alto;
      ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t / 900 + e.fase);
      ctx.fillStyle = e.color;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.radio, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!sinMovimiento) requestAnimationFrame(dibujar);
  };

  const ajustar = () => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    ancho = innerWidth;
    alto = innerHeight;
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    estrellas = Array.from({ length: Math.min(140, Math.round(ancho / 9)) }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      radio: Math.random() * 1.4 + 0.3,
      v: Math.random() * 0.15 + 0.03,
      fase: Math.random() * 6.3,
      color: Math.random() < 0.3 ? '#f2c14e' : '#f6efe6',
    }));
    if (sinMovimiento) dibujar(0);
  };

  addEventListener('resize', ajustar);
  ajustar();
  if (!sinMovimiento) requestAnimationFrame(dibujar);
}
