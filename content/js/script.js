const screen = document.getElementById("content-screen");
const button = document.getElementById("copyBtn");

screen.textContent = localStorage.getItem("monkeyText") || "";

function randomLetter() {
  const letters = "abcdefghijklmnopqrstuvwxyz      ";
  return letters[Math.floor(Math.random() * letters.length)];
}

setInterval(() => {
  const letter = randomLetter();
  screen.textContent += letter;

  localStorage.setItem("monkeyText", screen.textContent);
  screen.scrollTop = screen.scrollHeight;
}, 500);

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(
    "Hey chatgpt, please check if there are any complete words in this scrambled mess of text:" +
      screen.textContent
  );
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy Everything"), 1000);
});

/*document.getElementById("askBtn").addEventListener("click", () => {
  const prompt =
    "Hey chatgpt, please check if there are any complete words in this scrambled mess of text: \n\n${screen.textContent}";
  const url = "https://chatgpt.com/?q=" + encodeURIComponent(prompt);
  window.open(url, "_blank");
});
*/
