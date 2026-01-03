// authGuard.js

(function () {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!user) {
    window.location.href = "../login.html";
    return;
  }

  const path = window.location.pathname;

  if (path.includes("publisher") && user.role !== "publisher") {
    window.location.href = "../login.html";
  }

  if (path.includes("admin") && user.role !== "admin") {
    window.location.href = "../login.html";
  }

  if (path.includes("reviewer") && user.role !== "reviewer") {
    window.location.href = "../login.html";
  }
})();
