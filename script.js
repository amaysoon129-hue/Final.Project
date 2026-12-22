const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.onsubmit = function (e) {
    e.preventDefault();
    const user = document.getElementById('userInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    if (user && email) {
      window.location.href = 'home.html';
    }
  };
}