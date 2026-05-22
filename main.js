const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreEl = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

const box = 20;
const gridSize = 20;

let snake = [];
let food = {};
let score = 0;
let direction = "RIGHT";
let game;

function initGame() {
  snake = [{ x: 200, y: 200 }];
  score = 0;
  direction = "RIGHT";

  scoreEl.textContent = "Score: " + score;

  food = generateFood();

  if (game) clearInterval(game);
  game = setInterval(update, 120);
}

function generateFood() {
  return {
    x: Math.floor(Math.random() * gridSize) * box,
    y: Math.floor(Math.random() * gridSize) * box
  };
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
});

function update() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // draw food
  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  // current head
  let head = { ...snake[0] };

  if (direction === "UP") head.y -= box;
  if (direction === "DOWN") head.y += box;
  if (direction === "LEFT") head.x -= box;
  if (direction === "RIGHT") head.x += box;

  // collision with wall
  if (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvas.width ||
    head.y >= canvas.height ||
    checkSelfCollision(head)
  ) {
    clearInterval(game);
    alert("Game Over! Score: " + score);
    return;
  }

  // check food
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = "Score: " + score;
    food = generateFood();
    // DO NOT remove tail → snake grows
  } else {
    snake.pop(); // normal movement
  }

  snake.unshift(head);

  drawSnake();
}

function drawSnake() {
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }
}

function checkSelfCollision(head) {
  return snake.some(part => part.x === head.x && part.y === head.y);
}

startBtn.addEventListener("click", initGame);