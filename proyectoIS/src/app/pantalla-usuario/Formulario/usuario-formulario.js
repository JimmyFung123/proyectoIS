document.addEventListener("DOMContentLoaded", async () => {
    //Obtener el ID del usuario desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    const respuesta = await fetch(`http://localhost:8085/api/usuario/${id}`);
    const usu = await respuesta.json();

    //Llenar label nombre y rol
    var span = document.getElementById("nombre");
    span.textContent = usu.nombre;
    span = document.getElementById("rol");
    span.textContent = usu.rol;
});

let verificarUsername = async(username)=>{
    try {
        let respuesta = await fetch(`http://localhost:8085/api/usuario/existUsername/${username}`);

        if(respuesta.ok){
            return await respuesta.json();    
        }else{
            throw new Error('Error en la petición: ', respuesta.statusText);
        }
    } catch (error) {
        console.error("Error al verficar el nombre de usuario: ", error);
        return false;
    }
}

boton.addEventListener("click", async evento => {
    evento.preventDefault();

    if(document.getElementById("username").value !== ""){
       const username = document.getElementById("username").value;

        if(await verificarUsername(username)){
            alert("El nombre de usuario ya existe");
        }
    }

    registrarUsuario();
});

//Registar la entrada de caracteres en el campo de username
let usernameInput = document.getElementById("username");
let usernameError = document.getElementById("usernameError");

//Validar en el evento blur
usernameInput.addEventListener("blur", async () => {
    let usernameValue = usernameInput.value;

    if(usernameValue.length < 5){
        usernameError.style.display = "inline";
    }else if(usernameValue.length > 15){
        usernameError.style.display = "inline";
    }else if(usernameValue.length >=5 && usernameValue.length <= 15){
        usernameError.style.display = "none";
    }
});

//Limpiar el mensaje error en el evento focus
usernameInput.addEventListener("focus", () => {
    usernameError.style.display = "none";
});


function volver(){
    window.location.href = '/proyectoIS/src/app/pantalla-usuario/Tabla-Consultar/pantalla-usuario-tabla.component.html';
}