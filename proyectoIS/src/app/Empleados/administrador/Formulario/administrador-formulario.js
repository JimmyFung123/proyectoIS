let boton = document.getElementById("btnAdministrador")

boton.addEventListener("click", evento=>{
    evento.preventDefault();
    registrarAdministrador();
})


//Registrar la entrada de caracteres en los campos de nombre
let nombreInput = document.getElementById("nombre");
let nombreError = document.getElementById("nombreError");

//Validar en el evento blur
nombreInput.addEventListener("blur", ()=>{
    let nombreValue = nombreInput.value.trim();

    if(nombreValue <2){
        nombreError.style.display = "inline";
        subirDivs(1);
    }else{
        nombreError.style.display = "none";
        bajarDivs(1);
    }
})

//Limpiar el mensaje de error en el evento focus
nombreInput.addEventListener("focus", ()=>{
    nombreError.style.display = "none";
    bajarDivs(1);
})

//Entrada de caracteres permitidos en el campo nombre
nombreInput.addEventListener("keypress", (evento)=>{
    const charCode = evento.charCode;

    //Permite solo letras, espacios, guiones y apóstrofes
    if((charCode < 65 || charCode > 90) &&  //Letras mayúsculas
        (charCode < 97 || charCode > 122) && //Letras minúsculas
        (charCode != 32 && charCode != 45 && charCode != 39)){ //Espacio, guion y apóstrofe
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
        subirDivs(1);
    }else{
        cedulaError.style.display = "none";
        bajarDivs(1);
    }
})

