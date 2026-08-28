const input = document.getElementById("wpm");
const btn = document.getElementById("save");

chrome.storage.sync.get(["wpm"], (data) => {
  if (data.wpm) input.value = data.wpm;
});

btn.addEventListener("click", () => {
  const value = parseInt(input.value, 10);
  if (isNaN(value) || value < 50 || value > 800) {
    alert("Valeur entre 50 et 800");
    return;
  }
  chrome.storage.sync.set({ wpm: value }, () => {
    btn.textContent = "Sauvegardé !";
    setTimeout(() => btn.textContent = "Sauvegarder", 1200);
  });
});
