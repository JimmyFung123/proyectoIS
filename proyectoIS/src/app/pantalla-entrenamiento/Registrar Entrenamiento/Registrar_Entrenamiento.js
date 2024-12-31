let boton = document.getElementById("btnRegistrarEntrenamiento");

boton.addEventListener("click", async evento => {
    evento.preventDefault(); // Evitar el envío del formulario

    // Recoger los datos del formulario
    let campos = {
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        duracion: parseInt(document.getElementById("duracion").value),
        dificultad: document.getElementById("dificultad").value,
        tipo: document.getElementById("tipo").value,
        objetivo: document.getElementById("objetivo").value
    };

    // Validaciones
    let mensajeError = "";
    let valid = true;

    // Validar nombre
    if (!campos.nombre) {
        mensajeError += "El nombre no puede estar vacío.\n";
        valid = false;
    }

    // Validar duración
    if (isNaN(campos.duracion) || campos.duracion < 5 || campos.duracion > 30) {
        mensajeError += "La duración debe estar entre 5 y 30 minutos.\n";
        valid = false;
    }

    // Validar descripción
    if (!campos.descripcion) {
        mensajeError += "La descripción no puede estar vacía.\n";
        valid = false;
    }

    // Validar tipo
    if (!campos.tipo) {
        mensajeError += "El tipo no puede estar vacío.\n";
        valid = false;
    }

    // Validar objetivo
    if (!campos.objetivo) {
        mensajeError += "El objetivo no puede estar vacío.\n";
        valid = false;
    }

    // Si alguna validación falla, mostrar el mensaje de error y evitar el registro
    if (!valid) {
        alert(mensajeError);
        return; // Salir de la función sin registrar
    }

    try {
        const peticion = await fetch("http://localhost:8085/api/guardarNuevoEntrenamiento", {
            method: 'POST',
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(campos) 
        });

        if (peticion.ok) {
            alert("Entrenamiento registrado con éxito.");
            window.location.href = '../Tabla Entrenamiento/Tabla_Entrenamiento.html'; // Redirigir a la tabla
        } else {
            alert("Error al registrar el entrenamiento. Intente nuevamente.");
        }
    } catch (error) {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error. Por favor, intente más tarde.");
    }
});

// Validaciones de los campos en el evento blur
document.getElementById("nombre").addEventListener("blur", function() {
    const nombreValue = this.value.trim();
    if (nombreValue.length < 2) {
        alert("El nombre debe tener al menos 2 caracteres.");
    }
});

document.getElementById("duracion").addEventListener("blur", function() {
    const duracionValue = parseInt(this.value);
    if (isNaN(duracionValue) || duracionValue < 5 || duracionValue > 30) {
        alert("La duración debe estar entre 5 y 30 minutos.");
    }
});

// Puedes agregar más validaciones para otros campos de manera similar