import {
  db,
  auth,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "./firebase.js";
import { cloudinaryConfig } from "./cloudinary.js";

const formRegistro = document.getElementById("formRegistro");

if (formRegistro) {
  formRegistro.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const control = document.getElementById("control").value;
    const correo = document.getElementById("correo").value;
    const telefono = document.getElementById("telefono").value;
    const carrera = document.getElementById("carrera").value;
    const semestre = document.getElementById("semestre").value;

    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(nombre)) {
      alert("El nombre solo debe contener letras.");
      return;
    }

    if (!/^[0-9]{9}$/.test(control)) {
      alert("El número de control debe tener 9 dígitos.");
      return;
    }

    if (!/^[0-9]{10}$/.test(telefono)) {
      alert("El teléfono debe tener 10 dígitos.");
      return;
    }

    const folio = "SS-2026-" + Math.floor(Math.random() * 9000 + 1000);
    // Subir los archivos a Cloudinary y obtener sus URLs
const urlSeguro = await subirArchivoCloudinary(document.getElementById("seguro"));
const urlCarta = await subirArchivoCloudinary(document.getElementById("carta"));
const urlIdentificacion = await subirArchivoCloudinary(document.getElementById("identificacion"));
    try {
  await addDoc(collection(db, "solicitudes"), {
    folio: folio,
    nombre: nombre,
    control: control,
    correo: correo,
    telefono: telefono,
    carrera: carrera,
    semestre: semestre,
    estado: "Pendiente de validación",
    fechaRegistro: new Date(),
    seguroURL: urlSeguro,            // <-- URL del seguro
    cartaURL: urlCarta,              // <-- URL de la carta
    identificacionURL: urlIdentificacion // <-- URL de la identificación
  });

  localStorage.setItem("folioAlumno", folio);
  localStorage.setItem("nombreAlumno", nombre);
  localStorage.setItem("controlAlumno", control);
  localStorage.setItem("correoAlumno", correo);
  localStorage.setItem("telefonoAlumno", telefono);
  localStorage.setItem("carreraAlumno", carrera);
  localStorage.setItem("semestreAlumno", semestre);
  localStorage.setItem("estadoTramite", "Pendiente de validación");

  alert("Solicitud registrada correctamente en Firebase. Tu folio es: " + folio);

  window.location.href = "alumno.html";

} catch (error) {
  console.error("Error al guardar en Firebase:", error);
  alert("Error al guardar la solicitud en Firebase.");
}
  });
}
const folioAlumno = document.getElementById("folioAlumno");
const nombreAlumnoPanel = document.getElementById("nombreAlumno");
const estadoAlumno = document.getElementById("estadoAlumno");
const notificacionAlumno = document.getElementById("notificacionAlumno");

if (folioAlumno && nombreAlumnoPanel && estadoAlumno) {
  const folio = localStorage.getItem("folioAlumno") || "Sin folio";
  const nombre = localStorage.getItem("nombreAlumno") || "Sin registro";
  const estado = localStorage.getItem("estadoTramite") || "Sin solicitud";

  folioAlumno.textContent = folio;
  nombreAlumnoPanel.textContent = nombre;
  estadoAlumno.textContent = estado;
  estadoAlumno.classList.remove(
  "pendiente",
  "validado",
  "rechazado"
);

if (estado === "Validado") {

  estadoAlumno.classList.add("validado");

} else if (estado === "Rechazado") {

  estadoAlumno.classList.add("rechazado");

} else {

  estadoAlumno.classList.add("pendiente");
}

  notificacionAlumno.textContent =
    "Tu solicitud fue registrada correctamente. Estado actual: " + estado + ".";
}
const folioAdmin = document.getElementById("folioAdmin");
const nombreAdmin = document.getElementById("nombreAdmin");
const controlAdmin = document.getElementById("controlAdmin");
const estadoAdmin = document.getElementById("estadoAdmin");

if (folioAdmin && nombreAdmin && controlAdmin) {

  folioAdmin.textContent =
    localStorage.getItem("folioAlumno") || "Sin folio";

  nombreAdmin.textContent =
    localStorage.getItem("nombreAlumno") || "Sin nombre";

  controlAdmin.textContent =
    localStorage.getItem("controlAlumno") || "Sin control";
}

