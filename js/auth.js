// auth.js

document.addEventListener("DOMContentLoaded", () => {

  /* ================= SIGNUP ================= */
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const role = document.getElementById("role").value;

      if (!role) {
        alert("Please select a role");
        return;
      }

      const users = JSON.parse(localStorage.getItem("users")) || [];

      // Check if user already exists
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        alert("User already exists. Please login.");
        window.location.href = "login.html";
        return;
      }

      const newUser = {
        name,
        email,
        password,
        role
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      // AUTO LOGIN AFTER SIGNUP
      localStorage.setItem("loggedInUser", JSON.stringify(newUser));

      // Redirect based on role
      redirectByRole(role);
    });
  }

  /* ================= LOGIN ================= */
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("loginEmail").value;
      const password = document.getElementById("loginPassword").value;

      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find(
        u => u.email === email && u.password === password
      );

      if (!user) {
        alert("Invalid email or password");
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(user));
      redirectByRole(user.role);
    });
  }

  /* ================= ROLE REDIRECT ================= */
  function redirectByRole(role) {
    if (role === "publisher") {
      window.location.href = "publisher/dashboard.html";
    } else if (role === "admin") {
      window.location.href = "admin/dashboard.html";
    } else if (role === "reviewer") {
      window.location.href = "reviewer/dashboard.html";
    }
  }
});