//Limpiar el mensaje de error en el evento focus
cedulaInput.addEventListener("focus", function(){
    cedulaError.style.display = "none";
    bajarDivs(1);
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

//Validación del campo nacionalidad
let nacionalidadInput = document.getElementById("nacionalidad");
let nacionalidadError = document.getElementById("nacionalidadError");

//Validar en el evento blur
nacionalidadInput.addEventListener("blur", function(){
    const nacionalidadValue = nacionalidadInput.value.trim();
    
    //Verificar si el campo está vacío o tiene menos de 2 caracteres
    if(nacionalidadValue.length < 2){
        nacionalidadError.style.display = "inline";
    }else{
        nacionalidadError.style.display = "none";
    }
})

//Limpiar el mensaje de error en el evento focus
nacionalidadInput.addEventListener("focus", function(){
    nacionalidadError.style.display = "none";
})

//Entrada de caracteres permitidos en el campo nacionalidad
nacionalidadInput.addEventListener("keypress", function(evento){
    const charCode = evento.charCode;

    //Permite solo letras y espacios
    if((charCode < 65 && charCode > 90) && //A-Z
        (charCode < 97 && charCode > 122) &&  //a-z
        charCode !== 32){ //espacio
            evento.preventDefault();
    }

    //Verificar la longitud del campo nacionalidad
    if(nacionalidadInput.value.length < 2 || nacionalidadInput.value.length > 25){
        evento.preventDefault();
    }
})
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

let registrarAdministrador = async()=>{
    
    try {
        let campos = {};

        campos.nombre = document.getElementById("nombre").value;
        campos.cedula = Number(document.getElementById("cedula").value);
        campos.sexo = document.getElementById("sexo").value;
        campos.edad = parseInt(document.getElementById("edad").value);
        campos.nacionalidad = document.getElementById("nacionalidad").value;
        campos.email = document.getElementById("email").value;      
        campos.telefono = document.getElementById("num").value + "-" + document.getElementById("telefono").value;
        campos.rol = document.getElementById("rol").value; 
        campos.sueldo = parseFloat(document.getElementById("sueldo").value);
        campos.stlaboral = document.getElementById("stlaboral").value;
        campos.experiencia = parseInt(document.getElementById("experiencia").value);
        campos.especializacion = document.getElementById("especializacion").value;
        campos.password = "";
        campos.username = "";

        //Validaciones
        let valid = true;
        let mensajeError = "";

        //Los validos se usaran para verificar si los campos númericos se tengan que limpiar o no
        let valido1 = true //valido1 es para cedula
        let valido2 = true //valido2 es para edad
        let valido3 = true //valido3 es para sueldo
        let valido4 = true; //valido5 es para experiencia

        if(!campos.nombre){
            mensajeError += "El nombre no puede estar vacío.\n";
            valid = false;
        }

        if(!campos.cedula){
            mensajeError += "La cédula no puede estar vacía.\n";
            valid = false;
            valido1 = false;
        }else if(!verificarCampos(campos.cedula, "", "", 1)){
            mensajeError += "La cédula ya está registrada.\n";
            valid = false;
            valido1 = false;
        }
        
        if(!campos.edad){
            mensajeError += "La edad no puede estar vacía.\n";
            valid = false;
            valido2 = false;
        }

        if(!campos.nacionalidad){
            mensajeError += "La nacionalidad no puede estar vacía.\n";
            valid = false;
        }

        if(!campos.correo){
            mensajeError += "El correo no puede estar vacío.\n";
            valid = false;
        }else if(!verificarCampos("", campos.correo, "", 2)){
            mensajeError += "El correo ya está registrado.\n";
            valid = false;
        }

        /*if(!campos.telefono){
            mensajeError += "El teléfono no puede estar vacío.\n";
            valid = false;
    */
        if(!valid){
            alert(mensajeError);
            limpiarCampos(valido1, valido2, valido3, valido4, valido5); //Limpia los input tipo number y tel
            return; //Salir de la función sin registrar
        }else{
            // Aquí se registrará el administrador
            const peticion = await fetch('http://localhost:8085/api/administrador/save', {
                method: "POST",
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(campos),
            });

            if (!peticion.ok) {
                throw new Error('Error en la respuesta de la API');
            }else{
                alert("Administrador registrado exitosamente");
            }

            location.reload();
        }

    } catch (error) {
        console.error("Error al registrar administrador:", error);
    }
  
};

function limpiarCampos(v1,v2,v3,v4,v5){

    //Limpieza de un solo campo númerico 
    if(!v1 && (v2 && v3 && v4 && v5)){ 
        
        document.getElementById("cedula").value = ""; 

    }else if(!v2 && (v1 && v3 && v4 && v5)) {
        
        document.getElementById("edad").value = ""; 

    }else if(!v3 && (v1 && v2 && v4 && v5)) {
        
        document.getElementById("telefono").value = ""; 

    }else if(!v4 && (v1 && v2 && v3 && v5)) {
        
        document.getElementById("sueldo").value = ""; 

    }else if(!v5 && (v1 && v2 && v3 && v4)) {
        
        document.getElementById("experiencia").value = "";
    }

    //Limpieza de dos campos númericos
    if(!(v1 || v2) && (v3 && v4 && v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";

    }else if(!(v1 || v3) && (v2 && v4 && v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("telefono").value = "";

    }else if(!(v1 || v4) && (v2 && v3 && v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v1 || v5) && (v2 && v3 && v4)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v2 || v3) && (v1 && v4 && v5)){
        
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";

    }else if(!(v2 || v4) && (v1 && v3 && v5)){
        
        document.getElementById("edad").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v2 || v5) && (v1 && v3 && v4)){
        
        document.getElementById("edad").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v3 || v4) && (v1 && v2 && v4)){
        
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v3 || v5) && (v1 && v2 && v4)){
        
        document.getElementById("telefono").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v4 || v5) && (v1 && v2 && v3)){
        
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }

    //Limpieza de tres campos númericos
    if(!(v1 || v2 || v3) && (v4 && v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";

    }else if (!(v1 || v2 || v4) && (v3 && v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v1 || v2 || v5) && (v3 && v4)){        
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v1 || v3 || v4) && (v2 && v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v1 || v3 || v5) && (v2 && v4)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v2 || v3 || v4) && (v1 && v5)){
        
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v2 || v3 || v5) && (v1 && v4)){
        
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v2 || v4 || v5) && (v1 && v3)){
        
        document.getElementById("edad").value = "";
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v3 || v4 || v5) && (v1 && v2)){
        
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }

    //Limpieza de cuatro campos númericos
    if(!(v1 || v2 || v3 || v4) && (v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";

    }else if(!(v1 || v2 || v3 || v5) && (v4)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v1 || v2 || v4 || v5) && (v3)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v1 || v3 || v4 || v5) && (v2)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }else if(!(v2 || v3 || v4 || v5) && (v1)){
        
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }

    //Limpieza completa de los campos númericos
    if(!(v1 || v2 || v3 || v4 || v5)){
        
        document.getElementById("cedula").value = "";
        document.getElementById("edad").value = "";
        document.getElementById("telefono").value = "";
        document.getElementById("sueldo").value = "";
        document.getElementById("experiencia").value = "";

    }
}

