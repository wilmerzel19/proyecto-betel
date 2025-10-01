// Guardar usuario por primera vez si no existe
if (!localStorage.getItem("usuarioRegistrado")) {
  localStorage.setItem("usuarioRegistrado", "admin");
  localStorage.setItem("claveRegistrada", "1234");
}

function irAInicio() {
  window.location.href = "login.html";
}

function login() {
  const usuario = document.getElementById("usuario").value;
  const clave = document.getElementById("clave").value;

  const usuarioGuardado = localStorage.getItem("usuarioRegistrado");
  const claveGuardada = localStorage.getItem("claveRegistrada");


  // 📍 Cambiar de sección en el Home
function mostrarSeccion(id) {
  document.querySelectorAll(".seccion").forEach((sec) => {
    sec.classList.remove("activa");
  });
  document.getElementById(id).classList.add("activa");
}


  if (usuario === usuarioGuardado && clave === claveGuardada) {
    localStorage.setItem("logueado", "true");
    document.getElementById("mensaje").innerText = "✅ Bienvenido, redirigiendo...";
    setTimeout(() => {
      window.location.href = "home.html";
    }, 1000);
  } else {
    document.getElementById("mensaje").innerText = "❌ Usuario o contraseña incorrectos";
  }
}

// 🔐 Comprobar si el usuario está logueado
window.addEventListener("load", () => {
  const enLogin = window.location.pathname.includes("login.html");
  const enHome = window.location.pathname.includes("home.html");

  if (enHome && localStorage.getItem("logueado") !== "true") {
    window.location.href = "login.html"; // Evita entrar al home sin login
  }
});

// 🚪 Cerrar sesión
function cerrarSesion() {
  localStorage.removeItem("logueado");
  window.location.href = "login.html";
}


// ================== EQUIPOS ==================

// 📍 Cargar equipos al abrir la página
window.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("home.html")) {
    mostrarEquipos();
  }
});

// ➕ Agregar nuevo equipo
function agregarEquipo() {
  const nombre = document.getElementById("nombreEquipo").value.trim();
  if (nombre === "") {
    alert("⚠️ Escribe un nombre para el equipo");
    return;
  }

  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];

  // Evitar equipos duplicados
  if (equipos.includes(nombre)) {
    alert("⚠️ Este equipo ya existe");
    return;
  }

  equipos.push(nombre);
  localStorage.setItem("equipos", JSON.stringify(equipos));
  document.getElementById("nombreEquipo").value = "";
  mostrarEquipos();
}

// 📋 Mostrar equipos en la lista
function mostrarEquipos() {
  const lista = document.getElementById("listaEquipos");
  if (!lista) return; // evita errores si no estamos en home.html

  lista.innerHTML = "";
  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];

  if (equipos.length === 0) {
    lista.innerHTML = "<li>No hay equipos registrados aún.</li>";
    return;
  }

  equipos.forEach((nombre, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${nombre}
      <button onclick="eliminarEquipo(${index})">🗑️ Eliminar</button>
    `;
    lista.appendChild(li);
  });
}

// 🗑️ Eliminar un equipo
function eliminarEquipo(index) {
  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];
  equipos.splice(index, 1);
  localStorage.setItem("equipos", JSON.stringify(equipos));
  mostrarEquipos();
}
