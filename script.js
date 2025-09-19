document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const errorMsg = document.getElementById("error-msg");
  const rememberMe = document.getElementById("rememberMe");
  const togglePassword = document.getElementById("togglePassword");

  // Load saved username if remembered
  if (localStorage.getItem("rememberedUser")) {
    usernameInput.value = localStorage.getItem("rememberedUser");
    rememberMe.checked = true;
  }

  // Toggle password visibility
  togglePassword.addEventListener("click", () => {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    togglePassword.textContent = type === "password" ? "👁️" : "🙈";
  });

  // Handle form submission
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === "" || password === "") {
      errorMsg.textContent = "Please fill in all fields.";
      return;
    }

    // Mock login (replace with backend API later)
    if (username.toLowerCase() === "admin" && password === "1234") {
      errorMsg.textContent = "";
      alert("Login successful!");
      if (rememberMe.checked) {
        localStorage.setItem("rememberedUser", username);
      } else {
        localStorage.removeItem("rememberedUser");
      }
      // Redirect to dashboard.html (create later)
      window.location.href = "dashboard.html";
    } else {
      errorMsg.textContent = "Invalid username or password.";
    }
  });

  // Forgot password click
  document.getElementById("forgotPassword").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Password recovery is not set up yet. Please contact support.");
  });
});
