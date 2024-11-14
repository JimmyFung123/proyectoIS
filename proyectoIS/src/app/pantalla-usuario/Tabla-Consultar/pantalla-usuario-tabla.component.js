window.onload = function() {
    listarUsuarios();
}

let listarUsuarios = async () => {
    const peticion = await fetch('http://localhost:8085/api/usuario',
        {
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "content-Type": "application/json"
            }
        }        
    )
    const usuarios = await peticion.json();
    
    let contenidoTabla = '';

    for(let usu of usuarios){
        let contenidoFila = `<tr>
        <td>${usu.id}</td>
        <td>${usu.nombre}</td>
        <td>${usu.rol}</td>
        <td>${usu.username}</td>
        <td>
        <i onClick="consultarUsuario(${usu.id})" class="material-icons button read">Consultar</i>
        <i onClick="" class="material-icons button edit">editar</i>
        <i onClick="" class="material-icons button delete">borrar</i>
        </td>
        </tr>`
        contenidoTabla += contenidoFila;
    }

    document.querySelector('#tablaUsuarios tbody').outerHTML = contenidoTabla;
}

let consultarUsuario = (id) => {
    // Abrir una nueva ventana con el archivo consultarJugador.html y pasar el ID del usuario en la URL
    window.location.href = `pantalla-usuario-consultar.component.html?id=${id}`;
}