document.addEventListener('DOMContentLoaded',()=>{
    const userRol = localStorage.getItem('userRol');

    if(userRol === "Entrenador"){
        //Ocultar los enlaces de "Empleados" y "Usuarios"
        document.querySelectorAll('.nav-item').forEach(item => {
            if(item.textContent.includes('Empleados') || item.textContent.includes('Usuarios')){
                item.style.display = 'none';
            }
        });
    }
});

let obtenerEntrenamientos = async () => {
    const respuesta = await fetch("http://localhost:8085/api/entrenamientos");
    const entrenamientos = await respuesta.json();

    // Obtener el tbody de la tabla
    const tbody = document.getElementById("tablaEntrenamientos").querySelector("tbody");
    tbody.innerHTML = ""; // Limpiar la tabla antes de llenarla

    // Filtrar y llenar la tabla con los entrenamientos que no contienen una coma en su nombre
    entrenamientos.filter(entrenamiento => !entrenamiento.nombre.includes(',')).forEach(entrenamiento => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${entrenamiento.id}</td>
            <td>${entrenamiento.nombre}</td>
            <td>${entrenamiento.tipo}</td>
            <td>${entrenamiento.dificultad}</td>
            <td>${entrenamiento.duracion}</td>
            <td> 
                <input type="checkbox" class="entrenamiento-checkbox" data-id="${entrenamiento.id}" data-nombre="${entrenamiento.nombre}" data-duracion="${entrenamiento.duracion}" data-dificultad="${entrenamiento.dificultad}" data-tipo="${entrenamiento.tipo}"/>           
            </td>
        `;
        tbody.appendChild(fila);
    });

    // Agregar evento para guardar los entrenamientos seleccionados
    document.getElementById("añadirSeleccionados").addEventListener("click", async (event) => {
        event.preventDefault(); // Evitar el comportamiento predeterminado del botón
        const campo = mostrarSeleccionados();
        if (campo) {
            await guardarCampo(campo);
        }
    });
}

// Llamar a la función para obtener y mostrar los jugadores al cargar la página
document.addEventListener("DOMContentLoaded", obtenerEntrenamientos);

// Llamar a la función cuando la pestaña se vuelve visible
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === 'visible') {
        obtenerEntrenamientos();
    }
});

//Funcion para eliminar entrenamiento
async function eliminarEntrenamiento(id) {
    const confirmacion = confirm("¿Estás seguro de que deseas eliminar este Entrenamiento?");
    if (confirmacion) {
        try {
            const respuesta = await fetch(`http://localhost:8085/api/eliminarEntrenamiento/${id}`, {
                method: 'DELETE'
            });
            if (respuesta.ok) {
                alert("Entrenamiento eliminado con éxito.");
                obtenerEntrenamientos(); // Actualizar la tabla después de eliminar
            } else {
                alert("Error al eliminar el entrenamiento.");
            }
        } catch (error) {
            console.error("Error al eliminar el entrenamiento:", error);
            alert("Ocurrió un error al intentar eliminar el entrenamiento.");
        }
    }
}

<<<<<<< HEAD
// Función para mostrar los IDs de los entrenamientos seleccionados
function mostrarSeleccionados() {
    const checkboxes = document.querySelectorAll('.entrenamiento-checkbox:checked');
    if (checkboxes.length > 6) {
        alert("Solo puedes seleccionar hasta 6 entrenamientos.");
        return null;
    }
    const idsSeleccionados = Array.from(checkboxes).map(checkbox => checkbox.getAttribute('data-id'));
    console.log("IDs de entrenamientos seleccionados:", idsSeleccionados);

    // Crear el objeto campo
    const nombres = Array.from(checkboxes).map(checkbox => checkbox.getAttribute('data-nombre')).join(', ');
    const duracionTotal = Array.from(checkboxes).reduce((total, checkbox) => total + parseInt(checkbox.getAttribute('data-duracion')), 0);
    
    const dificultades = Array.from(checkboxes).map(checkbox => checkbox.getAttribute('data-dificultad'));
    let dificultad = "Facil";
    if (dificultades.includes("Difícil")) {
        dificultad = "Dificil";
    } else if (dificultades.includes("Medio")) {
        dificultad = "Medio";
    }

    const tipos = Array.from(checkboxes).map(checkbox => checkbox.getAttribute('data-tipo')).join(', ');

    const campo = {
        nombre: nombres,
        descripcion: "",
        duracion: duracionTotal,
        dificultad: dificultad,
        tipo: tipos,
        objetivo: ""
    };

    console.log("Campo:", campo);
    return campo;
}

