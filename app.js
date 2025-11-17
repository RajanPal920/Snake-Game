const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startModal = document.querySelector(".start-game");
const restartButton = document.querySelector(".btn-restart");
const overModal = document.querySelector(".game-over");

const highScoreElem = document.querySelector("#high-score");
const ScoreElem = document.querySelector("#score");
const timeElem = document.querySelector("#time");

const blockHeight = 30;
const blockWidth = 30;

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

highScoreElem.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
let timerIntervalId = null;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

const blocks = [];
let snake = [{ x: 7, y: 7 }];

let direction = "down";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    modal.style.display = "flex";
    startModal.style.display = "none";
    overModal.style.display = "flex";
    clearInterval(intervalId);
    return;
  }

  //  FOOD CONSUME
  if (head.x == food.x && head.y == food.y) {
    const oldFood = blocks[`${food.x}-${food.y}`];

    oldFood.classList.remove("food");
    oldFood.style.clipPath = "none";
    oldFood.style.backgroundColor = "";
    oldFood.style.background = "";

    // move food to new pos
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };

    const newFood = blocks[`${food.x}-${food.y}`];
    newFood.classList.add("food");

    // ⭐ Random clip-path shapes only when new food appears
    const foodShapes = [
      "circle(50% at 50% 50%)",
      "ellipse(40% 60% at 50% 50%)",
      "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
      "polygon(0 0, 100% 0, 80% 80%, 20% 80%)",
      "polygon(50% 0%, 90% 30%, 70% 100%, 30% 100%, 10% 30%)",
      "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
      "polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)",
      "polygon(0% 0%, 0% 100%, 25% 100%, 25% 25%, 75% 25%, 75% 75%, 25% 75%, 25% 100%, 100% 100%, 100% 0%)",
      "polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%)",
      "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
      "polygon(58% 0, 61% 35%, 100% 1%, 100% 55%, 100% 100%, 51% 100%, 0 100%, 0 55%, 0 0, 39% 35%)",
    ];
    const foodColors = [
      "#FF5733", // red-orange
      "#33FF57", // green
      "#3357FF", // blue
      "#FF33A8", // pink
      "#FFA533", // orange-yellow
      "#33FFF6", // aqua
      "#8E44AD", // purple
      "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)", // soft pink gradient
      "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)", // light blue gradient
      "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", // warm sunset gradient
      "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)",
    ];

    newFood.style.clipPath =
      foodShapes[Math.floor(Math.random() * foodShapes.length)];

    newFood.style.backgroundColor =
      foodColors[Math.floor(Math.random() * foodColors.length)];

    // grow snake
    snake.unshift(head);

    // score logic
    score += 5;
    ScoreElem.innerHTML = score;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
  }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    direction = "up";
  } else if (event.key === "ArrowRight") {
    direction = "right";
  } else if (event.key === "ArrowLeft") {
    direction = "left";
  } else if (event.key === "ArrowDown") {
    direction = "down";
  }
});

startButton.addEventListener("click", function () {
  modal.style.display = "none";
  intervalId = setInterval(() => {
    render();
  }, 190);
  timerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);
    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}-${sec}`;
    timeElem.innerHTML = time;
  }, 1000);
});

restartButton.addEventListener("click", restartGame);

function restartGame() {
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  score = 0;
  time = `00-00`;

  ScoreElem.innerText = score;
  timeElem.innerText = time;
  highScoreElem.innerText = highScore;

  modal.style.display = "none";
  direction = "down";
  snake = [{ x: 1, y: 3 }];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  intervalId = setInterval(() => {
    render();
  }, 190);
}
