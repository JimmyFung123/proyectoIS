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
            guardarModificacion();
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

async function guardarModificacion(){
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const confirmacion = confirm("¿Estas seguro de modificar este implemento");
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
            alert(mensajeError);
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
                alert("Implemento modificado correctamente");
                window.location.href = "../Tabla-Consultar/implemento-tabla.html";
            }else{
                alert("Error al modificar el implemento");
                console.error("Error:", await peticion.text());
            }
    
        }catch(error){
            console.error("Error al guardar los cambios:", error);
            alert("Ocurrio un error al intentar guardar los cambios del     implemento.");
            return;
        }
    }else{
        window.location.href = "../Tabla-Consultar/implemento-tabla.    html";
    }
}

/*document.addEventListener("DOMContentLoaded",cargarDatosImplementos);*/



function volver() {
    window.history.back(); // Regresar a la página anterior
}