function validarSolicitud() {

  estadoAdmin.textContent = "Validado";

  estadoAdmin.classList.remove("pendiente");

  estadoAdmin.classList.add("validado");

  localStorage.setItem(
    "estadoTramite",
    "Validado"
  );

  alert("Solicitud validada correctamente");
}

function rechazarSolicitud() {

  estadoAdmin.textContent = "Rechazado";

  estadoAdmin.classList.remove("pendiente");

  estadoAdmin.classList.add("rechazado");

  localStorage.setItem(
    "estadoTramite",
    "Rechazado"
  );

  alert("Solicitud rechazada");
}
const formLogin = document.getElementById("formLogin");

if (formLogin) {
  formLogin.addEventListener("submit", async function(event) {
    event.preventDefault();

    const correo = document.getElementById("loginCorreo").value;
    const password = document.getElementById("loginPassword").value;
    const rol = document.getElementById("loginRol").value;

    try {
      await signInWithEmailAndPassword(auth, correo, password);

      localStorage.setItem("rolUsuario", rol);

      if (rol === "alumno") {
        window.location.href = "alumno.html";
      } else if (rol === "admin") {
        window.location.href = "admin.html";
      } else if (rol === "jefatura") {
        window.location.href = "jefatura.html";
      }

    } catch (error) {
      alert("Correo o contraseña incorrectos.");
      console.error(error);
    }
  });
}
const controlAlumnoPanel = document.getElementById("controlAlumnoPanel");
const correoAlumnoPanel = document.getElementById("correoAlumnoPanel");
const telefonoAlumnoPanel = document.getElementById("telefonoAlumnoPanel");
const carreraAlumnoPanel = document.getElementById("carreraAlumnoPanel");
const semestreAlumnoPanel = document.getElementById("semestreAlumnoPanel");

if (controlAlumnoPanel) {
  controlAlumnoPanel.textContent = localStorage.getItem("controlAlumno") || "---";
  correoAlumnoPanel.textContent = localStorage.getItem("correoAlumno") || "---";
  telefonoAlumnoPanel.textContent = localStorage.getItem("telefonoAlumno") || "---";
  carreraAlumnoPanel.textContent = localStorage.getItem("carreraAlumno") || "---";
  semestreAlumnoPanel.textContent = localStorage.getItem("semestreAlumno") || "---";
}
const previewSeguro = document.getElementById("previewSeguro");
const previewCarta = document.getElementById("previewCarta");
const previewIdentificacion = document.getElementById("previewIdentificacion");

if (previewSeguro) {
  previewSeguro.src = localStorage.getItem("seguroURL") || "";
  previewCarta.src = localStorage.getItem("cartaURL") || "";
  previewIdentificacion.src = localStorage.getItem("identificacionURL") || "";
}
const adminNombreDetalle = document.getElementById("adminNombreDetalle");
const adminControlDetalle = document.getElementById("adminControlDetalle");
const adminCorreoDetalle = document.getElementById("adminCorreoDetalle");
const adminTelefonoDetalle = document.getElementById("adminTelefonoDetalle");
const adminCarreraDetalle = document.getElementById("adminCarreraDetalle");
const adminSemestreDetalle = document.getElementById("adminSemestreDetalle");

if (adminNombreDetalle) {
  adminNombreDetalle.textContent = localStorage.getItem("nombreAlumno") || "---";
  adminControlDetalle.textContent = localStorage.getItem("controlAlumno") || "---";
  adminCorreoDetalle.textContent = localStorage.getItem("correoAlumno") || "---";
  adminTelefonoDetalle.textContent = localStorage.getItem("telefonoAlumno") || "---";
  adminCarreraDetalle.textContent = localStorage.getItem("carreraAlumno") || "---";
  adminSemestreDetalle.textContent = localStorage.getItem("semestreAlumno") || "---";
}
const adminPreviewSeguro = document.getElementById("adminPreviewSeguro");
const adminPreviewCarta = document.getElementById("adminPreviewCarta");
const adminPreviewIdentificacion = document.getElementById("adminPreviewIdentificacion");

