document.addEventListener("DOMContentLoaded", async () => {
    // Obtener el ID del implemento desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

            const respuesta = await fetch(`http://localhost:8085/api/usuario/${id}`);
            const implemento = await respuesta.json();

            // Llenar el formulario con los datos del implemento
            var span = document.getElementById("nombre");
            span.textContent = implemento.nombre;
            span=document.getElementById("rol");
            span.textContent = implemento.rol;
            span=document.getElementById("correo");
            span.textContent = implemento.correo;
            span=document.getElementById("telefono");
            span.textContent = implemento.telefono;
            span=document.getElementById("username");
            span.textContent = implemento.username;
            span=document.getElementById("password");
            span.textContent = implemento.contrasena;
        
});

function volver() {
    window.history.back(); // Regresar a la página anterior
}
