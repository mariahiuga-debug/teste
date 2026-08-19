const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const livesElement = document.getElementById("lives");
const gameOverScreen = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

let score = 0;
let lives = 3;
let gameRunning = true;

const player = {
    x: 225,
    y: 530,
    width: 50,
    height: 50,
    speed: 7
};

let enemies = [];
let keys = {};

document.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});

function drawPlayer() {
    ctx.fillStyle = "#00eaff";
    ctx.shadowColor = "#00eaff";
    ctx.shadowBlur = 20;

    ctx.beginPath();
    ctx.moveTo(player.x + player.width / 2, player.y);
    ctx.lineTo(player.x, player.y + player.height);
    ctx.lineTo(player.x + player.width, player.y + player.height);
    ctx.closePath();

    ctx.fill();

    ctx.shadowBlur = 0;
}

function createEnemy() {
    const size = Math.floor(Math.random() * 25) + 25;

    enemies.push({
        x: Math.random() * (canvas.width - size),
        y: -size,
        width: size,
        height: size,
        speed: Math.random() * 3 + 2
    });
}

function drawEnemy(enemy) {
    ctx.fillStyle = "#ff0055";
    ctx.shadowColor = "#ff0055";
    ctx.shadowBlur = 15;

    ctx.fillRect(
        enemy.x,
        enemy.y,
        enemy.width,
        enemy.height
    );

    ctx.shadowBlur = 0;
}

function collision(player, enemy) {
    return (
        player.x < enemy.x + enemy.width &&
        player.x + player.width > enemy.x &&
        player.y < enemy.y + enemy.height &&
        player.y + player.height > enemy.y
    );
}

function updatePlayer() {
    if (keys["arrowleft"] || keys["a"]) {
        player.x -= player.speed;
    }

    if (keys["arrowright"] || keys["d"]) {
        player.x += player.speed;
    }

    if (player.x < 0) {
        player.x = 0;
    }

    if (player.x + player.width > canvas.width) {
        player.x = canvas.width - player.width;
    }
}

function updateEnemies() {
    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];

        enemy.y += enemy.speed;

        if (collision(player, enemy)) {
            enemies.splice(i, 1);

            lives--;
            livesElement.textContent = lives;

            if (lives <= 0) {
                endGame();
            }

            continue;
        }

        if (enemy.y > canvas.height) {
            enemies.splice(i, 1);

            score++;
            scoreElement.textContent = score;
        }
    }
}

function drawBackground() {
    ctx.fillStyle = "#050510";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Estrelas
    for (let i = 0; i < 40; i++) {
        const x = (i * 97) % canvas.width;
        const y = (i * 53 + score * 2) % canvas.height;

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x, y, 2, 2);
    }
}

function gameLoop() {
    if (!gameRunning) {
        return;
    }

    drawBackground();

    updatePlayer();
    updateEnemies();

    drawPlayer();

    enemies.forEach(drawEnemy);

    requestAnimationFrame(gameLoop);
}

function endGame() {
    gameRunning = false;

    finalScore.textContent = score;
    gameOverScreen.style.display = "block";
}

function restartGame() {
    score = 0;
    lives = 3;

    scoreElement.textContent = score;
    livesElement.textContent = lives;

    enemies = [];

    player.x = 225;

    gameOverScreen.style.display = "none";

    gameRunning = true;

    gameLoop();
}

// Cria inimigos regularmente
setInterval(() => {
    if (gameRunning) {
        createEnemy();
    }
}, 700);

// Começa o jogo
gameLoop();
