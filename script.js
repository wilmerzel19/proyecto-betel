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

    // Actualizar vista previa del color
    const colorInput = document.getElementById("colorEquipo");
    const preview = document.getElementById("previewColor");
    if (colorInput && preview) {
      preview.style.background = colorInput.value;
      colorInput.addEventListener("input", () => {
        preview.style.background = colorInput.value;
      });
    }
  }
});

// ➕ Agregar nuevo equipo
function agregarEquipo() {
  const nombre = document.getElementById("nombreEquipo").value.trim();
  const descripcion = document.getElementById("descripcionEquipo").value.trim();
  const color = document.getElementById("colorEquipo").value;

  if (nombre === "") {
    alert("⚠️ Escribe un nombre para el equipo");
    return;
  }

  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];

  // Evitar equipos duplicados por nombre
  if (equipos.some(e => e.nombre === nombre)) {
    alert("⚠️ Este equipo ya existe");
    return;
  }

  equipos.push({ nombre, descripcion, color, puntos: 0 });
  localStorage.setItem("equipos", JSON.stringify(equipos));

  // Limpiar campos
  document.getElementById("nombreEquipo").value = "";
  document.getElementById("descripcionEquipo").value = "";
  document.getElementById("colorEquipo").value = "#3498db";
  document.getElementById("previewColor").style.background = "#3498db";

  mostrarEquipos();
}

// 📋 Mostrar equipos en la lista
function mostrarEquipos() {
  const lista = document.getElementById("listaEquipos");
  if (!lista) return;

  lista.innerHTML = "";
  let equipos = JSON.parse(localStorage.getItem("equipos")) || [];

  if (equipos.length === 0) {
    lista.innerHTML = "<li>No hay equipos registrados aún.</li>";
    return;
  }

  equipos.forEach((equipo, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="info">
        <strong>${equipo.nombre}</strong>
        <small>${equipo.descripcion || "Sin descripción"}</small>
        <div class="color-tag" style="background:${equipo.color};"></div>
      </div>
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

