async function cargarDatosImplementos(){
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if(!id){
        alert('No se proporcionó el ID del implemento');
        return;
    }

    try{
        const peticion = await fetch(`http://localhost:8085/api/implementos/${id}`);

        if(!peticion.ok){
            throw new Error('Error al cargar el implemento');
        }

        const implemento = await peticion.json();

        if(implemento){
            document.getElementById("nombre").value = implemento.nombre;
            document.getElementById("tipo").value = implemento.tipo;
            document.getElementById("material").value = implemento.material;
            document.getElementById("marca").value = implemento.marca;
            document.getElementById("cantidad").value = implemento.cantidad;
        }
        else{
            console.error("Error al cargar los datos de implemento");
            alert("No se encontró el implemento.");
        }

    }catch(error){
        console.error("Error al cargar los datos del implemento:", error);
        alert("Ocurrio un error al intentar cargar los datos del implemento.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const userRol = localStorage.getItem('userRol');
    cargarDatosImplementos();
    
    if(userRol === "Entrenador"){
       //Ocultar los enlaces de  "Empleados" y "Usuarios"
        document.querySelectorAll('.nav-item').forEach(item => {
            if(item.textContent.includes('Empleados') || item.textContent.includes('Usuarios')){
                item.style.display = 'none';
            }
        });
       
        //Evita que sea modificados los campos nombre, tipo, material y marca
        const campos = ["nombre", "tipo", "material", "marca"];
        campos.forEach(campo => {
            const input = document.getElementById(campo);
            input.disabled = true;
            input.classList.add("disabled");
        });
    }
});

let boton = document.getElementById("boton");

boton.addEventListener("click", async evento=>{
    evento.preventDefault();
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if(!id){
        alert('No se proporcionó el ID del implemento');
        return;
    }

    try{
        const peticion = await fetch(`http://localhost:8085/api/implementos/${id}`);

        if(!peticion.ok){
            throw new Error('Error al cargar el implemento');
        }

        const implemento = await peticion.json();
        let nombre = document.getElementById("nombre").value;
        if(nombre === ""){
            alert("El nombre del implemento no puede estar vacío.");
            return;
        }else{
            const existe = await verificarNombreConIsNombre(nombre);
            if(existe && nombre !==implemento.nombre){
                alert("El nombre del implemento ya existe. Por favor, ingrese un nombre diferente.");
                return;
            }else if(nombre === implemento.nombre || !existe){
                guardarModificacion();
            }
        }
    }
    catch(error){
        console.error("Error al cargar los datos del implemento:", error);
        alert("Ocurrio un error al intentar cargar los datos del implemento.");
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

async function guardarModificacion(){
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    let confirmacion = await mensajeConfimacionModificacion();
    if(confirmacion){

        let campos = {};

        campos.id = id;
        campos.nombre = document.getElementById("nombre").value;
        campos.tipo = document.getElementById("tipo").value;
        campos.material = document.getElementById("material").value;
        campos.marca = document.getElementById("marca").value;
        campos.cantidad = document.getElementById("cantidad").value;

        /*const implemento = {
            id: id,
            nombre: document.getElementById("nombre").value,
            tipo: document.getElementById("tipo").value,
            material: document.getElementById("material").value,
            marca: document.getElementById("marca").value,
            cantidad: parseInt(document.getElementById("cantidad").value)
        };*/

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
            const peticion = await fetch(`http://localhost:8085/api/implementos/update`,{
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(campos)
            })
    
            if(peticion.ok){
                /*alert("Implemento modificado correctamente");
                window.location.href = "../Tabla-Consultar/implemento-tabla.html";*/
                mostrarMensajeExito();
            }else{
                alert("Error al modificar el implemento");
                console.error("Error:", await peticion.text());
            }
    
        }catch(error){
            console.error("Error al guardar los cambios:", error);
            alert("Ocurrio un error al intentar guardar los cambios del implemento.");
            return;
        }
    }else{
        window.location.href = "../Tabla-Consultar/implemento-tabla.html";
    }
}

/*document.addEventListener("DOMContentLoaded",cargarDatosImplementos);*/

function mostrarMensajeExito() {
    //crear el overlay
    const overlay = document.createElement("div");
    overlay.className = 'overlay';

    //Crear el cuadro de mnsaje
    const messageBox = document.createElement("div");
    messageBox.className = 'message-box';

    //Crear el título del mensaje
    const messageTitle = document.createElement('h2');
    messageTitle.textContent = 'Implemento modificado con éxito';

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
    messageTitle.textContent = 'Error al modificar el implemento';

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

function mensajeConfimacionModificacion() {
    return new Promise((resolve) => {
        // Crear el overlay
        const overlay = document.createElement("div");
        overlay.className = 'overlay';

        // Crear el cuadro de mensaje
        const messageBox = document.createElement("div");
        messageBox.className = 'message-box';

        // Crear el título del mensaje
        const messageTitle = document.createElement('h2');
        messageTitle.textContent = '¿Estás seguro de modificar este implemento?';

        const yesButton = document.createElement("button");
        yesButton.setAttribute("id", "btn-1");
        yesButton.innerText = "Sí";

        const noButton = document.createElement("button");
        noButton.setAttribute("id", "btn-2");
        noButton.innerText = "No";

        messageBox.appendChild(messageTitle);
        messageBox.appendChild(yesButton);
        messageBox.appendChild(noButton);

        overlay.appendChild(messageBox);
        document.body.appendChild(overlay);

        yesButton.addEventListener('click', () => {
            overlay.remove();
            resolve(true); // Resolvemos la promesa con true
        });

        noButton.addEventListener('click', () => {
            overlay.remove();
            resolve(false); // Resolvemos la promesa con false
        });
    });
}

function volver() {
    window.history.back(); // Regresar a la página anterior
}