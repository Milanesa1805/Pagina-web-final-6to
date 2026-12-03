// ----- ABRIR / CERRAR SIDEBAR -----
const menuBtn = document.getElementById("menuBtn");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

if (closeSidebarBtn) {
    closeSidebarBtn.addEventListener("click", () => {
        sidebar.classList.remove("open");
    });
}

// ----- CAMBIAR SECCIONES -----
const items = document.querySelectorAll("#sidebar li");
const sections = document.querySelectorAll(".section");

items.forEach(item => {
    item.addEventListener("click", () => {
        const section = item.getAttribute("data-section");

        sections.forEach(s => s.classList.remove("active"));
        document.getElementById(section).classList.add("active");

        sidebar.classList.remove("open");
    });
});

// ----- FORMULARIO CON ENVÍO AL MAIL -----
const openFormBtn = document.getElementById("openFormBtn");
const formTurno = document.getElementById("formTurno");
const mensaje = document.getElementById("mensajeEnviado");

openFormBtn.addEventListener("click", () => {
    formTurno.classList.toggle("hidden");
    mensaje.classList.add("hidden");
});

formTurno.addEventListener("submit", (e) => {
    e.preventDefault();

    const destino = "nmila2008" + "@" + "gmail.com";
    const url = "https://formsubmit.co" + destino;

    fetch(url, {
        method: "POST",
        body: new FormData(formTurno),
        headers: { "Accept": "application/json" }
    })
    .then(response => {
        if (response.ok) {
            formTurno.reset();
            formTurno.classList.add("hidden");
            mensaje.classList.remove("hidden");
        } else {
            alert("Hubo un problema al enviar el turno. Intentá de nuevo.");
        }
    })
    .catch(() => {
        alert("Error de conexión. Revisá tu internet.");
    });
});
