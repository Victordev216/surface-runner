const game = document.getElementById("game");
const player = document.getElementById("player");
const gameOverText = document.getElementById("gameOver");
const scoreDisplay = document.getElementById("score");

// game state
let playerBottom = 0;
let playerLeft = 50;
let isJumping = false;

// physics
let gravity = 2;
let jumpSpeed = 25;          // higher vertical speed
let velocityX = 0;           // horizontal velocity for jump distance

// dimensions (keep in sync with CSS)
const playerWidth = 40;
const playerHeight = 40;
const obstacleWidth = 40;
const obstacleHeight = 40;

let score = 0;

// Key controls
// allow arrow up or spacebar for jump
document.addEventListener("keydown", function(e) {
  if ((e.key === "ArrowUp" || e.key === " ") && !isJumping) {
    velocityY = jumpSpeed;
    velocityX = 6;                // give the player forward momentum when jumping
    isJumping = true;
  }
  if (e.key === "ArrowLeft") {
    playerLeft -= 10;
    if (playerLeft < 0) playerLeft = 0;
  }
  if (e.key === "ArrowRight") {
    playerLeft += 10;
    if (playerLeft > 800 - playerWidth) playerLeft = 800 - playerWidth;
  }
});

// Velocity for smooth jump
let velocityY = 0;

// Obstacles
function createObstacle() {
  let obstacle = document.createElement("div");
  obstacle.classList.add("obstacle");
  game.appendChild(obstacle);

  let obstacleLeft = 800;
  obstacle.style.left = obstacleLeft + "px";
  obstacle.style.bottom = "0px";

  let moveInterval = setInterval(() => {
    obstacleLeft -= 6;
    obstacle.style.left = obstacleLeft + "px";

    // Collision detection -- use game coordinates instead of DOM rectangles
    // obstacleLeft is measured from left edge of game container
    // playerLeft and playerBottom are already in the same coordinate system
    if (
      obstacleLeft < playerLeft + playerWidth &&
      obstacleLeft + obstacleWidth > playerLeft &&
      playerBottom < obstacleHeight
    ) {
      gameOverText.style.display = "block";
      clearInterval(moveInterval);
      clearTimeout(nextObstacle);
      document.querySelectorAll(".obstacle").forEach(obs => obs.remove());
    }

    if (obstacleLeft < -obstacleWidth) {
      clearInterval(moveInterval);
      obstacle.remove();
      score++;
      scoreDisplay.textContent = "Score: " + score;
    }
  }, 20);

  let nextObstacle = setTimeout(createObstacle, Math.random() * 2000 + 1000);
}

// Game loop for jump & gravity
function gameLoop() {
  // update vertical position
  playerBottom += velocityY;
  velocityY -= gravity;

  // update horizontal position
  playerLeft += velocityX;
  // apply simple friction so the player slows if not actively pushing
  velocityX *= 0.95;

  // keep within bounds
  if (playerLeft < 0) {
    playerLeft = 0;
    velocityX = 0;
  }
  if (playerLeft > 800 - playerWidth) {
    playerLeft = 800 - playerWidth;
    velocityX = 0;
  }

  if (playerBottom <= 0) {
    playerBottom = 0;
    velocityY = 0;
    isJumping = false;
    velocityX = 0; // stop forward motion once on ground
  }

  player.style.bottom = playerBottom + "px";
  player.style.left = playerLeft + "px";

  requestAnimationFrame(gameLoop);
}

// Start
createObstacle();
gameLoop();