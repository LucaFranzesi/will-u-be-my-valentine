const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const btnGroup = document.getElementById("btnGroup");
const image = document.getElementById("mainImage");
const title = document.getElementById("title");

let yesScale = 1;
let noScale = 1;
let noClickCount = 0;
let noHasEscaped = false;
const NO_CLICKS_TO_DISAPPEAR = 10;

function getMaxYesScale() {
    const yesRect = yesBtn.getBoundingClientRect();
    const yesOriginalHeight = yesRect.height / yesScale;
    const yesOriginalWidth = yesRect.width / yesScale;
    const spaceBelow = window.innerHeight - yesRect.top;
    const centerX = yesRect.left + yesRect.width / 2;
    const spaceHorizontal = Math.min(centerX, window.innerWidth - centerX) * 2;
    const maxScaleV = spaceBelow / yesOriginalHeight;
    const maxScaleH = spaceHorizontal / yesOriginalWidth;
    return Math.max(1, Math.min(maxScaleV, maxScaleH) * 0.9);
}

function getRandomPosition(element) {
    const elRect = element.getBoundingClientRect();
    const imgRect = image.getBoundingClientRect();
    const yesRect = yesBtn.getBoundingClientRect();
    const padding = 10;
    const maxX = window.innerWidth - elRect.width - padding;
    const maxY = window.innerHeight - elRect.height - padding;
    let x, y, overlapImg, overlapYes;
    let attempts = 0;

    do {
        x = padding + Math.random() * (maxX - padding);
        y = padding + Math.random() * (maxY - padding);
        overlapImg =
            x < imgRect.right + 10 && x + elRect.width > imgRect.left - 10 &&
            y < imgRect.bottom + 10 && y + elRect.height > imgRect.top - 10;
        overlapYes =
            x < yesRect.right + 10 && x + elRect.width > yesRect.left - 10 &&
            y < yesRect.bottom + 10 && y + elRect.height > yesRect.top - 10;
        attempts++;
    } while ((overlapImg || overlapYes) && attempts < 50);

    return { x, y };
}

function escapeNoButton() {
    if (noHasEscaped) return;
    noHasEscaped = true;
    noBtn.classList.add("escaped");
    moveNoButton();
}

function moveNoButton() {
    const pos = getRandomPosition(noBtn);
    noBtn.style.left = pos.x + "px";
    noBtn.style.top = pos.y + "px";
    noBtn.style.transform = `scale(${noScale})`;
}

function handleNo() {
    noClickCount++;

    if (noClickCount === 1) escapeNoButton();

    if (noClickCount >= NO_CLICKS_TO_DISAPPEAR) {
        noBtn.classList.add("hidden");
        setTimeout(() => { noBtn.style.display = "none"; }, 500);
        return;
    }

    noScale *= 0.85;
    noBtn.style.opacity = `${1 - (noClickCount / NO_CLICKS_TO_DISAPPEAR) * 0.5}`;

    const maxScale = getMaxYesScale();
    if (yesScale < maxScale) {
        yesScale = Math.min(yesScale * 1.3, maxScale);
    }
    yesBtn.style.transform = `scale(${yesScale})`;

    moveNoButton();
}

noBtn.addEventListener("mouseover", () => {
    escapeNoButton();
    moveNoButton();
});

noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    handleNo();
}, { passive: false });

noBtn.addEventListener("click", (e) => {
    if (e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return;
    handleNo();
});

yesBtn.addEventListener("click", () => {
    title.textContent = "Ehehehe I knew it. Love ya ❤️";
    image.src = "images/happy-raccoon.png";

    btnGroup.style.transition = "opacity 0.5s ease";
    btnGroup.style.opacity = "0";
    setTimeout(() => { btnGroup.style.display = "none"; }, 500);

    if (noHasEscaped) {
        noBtn.style.transition = "opacity 0.5s ease";
        noBtn.style.opacity = "0";
        setTimeout(() => { noBtn.style.display = "none"; }, 500);
    }
});