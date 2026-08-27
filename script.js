// === Musik Control ===
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

function toggleMusic() {
    if (!isPlaying) {
        bgMusic.play().catch(() => {});
        musicToggle.innerHTML = '🔊';
        musicToggle.classList.add('playing');
        isPlaying = true;
    } else {
        bgMusic.pause();
        musicToggle.innerHTML = '🔇';
        musicToggle.classList.remove('playing');
        isPlaying = false;
    }
}
musicToggle.addEventListener('click', toggleMusic);

// === PIN Configuration ===
let pin = "";
const correctPin = "240726";

// Update dot indicator
function updateDots() {
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index < pin.length);
    });
}

// Clear PIN
function clearPin() {
    pin = "";
    updateDots();
}

// Check PIN
function checkPin() {
    if (pin === correctPin) {
        nextPage("pinPage", "openingPage");
        pin = "";
        updateDots();
        // Auto play music after correct PIN
        if (!isPlaying) toggleMusic();
    } else {
        alert("PIN salah 😝🤍");
        clearPin();
    }
}

// Number buttons
document.querySelectorAll('.key[data-num]').forEach(btn => {
    btn.addEventListener('click', () => {
        if (pin.length >= 6) return;
        pin += btn.dataset.num;
        updateDots();
    });
});

document.getElementById('clearBtn').addEventListener('click', clearPin);
document.getElementById('enterBtn').addEventListener('click', checkPin);

// === Page Transition ===
function nextPage(current, next) {
    document.getElementById(current).classList.remove("active");
    setTimeout(() => {
        document.getElementById(next).classList.add("active");
    }, 50);
}

// Next page buttons
document.querySelectorAll('.btn[data-next]').forEach(btn => {
    btn.addEventListener('click', () => {
        const currentPage = btn.closest('.page');
        nextPage(currentPage.id, btn.dataset.next);
    });
});

// === Popup Control ===
function showPopup() {
    document.getElementById("popup").classList.add("show");
}
function closePopup() {
    document.getElementById("popup").classList.remove("show");
}
document.getElementById('surpriseBtn').addEventListener('click', showPopup);
document.getElementById('closePopupBtn').addEventListener('click', closePopup);

// === Floating Hearts Animation ===
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    const hearts = ["🤍", "♡", "💕", "♥", "✨", "💗", "💖"];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}
setInterval(createHeart, 600);
