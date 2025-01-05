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
                <i onClick="consultarEntrenamiento(${entrenamiento.id})" class="material-icons button editar">edit</i> 
                <i onClick="eliminarEntrenamiento(${entrenamiento.id})" class="material-icons button eliminar">delete</i>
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

function consultarEntrenamiento(id) {
    window.location.href = `../Modificar Entrenamiento/Modificar_Entrenamiento.html?id=${id}`;
}

//Funcion para eliminar jugador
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