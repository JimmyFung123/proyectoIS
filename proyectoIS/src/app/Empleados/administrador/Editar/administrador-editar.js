async function cargarAdministrador() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const petición = await fetch(`https://localhost:8085/api/administrador/${id}`);
    const administrador = await petición.json();

    if(administrador){
        document.getElementById("nombre").value = administrador.nombre;
        document.getElementById("cedula").value = administrador.cedula;
        document.getElementById("sexo").value = administrador.sexo;
        document.getElementById("edad").value = administrador.edad;
        document.getElementById("nacionalidad").value = administrador.nacionalidad;
        document.getElementById("correo").value = administrador.correo;
        document.getElementById("telefono").value = administrador.telefono;
        document.getElementById("rol").value = administrador.rol;
        document.getElementById("sueldo").value = administrador.sueldo;
        document.getElementById("stlaboral").value = administrador.stlaboral;
        document.getElementById("especializacion").value = administrador.especializacion;
        document.getElementById("username").value = administrador.username;
        document.getElementById("password").value = administrador.password;
    }else{
        alert("No se encontró el administrador");
    }
}

async function guardarCambios() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const administrador = {
        id: id,
        nombre: document.getElementById("nombre").value,
        cedula: document.getElementById("cedula").value,
        sexo: document.getElementById("sexo").value,
        edad: parseInt(document.getElementById("edad").value),
        nacionalidad: document.getElementById("nacionalidad").value,
        correo: document.getElementById("correo").value,
        telefono: Number(document.getElementById("telefono").value),
        rol: document.getElementById("rol").value,
        sueldo: parseFloat(document.getElementById("sueldo").value),
        stlaboral: document.getElementById("stlaboral").value, 
        especializacion: document.getElementById("especializacion").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
    }

    try {
        const petición = await fetch(`https://localhost:8085/api/administrador/update`, {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(administrador)
        })

        if(petición.ok){
            alert("Administrador actualizado con éxito");
            window.location.href = "administrador-tabla.html";
        }else{
            alert("Error al actualizar los datos del administrador");
        }
    } catch (error) {
        alert("Ocurrió un error al intentar actualizar el entrenamiento.");
    }
}

document.addEventListener("DOMContentLoaded", cargarAdministrador);

function volver(){
    window.history.back(); //Regresa a la página anterior
}