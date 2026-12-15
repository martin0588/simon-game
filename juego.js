const botones = [...document.querySelectorAll('.color')];
const estado = document.getElementById('estado');
const nivel = document.getElementById('nivel');
const record = document.getElementById('record');
const empezar = document.getElementById('empezar');

const CLAVE_RECORD = 'simon-record';

let secuencia = [];
let posicion = 0;

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

record.textContent = localStorage.getItem(CLAVE_RECORD) ?? '0';

function permitirJugar(activo) {
  botones.forEach((boton) => (boton.disabled = !activo));
}

async function iluminar(boton, ms) {
  boton.classList.add('activo');
  await esperar(ms);
  boton.classList.remove('activo');
}

async function siguienteNivel() {
  permitirJugar(false);
  secuencia.push(botones[Math.floor(Math.random() * botones.length)]);
  posicion = 0;
  nivel.textContent = secuencia.length;
  estado.textContent = 'Observa la secuencia…';

  // La secuencia se acelera con cada nivel
  const duracion = Math.max(200, 520 - secuencia.length * 25);
  await esperar(700);
  for (const boton of secuencia) {
    await iluminar(boton, duracion);
    await esperar(150);
  }

  estado.textContent = 'Tu turno: repite la secuencia.';
  permitirJugar(true);
}

function terminar() {
  const superados = secuencia.length - 1;
  permitirJugar(false);
  if (superados > Number(record.textContent)) {
    record.textContent = superados;
    localStorage.setItem(CLAVE_RECORD, superados);
  }
  estado.textContent = `Fin del juego. Niveles superados: ${superados}.`;
  empezar.textContent = 'Volver a jugar';
  empezar.disabled = false;
}

function pulsar(boton) {
  iluminar(boton, 180);
  if (boton !== secuencia[posicion]) {
    terminar();
    return;
  }
  posicion++;
  if (posicion === secuencia.length) siguienteNivel();
}

botones.forEach((boton) => boton.addEventListener('click', () => pulsar(boton)));

empezar.addEventListener('click', () => {
  secuencia = [];
  empezar.disabled = true;
  siguienteNivel();
});
