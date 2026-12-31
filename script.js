// =====================================
// SIMULADOR DE DECISIONES ESCOLARES
// =====================================

// BANCO DE SITUACIONES

const situaciones = [
  {
    icono: "🧴",
    titulo: "Botella de agua vacía después de jugar",
    descripcion: "Terminas de tomar agua durante el recreo. Te queda una botella de plástico PET vacía y limpia. ¿En qué tacho la depositas?",
    correcta: "verde",
    explicacion: "¡Correcto! Las botellas de plástico limpias son residuos aprovechables y pueden reciclarse."
  },
  {
    icono: "🍌",
    titulo: "Cáscara de plátano después de comer",
    descripcion: "Durante el recreo comes un plátano y te queda la cáscara. ¿En qué tacho debes depositarla?",
    correcta: "marron",
    explicacion: "¡Muy bien! Las cáscaras de frutas son residuos orgánicos y pueden aprovecharse para elaborar compost."
  },
  {
    icono: "🍬",
    titulo: "Envoltura de un caramelo",
    descripcion: "Compras un caramelo y después de comerlo te queda su envoltura. ¿Dónde debes depositarla?",
    correcta: "negro",
    explicacion: "¡Correcto! Las envolturas convencionales de caramelos que no pueden aprovecharse van al tacho negro."
  },
  {
    icono: "🔋",
    titulo: "Una pila usada encontrada en el aula",
    descripcion: "Encuentras una pila usada. No la manipulas y avisas a tu docente para que sea almacenada de manera diferenciada. ¿Qué color identifica estos residuos?",
    correcta: "rojo",
    explicacion: "¡Excelente! Las pilas son residuos peligrosos y deben almacenarse de manera diferenciada."
  },
  {
    icono: "📄",
    titulo: "Una hoja de papel limpia",
    descripcion: "Después de realizar una actividad escolar, tienes una hoja de papel limpia que ya no necesitas. ¿En qué tacho la depositas?",
    correcta: "verde",
    explicacion: "¡Muy bien! El papel limpio es aprovechable y puede reciclarse."
  }
];

// VARIABLES DEL SIMULADOR

let preguntaActual = 0;
let puntaje = 0;
let respondida = false;

// ELEMENTOS HTML

const marcador = document.getElementById("puntaje");
const barra = document.getElementById("barra-progreso");
const numero = document.getElementById("numero-situacion");
const titulo = document.getElementById("titulo-situacion");
const descripcion = document.getElementById("descripcion");
const icono = document.getElementById("icono");
const opciones = document.getElementById("opciones");
const retroalimentacion = document.getElementById("retroalimentacion");
const decision = document.querySelector(".decision");

// MOSTRAR UNA SITUACIÓN

function mostrarSituacion() {

  respondida = false;

  const pregunta = situaciones[preguntaActual];
const pantalla = document.querySelector(".situacion");

pantalla.classList.remove("entrada");
void pantalla.offsetWidth;
pantalla.classList.add("entrada");
  numero.textContent =
    `SITUACIÓN ${preguntaActual + 1} DE ${situaciones.length}`;

  titulo.textContent = pregunta.titulo;
  descripcion.textContent = pregunta.descripcion;
  icono.textContent = pregunta.icono;

  marcador.textContent = puntaje;

  barra.style.width =
    `${(preguntaActual / situaciones.length) * 100}%`;

  decision.textContent = "TOMA TU DECISIÓN";

  opciones.style.display = "grid";

  retroalimentacion.innerHTML = "";

  // Activar nuevamente los botones

  document.querySelectorAll(".opcion").forEach(boton => {
    boton.disabled = false;
    boton.style.opacity = "1";
    boton.style.cursor = "pointer";
  });
}

// COMPROBAR RESPUESTA

