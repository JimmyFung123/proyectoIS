async function cargarAdministrador() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    
    //Valider que el ID no sea nulo o vacío
    if(!id){
        alert('No se proporcionó el ID del administrador');
        return;
    }

    try {
        const peticion = await fetch(`http://localhost:8085/api/administrador/${id}`);
        
        if(!peticion.ok){
            throw new Error('Error al cargar el administrador');
        }
        
        const administrador = await peticion.json();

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
            document.getElementById("experiencia").value = administrador.experiencia;
            document.getElementById("especializacion").value = administrador.especializacion;
        }else{
            alert("No se encontró el administrador");
        }
    } catch (error) {
        alert("Ocurrió un error: "+error.message);
    }
        
}

async function guardarCambios() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    
    if(document.getElementById("rol").value === "Administrador"){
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
            experiencia: parseInt(document.getElementById("experiencia").value),
            username: "",
            password: ""
        };
    
        try {
            const peticion = await fetch(`http://localhost:8085/api/administrador/update`, {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(administrador)
            })
    
            if(peticion.ok){
                alert("Administrador actualizado con éxito");
                window.location.href = "administrador-tabla.html";
            }else{
                alert("Error al actualizar los datos del administrador");
            }
        } catch (error) {
            alert("Ocurrió un error al intentar actualizar el entrenamiento.");
        }
    }else if(document.getElementById("rol").value === "Entrenador"){
        const entrenador = {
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
            experiencia: parseInt(document.getElementById("experiencia").value),
            username: "",
            password: "",
            stcontrato: "",
            partdirigido: 0,
            entrenandoEquipo: ""
        };

        try {
            const peticion = await fetch(`http://localhost:8085/api/entrenador/update`, {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(entrenador)
            })

            if(peticion.ok){
                alert("Entrenador actualizado con éxito. Ir a la tabla de entrenadores para terminar de agregar los demás datos.");
                window.location.href = "administrador-tabla.html";
            }else{
                alert("Error al actualizar los datos del entrenador.");
            }

        } catch (error) {
            alert("Ocurrió un error al intentar actualizar el entrenador.");
        }
    }else{
        const personal = {
            id: id,
            nombre: document.getElementById("nombre").value,
            cedula: parseInt(document.getElementById("cedula").value),
            sexo: document.getElementById("sexo").value,
            edad: parseInt(document.getElementById("edad").value),
            nacionalidad: document.getElementById("nacionalidad").value,
            correo: document.getElementById("correo").value,
            telefono: Number(document.getElementById("telefono").value),
            rol: document.getElementById("rol").value,
            sueldo: parseFloat(document.getElementById("sueldo").value),
            stlaboral: document.getElementById("stlaboral").value,
            experiencia: parseInt(document.getElementById("experiencia").value),
        }

        try {
            const peticion = await fetch(`http://localhost:8085/api/personal/update`, {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(personal)
            })

            if(peticion.ok){
                alert("Personal actualizado con éxito.");
                window.location.href = "administrador-tabla.html";
            }else{
                alert("Error al actualizar los datos del personal.");
            }

        } catch (error) {
            alert("Ocurrió un error al intentar actualizar el personal.");
        }
    }
    
}

document.addEventListener("DOMContentLoaded", cargarAdministrador);

function volver(){
    window.history.back(); //Regresa a la página anterior
}