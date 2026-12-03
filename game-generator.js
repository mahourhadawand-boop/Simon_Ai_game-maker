
export function generateGame(title, description) {
  const safe = (text) =>
    String(text).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const gameTitle = safe(title);
  const gameDescription = safe(description);

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${gameTitle}</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #10172a;
  color: white;
  font-family: Arial, sans-serif;
  text-align: center;
}

header {
  padding: 20px;
  background: #192642;
}

h1 {
  color: #35d5ff;
}

#game {
  display: block;
  width: 95%;
  max-width: 700px;
  margin: 20px auto;
  background: #202c45;
  border: 2px solid #35d5ff;
  border-radius: 12px;
}

button {
  background: #35d5ff;
  color: #10172a;
  border: none;
  border-radius: 10px;
  padding: 13px 22px;
  margin: 5px;
  font-size: 17px;
  cursor: pointer;
}

.controls {
  margin: 15px;
}

</style>
</head>

<body>

<header>
<h1>${gameTitle}</h1>
<p>${gameDescription}</p>
</header>

<canvas id="game" width="600" height="400"></canvas>

<div>
<button onclick="startGame()">شروع بازی</button>
<button onclick="resetGame()">شروع مجدد</button>
</div>

<div class="controls">
<button onclick="move(0,-15)">⬆️</button>
<br>
<button onclick="move(-15,0)">⬅️</button>
<button onclick="move(15,0)">➡️</button>
<br>
<button onclick="move(0,15)">⬇️</button>
</div>

<script>
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let player = { x: 280, y: 180, size: 35 };
let running = false;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#35d5ff";
  ctx.fillRect(
    player.x,
    player.y,
    player.size,
    player.size
  );
}

function startGame() {
  running = true;
  draw();
}

function resetGame() {
  player.x = 280;
  player.y = 180;
  running = false;
  draw();
}

function move(dx, dy) {
  if (!running) return;

  player.x = Math.max(
    0,
    Math.min(canvas.width - player.size, player.x + dx)
  );

  player.y = Math.max(
    0,
    Math.min(canvas.height - player.size, player.y + dy)
  );

  draw();
}

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") move(0, -15);
  if (event.key === "ArrowDown") move(0, 15);
  if (event.key === "ArrowLeft") move(-15, 0);
  if (event.key === "ArrowRight") move(15, 0);
});

draw();
</script>

</body>
</html>`;
}
