const themeButton = document.getElementById("theme-toggle");

function toggleTheme() {
  const isLightMode = document.body.classList.toggle("light-mode");

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(isLightMode));
    themeButton.textContent = isLightMode
      ? "Switch to Dark Mode"
      : "Switch to Light Mode";
  }
}

if (themeButton) {
  themeButton.addEventListener("click", toggleTheme);
}
