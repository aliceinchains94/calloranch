// ---------- Candy's needs ----------
const stats = { hunger: 100, thirst: 100, fun: 100, clean: 100, sleep: 100 };
const phrases = [
  "I AM SO GRATEFUL!",
  "HEHE. THIS IS GREAAT.",
  "I FEEL SO LOVED! THANK YOU! SOOO MUCH!"
];

const cowboy = document.getElementById("cowboy");
const bubble = document.getElementById("bubble");
const fx = document.getElementById("fx");
let bubbleTimer;

function drawBars() {
  for (const name in stats) {
    document.getElementById(name).style.width = stats[name] + "%";
  }
}

function say(text) {
  bubble.textContent = text;
  bubble.classList.add("show");
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => bubble.classList.remove("show"), 2600);
}

// care buttons
document.querySelectorAll("#buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    const stat = btn.dataset.stat;
    stats[stat] = Math.min(100, stats[stat] + 35);
    drawBars();
    say(phrases[Math.floor(Math.random() * phrases.length)]);

    // floating emoji
    const e = document.createElement("div");
    e.className = "float";
    e.textContent = btn.dataset.icon;
    fx.appendChild(e);
    setTimeout(() => e.remove(), 1200);

    // happy hop
    cowboy.classList.remove("happy");
    void cowboy.offsetWidth;
    cowboy.classList.add("happy");
  });
});

// needs slowly go down every second
setInterval(() => {
  for (const name in stats) stats[name] = Math.max(0, stats[name] - 1.2);
  drawBars();
  checkNeglect();
}, 1000);

// ---------- Warning popup (no "don't care" option) ----------
const warning = document.getElementById("warning");
let warnedAt = 0;
function checkNeglect() {
  const low = Object.values(stats).some(v => v < 20);
  if (low && Date.now() - warnedAt > 15000 && warning.classList.contains("hidden")) {
    warning.classList.remove("hidden");
    warnedAt = Date.now();
  }
}
document.getElementById("ok").addEventListener("click", () => {
  warning.classList.add("hidden");
  warnedAt = Date.now();
});

// ---------- Drag & wiggle the head and body ----------
document.querySelectorAll(".piece").forEach(piece => {
  let startX, startY, dragging = false;

  piece.addEventListener("pointerdown", e => {
    dragging = true;
    startX = e.clientX; startY = e.clientY;
    piece.classList.remove("back");
    piece.setPointerCapture(e.pointerId);
  });

  piece.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    piece.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx * 0.3}deg)`;
  });

  function drop() {
    if (!dragging) return;
    dragging = false;
    piece.classList.add("back");      // springy animation
    piece.style.transform = "";       // back to its place
  }
  piece.addEventListener("pointerup", drop);
  piece.addEventListener("pointercancel", drop);
});

// ---------- Black hole ----------
const hole = document.getElementById("hole");
const MAX_CLICKS = 6;
let clicks = 0;

hole.addEventListener("click", () => {
  clicks++;
  if (clicks >= MAX_CLICKS) {
    hole.style.setProperty("--s", 40);       // swallows the whole screen
    document.body.classList.add("swallowed");
  } else {
    hole.style.setProperty("--s", 1 + clicks * 0.7);  // gets bigger
  }
});

document.getElementById("reset").addEventListener("click", () => {
  clicks = 0;
  hole.style.setProperty("--s", 1);
  document.body.classList.remove("swallowed");
});

drawBars();