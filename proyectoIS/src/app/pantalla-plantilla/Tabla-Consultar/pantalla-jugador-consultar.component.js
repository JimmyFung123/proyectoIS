async function cargarDetallesJugador() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    const respuesta = await fetch(`http://localhost:8085/api/jugador/${id}`);
    const jugador = await respuesta.json();

    if (jugador) {
        
document.getElementById("nombre").innerText = jugador.nombre;
document.getElementById("cedula").innerText = jugador.cedula;
document.getElementById("posicion").innerText = jugador.posicion;
document.getElementById("edad").innerText = jugador.edad;
document.getElementById("nacionalidad").innerText = jugador.nacionalidad;
document.getElementById("dorsal").innerText = jugador.dorsal;
document.getElementById("peso").innerText = jugador.peso;
document.getElementById("altura").innerText = jugador.altura;
document.getElementById("tarjetaRoja").innerText = jugador.tarjetaRoja;
document.getElementById("tarjetaAmarilla").innerText = jugador.tarjetaAmarilla;
document.getElementById("titulos").innerText = jugador.titulos;
    } else {
        alert("Jugador no encontrado");
    }
}

// Llamar a la función para cargar los detalles del jugador al cargar la página
document.addEventListener("DOMContentLoaded", cargarDetallesJugador);

function volver() {
    window.history.back(); // Regresar a la página anterior
}