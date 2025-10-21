// --------- ELEMENTOS ---------
const container = document.getElementById("game-container");
const shark = document.getElementById("shark");
const food = document.getElementById("food");
const scoreEl = document.getElementById("score");
const highscoreEl = document.getElementById("highscore");
const resetBtn = document.getElementById("reset");

// --------- ESTADO ---------
let score = 0;
let highscore = Number(localStorage.getItem("sharkHighscore") || 0);
highscoreEl.textContent = highscore;

let sharkPos = { x: 0, y: 0 };     // coordenadas dentro del contenedor
let sharkSize = { w: 0, h: 0 };
let step = 18;                      // píxeles por pulsación

// --------- UTILIDADES ---------
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function centerShark() {
  // tamaños reales
  sharkSize.w = shark.offsetWidth;
  sharkSize.h = shark.offsetHeight;

  const cw = container.clientWidth;
  const ch = container.clientHeight;

  sharkPos.x = (cw - sharkSize.w) / 2;
  sharkPos.y = (ch - sharkSize.h) / 2;
  renderShark();
}

function renderShark() {
  // Posicionamos con left/top en px (sin translate)
  shark.style.left = `${sharkPos.x}px`;
  shark.style.top = `${sharkPos.y}px`;
}

function spawnFood() {
  const fw = food.offsetWidth || 25;
  const fh = food.offsetHeight || 25;

  const cw = container.clientWidth;
  const ch = container.clientHeight;

  const x = Math.random() * (cw - fw);
  const y = Math.random() * (ch - fh);

  food.style.left = `${x}px`;
  food.style.top = `${y}px`;
}

function rect(el) {
  return {
    x: el.offsetLeft,
    y: el.offsetTop,
    w: el.offsetWidth,
    h: el.offsetHeight,
  };
}

function intersects(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function tryEat() {
  const rShark = { x: sharkPos.x, y: sharkPos.y, w: sharkSize.w, h: sharkSize.h };
  const rFood = rect(food);

  if (intersects(rShark, rFood)) {
    score++;
    scoreEl.textContent = score;
    if (score > highscore) {
      highscore = score;
      highscoreEl.textContent = highscore;
      localStorage.setItem("sharkHighscore", String(highscore));
    }
    spawnFood();
  }
}

// --------- CONTROLES ---------
document.addEventListener("keydown", (e) => {
  // Evita que las flechas muevan el scroll
  const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d", "W", "A", "S", "D"];
  if (keys.includes(e.key)) e.preventDefault();

  const cw = container.clientWidth;
  const ch = container.clientHeight;

  if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
    sharkPos.y = clamp(sharkPos.y - step, 0, ch - sharkSize.h);
  }
  if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
    sharkPos.y = clamp(sharkPos.y + step, 0, ch - sharkSize.h);
  }
  if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
    sharkPos.x = clamp(sharkPos.x - step, 0, cw - sharkSize.w);
  }
  if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
    sharkPos.x = clamp(sharkPos.x + step, 0, cw - sharkSize.w);
  }

  renderShark();
  tryEat();
});

// --------- RESETEAR RÉCORD ---------
resetBtn.addEventListener("click", () => {
  localStorage.removeItem("sharkHighscore");
  highscore = 0;
  highscoreEl.textContent = "0";
});

// --------- INICIO ---------
window.addEventListener("load", () => {
  centerShark();  // centra y calcula tamaños
  spawnFood();    // genera la primera comida
});

// Si cambia el tamaño de la ventana, re-centra para evitar posiciones inválidas
window.addEventListener("resize", () => {
  centerShark();
});

// =========================
// 📱 CONTROLES TÁCTILES
// =========================
const btnUp = document.getElementById("up");
const btnDown = document.getElementById("down");
const btnLeft = document.getElementById("left");
const btnRight = document.getElementById("right");

if (btnUp && btnDown && btnLeft && btnRight) {
  const moveShark = (dir) => {
    if (!gameRunning) return;

    const cw = container.clientWidth;
    const ch = container.clientHeight;

    if (dir === "up") sharkPos.y = clamp(sharkPos.y - step, 0, ch - sharkSize.h);
    if (dir === "down") sharkPos.y = clamp(sharkPos.y + step, 0, ch - sharkSize.h);
    // Cambiar orientación del tiburón
    if (dir === "left" || e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
    shark.style.transform = "scaleX(-1)"; // mira a la izquierda
    }
    if (dir === "right" || e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
    shark.style.transform = "scaleX(1)"; // mira a la derecha
    }

    renderShark();
    tryEat();
  };

  btnUp.addEventListener("touchstart", () => moveShark("up"));
  btnDown.addEventListener("touchstart", () => moveShark("down"));
  btnLeft.addEventListener("touchstart", () => moveShark("left"));
  btnRight.addEventListener("touchstart", () => moveShark("right"));
}
