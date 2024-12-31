let boton = document.getElementById("btnRegistrarEntrenamiento");

boton.addEventListener("click", evento=>{
    
    registrarEntrenamiento();  
});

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
    if (nombreInput.value.length >= 50) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});

// Restringir la entrada de caracteres en el campo de descripción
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
    if (descripcionInput.value.length >= 300) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});


// Validación del campo de duración
let duracionInput = document.getElementById("duracion");
let duracionError = document.getElementById("duracionError");

// Validar en el evento blur
duracionInput.addEventListener("blur", function() {
    const duracionValue = parseInt(duracionInput.value);

    // Verificar si el valor es un número y está en el rango duración
    if (isNaN(duracionValue) || duracionValue < 5 || duracionValue > 30) {
        duracionError.style.display = "inline"; // Mostrar mensaje de error
    } else {
        duracionError.style.display = "none"; // Ocultar mensaje de error
    }

});

// Restringir la entrada de caracteres en el campo de tipo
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

// Restringir la entrada de caracteres en el campo de objetivo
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
    if (objetivoInput.value.length >= 300) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});

let registrarEntrenamiento = async()=>{

let campos = {};

campos.nombre = document.getElementById("nombre").value;
campos.descripcion = document.getElementById("descripcion").value;
campos.duracion = parseInt(document.getElementById("duracion").value);
campos.dificultad = document.getElementById("dificultad").value;
campos.tipo = document.getElementById("tipo").value;
campos.objetivo = document.getElementById("objetivo").value;


// Validaciones
let mensajeError = "";
let valid = true;

// Validar nombre
if (!campos.nombre) {
    mensajeError += "El nombre no puede estar vacío.\n";
    valid = false;
}

if (!campos.descripcion) {
    mensajeError += "El descripcion no puede estar vacío.\n";
    valid = false;
}

// Validar duracion
if (isNaN(campos.duracion) || campos.duracion < 5 || campos.duracion > 30) {
    mensajeError += "La duracion debe estar entre 5 min y 30 min y no puede estar vacío.\n";
    valid = false;
}

if (!campos.tipo) {
    mensajeError += "El tipo no puede estar vacío.\n";
    valid = false;
}

if (!campos.objetivo) {
    mensajeError += "El objetivo no puede estar vacío.\n";
    valid = false;
}

if (!valid) {
    alert(mensajeError); 
    return; // Salir de la función sin registrar
}

console.log("Estoy antes del try");
// Si todas las validaciones son correctas, proceder a registrar el jugador
try {
    console.log("Estoy en el fetch");
    const peticion = await fetch("http://localhost:8085/api/guardarNuevoEntrenamiento",
        
        {
            method: 'POST',
            headers : { 
                'Accept': 'application/json',
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(campos) 
        });

        console.log("Estoy saliendo del fetch");

        if (peticion.ok) {
            console.log("Estoy en el if");
            alert("Entrenamiento actualizado con éxito");
            window.location.href = "../Tabla Entrenamiento/Tabla_Entrenamiento.html"; // Redirigir a la tabla de entrenamientos
        } else {
            console.log("Estoy en el else");
            alert("Error al actualizar el entrenamiento");
        }
} catch (error) {
    console.log("Estoy en el catch");
    console.error("Error en la petición:", error);
    alert("Ocurrió un error al intentar registrar el entrenamiento.");
}
}