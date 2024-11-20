let boton = document.getElementById("btnAdministrador")

boton.addEventListener("click", evento=>{
    evento.preventDefault();
    registrarAdministrador();
})

let registrarAdministrador = async()=>{
    
    try {
        console.log("Estoy dentro de la función registrarAdministrador");
        let campos = {};

        campos.especializacion = document.getElementById("especializacion").value;
        campos.password = "";
        campos.username = "";
        campos.nombre = document.getElementById("nombre").value;
        campos.cedula = parseInt(document.getElementById("cedula").value);
        campos.sexo = document.getElementById("sexo").value;
        campos.edad = parseInt(document.getElementById("edad").value);
        campos.nacionalidad = document.getElementById("nacionalidad").value;
        campos.correo = document.getElementById("email").value;
        campos.telefono = Number(document.getElementById("telefono").value);
        campos.rol = document.getElementById("rol").value; // Cambiado a .value
        campos.sueldo = parseFloat(document.getElementById("sueldo").value);
        campos.stlaboral = document.getElementById("stlaboral").value;
        campos.experiencia = parseInt(document.getElementById("experiencia").value);

        // Aquí podrías agregar validaciones de los campos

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
        }

        const respuesta = await peticion.json();
        console.log(respuesta); // Maneja la respuesta de la API

    } catch (error) {
        console.error("Error al registrar administrador:", error);
    }
  
};

function volver(){
    window.history.back(); //Regresa a la página anterior
}