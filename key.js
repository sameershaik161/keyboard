const keys = [
  ..."QWERTYUIOP",
  ..."ASDFGHJKL",
  ..."ZXCVBNM",
  "SPACE", "BACKSPACE"
];

const keyboard = document.getElementById("keyboard");
const inputBox = document.getElementById("inputBox");

keys.forEach(key => {
  const button = document.createElement("div");
  button.className = "key";
  button.textContent = key === "SPACE" ? "␣" : key === "BACKSPACE" ? "⌫" : key;

  if (key === "SPACE" || key === "BACKSPACE") {
    button.classList.add("key-wide");
  }

  button.addEventListener("click", () => {
    if (key === "SPACE") {
      inputBox.value += " ";
    } else if (key === "BACKSPACE") {
      inputBox.value = inputBox.value.slice(0, -1);
    } else {
      inputBox.value += key;
    }
  });

  keyboard.appendChild(button);
});
