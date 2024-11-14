let boton = document.getElementById("btnRegistrarAdministrador");

boton.addEventListener("click", evento=>{
    
    registrarAdministrador();  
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
    if (nombreInput.value.length >= 25) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});

//Hasta aqui se valida el nombre 

// Validación del campo de cédula
let cedulaInput = document.getElementById("cedula");
let cedulaError = document.getElementById("cedulaError");

// Validar en el evento blur
cedulaInput.addEventListener("blur", function() {
    const cedulaValue = Number(cedulaInput.value);

    // Verificar si el valor es un número y está en el rango correcto
    if (isNaN(cedulaValue) || cedulaValue < 10000000 || cedulaValue > 40000000) {
        cedulaError.style.display = "inline"; // Mostrar mensaje de error
    } else {
        cedulaError.style.display = "none"; // Ocultar mensaje de error
    }

});

// Limpiar el mensaje de error en el evento focus
cedulaInput.addEventListener("focus", function() {
    cedulaError.style.display = "none"; // Ocultar mensaje de error al enfocar el campo
});
//Hasta aqui se valida la cedula

// Validación del campo de edad
let edadInput = document.getElementById("edad");
let edadError = document.getElementById("edadError");

// Validar en el evento blur
edadInput.addEventListener("blur", function() {
    const edadValue = parseInt(edadInput.value);

    // Verificar si el valor es un número y está en el rango correcto
    if (isNaN(edadValue) || edadValue < 20 || edadValue > 60) {
        edadError.style.display = "inline"; // Mostrar mensaje de error
    } else {
        edadError.style.display = "none"; // Ocultar mensaje de error
    }
});

// Limpiar el mensaje de error en el evento focus
edadInput.addEventListener("focus", function() {
    edadError.style.display = "none"; // Ocultar mensaje de error al enfocar el campo
});
//Hasta aqui llega validad edad

// Restringir la entrada de caracteres en el campo de nombre
let nacionalidadInput = document.getElementById("nacionalidad");
nacionalidadInput.addEventListener("keypress", function(event) {
    const charCode = event.charCode;

    // Permitir solo letras (a-z, A-Z) y espacios (charCode 32)
    if ((charCode < 65 || charCode > 90) && // A-Z
        (charCode < 97 || charCode > 122) && // a-z
        charCode !== 32) { // espacio
        event.preventDefault(); // Evitar la entrada de caracteres no permitidos
    }

    // Verificar la longitud máxima
    if (nacionalidadInput.value.length >= 24) {
        event.preventDefault(); // Evitar que se escriban más caracteres
    }
});
//Hasta aquí llega validar nacionalidad

//validacion de telefono
let telefonoInput = document.getElementById("telefono");
let telefonoError = document.getElementById("telefonoError");

// Validar en el evento blur
telefonoInput.addEventListener("blur", function() {
    const telefonoValue = Number(telefonoInput.value);

    // Verificar si el valor es un número y está en el rango correcto
    if (isNaN(telefonoValue) || telefonoValue < 4120000000 || telefonoValue > 4269999999) {
        telefonoError.style.display = "inline"; // Mostrar mensaje de error
    } else if((telefonoValue>=4120000000 && telefonoValue<=4129999999) //Si el número pertenece a alguna de las
            ||(telefonoValue>=4140000000 && telefonoValue<=4149999999) //telefónicas de Venezuela, si es un 412,
            ||(telefonoValue>=4160000000 && telefonoValue<=4169999999) //414, 416, 424 o 426
            ||(telefonoValue>=4240000000 && telefonoValue<=4249999999)
            ||(telefonoValue>=4260000000 && telefonoValue<=4269999999)){ 
        telefonoError.style.display = "none"; // Ocultar mensaje de error
    }else{
        telefonoError.style.display = "inline"; // Mostrar mensaje de error
    }
});

// Limpiar el mensaje de error en el evento focus
telefonoInput.addEventListener("focus", function() {
    telefonoError.style.display = "none"; // Ocultar mensaje de error al enfocar el campo
});
//Hasta aqui llega validad telefono

// Validación del campo de sueldo
let sueldoInput = document.getElementById("sueldo");
let sueldoError = document.getElementById("sueldoError");

// Validar en el evento blur
sueldoInput.addEventListener("blur", function() {
    const sueldoValue = parseInt(sueldoInput.value);

    // Verificar si el valor es un número y está en el rango correcto
    if (isNaN(sueldoValue) || sueldoValue < 50.00 || sueldoValue > 1500.99) {
        sueldoError.style.display = "inline"; // Mostrar mensaje de error
    } else {
        sueldoError.style.display = "none"; // Ocultar mensaje de error
    }
});

// Limpiar el mensaje de error en el evento focus
sueldoInput.addEventListener("focus", function() {
    sueldoEsueldorror.style.display = "none"; // Ocultar mensaje de error al enfocar el campo
});

// Validación del campo de experiencia
let experienciaInput = document.getElementById("experiencia");
let experienciaError = document.getElementById("experienciaError");

// Validar en el evento blur
experienciaInput.addEventListener("blur", function() {
    const experienciaValue = parseFloat(experienciaInput.value);

    // Verificar si el valor es un número y está en el rango correcto
    if (isNaN(experienciaValue) || experienciaValue < 1.00 || experienciaValue > 1.75) {
        experienciaError.style.display = "inline"; // Mostrar mensaje de error
    } else {
        experienciaError.style.display = "none"; // Ocultar mensaje de error
    }
});

