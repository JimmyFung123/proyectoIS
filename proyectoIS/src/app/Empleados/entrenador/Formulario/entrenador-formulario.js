let boton = document.getElementById("btnEntrenador")

let verificarCedula = async (cedula,num)=>{
    try {
        let respuesta;
        if(num===1){
            respuesta = await fetch(`http://localhost:8085/api/entrenador/exist/${cedula}`);  
        }else if(num===2){
            respuesta = await fetch(`http://localhost:8085/api/personal/exist/${cedula}`);
        }else{
            respuesta = await fetch(`http://localhost:8085/api/administrador/exist/${cedula}`);
        }

        if(!respuesta.ok){
            throw new Error("Error en la petición: ", respuesta.status);
        }else{
            return await respuesta.json(); //Retorna true o false para cedula
        }
    } catch (error) {
        console.error("Error al verificar la cedula: ", error);
        return false;
    }
}

let verificarEmail = async (email, num)=>{
    try {
        let respuesta;
        if(num===1){
            respuesta = await fetch(`http://localhost:8085/api/entrenador/exist2/${email}`);
        }else if(num===2){
            respuesta = await fetch(`http://localhost:8085/api/personal/exist2/${email}`);
        }else{
            respuesta = await fetch(`http://localhost:8085/api/administrador/exist2/${email}`);
        }

        if(!respuesta.ok){
            throw new Error("Error en la petición: ", respuesta.status);
        }else{
            return await respuesta.json(); //Retorna true o false para email
        }
    } catch (error) {
        console.error("Error al verificar el email: ", error);
        return false;
    }
}

let verificarTelefono = async (telefono, num)=>{
    try {
        let respuesta;
        if(num===1){
            respuesta = await fetch(`http://localhost:8085/api/entrenador/exist3/${telefono}`);
        }else if(num===2){
            respuesta = await fetch(`http://localhost:8085/api/personal/exist3/${telefono}`);
        }else{
            respuesta = await fetch(`http://localhost:8085/api/administrador/exist3/${telefono}`);
        }

        if(!respuesta.ok){
            throw new Error("Error en la petición: ", respuesta.status);
        }else{
            return await respuesta.json(); //Retorna true o false para telefono
        }
    } catch (error) {
        console.error("Error al verificar el telefono: ", error);
        return false;
    }
}

boton.addEventListener("click", async evento=>{
    evento.preventDefault();

    if(!isNaN(document.getElementById("cedula").value) ){
        const cedula = document.getElementById("cedula").value;
        
        if(await verificarCedula(cedula,1)){
            alert("Existe un entrenador registrado con esa misma cedula");
            return;
        }else if(await verificarCedula(cedula,2)){
            alert("Existe un empleado común registrado con esa misma cedula");
            return;
        }else if(await verificarCedula(cedula,3)){
            alert("Existe un administrador registrado con esa misma cedula");
            return;
        }

    }else{
        alert("No hay ningún valor en el campo cédula");
        return;
    }

    if(document.getElementById("email").value != ""){
        const email = document.getElementById("email").value;
        
        if(await verificarEmail(email,1)){
            alert("Existe un entrenador registrado con ese mismo email");
            return;
        }else if(await verificarEmail(email,2)){
            alert("Existe un empleado común registrado con ese mismo email");
            return;
        }else if(await verificarEmail(email,3)){
            alert("Existe un administrador registrado con ese mismo email");
            return;
        }
    } else{
        alert("No hay ningún valor en el campo correo");
        return;
    }

    if(document.getElementById("telefono").value !== ""){
        const telefono = document.getElementById("num").value + "-" + document.getElementById("telefono").value;

        if(await verificarTelefono(telefono,1)){
            alert("Existe un entrenador registrado con ese mismo teléfono");
            return;
        }else if(await verificarTelefono(telefono,2)){
            alert("Existe un empleado común registrado con ese mismo teléfono");
            return;
        }else if(await verificarTelefono(telefono,3)){
            alert("Existe un administrador registrado con ese mismo teléfono");
            return;
        }
    }else{
        alert("No hay ningún valor en el campo teléfono");
        return;
    }
    
    registrarEntrenador();
})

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

//Validación del campo partDirigido
let partDirigidoInput = document.getElementById("partDirigido");
let partDirigidoError = document.getElementById("partDirigidoError");

