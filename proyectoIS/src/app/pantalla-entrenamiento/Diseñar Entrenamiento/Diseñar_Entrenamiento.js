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

    // Llenar la tabla con los jugadores
    entrenamientos.forEach(entrenamiento => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${entrenamiento.id}</td>
            <td>${entrenamiento.nombre}</td>
            <td>${entrenamiento.tipo}</td>
            <td>${entrenamiento.dificultad}</td>
            <td>${entrenamiento.duracion}</td>
            <td> 
                <input type="checkbox"/>           
            </td>
        `;
        tbody.appendChild(fila);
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