async function cargarEntrenador() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    //Validar que el ID no sea nulo o vacío
    if(!id){
        alert('No se proporcionó el ID del entrenador');
        return;
    }

    try {
        const peticion = await fetch(`http://localhost:8085/api/entrenador/${id}`);

        if(!peticion.ok){
            throw new Error('Error al cargar el entrenador');
        }

        const entrenador = await peticion.json();

        if(entrenador){
            document.getElementById("nombre").value = entrenador.nombre;
            document.getElementById("cedula").value = entrenador.cedula;
            document.getElementById("sexo").value = entrenador.sexo;
            document.getElementById("edad").value = entrenador.edad;
            document.getElementById("nacionalidad").value = entrenador.nacionalidad;
            document.getElementById("correo").value = entrenador.correo;
            document.getElementById("telefono").value = entrenador.telefono;
            document.getElementById("rol").value = entrenador.rol;
            document.getElementById("sueldo").value = entrenador.sueldo;
            document.getElementById("stlaboral").value = entrenador.stlaboral;
            document.getElementById("experiencia").value = entrenador.experiencia;
            document.getElementById("stContrato").value = entrenador.stContrato;
            document.getElementById("partDirigido").value = entrenador.partDirigido;
            document.getElementById("entrenandoEquipo").value = entrenador.entrenandoEquipo;
        }else{
            alert("No se encontró el entrenador");
        }
    } catch (error) {
        alert("Ocurrió un error: "+error.message);
    }
}