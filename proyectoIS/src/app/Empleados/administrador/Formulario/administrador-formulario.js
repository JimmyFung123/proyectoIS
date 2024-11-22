let boton = document.getElementById("btnAdministrador")

boton.addEventListener("click", evento=>{
    evento.preventDefault();
    registrarAdministrador();
})

let registrarAdministrador = async()=>{
    
    try {
        let campos = {};

        // Aquí se agregan las validaciones de los campos

        let mensajeError = "";
        let valid = true;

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
        }else if(cedulaValue < 1000000 || cedulaValue > 99999999){
            mensajeError += "La cédula solo permite de 7 a 8 dígitos.\n";
            valid = false;
        }else{
            campos.cedula = parseInt(cedulaValue);
        }

        //Agregando el valor al campo.sexo
        campos.sexo = document.getElementById("sexo").value;

        //Validación de campo edad
        const edadInput = document.getElementById("edad");
        const edadValue = edadInput.value;
        if(edadValue === "" || isNaN(edadValue)){
            mensajeError += "El campo edad no puede estar vacío.\n";
            valid = false;
        }else if(edadValue < 20 || edadValue > 80){
            mensajeError += "La edad debe ser mayor a 20 años y menor a 80 años.\n"
            valid = false;
        }else{
            campos.edad = parseInt(document.getElementById("edad").value);
        }

        //Validación del campo nacionalidad
        const nacionalidadRegex = /^[A-Za-zÀ-ÿ\s-]+$/;
        if(!campos.nacionalidad){
            mensajeError += "La nacionalidad no puede estar vacía.\n";
            valid = false;
        }else {
            campos.nacionalidad = document.getElementById("nacionalidad").value;
            if(!nacionalidadRegex.test(campos.nacionalidad)){
                mensajeError += "La nacionalidad solo puede contener letras, espacios y/o guiones.\n";
                valid = false;
            }
        }

        //Validación del campo correo
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        campos.correo = document.getElementById("email").value;
        if(!campos.correo){
            mensajeError += "El correo electrónico no puede estar vacío.\n";
            valid = false
        }else if(!emailRegex.test(campos.correo)){
            mensajeError += "El correo electrónico debe tener el formato: ejemplo@dominio.com.\n"
            valid = false;
        }

        //Validación del campo telefono
        const telefonoInput = document.getElementById("telefono");
        if(!telefonoInput){
            mensajeError += "El teléfono no puede estar vacío.\n";
            valid = false
        }else{
            const telefonoRegex = /^(412|414|416|424|426)[0-9]{7}$/;
            const telefonoValue = telefonoInput.value;
            if(!telefonoRegex.test(telefonoValue)){
                mensajeError += "El teléfono no permite letras, ni caracteres especiales y solo se permiten 10 digitos. Solamente se permiten números y los prefijos 412, 414, 416, 424 y 426.\n"; 
                valid = false;
            }else{
                campos.telefono = Number(telefonoInput.value);
            }
        }

        //Agregando el valor del campo.rol
        campos.rol = document.getElementById("rol").value; 

        //Validando el campo sueldo
        const sueldoInput = document.getElementById("sueldo");
        const sueldoValue = sueldoInput.value;
        
        if(sueldoValue === "" || isNaN(sueldoValue)){
            mensajeError += "El sueldo no puede estar vacío.\n";
            valid = false;
        }else if(sueldoValue < 3.60 || sueldoValue > 3000.00){
            mensajeError += "El sueldo debe estar entre $3.60 y $3000.00.\n";
            valid = false;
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
        }else if(experienciaValue >= campos.edad){
            mensajeError += "La experiencia laboral no puede ser mayor o igual a la edad del administrador.\n";
            valid = false;
        }else if((campos.edad - experienciaValue)<20){
            mensajeError += "Al restar la experiencia laboral y la edad del trabajador no debe ser menor 20 años.\n";
            valid = false;
        }
        else{
            campos.experiencia = parseInt(experienciaValue);
        }

        //Agreando los valores de los campos especializacion, password y username
        campos.especializacion = document.getElementById("especializacion").value;
        campos.password = "";
        campos.username = "";

        if(!valid){
            alert(mensajeError);
            limpiarCampos(); //Limpia los input tipo number y tel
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

function limpiarCampos(){
    document.getElementById("cedula").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("sueldo").value = "";
    document.getElementById("experiencia").value = "";
}

function volver(){
    window.history.back(); //Regresa a la página anterior
}