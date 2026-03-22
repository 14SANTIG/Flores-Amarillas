const inicio = document.getElementById("inicio");
const cartaSeccion = document.getElementById("cartaSeccion");
const galaxiaSeccion = document.getElementById("galaxiaSeccion");

const btnInicio = document.getElementById("btnInicio");
const btnTransicion = document.getElementById("btnTransicion");
const btnFotos = document.getElementById("btnFotos");
const btnFinal = document.getElementById("btnFinal");

const textoCarta = document.getElementById("textoCarta");
const fraseGalaxia = document.getElementById("fraseGalaxia");
const galeria = document.getElementById("galeria");
const pantallaFinal = document.getElementById("pantallaFinal");
const fraseEspecialFinal = document.getElementById("fraseEspecialFinal");
const heartsBg = document.getElementById("heartsBg");

const mensajeCarta = `Hola Bebé ❤️

Queria hacerte algo bonito y algo que lo puedas ver las quieras

Me sentia algo mal por no estar hoy contigo y darte tus flores amarillas, nunca dejare que seas espectador 
por esa razon decidi hacer esto para ti, para que puedas tener un recuerdo bonito de este dia, y de mi amor por ti, espero te guste mucho, lo hice con todo mi corazon 
que es mas tuyo que mio ❤️

Te amo con todo mi corazon y no lo olvides nunca mi wirita chambona ❤️
 ✨`;

const fraseFinalTexto = `Tú iluminas mi universo, y estas flores amarillas son para ti 💛`;

let escribiendoCarta = false;
let escribiendoFinal = false;

/* corazones del inicio */
function crearCorazonDecorativo(){
  const heart = document.createElement("div");
  heart.classList.add("heart-deco");
  heart.textContent = "❤";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = (Math.random() * 30 + 20) + "px";
  heart.style.animationDuration = (Math.random() * 4 + 6) + "s";

  heartsBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(crearCorazonDecorativo, 700);

/* navegación */
btnInicio.addEventListener("click", () => {
  cambiarPantalla(inicio, cartaSeccion);

  if (!escribiendoCarta) {
    escribiendoCarta = true;

    setTimeout(() => {
      escribirTexto(textoCarta, mensajeCarta, 30, () => {
        btnTransicion.classList.remove("oculto");
        btnTransicion.classList.add("fade-in");
      });
    }, 700);
  }
});

btnTransicion.addEventListener("click", () => {
  cambiarPantalla(cartaSeccion, galaxiaSeccion);
  iniciarGalaxia();

  setTimeout(() => {
    fraseGalaxia.classList.remove("oculto");
    fraseGalaxia.classList.add("fade-in");
  }, 1100);

  setTimeout(() => {
    btnFotos.classList.remove("oculto");
    btnFotos.classList.add("fade-in");
  }, 2000);
});

btnFotos.addEventListener("click", () => {
  galeria.classList.remove("oculto");
  galeria.classList.add("fade-in");
  btnFotos.style.display = "none";

  setTimeout(() => {
    btnFinal.classList.remove("oculto");
    btnFinal.classList.add("fade-in");
  }, 1000);
});

btnFinal.addEventListener("click", () => {
  pantallaFinal.classList.remove("oculto");
  pantallaFinal.classList.add("fade-in");

  if (galeria) {
    galeria.style.opacity = "0.08";
  }

  if (fraseGalaxia) {
    fraseGalaxia.style.opacity = "0.08";
  }

  btnFinal.style.display = "none";

  const girasoles = document.querySelectorAll(".girasol");

  girasoles.forEach((girasol, index) => {
    setTimeout(() => {
      girasol.classList.add("activo");
    }, index * 550);
  });

  if (!escribiendoFinal) {
    escribiendoFinal = true;
    setTimeout(() => {
      escribirTexto(fraseEspecialFinal, fraseFinalTexto, 42);
    }, 3200);
  }
});

/* efecto escritura */
function escribirTexto(elemento, texto, velocidad, callback){
  let i = 0;
  elemento.textContent = "";

  const intervalo = setInterval(() => {
    elemento.textContent += texto.charAt(i);
    i++;

    if (i >= texto.length) {
      clearInterval(intervalo);
      if (callback) callback();
    }
  }, velocidad);
}

function cambiarPantalla(actual, siguiente){
  actual.classList.add("fade-out");

  setTimeout(() => {
    actual.classList.remove("activa", "fade-out");
    siguiente.classList.add("activa", "fade-in");
  }, 850);
}

/* galaxia */
const canvas = document.getElementById("starsCanvas");
const ctx = canvas.getContext("2d");

let stars = [];
let galaxyStarted = false;
let angle = 0;

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function crearEstrellas(){
  stars = [];
  for (let i = 0; i < 220; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.2,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.015 + 0.004
    });
  }
}

function dibujarGalaxiaCentro(){
  const x = canvas.width / 2;
  const y = canvas.height / 2 - 10;

  const glow = ctx.createRadialGradient(x, y, 5, x, y, 140);
  glow.addColorStop(0, "rgba(255,248,200,0.95)");
  glow.addColorStop(0.18, "rgba(255,230,120,0.55)");
  glow.addColorStop(0.45, "rgba(255,210,70,0.16)");
  glow.addColorStop(1, "rgba(255,210,70,0)");

  ctx.beginPath();
  ctx.fillStyle = glow;
  ctx.arc(x, y, 135, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.28 + Math.sin(angle) * 0.03);

  ctx.beginPath();
  ctx.strokeStyle = "rgba(255, 226, 120, 0.88)";
  ctx.lineWidth = 9;
  ctx.ellipse(0, 0, 95, 28, 0, 0, Math.PI * 2);
  ctx.shadowBlur = 18;
  ctx.shadowColor = "rgba(255,220,90,0.7)";
  ctx.stroke();

  ctx.restore();

  angle += 0.01;
}

function animarEstrellas(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let star of stars) {
    star.alpha += star.speed;
    if (star.alpha >= 1 || star.alpha <= 0.2) {
      star.speed *= -1;
    }

    ctx.beginPath();
    ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  }

  dibujarGalaxiaCentro();

  if (galaxyStarted) {
    requestAnimationFrame(animarEstrellas);
  }
}

function iniciarGalaxia(){
  if (galaxyStarted) return;
  galaxyStarted = true;
  resizeCanvas();
  crearEstrellas();
  animarEstrellas();
}

window.addEventListener("resize", () => {
  resizeCanvas();
  crearEstrellas();
});