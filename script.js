const positions = [
    { x: 400, y: 260 },
    { x: 380, y: 260 },
    { x: 360, y: 260 },
    { x: 340, y: 260 },
];

const obstacles = [
    { x: 200, y: 200 },
    { x: 220, y: 200 },
    { x: 240, y: 200 }
];

let food;
let container;
let score = 0
async function loaded() {
    container = document.getElementById("container");
    food = spawnFood(container);
    drawObstacles(container);
    positions.forEach((position, index) => {
        const div = document.createElement("div");
        div.id = "snake" + index;
        div.classList.add("snake");
        div.style.left = position.x + "px";
        div.style.top = position.y + "px";
        container.appendChild(div);
    });
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    const size = 20;
    const head = positions[0];
    document.addEventListener('keydown', function (event) {
        keyClicked(event);
    })
    const movement = setInterval(() => {
        if (currentDirection === "Up") {
            updatePositions()
            positions[0].y -= speed;
            detectCollision(container)
            if (detectSelfCollision()) {
                console.log("Game Over");
                clearInterval(movement);
                explode()
            }
            if (detectObstacleCollision()) {
                console.log("Game Over - obstacle !");
                clearInterval(movement);
                explode()
            }
        } else if (currentDirection === "Down") {
            updatePositions()
            positions[0].y += speed;
            detectCollision(container)
            if (detectSelfCollision()) {
                console.log("Game Over");
                clearInterval(movement);
                explode()
            }
            if (detectObstacleCollision()) {
                console.log("Game Over - obstacle !");
                clearInterval(movement);
                explode()
            }
        } else if (currentDirection === "Right") {
            updatePositions()
            positions[0].x += speed;
            detectCollision(container)
            if (detectSelfCollision()) {
                console.log("Game Over");
                clearInterval(movement);
                explode()
            }
            if (detectObstacleCollision()) {
                console.log("Game Over - obstacle !");
                clearInterval(movement);
                explode()
            }
        } else if (currentDirection === "Left") {
            updatePositions()
            positions[0].x -= speed;
            detectCollision(container)
            if (detectSelfCollision()) {
                console.log("Game Over");
                clearInterval(movement);
                explode()
            }
            if (detectObstacleCollision()) {
                console.log("Game Over - obstacle !");
                clearInterval(movement);
                explode()
            }
        }
        reDraw();
        if (
            head.x < 0 ||
            head.y < 0 ||
            head.x + size > containerWidth ||
            head.y + size > containerHeight
        ) {
            console.log("Le snake est sorti !");
            clearInterval(movement)
            explode()
        }
    }, 100)
}
window.addEventListener("load", loaded)

const speed = 20;
let x = 400;
let y = 260;
let currentDirection = "Right"

function keyClicked(event) {
    if (event.key === "ArrowUp") {
        if (currentDirection !== "Down") {
            console.log("Up");
            currentDirection = "Up"
        }
    } else if (event.key === "ArrowDown") {
        if (currentDirection !== "Up") {
            console.log("Down");
            currentDirection = "Down"
        }
    } else if (event.key === "ArrowRight") {
        if (currentDirection !== "Left") {
            console.log("Right");
            currentDirection = "Right"
        }
    } else if (event.key === "ArrowLeft") {
        if (currentDirection !== "Right") {
            console.log("Left");
            currentDirection = "Left"
        }
    }
}

function reDraw() {
    positions.forEach((position, index) => {
        var div = document.getElementById("snake" + index)
        div.style.left = position.x + "px";
        div.style.top = position.y + "px";
    });
}
function updatePositions() {
    for (let i = positions.length - 1; i > 0; i--) {
        positions[i] = { ...positions[i - 1] };
    }
}

function spawnFood(container) {
    const food = document.createElement("div");
    food.classList.add("food");
    const maxX = container.clientWidth - 20;
    const maxY = container.clientHeight - 20;
    const gridSize = 20;
    const x = Math.floor(Math.random() * (container.clientWidth / gridSize)) * gridSize;
    const y = Math.floor(Math.random() * (container.clientHeight / gridSize)) * gridSize;
    food.style.left = x + "px";
    food.style.top = y + "px";
    container.appendChild(food);
    return food;
}

function detectCollision(container) {
    if (positions[0].x + "px" === food.style.left && positions[0].y + "px" === food.style.top) {
        food.remove();
        food = spawnFood(container)
        growSnake();
    }
}

function growSnake() {
    const last = positions[positions.length - 1];
    positions.push({
        x: last.x,
        y: last.y
    });
    const div = document.createElement("div");
    div.id = "snake" + (positions.length - 1);
    div.classList.add("snake");
    container.appendChild(div);
    score = score + 1
    document.getElementById("score").innerText = "score: " + score
}

function detectSelfCollision() {
    const head = positions[0];
    for (let i = 1; i < positions.length; i++) {
        if (
            head.x === positions[i].x &&
            head.y === positions[i].y
        ) {
            return true;
        }
    }
    return false;
}

function drawObstacles(container) {
    obstacles.forEach((obs, index) => {
        const div = document.createElement("div");
        div.id = "obstacle" + index;
        div.classList.add("obstacle");
        div.style.left = obs.x + "px";
        div.style.top = obs.y + "px";
        container.appendChild(div);
    });
}

function detectObstacleCollision() {
    const head = positions[0];
    for (let obs of obstacles) {
        if (head.x === obs.x && head.y === obs.y) {
            return true;
        }
    }
    return false;
}

function explode() {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        particle.style.left = positions[0].x + "px";
        particle.style.top = positions[0].y + "px";
        const angle = Math.random() * 360;
        const distance = 30 + Math.random() * 70;
        particle.style.setProperty("--dx", Math.cos(angle * Math.PI / 180) * distance + "px");
        particle.style.setProperty("--dy", Math.sin(angle * Math.PI / 180) * distance + "px");
        container.appendChild(particle);
        setTimeout(() => particle.remove(), 700);
    }
}