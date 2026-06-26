const startBtn = document.getElementById("startBtn");
const startScreen = document.getElementById("startScreen");
const puzzle = document.querySelector(".puzzle-container");
const title = document.getElementById("title");
const message = document.querySelector(".message");
const music = document.getElementById("music");

let dragged = null;
let pieces = [];

const size = 3;
const tileSize = 120;

// 🧩 correct image slicing
function getPosition(i) {
    const x = i % size;
    const y = Math.floor(i / size);
    return `-${x * tileSize}px -${y * tileSize}px`;
}

// 🎬 START GAME
startBtn.addEventListener("click", () => {
    startScreen.style.display = "none";
    puzzle.style.display = "grid";
    title.style.display = "block";

    music.play().catch(() => {});

    createPuzzle();
    shuffle();

    setInterval(spawnHeart, 600);
    floatingText();
});

// 🧩 CREATE PUZZLE
function createPuzzle() {
    puzzle.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const div = document.createElement("div");
        div.classList.add("piece");
        div.dataset.index = i;

        div.style.backgroundPosition = getPosition(i);

        div.setAttribute("draggable", true);

        div.addEventListener("dragstart", () => {
            dragged = div;
        });

        div.addEventListener("dragend", () => {
            dragged = null;
            checkWin();
        });

        puzzle.appendChild(div);
    }

    pieces = Array.from(document.querySelectorAll(".piece"));
}

// 🔀 SHUFFLE
function shuffle() {
    pieces.sort(() => Math.random() - 0.5);
    pieces.forEach(p => puzzle.appendChild(p));
}

// 🧲 SWAP FIX
puzzle.addEventListener("dragover", e => e.preventDefault());

puzzle.addEventListener("drop", e => {
    const target = e.target.closest(".piece");
    if (!target || !dragged || target === dragged) return;

    let i1 = pieces.indexOf(dragged);
    let i2 = pieces.indexOf(target);

    [pieces[i1], pieces[i2]] = [pieces[i2], pieces[i1]];

    pieces.forEach(p => puzzle.appendChild(p));
});

// 💝 BIG MESSAGE (UPGRADED)
function checkWin() {
    const win = pieces.every((p, i) => Number(p.dataset.index) === i);

    if (win) {
        message.innerHTML =
        "You solved my heart too ❤️<br><br>" +
        "I love you so much. You are honestly the best thing that has ever happened to me, and I can’t imagine my life without you anymore. " +
        "Every moment with you means everything to me, even the small ones. You make my days better just by being you, and I hope you always know how much I appreciate you.<br><br>" +
        "I promise I’m never going to leave your side. I’m here for you through everything — the good, the bad, and everything in between. " +
        "No matter what happens, my feelings for you aren’t going anywhere.<br><br>" +
        "I love you so much baby 💕";
    }
}

// ❤️ HEARTS
function spawnHeart() {
    const h = document.createElement("div");
    h.classList.add("heart");
    h.innerHTML = "❤️";

    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = (10 + Math.random() * 20) + "px";

    document.body.appendChild(h);

    setTimeout(() => h.remove(), 5000);
}

// 💬 FLOATING TEXT
function floatingText() {
    const t = document.createElement("div");
    t.classList.add("float-text");
    t.innerHTML = "do this quick ❤️";

    document.body.appendChild(t);
}