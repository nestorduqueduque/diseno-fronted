 document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // evita el envío automático del form
    
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Expresión regular para validar correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Por favor, introduce un correo válido.");
      return;
    }

    if (password.length < 4) {
      alert("La contraseña debe tener al menos 4 caracteres.");
      return;
    }

    // Si pasa la validación -> redirige al dashboard
    window.location.href = "admicon-dashboard.html";
  });