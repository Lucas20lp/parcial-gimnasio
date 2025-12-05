document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log("📤 Enviando login:", { email, password });

  try {
    const res = await fetch("http://127.0.0.1:4000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    console.log("📥 Status:", res.status);

    if (res.ok) {
      const user = await res.json();
      console.log("✅ Usuario:", user);

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("role", user.rol);

      window.location.href = "../html/index.html";
    } else {
      alert("❌ Email o contraseña incorrectos");
    }

  } catch (error) {
    console.error("❌ Error de conexión:", error);
    alert("❌ No se puede conectar con el servidor");
  }
});
