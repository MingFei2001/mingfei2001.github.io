const themeSwitch = document.getElementById("theme-switch");
const themeNotice = document.getElementById("theme-notice");
const themeKey = "portfolio-theme";

function showStorageNotice() {
  themeNotice.textContent = "Your theme choice could not be saved on this device.";
  themeNotice.hidden = false;
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeSwitch.setAttribute("aria-checked", String(theme === "dark"));
}

try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    setTheme(savedTheme);
  }
} catch (error) {
  showStorageNotice();
}

themeSwitch.hidden = false;
themeSwitch.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(theme);
  try {
    localStorage.setItem(themeKey, theme);
  } catch (error) {
    showStorageNotice();
  }
});
