// Dark/Light Mode Toggle
const body = document.body;
const themeToggle = document.getElementById("theme-toggle");

// Load saved theme preference
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "Light Mode";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    themeToggle.textContent = "Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

// Simple form validation (no backend, just show alert)
const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  // You can later connect this to a backend (e.g., Node + Express)
  alert(`Thanks, ${name}! Your message has been submitted.`);
  form.reset();
});
