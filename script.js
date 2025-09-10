const textarea = document.getElementById("messageBox");
const charCounter = document.getElementById("charCounter");
const warningMsg = document.getElementById("warningMsg");

const maxChars = 200;

textarea.addEventListener("input", () => {
  let currentLength = textarea.value.length;

  if (currentLength > maxChars) {
    // Cut off extra characters
    textarea.value = textarea.value.substring(0, maxChars);
    currentLength = maxChars;

    // Show warning
    warningMsg.textContent = "⚠️ You have reached the character limit!";
    warningMsg.style.display = "block";
  } else {
    warningMsg.style.display = "none";
  }

  charCounter.textContent = `${currentLength} / ${maxChars} characters`;
});
