// انتخاب عناصر
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const messageBox = document.getElementById("messageBox");

setTimeout(() => {
    messageBox.classList.add("show"); 
}, 5000);



// آرایه‌ای از فایل‌های صوتی
const musicTracks = [
    './audio/15-Seconds-2020-04-24_-_Arcade_Kid_-_FesliyanStudios.com_-_David_Renda.mp3',
    './audio/15sec-2021-10-19_-_Funny_Bit_-_www.FesliyanStudios.com.mp3',
    './audio/1min-2021-10-19_-_Funny_Bit_-_www.FesliyanStudios.com.mp3',
    './audio/30-seconds-2020-04-24_-_Arcade_Kid_-_FesliyanStudios.com_-_David_Renda.mp3'
];

// انتخاب یک موسیقی به صورت رندوم
const randomMusic = musicTracks[Math.floor(Math.random() * musicTracks.length)];

// ایجاد یک شیء Audio برای پخش موسیقی
const backgroundMusic = new Audio(randomMusic);

// تنظیم حالت تکرار موسیقی
backgroundMusic.loop = true;

// دکمه‌ای برای شروع پخش موسیقی
const playMusicButton = document.createElement('button');
playMusicButton.textContent = 'Play Music';
playMusicButton.style.position = 'absolute';
playMusicButton.style.top = '10px';
playMusicButton.style.right = '10px';
playMusicButton.style.padding = '10px 20px';
playMusicButton.style.fontSize = '16px';
playMusicButton.style.cursor = 'pointer';
playMusicButton.style.backgroundColor = '#431bd6';
playMusicButton.style.color = 'white'
playMusicButton.style.border = '0'



// اضافه کردن دکمه به صفحه
document.body.appendChild(playMusicButton);

// رویداد کلیک برای شروع پخش موسیقی
playMusicButton.addEventListener('click', () => {
    backgroundMusic.play()
        .then(() => {
            console.log('Music started successfully');
            // مخفی کردن دکمه بعد از شروع موسیقی
            playMusicButton.style.display = 'none';
        })
        .catch((error) => {
            console.error('Error starting music:', error);
        });
});



// متغیرها
let playerWidth = canvas.width * 0.07; // بازیکن 7% از عرض صفحه
let playerHeight = canvas.height * 0.12; // بازیکن 12% از ارتفاع صفحه
let playerX = canvas.width / 2 - playerWidth / 2;
let playerY = canvas.height - playerHeight - 20;
let playerSpeed = canvas.width * 0.01; // سرعت بازیکن نسبت به عرض
let playerImage = new Image();
playerImage.src = "./images/vecteezy_ai-generated-pixelation-of-human-or-people-on-transparent_41638536.png";

let fallingObjects = [];
let objectWidth = canvas.width * 0.06; // اشیاء 6% از عرض صفحه
let objectHeight = canvas.height * 0.1; // اشیاء 10% از ارتفاع صفحه
let objectSpeed = canvas.height * 0.005; // سرعت سقوط اشیاء نسبت به ارتفاع

let goLeft = false;
let goRight = false;

let objectImages = [
    "./images/vecteezy_furniture-item-in-cartoon-style_21847815.png",
    "./images/vecteezy_furniture-item-in-cartoon-style_21847839.png",
    "./images/vecteezy_furniture-item-in-cartoon-style_21847852.png",
    "./images/vecteezy_furniture-item-in-cartoon-style_21848049.png"
];

let gameOver = false;
let objectsLoaded = 0;
let totalObjects = objectImages.length;

let spawnInterval = 1000; // مقدار اولیه setInterval
let intervalId; // شناسه setInterval
let timeElapsed = 0; // زمان سپری شده (به میلی‌ثانیه)

// بارگذاری تصاویر اشیاء
let objectImagesLoaded = [];
for (let i = 0; i < objectImages.length; i++) {
    let img = new Image();
    img.src = objectImages[i];
    img.onload = function () {
        objectsLoaded++;
        if (objectsLoaded === totalObjects) {
            startGame();
        }
    };
    objectImagesLoaded.push(img);
}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        goLeft = true;
    } else if (event.key === "ArrowRight") {
        goRight = true;
    }
});

document.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft") {
        goLeft = false;
    } else if (event.key === "ArrowRight") {
        goRight = false;
    }
});

function createFallingObject() {
    const x = Math.random() * (canvas.width - objectWidth);
    const randomImage = objectImagesLoaded[Math.floor(Math.random() * objectImagesLoaded.length)];
    fallingObjects.push({ x: x, y: 0, image: randomImage });
}

function MoveFallingObject() {
    for (let i = 0; i < fallingObjects.length; i++) {
        fallingObjects[i].y += objectSpeed;

        if (
            fallingObjects[i].x < playerX + playerWidth &&
            fallingObjects[i].x + objectWidth > playerX &&
            fallingObjects[i].y < playerY + playerHeight &&
            fallingObjects[i].y + objectHeight > playerY
        ) {
            gameOver = true;
            return;
        }

        if (fallingObjects[i].y > canvas.height) {
            fallingObjects.splice(i, 1);
            i--;
        }
    }
}

function DrawFallingObjects() {
    for (let i = 0; i < fallingObjects.length; i++) {
        ctx.drawImage(fallingObjects[i].image, fallingObjects[i].x, fallingObjects[i].y, objectWidth, objectHeight);
    }
}

function DrawPlayer() {
    ctx.drawImage(playerImage, playerX, playerY, playerWidth, playerHeight);
}

function MovePlayer() {
    if (goLeft && playerX > 0) {
        playerX -= playerSpeed;
    }

    if (goRight && playerX < canvas.width - playerWidth) {
        playerX += playerSpeed;
    }
}

function DrawGameOver() {
    ctx.fillStyle = "red";
    ctx.font = `${canvas.width * 0.05}px Arial`;
    ctx.fillText("Game Over!", canvas.width / 2 - canvas.width * 0.15, canvas.height / 2);
}

function GameLoop() {
    if (gameOver) {
        DrawGameOver();
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    MovePlayer();
    MoveFallingObject();
    DrawPlayer();
    DrawFallingObjects();

    requestAnimationFrame(GameLoop);
}

function startGame() {
    const ChoiseCountObject = prompt("Hard Game With Count 10-900 :");
    GameLoop();
    intervalId = setInterval(() => {
        createFallingObject();
    }, spawnInterval);

    setInterval(() => {
        spawnInterval = Math.max(100, spawnInterval - ChoiseCountObject);
        clearInterval(intervalId);
        intervalId = setInterval(() => {
            createFallingObject();
        }, spawnInterval);
    }, 3 * 60 * 1000);
}

// تغییر ابعاد بازی هنگام تغییر اندازه صفحه‌نمایش
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;


    objectWidth = canvas.width * 0.06;
    objectHeight = canvas.height * 0.1;
    objectSpeed = canvas.height * 0.005;
});