if (adminPreviewSeguro) {
  adminPreviewSeguro.src = localStorage.getItem("seguroURL") || "";
  adminPreviewCarta.src = localStorage.getItem("cartaURL") || "";
  adminPreviewIdentificacion.src = localStorage.getItem("identificacionURL") || "";
}
const historialEstado =
  document.getElementById("historialEstado");

if (historialEstado) {

  const estadoActual =
    localStorage.getItem("estadoTramite");

  historialEstado.textContent = estadoActual;

  historialEstado.classList.remove(
    "pendiente",
    "validado",
    "rechazado"
  );

  if (estadoActual === "Validado") {

    historialEstado.classList.add("validado");

  } else if (estadoActual === "Rechazado") {

    historialEstado.classList.add("rechazado");

  } else {

    historialEstado.classList.add("pendiente");
  }
}
const graficaEstatus = document.getElementById("graficaEstatus");
const graficaCarreras = document.getElementById("graficaCarreras");

if (graficaEstatus) {
  const estado = localStorage.getItem("estadoTramite") || "Pendiente de validación";

  let pendientes = 1;
  let validadas = 0;
  let rechazadas = 0;

  if (estado === "Validado") {
    pendientes = 0;
    validadas = 1;
  } else if (estado === "Rechazado") {
    pendientes = 0;
    rechazadas = 1;
  }

  new Chart(graficaEstatus, {
    type: "doughnut",
    data: {
      labels: ["Pendientes", "Validadas", "Rechazadas"],
      datasets: [{
        data: [pendientes, validadas, rechazadas],
        backgroundColor: ["#f39c12", "#27ae60", "#c0392b"]
      }]
    }
  });
}

