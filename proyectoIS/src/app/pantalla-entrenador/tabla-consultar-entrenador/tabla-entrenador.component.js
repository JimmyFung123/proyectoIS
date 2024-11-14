window.onload = function() {
    listarEntrenador();
}

let listarEntrenador = async () => {
    const peticion = await fetch('http://localhost:8085/api/entrenador',
        {
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "content-Type": "application/json"
            }
        }        
    )
    const entrenador = await peticion.json();
    
    let contenidoTabla = '';

    for(let entd of entrenador){
        let contenidoFila = `<tr>
        <td>${entd.id}</td>
        <td>${entd.nombre}</td>
        <td>${entd.cedula}</td>
        <td>${entd.sexo}</td>
        <td>${entd.edad}</td>
        <td>${entd.nacionalidad}</td>
        <td>
        <i onClick="consultarEntrenadores(${entd.id})" class="material-icons button read">consultar</i>
        <i onClick="" class="material-icons button edit">editar</i>
        <i onClick="" class="material-icons button delete">borrar</i>
        </td>
        </tr>`
        contenidoTabla += contenidoFila;
    }

    document.querySelector('#tablaEntrenador tbody').outerHTML = contenidoTabla;
}

let consultarEntrenadores = (id) => {
    // Abrir una nueva ventana con el archivo consultarJugador.html y pasar el ID del jugador en la URL
    window.location.href = `consultar-entrenador.component.html?id=${id}`;
}