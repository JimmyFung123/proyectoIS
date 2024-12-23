async function cargarDetallesEntrenamiento() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const respuesta = await fetch(`http://localhost:8085/api/obtenerEntrenamiento/${id}`);
    const entrenamiento = await respuesta.json();

    if (entrenamiento) {
        document.getElementById("nombre").value = entrenamiento.nombre;
        document.getElementById("descripcion").value = entrenamiento.descripcion;
        document.getElementById("duracion").value = entrenamiento.duracion;
        document.getElementById("dificultad").value = entrenamiento.dificultad;
        document.getElementById("tipo").value = entrenamiento.tipo;
        document.getElementById("objetivo").value = entrenamiento.objetivo;
    } else {
        alert("Entrenamiento no encontrado");
    }
}

// Restringir la entrada de caracteres en el campo de nombre
let nombreInput = document.getElementById("nombre");
nombreInput.addEventListener("keypress", function(event) {
    const charCode = event.charCode;

    // Permitir solo letras (a-z, A-Z) y espacios (charCode 32)
    if ((charCode < 65 || charCode > 90) && // A-Z
        (charCode < 97 || charCode > 122) && // a-z
        charCode !== 32) { // espacio
        event.preventDefault(); // Evitar la entrada de caracteres no permitidos
    }

    // Verificar la longitud máxima
    if (nombreInput.value.length >= 25) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});

// Restringir la entrada de caracteres en el campo de nombre
let descripcionInput = document.getElementById("descripcion");
descripcionInput.addEventListener("keypress", function(event) {
    const charCode = event.charCode;

    // Permitir solo letras (a-z, A-Z) y espacios (charCode 32)
    if ((charCode < 65 || charCode > 90) && // A-Z
        (charCode < 97 || charCode > 122) && // a-z
        charCode !== 32) { // espacio
        event.preventDefault(); // Evitar la entrada de caracteres no permitidos
    }

    // Verificar la longitud máxima
    if (descripcionInput.value.length >= 50) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});


// Validación del campo de cédula
let duracionInput = document.getElementById("duracion");
let duracionError = document.getElementById("duracionError");

// Validar en el evento blur
duracionInput.addEventListener("blur", function() {
    const duracionValue = parseInt(duracionInput.value);

    // Verificar si el valor es un número y está en el rango correcto
    if (isNaN(duracionValue) || duracionValue < 5 || duracionValue >= 30) {
        duracionError.style.display = "inline"; // Mostrar mensaje de error
    } else {
        duracionError.style.display = "none"; // Ocultar mensaje de error
    }

});

// Restringir la entrada de caracteres en el campo de nombre
let tipoInput = document.getElementById("tipo");
tipoInput.addEventListener("keypress", function(event) {
    const charCode = event.charCode;

    // Permitir solo letras (a-z, A-Z) y espacios (charCode 32)
    if ((charCode < 65 || charCode > 90) && // A-Z
        (charCode < 97 || charCode > 122) && // a-z
        charCode !== 32) { // espacio
        event.preventDefault(); // Evitar la entrada de caracteres no permitidos
    }

    // Verificar la longitud máxima
    if (tipoInput.value.length >= 10) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});

// Restringir la entrada de caracteres en el campo de nombre
let objetivoInput = document.getElementById("objetivo");
objetivoInput.addEventListener("keypress", function(event) {
    const charCode = event.charCode;

    // Permitir solo letras (a-z, A-Z) y espacios (charCode 32)
    if ((charCode < 65 || charCode > 90) && // A-Z
        (charCode < 97 || charCode > 122) && // a-z
        charCode !== 32) { // espacio
        event.preventDefault(); // Evitar la entrada de caracteres no permitidos
    }

    // Verificar la longitud máxima
    if (objetivoInput.value.length >= 50) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});

async function guardarCambios() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const entrenamiento = {
        id: id,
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
    if (!entrenamiento.nombre) {
        mensajeError += "El nombre no puede estar vacío.\n";
        valid = false;
    }

    // Validar descripción
    if (!entrenamiento.descripcion) {
        mensajeError += "La descripción no puede estar vacía.\n";
        valid = false;
    }

    // Validar duración
    if (isNaN(entrenamiento.duracion) || entrenamiento.duracion <= 5 || entrenamiento.duracion >= 30) {
        mensajeError += "La duración debe estar entre 5 min y 30 min y no puede estar vacía.\n";
        valid = false;
    }

    // Validar tipo
    if (!entrenamiento.tipo) {
        mensajeError += "El tipo no puede estar vacío.\n";
        valid = false;
    }

    // Validar objetivo
    if (!entrenamiento.objetivo) {
        mensajeError += "El objetivo no puede estar vacío.\n";
        valid = false;
    }

    // Si alguna validación falla, mostrar el mensaje de error y evitar el registro
    if (!valid) {
        alert(mensajeError);
        return; // Salir de la función sin registrar
    }

    // Si todas las validaciones son correctas, proceder a actualizar el entrenamiento
    try {
        const respuesta = await fetch(`http://localhost:8085/api/guardarEntrenamientos`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(entrenamiento)
        });

        if (respuesta.ok) {
            alert("Entrenamiento actualizado con éxito");
            window.location.href = "../Tabla Entrenamiento/Tabla_Entrenamiento.html"; // Redirigir a la tabla de entrenamientos
        } else {
            alert("Error al actualizar el entrenamiento");
        }
    } catch (error) {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error al intentar actualizar el entrenamiento.");
    }
}


/*
async function guardarCambios() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const entrenamiento = {
        id: id,
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        duracion: parseInt(document.getElementById("duracion").value),
        dificultad: document.getElementById("dificultad").value,
        tipo: document.getElementById("tipo").value,
        objetivo: document.getElementById("objetivo").value
    };

    const respuesta = await fetch(`http://localhost:8081/api/guardarEntrenamientos`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(entrenamiento)
    });

    if (respuesta.ok) {
        alert("Entrenamiento actualizado con éxito");
        window.location.href = "tablaEntrenmiento.html"; // Redirigir a la tabla de entrenamientos
    } else {
        alert("Error al actualizar el entrenamiento");
    }
}
*/

// Llamar a la función para cargar los detalles del entrenamiento al cargar la página
document.addEventListener("DOMContentLoaded", cargarDetallesEntrenamiento);

function volver() {
    window.history.back(); // Regresar a la página anterior
}