if (graficaCarreras) {
  const carrera = localStorage.getItem("carreraAlumno") || "Sin registro";

  new Chart(graficaCarreras, {
    type: "bar",
    data: {
      labels: [
        "Sistemas",
        "Industrial",
        "Mecatrónica",
        "Administración"
      ],
      datasets: [{
        label: "Solicitudes",
        data: [
          carrera.includes("Sistemas") ? 1 : 0,
          carrera.includes("Industrial") ? 1 : 0,
          carrera.includes("Mecatrónica") ? 1 : 0,
          carrera.includes("Administración") ? 1 : 0
        ],
        backgroundColor: "#8b0000"
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}
function protegerPagina(rolPermitido) {
  const rolUsuario = localStorage.getItem("rolUsuario");

  if (rolUsuario !== rolPermitido) {
    alert("Acceso restringido. Inicia sesión con el rol correcto.");
    window.location.href = "login.html";
  }
}
function cerrarSesion() {
  localStorage.removeItem("rolUsuario");
  alert("Sesión cerrada correctamente.");
  window.location.href = "login.html";
}
let tiempoInactividad;

function reiniciarTemporizador() {
  clearTimeout(tiempoInactividad);

  tiempoInactividad = setTimeout(() => {
    localStorage.removeItem("rolUsuario");
    alert("Sesión cerrada por inactividad.");
    window.location.href = "login.html";
  }, 300000); // 5 minutos
}

document.addEventListener("mousemove", reiniciarTemporizador);
document.addEventListener("keydown", reiniciarTemporizador);
document.addEventListener("click", reiniciarTemporizador);

reiniciarTemporizador();
const formUsuario = document.getElementById("formUsuario");
const tablaUsuarios = document.getElementById("tablaUsuarios");

if (formUsuario) {
  formUsuario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("usuarioNombre").value;
    const correo = document.getElementById("usuarioCorreo").value;
    const rol = document.getElementById("usuarioRol").value;
    const estado = document.getElementById("usuarioEstado").value;

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${nombre}</td>
      <td>${correo}</td>
      <td>${rol}</td>
      <td>
        <span class="badge ${estado === "Activo" ? "validado" : "rechazado"}">
          ${estado}
        </span>
      </td>
    `;

    tablaUsuarios.appendChild(fila);

    alert("Usuario registrado correctamente.");
    formUsuario.reset();
  });
}
const reporteFolio =
  document.getElementById("reporteFolio");

const reporteNombre =
  document.getElementById("reporteNombre");

const reporteCarrera =
  document.getElementById("reporteCarrera");

const reporteEstado =
  document.getElementById("reporteEstado");

if (
  reporteFolio &&
  reporteNombre &&
  reporteCarrera &&
  reporteEstado
) {

  reporteFolio.textContent =
    localStorage.getItem("folioAlumno") || "---";

  reporteNombre.textContent =
    localStorage.getItem("nombreAlumno") || "---";

  reporteCarrera.textContent =
    localStorage.getItem("carreraAlumno") || "---";

  const estado =
    localStorage.getItem("estadoTramite") || "Pendiente";

  reporteEstado.textContent = estado;

  reporteEstado.classList.remove(
    "pendiente",
    "validado",
    "rechazado"
  );

  if (estado === "Validado") {

    reporteEstado.classList.add("validado");

  } else if (estado === "Rechazado") {

    reporteEstado.classList.add("rechazado");

  } else {

    reporteEstado.classList.add("pendiente");
  }
}

function generarReporte() {

  alert(
    "Reporte institucional generado correctamente."
  );
}
const tablaSolicitudesAdmin = document.querySelector("#admin.html");

async function cargarSolicitudesFirebase() {
  const tabla = document.querySelector("tbody");

  if (!tabla || !document.title.includes("Panel Administrativo")) return;

  tabla.innerHTML = "";

  const consulta = await getDocs(collection(db, "solicitudes"));

  consulta.forEach((doc) => {
    const solicitud = doc.data();

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${solicitud.folio}</td>
      <td>${solicitud.nombre}</td>
      <td>${solicitud.control}</td>
      <td>
        <span class="badge pendiente">
          ${solicitud.estado}
        </span>
      </td>
      <td class="acciones">
        <button class="btn-validar" onclick="actualizarEstadoFirebase('${doc.id}', 'Validado')">Validar</button>
        <button class="btn-rechazar" onclick="actualizarEstadoFirebase('${doc.id}', 'Rechazado')">Rechazar</button>
      </td>
    `;

    tabla.appendChild(fila);
  });
}

cargarSolicitudesFirebase();
window.actualizarEstadoFirebase = async function(id, nuevoEstado) {
  const referencia = doc(db, "solicitudes", id);

  await updateDoc(referencia, {
    estado: nuevoEstado
  });

  alert("Estado actualizado a: " + nuevoEstado);

  cargarSolicitudesFirebase();
};
async function cargarReportesFirebase() {
  const tablaReportes = document.getElementById("tablaReportes");

  if (!tablaReportes) return;

  tablaReportes.innerHTML = "";

  const consulta = await getDocs(collection(db, "solicitudes"));

  consulta.forEach((doc) => {
    const solicitud = doc.data();

    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${solicitud.folio || "---"}</td>
      <td>${solicitud.nombre || "---"}</td>
      <td>${solicitud.carrera || "---"}</td>
      <td>
        <span class="badge ${
          solicitud.estado === "Validado"
            ? "validado"
            : solicitud.estado === "Rechazado"
            ? "rechazado"
            : "pendiente"
        }">
          ${solicitud.estado || "Pendiente"}
        </span>
      </td>
    `;

    tablaReportes.appendChild(fila);
  });
}

cargarReportesFirebase();
async function cargarMetricasJefatura() {
  const metricSolicitudes = document.getElementById("metricSolicitudes");
  const metricValidadas = document.getElementById("metricValidadas");

  if (!metricSolicitudes || !metricValidadas) return;

  const consulta = await getDocs(collection(db, "solicitudes"));

  let total = 0;
  let validadas = 0;

  consulta.forEach((doc) => {
    const solicitud = doc.data();

    total++;

    if (solicitud.estado === "Validado") {
      validadas++;
    }
  });

  metricSolicitudes.textContent = total;
  metricValidadas.textContent = validadas;
}

cargarMetricasJefatura();
async function subirArchivoCloudinary(inputArchivo) {
  const archivo = inputArchivo.files[0];
  if (!archivo) return null;

  const formData = new FormData();
  formData.append("file", archivo);
  formData.append("upload_preset", cloudinaryConfig.uploadPreset);

  const respuesta = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/upload`,
    {
      method: "POST",
      body: formData
    }
  );

  const data = await respuesta.json();
  return data.secure_url; // URL del archivo subido
}