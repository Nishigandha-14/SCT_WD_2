let startTime = 0;
let elapsed = 0;
let timer = null;

function format(time) {
  const ms = time % 1000;
  const s = Math.floor(time / 1000) % 60;
  const m = Math.floor(time / 60000) % 60;
  const h = Math.floor(time / 3600000);

  return (
    String(h).padStart(2, "0") + ":" +
    String(m).padStart(2, "0") + ":" +
    String(s).padStart(2, "0") + "." +
    String(ms).padStart(3, "0")
  );
}

function update() {
  document.getElementById("display").textContent =
    format(elapsed + Date.now() - startTime);
}

function start() {
  if (!timer) {
    startTime = Date.now();
    timer = setInterval(update, 10);
  }
}

function pause() {
  if (timer) {
    elapsed += Date.now() - startTime;
    clearInterval(timer);
    timer = null;
  }
}

function reset() {
  clearInterval(timer);
  timer = null;
  elapsed = 0;
  document.getElementById("display").textContent = "00:00:00.000";
  document.getElementById("laps").innerHTML = "";
}

function lap() {
  if (timer) {
    const li = document.createElement("li");
    li.textContent = format(elapsed + Date.now() - startTime);
    document.getElementById("laps").appendChild(li);
  }
}

/* KEYBOARD SHORTCUTS (both lowercase and uppercase) */
document.addEventListener("keydown", e => {
  const key = e.key.toLowerCase();
  if (key === "s") start();
  if (key === "p") pause();
  if (key === "r") reset();
  if (key === "l") lap();
});

/* DARK / LIGHT MODE */
const toggle = document.getElementById("modeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  if (toggle) toggle.textContent = "🌞";
}

if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    toggle.textContent = isLight ? "🌞" : "🌙";
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}
