async function extraerNombre() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const respuesta = await fetch(`http://localhost:8085/api/administrador/${id}`);
    const admin = await respuesta.json();

    if(admin){
        var span = document.getElementById("nombre");
        span.textContent = admin.nombre;
        span = document.getElementById("username");
        span.textContent = admin.username;
        span =document.getElementById("password");
        span.textContent = admin.contrasena;
    }else{
        alert("No se encontró el administrador");
    }
}

async function guardarUsuario() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const admin = {
        id: id,        
        username: document.getElementById("username").value,
        contrasena: document.getElementById("password").value,
    };

    try {
        const respuesta = await fetch(`http://localhost:8085/api/administrador/update`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(admin),
        });

        if(respuesta.ok){
            alert("Usuario creado/modificado con exito");
            window.location.href = "tabla-administrador.component.html"; // Redirigir a la tabla de administrador
        }else{
            alert("Error al crear/modificar el usuario");
        }
    } catch (error) {
        console.error("Error en la petición", error);
        alert("Ocurrión un error al intetar crear/modificar el usuario");
    }
}