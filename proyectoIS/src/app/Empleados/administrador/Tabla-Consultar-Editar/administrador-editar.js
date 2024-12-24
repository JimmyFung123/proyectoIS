document.addEventListener("DOMContentLoaded", async() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if(id){
        const administrador = await obtenerAdministrador(id);
        llenarFormulario(administrador);
    }

    document.getElementById("btnGuardarCambios").addEventListener("click", async(event) => {
        event.preventDefault();
        const administrador = await obtenerAdministrador(id);
        await guardarCambios(administrador, id);
    });
})

async function obtenerAdministrador(id){
    const respuesta = await fetch(`http://localhost:8085/api/administrador/${id}`);
    if(!respuesta.ok){
        throw new Error("Error al obtener el administrador");
    }
    return await respuesta.json();
}

function llenarFormulario(administrador){
    document.getElementById("nombre").value = administrador.nombre;
    document.getElementById("cedula").value = administrador.cedula;
    document.getElementById("sexo").value = administrador.sexo;
    document.getElementById("edad").value = administrador.edad;
    document.getElementById("nacionalidad").value = administrador.nacionalidad;
    document.getElementById("email").value = administrador.correo;
    
    const telf = administrador.telefono;
    const splitTelf = telf.split("-");
    document.getElementById("num").value = splitTelf[0];
    document.getElementById("telefono").value = splitTelf[1];

    document.getElementById("rol").value = administrador.rol;
    document.getElementById("sueldo").value = administrador.sueldo;
    document.getElementById("stLaboral").value = administrador.stlaboral;
    document.getElementById("experiencia").value = administrador.experiencia;
    document.getElementById("especializacion").value = administrador.especializacion;
}

//Registrar la entrada de caracteres en los campos de nombre
let nombreInput = document.getElementById("nombre");
let nombreError = document.getElementById("nombreError");

