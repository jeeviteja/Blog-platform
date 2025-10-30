// Simple login simulation
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      alert(`Welcome back, ${username}!`);
      window.location.href = "index.html";
    });
  }
});
