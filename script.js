// 1) Evento: Menú Secreto (contextmenu)
const ctxCard = document.getElementById("ctxCard");
const ctxRes  = document.getElementById("ctxRes");
ctxCard.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  ctxRes.textContent = "✅ Menú Secreto: detecté click derecho (contextmenu)";
});

// 2) Evento: Ruedita Mágica (wheel)
const wheelCard = document.getElementById("wheelCard");
const wheelRes  = document.getElementById("wheelRes");
let wheelCount = 0;
wheelCard.addEventListener("wheel", () => {
  wheelCount++;
  wheelRes.textContent = `✅ Ruedita Mágica: wheel detectado (${wheelCount})`;
});

// 3) Evento: Radar de Letras (input)
const inLive = document.getElementById("inLive");
const inRes  = document.getElementById("inRes");
inLive.addEventListener("input", (e) => {
  inRes.textContent = `✅ Radar de Letras: Caracteres: ${e.target.value.length}`;
});

// 4) Evento: Tecla Liberada (keyup)
const keyUpIn  = document.getElementById("keyUpIn");
const keyUpRes = document.getElementById("keyUpRes");
keyUpIn.addEventListener("keyup", (e) => {
  keyUpRes.textContent = `✅ Tecla Liberada: ${e.key}`;
});

// 5) Evento: Alarma de Copia (copy)
const copyText = document.getElementById("copyText");
const copyRes  = document.getElementById("copyRes");
copyText.addEventListener("copy", () => {
  copyRes.textContent = "✅ Alarma de Copia: ¡texto copiado!";
});

// 6) Evento: Pegado Detectado (paste)
const pasteIn  = document.getElementById("pasteIn");
const pasteRes = document.getElementById("pasteRes");
pasteIn.addEventListener("paste", () => {
  pasteRes.textContent = "✅ Pegado Detectado: ¡contenido pegado!";
});

// 7) Evento: Teletransporte (dragstart / drop)
const chip = document.getElementById("chip");
const drop = document.getElementById("drop");
const ddRes = document.getElementById("ddRes");

chip.addEventListener("dragstart", (e) => {
  e.dataTransfer.setData("text/plain", "chip");
  ddRes.textContent = "🚀 Teletransporte: arrastrando…";
});

drop.addEventListener("dragover", (e) => {
  e.preventDefault();
});

drop.addEventListener("drop", (e) => {
  e.preventDefault();
  const data = e.dataTransfer.getData("text/plain");
  if (data === "chip") {
    drop.textContent = "¡LLEGÓ! ✅";
    ddRes.textContent = "✅ Teletransporte: drop completado";
  }
});

// 8) Evento: Cambia-Tamaño (resize)
const resizeRes = document.getElementById("resizeRes");
function showSize(){
  resizeRes.textContent = `✅ Cambia-Tamaño: Ancho: ${window.innerWidth} | Alto: ${window.innerHeight}`;
}
window.addEventListener("resize", showSize);
showSize(); // inicial
