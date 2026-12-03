const $ = (id) => document.getElementById(id);
const elapsedEl = $("elapsed"), remainingEl = $("remaining");
const limitInput = $("limitHours"), startBtn = $("startBtn");
const pauseBtn = $("pauseBtn"), resetBtn = $("resetBtn");
const statusPill = $("statusPill"), feedback = $("feedback");
const progressBar = $("progressBar"), timerRing = $("timerRing");
let startedAt = null, accumulatedMs = 0, running = false, intervalId = null, alerted = false;
let deferredInstallPrompt = null;

const saved = JSON.parse(localStorage.getItem("timewiseState") || "null");
if (saved) {
  limitInput.value = saved.limitHours || 5;
  accumulatedMs = Number(saved.accumulatedMs || 0);
  alerted = Boolean(saved.alerted);
}
function limitMs(){ return Math.max(0.1, Math.min(24, Number(limitInput.value) || 5)) * 3600000; }
function currentElapsed(){ return accumulatedMs + (running && startedAt ? Date.now() - startedAt : 0); }
function format(ms){
  const total = Math.max(0, Math.floor(ms/1000));
  const h = String(Math.floor(total/3600)).padStart(2,"0");
  const m = String(Math.floor((total%3600)/60)).padStart(2,"0");
  const s = String(total%60).padStart(2,"0");
  return `${h}:${m}:${s}`;
}
function save(){
  localStorage.setItem("timewiseState", JSON.stringify({
    limitHours: Number(limitInput.value)||5,
    accumulatedMs: currentElapsed(),
    running,
    startedAt,
    alerted
  }));
}
function notifyUser(){
  const message = "Batas sesi TIMEWISE sudah tercapai. Saatnya mengambil jeda.";
  feedback.textContent = message;
  if ("Notification" in window && Notification.permission === "granted" && document.visibilityState === "visible") {
    new Notification("TIMEWISE — Waktunya jeda", {body:message, icon:"icons/timewise.svg"});
  }
}
function render(){
  const elapsed = currentElapsed(), limit = limitMs(), ratio = Math.min(1, elapsed/limit);
  elapsedEl.textContent = format(elapsed);
  remainingEl.textContent = elapsed >= limit ? "Batas waktu tercapai" : `Sisa ${format(limit-elapsed)}`;
  progressBar.style.width = `${ratio*100}%`;
  timerRing.style.background = `conic-gradient(${elapsed>=limit?"#c47b35":"#397eae"} ${ratio*360}deg,#eaf0f5 0deg)`;
  $("targetDisplay").textContent = `${Number(limitInput.value)||5} jam`;
  $("healthDisplay").textContent = elapsed >= limit ? "Target tercapai" : running ? "Sedang dipantau" : "Siap mulai";
  $("healthCaption").textContent = elapsed >= limit ? "Pertimbangkan untuk beristirahat." : "Satu langkah kecil hari ini.";
  statusPill.textContent = running ? "Berjalan" : accumulatedMs > 0 ? "Dijeda" : "Belum dimulai";
  statusPill.className = "status-pill" + (running ? " active" : accumulatedMs > 0 ? " paused" : "");
  startBtn.textContent = running ? "Pemantauan berjalan" : accumulatedMs > 0 ? "Lanjutkan pemantauan" : "Mulai pemantauan";
  startBtn.disabled = running || elapsed >= limit;
  pauseBtn.disabled = !running;
  if (elapsed >= limit && !alerted) {
    alerted = true;
    running = false;
    accumulatedMs = limit;
    startedAt = null;
    clearInterval(intervalId);
    notifyUser();
    save();
    render();
  }
}
function tick(){ render(); save(); }
startBtn.addEventListener("click", async () => {
  if (currentElapsed() >= limitMs()) return;
  if ("Notification" in window && Notification.permission === "default") {
    try { await Notification.requestPermission(); } catch(e) {}
  }
  startedAt = Date.now(); running = true;
  feedback.textContent = "Pemantauan dimulai. Kamu bisa menjeda atau mengakhiri sesi kapan saja.";
  intervalId = setInterval(tick, 1000);
  render(); save();
});
pauseBtn.addEventListener("click", () => {
  if (!running) return;
  accumulatedMs = currentElapsed(); startedAt = null; running = false;
  clearInterval(intervalId); feedback.textContent = "Sesi dijeda. Tekan Lanjutkan untuk meneruskan.";
  render(); save();
});
resetBtn.addEventListener("click", () => {
  clearInterval(intervalId); running = false; startedAt = null; accumulatedMs = 0; alerted = false;
  feedback.textContent = "Sesi diakhiri. Kamu bisa memulai sesi baru kapan saja.";
  render(); save();
});
limitInput.addEventListener("change", () => {
  let value = Math.max(0.1, Math.min(24, Number(limitInput.value)||5));
  limitInput.value = value;
  alerted = currentElapsed() >= value*3600000 ? false : alerted;
  render(); save();
});
document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); });
window.addEventListener("beforeunload", save);
if (saved && saved.running && saved.startedAt) {
  startedAt = Number(saved.startedAt);
  running = true;
  intervalId = setInterval(tick, 1000);
}
render();

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault(); deferredInstallPrompt = event; $("installBtn").hidden = false;
});
$("installBtn").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null; $("installBtn").hidden = true;
});
