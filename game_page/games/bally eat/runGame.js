const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');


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

// تنظیم ابعاد کانواس


// انتخاب باکس پیام
const messageBox = document.getElementById("messageBox");

// نمایش باکس بعد از 5 ثانیه
setTimeout(() => {
    messageBox.classList.add("show"); // اضافه کردن کلاس برای انیمیشن
}, 5000);


canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const playerImage = new Image();
playerImage.src = './images/your ball.PNG';

const player = {
    x: 100,
    y: canvas.height - 200,
    radius: 25, // شعاع توپ بازیکن
    speed: 5,
    dx: 0,
    dy: 0
};

let score = 0; // امتیاز
let gameOver = false; // وضعیت بازی
let balls = []; // آرایه توپ‌های دشمن
let obstacles = generateRandomObstacles(); // موانع رندوم

// تابع برای تولید موانع رندوم
function generateRandomObstacles() {
    const obstacleCount = 10;
    const obstacles = [];
    for (let i = 0; i < obstacleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * (canvas.height - 50);
        const width = 100;
        const height = 20;
        obstacles.push({ x, y, width, height });
    }
    return obstacles;
}

// تابع برای رسم توپ بازیکن
function drawPlayer() {
    ctx.drawImage(playerImage, player.x - player.radius, player.y - player.radius, player.radius * 2, player.radius * 2);
}

// تابع برای حرکت بازیکن
function movePlayer() {
    player.x += player.dx;
    player.y += player.dy;

    // جلوگیری از خارج شدن بازیکن از صفحه
    if (player.x - player.radius < 0) player.x = player.radius;
    if (player.x + player.radius > canvas.width) player.x = canvas.width - player.radius;
    if (player.y - player.radius < 0) player.y = player.radius;
    if (player.y + player.radius > canvas.height) player.y = canvas.height - player.radius;
}

// تابع برای حرکت توپ‌های دشمن
function generateEnemyBalls() {
    if (balls.length < 20) { // تولید توپ‌های دشمن تا 20 عدد
        const radius = 15;
        const x = Math.random() * canvas.width;
        const y = -radius;
        balls.push({ x, y, radius, dy: 2, color: getRandomColor() });
    }
}

// تابع برای حرکت توپ‌های دشمن
function moveBalls() {
    for (let i = 0; i < balls.length; i++) {
        let ball = balls[i];
        ball.y += ball.dy;

        // بررسی برخورد توپ دشمن با موانع
        for (let j = 0; j < obstacles.length; j++) {
            let obstacle = obstacles[j];
            if (
                ball.x + ball.radius > obstacle.x &&
                ball.x - ball.radius < obstacle.x + obstacle.width &&
                ball.y + ball.radius > obstacle.y &&
                ball.y - ball.radius < obstacle.y + obstacle.height
            ) {
                // در صورت برخورد توپ را متوقف کنید یا جهت آن را تغییر دهید
                ball.dy = -ball.dy; // تغییر جهت عمودی
                ball.y = obstacle.y - ball.radius; // توپ را بالای مانع قرار دهید
            }
        }

        // حذف توپ‌های دشمن که از صفحه خارج شده‌اند
        if (ball.y > canvas.height) {
            balls.splice(i, 1);
            i--;
        }

        // بررسی برخورد توپ بازیکن با توپ‌های دشمن
        if (
            Math.sqrt(Math.pow(ball.x - player.x, 2) + Math.pow(ball.y - player.y, 2)) <
            ball.radius + player.radius
        ) {
            balls.splice(i, 1); // توپ دشمن حذف می‌شود
            score++; // امتیاز افزایش می‌یابد

            // اگر امتیاز به 50 برسد
            if (score === 21) {
                alert('Good Luck :)');
                resetGame();
            }

            i--;
        }
    }
}
// تابع برای رسم توپ‌های دشمن
function drawBalls() {
    for (let i = 0; i < balls.length; i++) {
        let ball = balls[i];
        ctx.fillStyle = ball.color; // رنگ رندوم توپ‌های دشمن
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}

// تابع برای رسم موانع
function drawObstacles() {
    for (let i = 0; i < obstacles.length; i++) {
        let obstacle = obstacles[i];
        
        // رنگ داخلی موانع
        ctx.fillStyle = 'blue';
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        
        // استایل مرز موانع
        ctx.strokeStyle = 'skyblue'; // رنگ مرز
        ctx.lineWidth = 2;         // ضخامت مرز
        ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    }
}


// تابع برای بررسی برخورد توپ با موانع
function checkCollisionWithObstacles() {
    for (let i = 0; i < obstacles.length; i++) {
        let obstacle = obstacles[i];

        // بررسی برخورد توپ بازیکن با مانع
        if (player.x + player.radius > obstacle.x &&
            player.x - player.radius < obstacle.x + obstacle.width &&
            player.y + player.radius > obstacle.y &&
            player.y - player.radius < obstacle.y + obstacle.height) {
                
            gameOver = true;  // بازی تمام می‌شود
            alert('Oh No!!!');  // پیغام باخت
            break;
        }
    }
}

// تابع برای به روز رسانی وضعیت بازی
function update() {
    if (gameOver) {
        setTimeout(() => location.reload(), 500); // رفرش صفحه بعد از 500 میلی‌ثانیه
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);  // صفحه را پاک کن
    movePlayer();
    generateEnemyBalls();
    moveBalls();
    drawPlayer();
    drawBalls();

    // نمایش امتیاز
    ctx.font = '20px Arial';
    ctx.fillStyle = 'white';
    ctx.fillText('Score:' + score, 10, 30);
    ctx.fillText('You Need 20 Score', 10, 60);


    // رسم موانع
    drawObstacles();

    // بررسی برخورد توپ با موانع سبز
    checkCollisionWithObstacles();

    requestAnimationFrame(update);
}

// تابع برای مدیریت ورودی‌های کیبورد
function handleKeyDown(e) {
    if (e.key === 'ArrowRight') player.dx = player.speed;
    if (e.key === 'ArrowLeft') player.dx = -player.speed;
    if (e.key === 'ArrowUp') player.dy = -player.speed;
    if (e.key === 'ArrowDown') player.dy = player.speed;
}

function handleKeyUp(e) {
    if (['ArrowRight', 'ArrowLeft'].includes(e.key)) player.dx = 0;
    if (['ArrowUp', 'ArrowDown'].includes(e.key)) player.dy = 0;
}

document.addEventListener('keydown', handleKeyDown);
document.addEventListener('keyup', handleKeyUp);

// تابع برای ریست کردن بازی
function resetGame() {
    obstacles = generateRandomObstacles();  // تولید موانع رندوم
    balls = [];  // پاک کردن توپ‌های دشمن
    score = 0;  // بازنشانی امتیاز
    gameOver = false;  // تنظیم وضعیت بازی
    player.x = 100; // بازنشانی موقعیت بازیکن
    player.y = canvas.height - 200; // بازنشانی موقعیت بازیکن
    player.dx = 0; // تنظیم مجدد حرکت
    player.dy = 0; // تنظیم مجدد حرکت
}

// تابع برای تولید رنگ رندوم
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// شروع بازی
update();
