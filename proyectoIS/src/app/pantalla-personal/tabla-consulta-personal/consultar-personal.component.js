document.addEventListener("DOMContentLoaded", async () => {
    // Obtener el ID del personal desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

            const respuesta = await fetch(`http://localhost:8085/api/personal/${id}`);
            const personal = await respuesta.json();

            // Llenar el formulario con los datos del personal
            var span =  document.getElementById("nombre")
            span.textContent = personal.nombre;
            span = document.getElementById("cedula")
            span.textContent = personal.cedula;
            span = document.getElementById("sexo")
            span.textContent = personal.sexo;
            span = document.getElementById("edad")
            span.textContent = personal.edad;
            span = document.getElementById("nacionalidad")
            span.textContent = personal.nacionalidad;
            span = document.getElementById("correo")
            span.textContent = personal.correo;
            span = document.getElementById("telefono")
            span.textContent = personal.telefono;
            span = document.getElementById("rol")
            span.textContent = personal.rol;
            span = document.getElementById("sueldo")
            span.textContent = personal.sueldo;
            span = document.getElementById("estadolabo")
            span.textContent = personal.stlaboral;
            span = document.getElementById("experiencia")
            span.textContent = personal.experencia;
});

function volver() {
    window.history.back(); // Regresar a la página anterior
}