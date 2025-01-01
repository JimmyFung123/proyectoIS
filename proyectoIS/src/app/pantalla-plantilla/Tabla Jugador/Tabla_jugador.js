document.addEventListener('DOMContentLoaded',()=>{
    const userRol = localStorage.getItem('userRol');

    if(userRol === "Entrenador"){
        //Ocultar los enlaces de "Empleados" y "Usuarios"
        document.querySelectorAll('.nav-item').forEach(item => {
            if(item.textContent.includes('Empleados') || item.textContent.includes('Usuarios')){
                item.style.display = 'none';
            }
        });

        //Ocultar el botón de "Agregar Jugador"
       document.getElementById('btnAgregarJugador').style.display = 'none';
    }
});

let obtenerJugadores = async () => {
    const respuesta = await fetch("http://localhost:8085/api/jugadores");
    const jugadores = await respuesta.json();

    // Obtener el tbody de la tabla
    const tbody = document.getElementById("tablaJugadores").querySelector("tbody");
    tbody.innerHTML = ""; // Limpiar la tabla antes de llenarla
    const userRol = localStorage.getItem('userRol');

    // Llenar la tabla con los jugadores
    jugadores.forEach(jugador => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${jugador.id}</td>
            <td>${jugador.nombre}</td>
            <td>${jugador.cedula}</td>
            <td>${jugador.posicion}</td>
            <td>${jugador.edad}</td>
            <td>
                <i onClick="consultarJugador(${jugador.id})" class="material-icons button consultar">visibility</i>
                ${userRol !== "Entrenador" ?`
                <i onClick="eliminarJugador(${jugador.id})" class="material-icons button eliminar">delete</i>
                <i onClick="editarJugador(${jugador.id})" class="material-icons button editar">edit</i>
                ` : ''}
            </td>
        `;
        tbody.appendChild(fila);
    });
}

// Llamar a la función para obtener y mostrar los jugadores al cargar la página
document.addEventListener("DOMContentLoaded", obtenerJugadores);

// Llamar a la función cuando la pestaña se vuelve visible
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === 'visible') {
        obtenerJugadores();
    }
});

function consultarJugador(id) {
    window.location.href=`../Consultar Jugador/Consultar_Jugador.html?id=${id}`;
}


//funcion para editar jugador
function editarJugador(id) {
    window.location.href = `../Modificar Jugador/Modificar_Jugador.html?id=${id}`;
}

//Funcion para eliminar jugador
async function eliminarJugador(id) {
    const confirmacion = confirm("¿Estás seguro de que deseas eliminar este jugador?");
    if (confirmacion) {
        try {
            const respuesta = await fetch(`http://localhost:8085/api/jugador/${id}`, {
                method: 'DELETE'
            });
            if (respuesta.ok) {
                alert("Jugador eliminado con éxito.");
                obtenerJugadores(); // Actualizar la tabla después de eliminar
            } else {
                alert("Error al eliminar el jugador.");
            }
        } catch (error) {
            console.error("Error al eliminar el jugador:", error);
            alert("Ocurrió un error al intentar eliminar el jugador.");
        }
    }
}