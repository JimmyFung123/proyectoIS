let boton = document.getElementById("boton");

boton.addEventListener("click", async evento=>{
    evento.preventDefault();
    const nombre = document.getElementById("nombre").value;
    if(nombre === ""){
        alert("El nombre del implemento no puede estar vacío.");
        return;
    }else{
        const existe = await verificarNombreConIsNombre(nombre);
        if(existe){
            alert("El nombre del implemento ya existe. Por favor, ingrese un nombre diferente.");
            return;
        }else{
            registrarImplemento();
        }
    }
});

let verificarNombreConIsNombre = async (nombre)=>{
    const respuesta = await fetch(`http://localhost:8085/api/implementos/existe/${nombre}`);
    return await respuesta.json();
};

let verificarNombre = document.getElementById("nombre");

verificarNombre.addEventListener("keypress",function(event){
    const charCode = event.charCode;

    if((charCode < 65 || charCode > 90) && (charCode <97 || charCode>122)&&(charCode!=32)){
        event.preventDefault();
    }

    if(verificarNombre.value.length >= 20){
        event.preventDefault();
    }
})

let verificarTipo = document.getElementById("tipo");

verificarTipo.addEventListener("keypress",function(event){
    const charCode = event.charCode;

    if((charCode < 65 || charCode > 90) && (charCode <97 || charCode>122)&&(charCode!=32)){
        event.preventDefault();
    }

    if(verificarTipo.value.length >= 15){
        event.preventDefault();
    }
})

let verificarMaterial = document.getElementById("material");

verificarMaterial.addEventListener("keypress",function(event){
    const charCode = event.charCode;   
    if((charCode < 65 || charCode > 90) && (charCode <97 || charCode>122)&&(charCode!=32)){
        event.preventDefault();
    }
    
    if(verificarMaterial.value.length >= 20){
        event.preventDefault();
    }
})

let verificarMarca = document.getElementById("marca");

verificarMarca.addEventListener("keypress",function(event){
    const charCode = event.charCode;

    if((charCode < 65 || charCode > 90) && (charCode <97 || charCode>122)&&(charCode!=32)){
        event.preventDefault();
    }

    if(verificarMarca.value.length >= 20){
        event.preventDefault();
    }
})

let verificarCantidad = document.getElementById("cantidad");
let cantidadErrada = document.getElementById("cantidadError");

verificarCantidad.addEventListener("blur",function(){
    const cantValue = parseInt(verificarCantidad.value);

    if(isNaN(cantValue)|| cantValue<0 || cantValue>40){
        cantidadErrada.style.display = "inline";
    }
    else{
        cantidadErrada.style.display = "none";
    }
})

verificarCantidad.addEventListener("focus",function(){
    cantidadErrada.style.display = "none";
})

let registrarImplemento = async()=>{

let campos = {};

campos.nombre = document.getElementById("nombre").value;
campos.tipo = document.getElementById("tipo").value;
campos.material = document.getElementById("material").value;
campos.marca = document.getElementById("marca").value;
campos.cantidad = document.getElementById("cantidad").value;

let mensajeError = "";
let valid = true;

if(!campos.nombre){
    mensajeError += "Debe ingresar el nombre del implemento. ";
    valid = false;
}

if(!campos.tipo){
    mensajeError += "Debe ingresar el tipo del implemento. ";
    valid = false;
}

if(!campos.material){
    mensajeError += "Debe ingresar el material del implemento. ";
    valid = false;
}

if(!campos.marca){
    mensajeError += "Debe ingresar la marca del implemento. ";
    valid = false;
}

if(isNaN(campos.cantidad) || campos.cantidad<0 || campos.cantidad > 40){
    mensajeError += "Debe ingresar una cantidad válida entre 0 y 40. ";
    valid = false;
}

if(!valid){
    //alert(mensajeError);
    mostrarMensajeError(mensajeError);
    return;
}

try{
    const peticion = await fetch('http://localhost:8085/api/implementos/crearimplemento',	
    {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'content-Type': 'application/json'
        },
        body: JSON.stringify(campos)
    });

    if(peticion.ok){
        //alert("Implemento registrado existosamente");
        //window.location.href = "../Tabla-Consultar/implemento-tabla.html";
        mostrarMensajeExito();
    }else{
        alert("Error al modificar el implemento");
        console.error("Error:", await peticion.text());
    }
}catch (error){
    console.error('Error:', error);
    alert("Error al registrar el implemento.");
    return;
}

}

function mostrarMensajeExito() {
    //crear el overlay
    const overlay = document.createElement("div");
    overlay.className = 'overlay';

    //Crear el cuadro de mnsaje
    const messageBox = document.createElement("div");
    messageBox.className = 'message-box';

    //Crear el título del mensaje
    const messageTitle = document.createElement('h2');
    messageTitle.textContent = 'Implemento registrado con éxito';

    //Crear el botón de OK
    const okButton = document.createElement('button');
    okButton.id = 'okButton';
    okButton.innerText = 'OK';
    okButton.addEventListener('click', function() {
        overlay.remove(); //Eliminar el overlay al hacer clic en OK 
        window.location.href = "../Tabla-Consultar/implemento-tabla.html"; // Redirigir a la tabla
    });

    //Agregar el título y el botón al cuadro de mensaje
    messageBox.appendChild(messageTitle);
    messageBox.appendChild(okButton);

    //Agregar el cuadro de mensaje al overlay
    overlay.appendChild(messageBox);

    //Agregar el overlay al body del documento
    document.body.appendChild(overlay);
}

function mostrarMensajeError(mensaje) {
    //crear el overlay
    const overlay = document.createElement("div");
    overlay.className = 'overlay';

    //Crear el cuadro de mnsaje
    const messageBox = document.createElement("div");
    messageBox.className = 'message-boxError';

    //Crear el título del mensaje
    const messageTitle = document.createElement('h2');
    messageTitle.textContent = 'Error al registrar el implemento';

    //Crear la lista de errores
    const messageList = document.createElement('ul');
    const errores = mensaje.split('\n').filter(error => error.trim() !== '');
    errores.forEach(error => {
        const listItem = document.createElement('li');
        listItem.innerHTML = error;
        messageList.appendChild(listItem);
    });

    //Crear el botón de OK
    const okButton = document.createElement('button');
    okButton.id = 'okButton';
    okButton.innerText = 'OK';
    okButton.addEventListener('click', function() {
        overlay.remove(); //Eliminar el overlay al hacer clic en OK
    });

    //Agregar el título y el botón al cuadro de mensaje
    messageBox.appendChild(messageTitle);
    messageBox.appendChild(messageList);
    messageBox.appendChild(okButton);

    //Agregar el cuadro de mensaje al overlay
    overlay.appendChild(messageBox);

    //Agregar el overlay al body del documento
    document.body.appendChild(overlay);
}

function volver() {
    window.history.back(); // Regresar a la página anterior
}