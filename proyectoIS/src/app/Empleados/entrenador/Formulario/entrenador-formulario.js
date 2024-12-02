let boton = document.getElementById("btnEntrenador")

boton.addEventListener("click", evento=>{
    evento.preventDefault();
    registrarEntrenador();
})

let registrarEntrenador = async()=>{
    
    try {
        let campos = {};

        // Aquí se agregan las validaciones de los campos

        let mensajeError = "";
        let valid = true;
        //Los validos se usaran para verificar si los campos númericos se tengan que limpiar o no
        let valido1 = true //valido1 es para cedula
        let valido2 = true //valido2 es para edad
        let valido3 = true //valido3 es para telefono
        let valido4 = true //valido4 es para sueldo
        let valido5 = true; //valido5 es para experiencia

        //Validación del campo nombre
        campos.nombre = document.getElementById("nombre").value;
        const nombreRegex =  /^[A-Za-zÀ-ÿ\s'-.]+$/; // Regex para validar el nombre

        if(!campos.nombre){
            mensajeError += "El nombre no puede estar vacío.\n";
            valid = false;
        }else if(!nombreRegex.test(campos.nombre)){
            mensajeError += "El nombre solo puede contener letras, espacios, guiones(-) y/o apóstrofes(').\n";
            valid = false;
        }

        //Validación del campo cedula
        const cedulaInput = document.getElementById("cedula");
        const cedulaValue = cedulaInput.value;

        if(cedulaValue === "" || isNaN(cedulaValue)){
            mensajeError += "La cédula no puede estar vacía.\n";
            valid = false
            valido1 = false;
        }else if(cedulaValue < 1000000 || cedulaValue > 9999999999){
            mensajeError += "La cédula solo permite de 7 a 10 dígitos.\n";
            valid = false;
            valido1 = false;
        }else{
            /*const exist1 = await verificarCampos(Number(cedulaValue),"",0,1);
            if(exist1){
                mensajeError += "La cédula ya existe.\n";
                valid = false;
            }else{
                campos.cedula = Number(cedulaValue);
            }*/
           campos.cedula = Number(cedulaValue);
        }

        //Agregando el valor al campo.sexo
        campos.sexo = document.getElementById("sexo").value;

        //Validación de campo edad
        const edadInput = document.getElementById("edad");
        const edadValue = edadInput.value;

        if(edadValue === "" || isNaN(edadValue)){
            mensajeError += "La edad no puede estar vacío.\n";
            valid = false;
            valido2 = false;
        }else if(edadValue < 20 || edadValue > 80){
            mensajeError += "La edad debe ser mayor a 20 años y menor a 80 años.\n"
            valid = false;
            valido2 = false;
        }else{
            campos.edad = parseInt(document.getElementById("edad").value);
        }

        //Validación del campo nacionalidad
        const nacionalidadRegex = /^[A-Za-zÀ-ÿ\s-]+$/;
        const nacionalidadInput = document.getElementById("nacionalidad");
        
        if(!nacionalidadInput){
            mensajeError += "La nacionalidad no puede estar vacía.\n";
            valid = false;
        }else {
            
            if(!nacionalidadRegex.test(nacionalidadInput.value)){
                mensajeError += "La nacionalidad solo puede contener letras, espacios y/o guiones.\n";
                valid = false;
            }else{
                campos.nacionalidad = nacionalidadInput.value;
            }
        }

        //Validación del campo correo
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const correoInput = document.getElementById("email");

        if(!correoInput){
            mensajeError += "El correo electrónico no puede estar vacío.\n";
            valid = false
        }else if(!emailRegex.test(correoInput.value)){
            mensajeError += "El correo electrónico debe tener el formato: ejemplo@dominio.com.\n"
            valid = false;
        }else{
            /*const exist2 = await verificarCampos(0,correoInput.value,0,2)
            if(exist2){
                mensajeError += "El correo electrónico ya existe.\n"
                valid = false;
            }else{
                campos.correo = correoInput.value;
            }*/
           campos.correo = correoInput.value;
        }

        //Validación del campo telefono
        /*const telefonoInput = document.getElementById("telefono");

        if(!telefonoInput){
            mensajeError += "El teléfono no puede estar vacío.\n";
            valid = false
            valido3 = false;
        }else{
            const telefonoRegex = /^(412|414|416|424|426)[0-9]{7}$/;
            const telefonoValue = telefonoInput.value;

            if(!telefonoRegex.test(telefonoValue)){
                mensajeError += "El teléfono no permite letras, ni caracteres especiales y solo se permiten 10 digitos. Y los prefijos que se deben de usar son 412, 414, 416, 424 y 426.\n"; 
                valido3 = false;
            }else{
                const exist3 = await verificarCampos(0,"",Number(telefonoValue),3);
                if(exist3){
                    mensajeError += "El teléfono ya existe.\n"
                    valido3 = false;
                }else{
                    campos.telefono = Number(telefonoValue);
                }
            }
        }*/

        //Agregando el valor del campo telefono
        campos.telefono = document.getElementById("num").value + "-" + document.getElementById("telefono").value;

        //Agregando el valor del campo.rol
        campos.rol = document.getElementById("rol").value; 

        //Validando el campo sueldo
        const sueldoInput = document.getElementById("sueldo");
        const sueldoValue = sueldoInput.value;
        
        if(sueldoValue === "" || isNaN(sueldoValue)){
            mensajeError += "El sueldo no puede estar vacío.\n";
            valid = false;
            valido4 = false;
        }else if(sueldoValue < 3.60 || sueldoValue > 3000.00){
            mensajeError += "El sueldo debe estar entre $3.60 y $3000.00.\n";
            valid = false;
            valido4 = false;
        }else{
            campos.sueldo = parseFloat(sueldoValue);
        }

        //Agregando el valor del campo.stlaboral
        campos.stlaboral = document.getElementById("stlaboral").value;

        //Validando el campo experiencia
        const experienciaInput = document.getElementById("experiencia");
        const experienciaValue = experienciaInput.value;
        
        if(experienciaValue === "" || isNaN(experienciaValue)){
            mensajeError += "La experiencia laboral no puede estar vacía.\n";
            valid = false;
            valido5 = false;
        }else if(experienciaValue >= edadValue){
            mensajeError += "La experiencia laboral no puede ser mayor o igual a la edad del administrador.\n";
            valid = false;
            valido5 = false;
        }else if((edadValue - experienciaValue)<20){
            mensajeError += "Al restar la experiencia laboral y la edad del trabajador no debe ser menor 20 años.\n";
            valid = false;
            valido5 = false;
        }
        else{
            campos.experiencia = parseInt(experienciaValue);
        }

        //Agreando el valor del campo stContrato
        campos.stcontrato = document.getElementById("stContrato").value;

        //Validando el campo partDirigido
        campos.partdirigido = parseInt(document.getElementById("partDirigido").value);

        //Validando el campo equipoDirigido
        campos.entrenandoEquipo = document.getElementById("equipoDirigido").value;
        
        //Agregando el valor a los campos password y username
        campos.password = "";
        campos.username = "";

        if(!valid){
            alert(mensajeError);
            limpiarCampos(valido1, valido2, valido3, valido4, valido5); //Limpia los input tipo number y tel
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

            if (!peticion.ok) {
                throw new Error('Error en la respuesta de la API');
            }else{
                alert("Entrenador registrado exitosamente");
            }

            location.reload();
        }

    } catch (error) {
        console.error("Error al registrar entrenador:", error);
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
            const respuesta = await fetch(`http://localhost:8085/api/entrenador/exist/${cedula}`);
            return await respuesta.json(); //Retorna true o false para cedula
        case 2:
            const respuesta2 = await fetch(`http://localhost:8085/api/entrenador/exist/${correo}`);
            return await respuesta2.json(); //Retorna true o falase para correo
        case 3:
            const respuesta3 = await fetch(`http://localhost:8085/api/entrenador/exist/${telefono}`);
            return await respuesta3.json(); //Retorna true o false para telefono
        default:
            return false;
    }
    
}

function volver(){
    window.history.back(); //Regresa a la página anterior
}