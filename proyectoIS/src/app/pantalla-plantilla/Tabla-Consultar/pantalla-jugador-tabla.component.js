let obtenerJugadores = async () => {
    const respuesta = await fetch("http://localhost:8085/api/jugadores");
    const jugadores = await respuesta.json();

    // Obtener el tbody de la tabla
    const tbody = document.getElementById("tablaJugadores").querySelector("tbody");
    tbody.innerHTML = ""; // Limpiar la tabla antes de llenarla

    // Llenar la tabla con los jugadores
    jugadores.forEach(jugador => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${jugador.id}</td>
            <td>${jugador.nombre}</td>
            <td>${jugador.cedula}</td>
            <td>${jugador.posicion}</td>
            <td>${jugador.edad}</td>
            <td> <i onClick="consultarJugador(${jugador.id})" class="material-icons button consultar">consult</i> </td>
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
    window.location.href = `pantalla-jugador-consultar.component.html?id=${id}`;
}
