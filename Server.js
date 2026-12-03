
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

const app = express();
app.use(express.json());

const server = new McpServer({
  name: "Simon Game Maker AI",
  version: "1.0.0"
});

server.tool(
  "create_game",
  "Create a playable HTML game from a description",
  {
    title: z.string(),
    description: z.string()
  },
  async ({ title, description }) => {
    const safeTitle = title.replace(/[<>&"]/g, "");
    const safeDescription = description.replace(/[<>&"]/g, "");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safeTitle}</title>
<style>
body {
  margin: 0;
  background: #10172a;
  color: white;
  font-family: Arial;
  text-align: center;
}
h1 { color: #35d5ff; }
button {
  padding: 14px 25px;
  border: 0;
  border-radius: 12px;
  background: #35d5ff;
  font-size: 18px;
}
canvas {
  background: #202c45;
  max-width: 95%;
  border: 2px solid #35d5ff;
}
</style>
</head>
<body>
<h1>${safeTitle}</h1>
<p>${safeDescription}</p>
<canvas id="game" width="600" height="400"></canvas>
<p><button onclick="startGame()">Start Game</button></p>
<script>
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
let x = 280, y = 180, running = false;

function startGame() {
  running = true;
  draw();
}

function draw() {
  if (!running) return;
  ctx.clearRect(0, 0, 600, 400);
  ctx.fillStyle = "#35d5ff";
  ctx.fillRect(x, y, 35, 35);
  requestAnimationFrame(draw);
}

document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") x += 10;
  if (e.key === "ArrowLeft") x -= 10;
  if (e.key === "ArrowUp") y -= 10;
  if (e.key === "ArrowDown") y += 10;
  x = Math.max(0, Math.min(565, x));
  y = Math.max(0, Math.min(365, y));
});
</script>
</body>
</html>`;

    return {
      content: [
        { type: "text", text: html }
      ]
    };
  }
);

app.post("/mcp", async (req, res) => {
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined
  });

  res.on("close", () => transport.close());

  await server.connect(transport);
  await transport.handleRequest(req, res, req.body);
});

app.get("/", (req, res) => {
  res.send("Simon Game Maker AI is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Simon Game Maker AI started on port " + PORT);
});
