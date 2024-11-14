window.onload = function() {
    listarPersonal();
}

let listarPersonal = async () => {
    const peticion = await fetch('http://localhost:8085/api/personal',
        {
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "content-Type": "application/json"
            }
        }        
    )
    const personal = await peticion.json();
    
    let contenidoTabla = '';

    for(let pers of personal){
        let contenidoFila = `<tr>
        <td>${pers.id}</td>
        <td>${pers.nombre}</td>
        <td>${pers.cedula}</td>
        <td>${pers.sexo}</td>
        <td>${pers.edad}</td>
        <td>${pers.nacionalidad}</td>
        <td>
        <i onClick="consultarPersonal(${pers.id})" class="material-icons button read">consultar</i>
        <i onClick="" class="material-icons button edit">editar</i>
        <i onClick="" class="material-icons button delete">borrar</i>
        </td>
        </tr>`
        contenidoTabla += contenidoFila;
    }

    document.querySelector('#tablaTrabajador tbody').outerHTML = contenidoTabla;
}

let consultarPersonal = (id) => {
    // Abrir una nueva ventana con el archivo consultarJugador.html y pasar el ID del jugador en la URL
    window.location.href = `consultar-personal.component.html?id=${id}`;
}