// Limpiar el mensaje de error en el evento focus
experienciaInput.addEventListener("focus", function() {
    experienciaError.style.display = "none"; // Ocultar mensaje de error al enfocar el campo
});
//Hasta aqui llega la validacion de experiencia


let registrarAdministrador = async()=>{

    let campos = {};

    campos.nombre = document.getElementById("nombre").value;
    campos.cedula = Number(document.getElementById("cedula").value);
    campos.sexo = document.getElementById("sexo").value;
    campos.edad = parseInt(document.getElementById("edad").value);
    campos.nacionalidad = document.getElementById("nacionalidad").value;
    campos.correo = document.getElementById("correo").value;
    campos.telefono = Number(document.getElementById("telefono").value);
    campos.rol = "Administrador";
    campos.sueldo = parseFloat(document.getElementById("sueldo").value);
    campos.stlaboral = document.getElementById("stLaboral").value;
    campos.experencia = parseInt(document.getElementById("experiencia").value);
    campos.username = "";
    campos.contrasena = "";
    campos.especializacion = document.getElementById("especializacion").value;
    /////////////////////////////////////////////////////////////////////////////////////////////////////


    // Validaciones
    let mensajeError = "";
    let valid = true;

    // Validar nombre
    if (!campos.nombre) {
        mensajeError += "El nombre no puede estar vacío.\n";
        valid = false;
    }

    // Validar cédula
    if (isNaN(campos.cedula) || campos.cedula < 10000000 || campos.cedula > 40000000) {
        mensajeError += "La cédula debe ser un número entre 10,000,000 y 40,000,000 y no puede estar vacío.\n";
        valid = false;
    }

    // Validar edad
    if (isNaN(campos.edad) || campos.edad < 20 || campos.edad >= 60) {
        mensajeError += "La edad debe estar entre 20 y 60 años y no puede estar vacía.\n";
        valid = false;
    }

    // Validar nacionalidad
    if (!campos.nacionalidad) {
        mensajeError += "La nacionalidad no puede estar vacía.\n";
        valid = false;
    }

    // Validar telefono
    if (isNaN(campos.telefono) || campos.telefono < 4120000000 || campos.telefono > 4269999999) {
        mensajeError += "El telefono solo permite estos 4 digitos: 412, 414, 416, 424 o 426.\n";
        valid = false;
    }else if((campos.telefono<4120000000 && campos.telefono>4129999999) //Si el número pertenece a alguna de las
            ||(campos.telefono<4140000000 && campos.telefono>4149999999) //telefónicas de Venezuela, si es un 412,
            ||(campos.telefono<4160000000 && campos.telefono>4169999999) //414, 416, 424 o 426
            ||(campos.telefono<4240000000 && campos.telefono>4249999999)
            ||(campos.telefono<4260000000 && campos.telefono>4269999999)){ 
                mensajeError += "El telefono solo permite estos 4 digitos: 412, 414, 416, 424 o 426.\n";
                valid = false;
    }

    // Validar sueldo
    if (isNaN(campos.sueldo) || campos.sueldo < 50.00 || campos.sueldo > 1500.99) {
        mensajeError += "El sueldo debe estar entre 50.00 y 1500.00 $, y no puede estar vacío.\n";
        valid = false;
    }

    // Validar experiencia
    if (isNaN(campos.experencia) || campos.experencia < 5 || campos.experencia > 50) {
        mensajeError += "La experiencia debe estar entre 5 y 50 años y no puede estar vacía.\n";
        valid = false;
    }

// Si alguna validación falla, mostrar el mensaje de    // Si alguna validación falla, mostrar el mensaje de error y evitar el registro
    if (!valid) {
        alert(mensajeError); 
        return; // Salir de la función sin registrar
    }

    // Si todas las validaciones son correctas, proceder a registrar el Administrador
    
    const peticion = await fetch("http://localhost:8085/api/administrador/save", {
        method: 'POST',
        headers: { 
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(campos) 
    });
    if (peticion.ok) {
        alert("Administrador registrado exitosamente.");
        // Aquí puedes agregar lógica adicional, como limpiar el formulario o redirigir a otra página
        document.querySelector("form").reset(); // Limpiar el formulario
        // También puedes ocultar los mensajes de error si es necesario
        document.getElementById("cedulaError").style.display = "none"; // Ocultar el mensaje de error
    } else {
        alert("Error al registrar el Administrador. Intente nuevamente.");
    }
    /*try {
        const peticion = await fetch("http://localhost:8085/api/administrador/save", {
            method: 'POST',
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(campos) 
        });

        if (peticion.ok) {
            alert("Administrador registrado exitosamente.");
            // Aquí puedes agregar lógica adicional, como limpiar el formulario o redirigir a otra página
            document.querySelector("form").reset(); // Limpiar el formulario
            // También puedes ocultar los mensajes de error si es necesario
            document.getElementById("cedulaError").style.display = "none"; // Ocultar el mensaje de error
        } else {
            alert("Error al registrar el Administrador. Intente nuevamente.");
        }
    } catch (error) {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error al intentar registrar el Administrador.");
    }*/
};