//Validar en el evento blur
partDirigidoInput.addEventListener("blur", function(){
    const partDirigidoValue = parseInt(partDirigidoInput.value);

    //Verificar si el campo está vacío o que cumpla con el rgo permitido
    if(isNaN(partDirigidoValue) || partDirigidoValue < 0 || partDirigidoValue > 200){
        partDirigidoError.style.display = "inline";
    }else{
        partDirigidoError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
partDirigidoInput.addEventListener("focus", function(){
    partDirigidoError.style.display = "none";
})
//Termina la validación del campo partDirigido

//Validación del campo equipoDirigido
let equipoDirigidoInput = document.getElementById("equipoDirigido");
let equipoDirigidoError = document.getElementById("equipoDirigidoError");

//Validar en el evento blur
equipoDirigidoInput.addEventListener("blur", function(){
    const equipoDirigidoValue = equipoDirigidoInput.value.trim();

    //Verificar si el campo está vacío o tiene menos de 2 caracteres
    if(equipoDirigidoValue.length < 2){
        equipoDirigidoError.style.display = "inline";
    }else{
        equipoDirigidoError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
equipoDirigidoInput.addEventListener("focus", function(){
    equipoDirigidoError.style.display = "none";
})
//Termina la validación del campo equipoDirigido

let registrarEntrenador = async()=>{
    
    try {
        let campos = {};

        campos.nombre = document.getElementById("nombre").value;
        campos.cedula = Number(document.getElementById("cedula").value);
        campos.sexo = document.getElementById("sexo").value;
        campos.edad = parseInt(document.getElementById("edad").value);
        campos.nacionalidad = document.getElementById("nacionalidad").value;
        campos.correo = document.getElementById("email").value;
        campos.telefono = document.getElementById("num").value + "-" + document.getElementById("telefono").value;
        campos.rol = document.getElementById("rol").value;
        campos.sueldo = parseFloat(document.getElementById("sueldo").value); 
        campos.stlaboral = document.getElementById("stLaboral").value;
        campos.experiencia = parseInt(document.getElementById("experiencia").value);
        campos.stcontrato = document.getElementById("stContrato").value;
        campos.partdirigido = parseInt(document.getElementById("partDirigido").value);
        campos.entrenandoEquipo = document.getElementById("equipoDirigido").value;
        campos.password = "";
        campos.username = "";

        //Validaciones
        let mensajeError = "";
        let valid = true;
        
        if(!campos.nombre || campos.nombre.length < 2 || campos.nombre.length > 30){
            mensajeError += "El nombre no puede estar vacío y solo se permiten de 2 a 30 caracteres.\n";
            valid = false;
        }

        if(isNaN(campos.cedula) || campos.cedula < 10000000 || campos.cedula > 40000000){
            mensajeError += "La cédula debe ser un número entero y estar entre 10,000,000 y 40,000,000 y no puede estar vacío.\n";
            valid = false;
        }

        if(isNaN(campos.edad) || campos.edad < 20 || campos.edad > 80){
            mensajeError += "La edad debe ser un número entero y estar entre 20 y 80 años y no puede estar vacío.\n";
            valid = false;
        }

        if(!campos.nacionalidad || campos.nacionalidad.length < 3 || campos.nacionalidad.length > 25){
            mensajeError += "La nacionalidad no puede estar vacía y solo se permiten de 3 a 25 caracteres.\n";
            valid = false;
        }  

        if(!campos.correo){
            mensajeError += "El correo electrónico no puede estar vacío.\n";
            valid = false;
        }

        if(!campos.telefono || campos.telefono.length < 12 || campos.telefono.length > 12){
            mensajeError += "El número de teléfono debe ser un número entero y tener 7 dígitos y no puede estar vacío.\n";
            valid = false;
        }

        if(isNaN(campos.sueldo) || campos.sueldo < 3.60 || campos.sueldo > 3000.00){
            mensajeError += "El sueldo debe ser un número decimal y estar entre $3.60 y $3000.00 y no puede estar vacío.\n";
            valid = false;
        }

        if(isNaN(campos.experiencia) || campos.experiencia < 0 || campos.experiencia > 60){
            mensajeError += "La experiencia laboral debe ser un número entero y estar entre 0 y 60 años y no puede estar vacío.\n";
            valid = false;
        }

        if(isNaN(campos.partdirigido) || campos.partdirigido < 0 || campos.partdirigido > 200){
            mensajeError += "El campo partidos dirigidos debe ser un número entero y estar entre 0 y 200 y no puede estar vacío.\n";
            valid = false;
        }

        if(!campos.entrenandoEquipo || campos.entrenandoEquipo.length < 2){
            mensajeError += "El campo equipo dirigido no puede estar vacío.\n";
            valid = false;
        }

        if(!valid){
            alert(mensajeError);
            return; //Salir de la función sin registrar
        }else{
            // Aquí se registrará el entrenador
            const peticion = await fetch('http://localhost:8085/api/entrenador/save', {
                method: "POST",
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(campos),
            });

            if (peticion.ok) {
                alert("Entrenador registrado exitosamente");
                window.location.href = "/proyectoIS/src/app/Empleados/entrenador/Tabla-Consultar-Editar/entrenador-tabla.html";                
            }else{
                throw new Error('Error en la respuesta de la API');
            }
        }

    } catch (error) {
        console.error("Error al registrar entrenador:", error);
    }
  
};

function volver(){
    window.history.back(); //Regresa a la página anterior
}