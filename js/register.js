document.getElementById("registerForm").addEventListener("submit", async function(e){
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const rol = document.getElementById("role").value;

  console.log("📤 Enviando:", { email, password, rol });

  try {
    const res = await fetch("http://127.0.0.1:4000/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ email, password, rol })
});


    console.log("📥 Status:", res.status);

    if (res.ok) {
      alert("✅ Usuario registrado en MySQL");
      window.location.href = "login.html";
    } else {
      const txt = await res.text();
      console.error("❌ Error del backend:", txt);
      alert("❌ Error al registrar");
    }

  } catch (error) {
    console.error("❌ Error de conexión:", error);
    alert("❌ No se pudo conectar con el servidor");
  }
});