// Función para guardar el objeto campo en la base de datos
async function guardarCampo(campo) {
    try {
        const respuesta = await fetch("http://localhost:8085/api/guardarNuevoEntrenamiento", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(campo)
        });
        if (respuesta.ok) {
            alert("Sesion de entrenamiento creada con éxito.");
            window.location.href = '../Diseñar Entrenamiento/TablaSesiones_Entrenamiento.html'; // Redirigir a la página de sesiones de entrenamiento
        } else {
            alert("Error al añadir el entrenamiento.");
        }
    } catch (error) {
        console.error("Error al añadir el entrenamiento:", error);
        alert("Ocurrió un error al intentar añadir el entrenamiento.");
    }
}
=======
//Función para obtener los datos de las filas seleccionadas
function obtenerDatosSeleccionados(){
    const tabla = document.getElementById('tablaEntrenamientos');
    const filas = tabla.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
    const datosSeleccionados = [];

    for(let i = 0; i < filas.length; i++){
        const checkbox = filas[i].querySelector('input[type="checkbox"]');
        if(checkbox && checkbox.checked){
            const datosFila = {
                id: filas[i].cells[0].innerText,
                nombre: filas[i].cells[1].innerText,
                tipo: filas[i].cells[2].innerText,
                dificultad: filas[i].cells[3].innerText,
                duracion: filas[i].cells[4].innerText
            };
            /*console.log("datosFila.id ["+i+"]: "+datosFila.id);
            console.log("datosFila.nombre ["+i+"]: "+datosFila.nombre);
            console.log("datosFila.tipo ["+i+"]: "+datosFila.tipo);
            console.log("datosFila.dificultad ["+i+"]: "+datosFila.dificultad);
            console.log("datosFila.duracion ["+i+"]: "+datosFila.duracion);*/
            datosSeleccionados.push(datosFila);
            /*console.log("datosSeleccionados["+i+"]: "+ JSON.stringify(datosSeleccionados));
            console.log("-------------------------------------------------");*/
        }
    }
    return datosSeleccionados;
}

// Función asíncrona para obtener entrenamientos por IDs
async function guardarEntrenamientos(IDs){
    let campos = {
        nombre : "",
        descripcion : "",
        duracion : 0,
        dificultad : "",
        tipo : "",
        objetivo : "",
    }

    try {
        for(const id of IDs){
            const respuesta = await fetch(`http://localhost:8085/api/obtenerEntrenamiento/${id}`);
            const entrenamiento = await respuesta.json();
            
            campos.nombre += entrenamiento.nombre + ", ";
            campos.duracion += entrenamiento.duracion;
            campos.dificultad += entrenamiento.dificultad + ", ";
            campos.tipo += entrenamiento.tipo + ", ";

            /*console.log("campos.nombre ["+id+"]: "+ campos.nombre);
            console.log("campos.duracion ["+id+"]: "+ campos.duracion);
            console.log("campos.dificultad ["+id+"]: "+ campos.dificultad);
            console.log("campos.tipo ["+id+"]: "+ campos.tipo);*/
        }
        //console.log("campos: "+ JSON.stringify(campos));
        return campos;
    } catch (error) {
        console.error("Error al obtener entrenamientos:", error);
    }
}

//Asocia la función al evento click del botón
document.getElementById('btnAnadirEntrenamiento').addEventListener('click', async() =>{
    const datos = obtenerDatosSeleccionados();
    console.log("datos: "+JSON.stringify(datos));
    
    const ids = datos.map(dato => dato.id); //Extraer los IDs
    console.log("ids: "+ids);
    
    const entrenamientos = await guardarEntrenamientos(ids);
    console.log("entrenamientos: "+JSON.stringify(entrenamientos));

})
>>>>>>> d5d87ee89ecff4e7d2130553623404f2f6ec803d
