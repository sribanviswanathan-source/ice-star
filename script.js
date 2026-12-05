let score = 0;
let jumping = false;
let playing = false;
let gameOver = false;
let obstacleX = 600;
let speed = 5;
let timer;

const player = document.getElementById(“player”);
const obstacle = document.getElementById(“obstacle”);
const scoreText = document.getElementById(“score”);
const message = document.getElementById(“message”);

function jump() {
if (gameOver) return;

if (!playing) {
    playing = true;
    message.innerText = "Keep Running!";
    timer = setInterval(updateGame, 30);
}
if (jumping) return;
jumping = true;
player.style.bottom = "120px";
setTimeout(() => {
    player.style.bottom = "20px";
    jumping = false;
}, 500);

}

function updateGame() {
obstacleX -= speed;

if (obstacleX < -40) {
    obstacleX = 600;
    score++;
    speed += 0.2;
    scoreText.innerText = "Score: " + score;
}
obstacle.style.left = obstacleX + "px";
if (obstacleX < 100 && obstacleX > 30 && !jumping) {
    endGame();
}

}

function endGame() {
clearInterval(timer);
gameOver = true;
playing = false;
message.innerText = “GAME OVER! Score: “ + score;
}

function restart() {
clearInterval(timer);

score = 0;
speed = 5;
obstacleX = 600;
jumping = false;
playing = false;
gameOver = false;
player.style.bottom = "20px";
obstacle.style.left = "-40px";
scoreText.innerText = "Score: 0";
message.innerText = "Press JUMP to play!";

}

document.addEventListener(“keydown”, function(event) {
if (event.code === “Space” || event.code === “ArrowUp”) {
event.preventDefault();
jump();
}
});