//Validar en el evento blur
nombreInput.addEventListener("blur", ()=>{
    let nombreValue = nombreInput.value.trim();

    if(nombreValue <2){
        nombreError.style.display = "inline";
    }else{
        nombreError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
nombreInput.addEventListener("focus", ()=>{
    nombreError.style.display = "none";
})

//Entrada de caracteres permitidos en el campo nombre
nombreInput.addEventListener("keypress", (evento)=>{
    const charCode = evento.charCode;

    //Permite solo letras, espacios, guiones y apóstrofes
    if((charCode < 65 || charCode > 90) &&  //Letras mayúsculas
        (charCode < 97 || charCode > 122) && //Letras minúsculas
        (charCode != 32 && charCode != 45 && charCode != 39) ){ //Espacio, guion y apóstrofe
            evento.preventDefault();
    }

    //Verificar la longitud del campo nombre
    if(nombreInput.value.length >= 30){
        evento.preventDefault();
    }

})
//Termina la validación del campo nombre

//Validación del campo cédula
let cedulaInput = document.getElementById("cedula");
let cedulaError = document.getElementById("cedulaError");

//Validar en el evento blur
cedulaInput.addEventListener("blur", ()=>{
    const cedulaValue = parseInt(cedulaInput.value);

    //Verificar si la cédula es un número y esta en el rgo correcto
    if(isNaN(cedulaValue) || cedulaValue < 10000000 || cedulaValue > 40000000){
        cedulaError.style.display = "inline";
    }else{
        cedulaError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
cedulaInput.addEventListener("focus", function(){
    cedulaError.style.display = "none";
})
//Termina la validación del campo cédula

//Validación del campo edad
let edadInput = document.getElementById("edad");
let edadError = document.getElementById("edadError");

//Validar en el evento blur
edadInput.addEventListener("blur", function(){
    const edadValue = parseInt(edadInput.value);

    //Verificar si la edad es un número y esta en el rango correcto
    if(isNaN(edadValue) || edadValue < 20 || edadValue > 80){
        edadError.style.display = "inline";
    }else{
        edadError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
edadInput.addEventListener("focus", function(){
    edadError.style.display = "none";
})
//Termina la validación del campo edad

// Restringir la entrada de caracteres en el campo de nacionalidad
let nacionalidadInput = document.getElementById("nacionalidad");
let nacionalidadError = document.getElementById("nacionalidadError"); 

// Validar en el evento blur
nacionalidadInput.addEventListener("blur", function() {
    const nacionalidadValue = nacionalidadInput.value.trim(); 

    // Verificar si el campo está vacío o tiene menos de 2 caracteres
    if (nacionalidadValue.length < 2) {
        nacionalidadError.style.display = "inline"; 
    } else {
        nacionalidadError.style.display = "none"; 
    }
});

// Limpiar el mensaje de error en el evento focus
nacionalidadInput.addEventListener("focus", function() {
    nacionalidadError.style.display = "none"; 
});

// Restringir la entrada de caracteres permitidos
nacionalidadInput.addEventListener("keypress", function(event) {
    const charCode = event.charCode;

    // Permitir solo letras (a-z, A-Z) y espacios (charCode 32)
    if ((charCode < 65 || charCode > 90) && // A-Z
        (charCode < 97 || charCode > 122) && // a-z
        charCode !== 32) { // espacio
        event.preventDefault(); 
    }

    // Verificar la longitud máxima
    if (nacionalidadInput.value.length >= 25) {
        event.preventDefault(); 
    }
});
//Termina la validación del campo nacionalidad

//Validación del campo correo
let emailInput = document.getElementById("email");
let emailError = document.getElementById("emailError");

//Validar en el evento blur
emailInput.addEventListener("blur", function(){
    const emailValue = emailInput.value.trim();

    //Verificar si el campo está vacío
    if(emailValue.length < 1){
        emailError.style.display = "inline";
    }else{
        emailError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
emailInput.addEventListener("focus", function(){
    emailError.style.display = "none";
})

//Entrada de caracteres permitidos en el campo email
emailInput.addEventListener("keypress", function(evento){
    const charCode = evento.charCode;

    //Permite letras, números, guiones, guiones bajos, puntos y arrobas
    if((charCode < 65 && charCode > 90) && //A-Z
        (charCode < 97 && charCode > 122) &&  //a-z
        (charCode < 48 && charCode > 57) &&  //0-9
        (charCode !== 32) && //espacio
        (charCode !== 45) && //guion
        (charCode !== 95) && //guion bajo
        (charCode !== 46) && //punto
        (charCode !== 64)){ //arroba
            evento.preventDefault();
    }
})
//Termina la validación del campo email

//Validación del campo teléfono
let telefonoInput = document.getElementById("telefono");
let telefonoError = document.getElementById("telefonoError");

//Validar en el evento blur
telefonoInput.addEventListener("blur", function(){
    const telefonoValue = telefonoInput.value.trim();

    //Verificar si el campo está vacío o tiene menos o más de 7 dígitos
    if(telefonoValue.length < 7 || telefonoValue.length > 7 || isNaN(telefonoValue)){
        telefonoError.style.display = "inline";
    }else{
        telefonoError.style.display = "none";
    }

})

//Limpiar el mensaje de error en el evento focus
telefonoInput.addEventListener("focus", function(){
    telefonoError.style.display = "none";
})

//Entrada de caracteres permitidos en el campo teléfono
telefonoInput.addEventListener("keypress", function(evento){
    const charCode = evento.charCode;

    //Permite números
    if(charCode < 48 || charCode > 57){ //0-9
        evento.preventDefault();
    }
})
//Termina la validación del campo teléfono

//Validación del campo sueldo
let sueldoInput = document.getElementById("sueldo");
let sueldoError = document.getElementById("sueldoError");

//Validar en el evento blur
sueldoInput.addEventListener("blur", function(){
    const sueldoValue = parseFloat(sueldoInput.value);

    //Verificar si el campo está vacío o que cumpla con el rgo permitido
    if(isNaN(sueldoValue) || sueldoValue < 3.60 || sueldoValue > 3000.00){
        sueldoError.style.display = "inline";
    }else{
        sueldoError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
sueldoInput.addEventListener("focus", function(){
    sueldoError.style.display = "none";
})
//Termina la validación del campo sueldo

//Validación del campo experiencia
let experienciaInput = document.getElementById("experiencia");
let experienciaError = document.getElementById("experienciaError");

//Validar en el evento blur
experienciaInput.addEventListener("blur", function(){
    const experienciaValue = parseInt(experienciaInput.value);

    //Verificar si el campo está vacío o que cumpla con el rgo permitido
    if(isNaN(experienciaValue) || experienciaValue < 0 || experienciaValue > 60){
        experienciaError.style.display = "inline";
    }else{
        experienciaError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
experienciaInput.addEventListener("focus", function(){
    experienciaError.style.display = "none";
})
//Termina la validación del campo experiencia

async function guardarCambios(administrador,id){
    
    try{
        let campos = {};
        let cedula = true; let correo = true; let telefono = true;


        campos.nombre = document.getElementById("nombre").value;
        if(administrador.cedula === parseInt(document.getElementById("cedula").value)){
            campos.cedula = parseInt(document.getElementById("cedula").value);
        }else{
            campos.cedula = parseInt(document.getElementById("cedula").value);
            cedula = false;
        }
        
        campos.sexo = document.getElementById("sexo").value;
        campos.edad = parseInt(document.getElementById("edad").value);
        campos.nacionalidad = document.getElementById("nacionalidad").value;
        if(administrador.correo === document.getElementById("email").value){
            campos.correo = document.getElementById("email").value;
        }else{
            campos.correo = document.getElementById("email").value;
            correo = false;
        }

        if(administrador.telefono === (document.getElementById("num").value + "-" + document.getElementById("telefono").value)){
            campos.telefono = (document.getElementById("num").value + "-" + document.getElementById("telefono").value);
        }else{
            campos.telefono = (document.getElementById("num").value + "-" + document.getElementById("telefono").value);
            telefono = false;
        }

        campos.rol = document.getElementById("rol").value;
        campos.sueldo = parseFloat(document.getElementById("sueldo").value);
        campos.stlaboral = document.getElementById("stLaboral").value;
        campos.experiencia = parseInt(document.getElementById("experiencia").value);
        campos.especializacion = document.getElementById("especializacion").value;
        campos.username = "";
        campos.password = "";

        //Validaciones
        let valid = true;
        let mensajeError = "";

        if(!campos.nombre || campos.nombre.length < 2 || campos.nombre.length > 30){
            mensajeError += "El nombre no puede estar vacío y solo se permiten de 2 a 30 caracteres.\n";
            valid = false;
        }

        if(isNaN(campos.cedula) || campos.cedula <= 10000000 || campos.cedula >= 40000000){
            mensajeError += "La cédula debe ser un número entre 10,000,000 y 40,000,000 y no puede estar vacío.\n";;
            valid = false;
        }else if(!cedula){
            const existeCedula = await verificarCedula(campos.cedula);
            if(existeCedula){
                mensajeError += "La cédula ya existe en el sistema.\n";
                valid = false;
            }
        }

        if(isNaN(campos.edad) || campos.edad < 20 || campos.edad > 80){
            mensajeError += "La edad debe de ser un número entre 20 y 80, y no puede estar vacía.\n";
            valid = false;
        }

        if(!campos.nacionalidad || campos.nacionalidad.length < 3 || campos.nacionalidad.length > 25){
            mensajeError += "La nacionalidad no puede estar vacía y solo se permiten de 3 a 25 caracteres.\n";
            valid = false;
        }

        if(!campos.correo){
            mensajeError += "El correo no puede estar vacío.\n";
            valid = false;
        }else if(!correo){
            const existeCorreo = await verificarCorreo(campos.correo);
            if(existeCorreo){
                mensajeError += "El correo ya existe en el sistema.\n";
                valid = false;
            }
        }

        if(!campos.telefono || campos.telefono.length < 12 || campos.telefono.length > 12){
            mensajeError += "El teléfono no puede estar vacío y debe tener 7 dígitos.\n";
            valid = false;
        }else if(!telefono){
            const existeTelefono = await verificarTelefono(campos.telefono);
            if(existeTelefono){
                mensajeError += "El teléfono ya existe en el sistema.\n";
                valid = false;
            }
        }

        if(isNaN(campos.sueldo) || campos.sueldo < 3.60 || campos.sueldo > 3000.00){
            mensajeError += "El sueldo debe ser un número entre $3.60 y $3000.00, y no puede estar vacío.\n";
            valid = false;
        }

        if(isNaN(campos.experiencia) || campos.experiencia < 0 || campos.experiencia > 60){
            mensajeError += "La experiencia debe ser un número entre 0 y 60, y no puede estar vacía.\n";
            valid = false;
        }

        if(!valid){
            alert(mensajeError);
            return;
        }else{
            const respuesta = await fetch(`http://localhost:8085/api/administrador/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(campos),
            });

            if(respuesta.ok){
                alert("Se ha actualizado el administrador con éxito.");
                window.location.href = "/proyectoIS/src/app/Empleados/administrador/Tabla-Consultar-Editar/administrador-tabla.html";
            }else{
                alert("Ocurrió un error al actualizar el administrador.");
            }
        }
    }catch(error){
        console.error("Error al registrar administrador:", error);
        alert("Ocurrió un error. Intentelo más tarde.");
    }

}

let verificarCedula = async(cedula) => {
    const respuesta = await fetch(`http://localhost:8085/api/administrador/exist/${cedula}`);
    return await respuesta.json();
}

let verificarCorreo = async(correo) => {
    const respuesta = await fetch(`http://localhost:8085/api/administrador/exist2/${correo}`);
    return await respuesta.json();
}

let verificarTelefono = async(telefono) => {
    const respuesta = await fetch(`http://localhost:8085/api/administrador/exist3/${telefono}`);
    return await respuesta.json();
}

/*async function cargarAdministrador() {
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
            document.getElementById("email").value = administrador.correo;
            document.getElementById("telefono").value = administrador.telefono;
            document.getElementById("rol").value = administrador.rol;
            document.getElementById("sueldo").value = administrador.sueldo;
            document.getElementById("stLaboral").value = administrador.stlaboral;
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
}*/