let verificarCampos = async (cedula, correo, telefono, num)=>{
    
    switch (num) {
        case 1:
            const respuesta = await fetch(`http://localhost:8085/api/administrador/exist/${cedula}`);
            return await respuesta.json(); //Retorna true o false para cedula
        case 2:
            const respuesta2 = await fetch(`http://localhost:8085/api/administrador/exist/${correo}`);
            return await respuesta2.json(); //Retorna true o falase para correo
        case 3:
            const respuesta3 = await fetch(`http://localhost:8085/api/administrador/exist/${telefono}`);
            return await respuesta3.json(); //Retorna true o false para telefono
        default:
            return false;
    }
    
}

function subirDivs(num){
    switch (num) {
        case 1:
            let div1 = document.getElementById("divSexo");
            div1.style.bottom = "45px"; //Para mover el div de Sexo cuando aparece el mensaje de error
        
            let div2 = document.getElementById("divEdad");
            div2.style.bottom = "45px"; //Para mover el div de Edad cuando aparece el mensaje de error

            let div3 = document.getElementById("divNacionalidad");
            div3.style.bottom = "45px"; //Para mover el div de Nacionalidad cuando aparece el mensaje de error

            let div4 = document.getElementById("divEmail");
            div4.style.bottom = "45px"; //Para mover el div de Email cuando aparece el mensaje de error

            let div5 = document.getElementById("divTelefono");
            div5.style.bottom = "45px"; //Para mover el div de Teléfono cuando aparece el mensaje de error
        
            let div6 = document.getElementById("divRol");
            div6.style.bottom = "45px"; //Para mover el div de Rol cuando aparece el mensaje de error

            let div7 = document.getElementById("divSueldo");
            div7.style.bottom = "45px"; //Para mover el div de Sueldo cuando aparece el mensaje de error

            let div8 = document.getElementById("divStLaboral");
            div8.style.bottom = "45px"; //Para mover el div de Estado Laboral cuando aparece el mensaje de error

            let div9 = document.getElementById("divExperiencia");
            div9.style.bottom = "45px"; //Para mover el div de Experiencia cuando aparece el mensaje de error

            let div10 = document.getElementById("divEspecializacion");
            div10.style.bottom = "45px"; //Para mover el div de Especialización cuando
            break;
        case 2:
            div1 = document.getElementById("divSexo");
            div1.style.bottom = "45px"; //Para mover el div de Sexo cuando aparece el mensaje de error

            div2 = document.getElementById("divEdad");
            div2.style.bottom = "45px"; //Para mover el div de Edad cuando aparece el mensaje de error
            break;
        default:
            break;
    }
}

function bajarDivs(num){
    switch (num) {
        case 1:
            const div1 = document.getElementById("divSexo");
            div1.style.bottom = "20px"; //Para mover el div de Sexo cuando aparece el mensaje de error
        
            const div2 = document.getElementById("divEdad");
            div2.style.bottom = "20px"; //Para mover el div de Edad cuando aparece el mensaje de error

            const div3 = document.getElementById("divNacionalidad");
            div3.style.bottom = "20px"; //Para mover el div de Nacionalidad cuando aparece el mensaje de error

            const div4 = document.getElementById("divEmail");
            div4.style.bottom = "20px"; //Para mover el div de Email cuando aparece el mensaje de error

            const div5 = document.getElementById("divTelefono");
            div5.style.bottom = "20px"; //Para mover el div de Teléfono cuando aparece el mensaje de error
        
            const div6 = document.getElementById("divRol");
            div6.style.bottom = "20px"; //Para mover el div de Rol cuando aparece el mensaje de error

            const div7 = document.getElementById("divSueldo");
            div7.style.bottom = "20px"; //Para mover el div de Sueldo cuando aparece el mensaje de error

            const div8 = document.getElementById("divStLaboral");
            div8.style.bottom = "20px"; //Para mover el div de Estado Laboral cuando aparece el mensaje de error

            const div9 = document.getElementById("divExperiencia");
            div9.style.bottom = "20px"; //Para mover el div de Experiencia cuando aparece el mensaje de error

            const div10 = document.getElementById("divEspecializacion");
            div10.style.bottom = "20px"; //Para mover el div de Especialización cuando
            break;
        default:
            break;
    }
}

function volver(){
    window.history.back(); //Regresa a la página anterior
}