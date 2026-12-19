// ===== 1. Dark / light mode button =====
const themeBtn = document.getElementById("theme-toggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", theme === "dark");
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("theme") || "light"; } catch (e) {}
applyTheme(savedTheme);
themeBtn.addEventListener("click", function () {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ===== 2. Contact form check =====
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function setError(input, text) {
  const box = document.getElementById(input.id + "-error");
  box.textContent = text;
  input.classList.toggle("invalid", text !== "");
  return text === "";
}
function checkEmail() {
  const value = emailInput.value.trim();
  if (value === "") return setError(emailInput, "Please enter your email address.");
  if (!emailPattern.test(value)) return setError(emailInput, "Please enter a valid email, like name@example.com.");
  return setError(emailInput, "");
}
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const nameOk = setError(nameInput, nameInput.value.trim() === "" ? "Please enter your name." : "");
  const emailOk = checkEmail();
  const msgOk = setError(messageInput, messageInput.value.trim() === "" ? "Please write a message." : "");
  if (nameOk && emailOk && msgOk) {
    formStatus.textContent = "Thank you! Your message looks good.";
    form.reset();
  } else {
    formStatus.textContent = "";
  }
});
emailInput.addEventListener("input", function () {
  if (emailInput.classList.contains("invalid")) checkEmail(); // clear the error while typing
});

// ===== 3. Back to top button =====
const topBtn = document.getElementById("back-to-top");
window.addEventListener("scroll", function () {
  topBtn.classList.toggle("show", window.scrollY > 300);
});
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
