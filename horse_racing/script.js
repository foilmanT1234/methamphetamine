const canvas = document.getElementById('raceCanvas');
const ctx = canvas.getContext('2d');

const horseImage = new Image();
horseImage.src = 'horse.png';

const horseWidth = 100;
const horseHeight = 50;

let horseX = 0;
let horseY = canvas.height / 2 - horseHeight / 2;

function drawHorse() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(horseImage, horseX, horseY, horseWidth, horseHeight);
}

function updateHorsePosition() {
    horseX += 5; // Move the horse to the right
    if (horseX > canvas.width) {
        horseX = -horseWidth; // Reset position when it goes off screen
    }
}

function gameLoop() {
    updateHorsePosition();
    drawHorse();
    requestAnimationFrame(gameLoop);
}

horseImage.onload = function() {
    gameLoop();
};