opciones.addEventListener("click", function(event) {

  const boton = event.target.closest(".opcion");

  if (!boton || respondida) return;

  respondida = true;

  const respuesta = boton.dataset.color;
  const pregunta = situaciones[preguntaActual];

  const esCorrecta = respuesta === pregunta.correcta;
// Destacar la respuesta seleccionada

boton.classList.add(
  esCorrecta ? "respuesta-correcta" : "respuesta-incorrecta"
);

// Si se equivocó, destacar también la respuesta correcta

if (!esCorrecta) {
  document.querySelector(
    `.opcion[data-color="${pregunta.correcta}"]`
  ).classList.add("respuesta-correcta");
}
  // SUMAR PUNTOS

  if (esCorrecta) {
    puntaje++;
    marcador.textContent = puntaje;
  }

  // DESACTIVAR LOS BOTONES

  document.querySelectorAll(".opcion").forEach(opcion => {
    opcion.disabled = true;
    opcion.style.opacity = "0.65";
    opcion.style.cursor = "default";
  });

  // MOSTRAR EXPLICACIÓN

  if (esCorrecta) {

    retroalimentacion.innerHTML = `
      <div style="
        background:#e9f9ef;
        color:#168044;
        padding:18px;
        border-radius:12px;
        border:1px solid #bce8cb;
      ">
        <strong>✓ ¡Respuesta correcta!</strong>
        <p>${pregunta.explicacion}</p>
      </div>
    `;

  } else {

    retroalimentacion.innerHTML = `
      <div style="
        background:#fff0f0;
        color:#c62828;
        padding:18px;
        border-radius:12px;
        border:1px solid #f3c9cd;
      ">
        <strong>✗ Respuesta incorrecta.</strong>
        <p>${pregunta.explicacion}</p>
        <p>La respuesta correcta era: <strong>${pregunta.correcta.toUpperCase()}</strong>.</p>
      </div>
    `;

  }

  // CREAR BOTÓN SIGUIENTE

  const siguiente = document.createElement("button");

  siguiente.textContent =
    preguntaActual === situaciones.length - 1
      ? "Ver resultados →"
      : "Siguiente situación →";

  siguiente.style.cssText = `
    margin-top:15px;
    padding:13px 22px;
    background:#16834b;
    color:white;
    border:none;
    border-radius:10px;
    font-weight:bold;
    font-size:14px;
    cursor:pointer;
  `;

  siguiente.addEventListener("click", avanzar);

  retroalimentacion.appendChild(siguiente);

});

// AVANZAR A LA SIGUIENTE SITUACIÓN

function avanzar() {

  preguntaActual++;

  if (preguntaActual < situaciones.length) {

    mostrarSituacion();

  } else {

    mostrarResultados();

  }

}

// MOSTRAR RESULTADOS FINALES

function mostrarResultados() {

  barra.style.width = "100%";
const pantalla = document.querySelector(".situacion");

pantalla.classList.remove("entrada");
void pantalla.offsetWidth;
pantalla.classList.add("entrada");
  numero.textContent = "ACTIVIDAD COMPLETADA";

  decision.textContent = "RESULTADO FINAL";

  icono.textContent = "🏆";

  titulo.textContent = "¡Has terminado el simulador!";

  descripcion.textContent =
    "Estas son tus puntuaciones y tu desempeño en la actividad.";

  opciones.style.display = "none";

  let mensaje = "";

  if (puntaje === 5) {
    mensaje = "¡Excelente trabajo! Dominas la clasificación de residuos.";
  } else if (puntaje >= 3) {
    mensaje = "¡Buen trabajo! Sigue practicando para mejorar tus conocimientos.";
  } else {
    mensaje = "Puedes seguir aprendiendo. Repasa los colores y vuelve a intentarlo.";
  }

  retroalimentacion.innerHTML = `
    <div style="
      background:#e9f9ef;
      border:1px solid #c4efd4;
      color:#176b40;
      padding:24px;
      border-radius:15px;
      text-align:center;
    ">
      <div style="font-size:40px;">🏆</div>

      <h2>Tu resultado: ${puntaje} / 5</h2>

      <p>${mensaje}</p>

      <p>
        Respuestas correctas: ${puntaje}<br>
        Respuestas incorrectas: ${5 - puntaje}
      </p>

      <button id="jugar-nuevamente" style="
        background:#16834b;
        color:white;
        padding:13px 22px;
        border:none;
        border-radius:10px;
        font-weight:bold;
        cursor:pointer;
      ">
        Volver a jugar
      </button>
    </div>
  `;

  document.getElementById("jugar-nuevamente")
    .addEventListener("click", reiniciar);
}

// REINICIAR SIMULADOR

function reiniciar() {

  preguntaActual = 0;
  puntaje = 0;
  respondida = false;

  marcador.textContent = "0";

  mostrarSituacion();
}

// BOTÓN REINICIAR DEL ENCABEZADO

document.getElementById("reiniciar")
  .addEventListener("click", reiniciar);

// INICIAR SIMULADOR

const bienvenida = document.getElementById("bienvenida");
const pantallaSituacion = document.querySelector(".situacion");

// Mostrar bienvenida al abrir

pantallaSituacion.style.display = "none";

// Comenzar actividad

document.getElementById("comenzar").addEventListener("click", function() {

  bienvenida.style.display = "none";
  pantallaSituacion.style.display = "block";

  mostrarSituacion();

});