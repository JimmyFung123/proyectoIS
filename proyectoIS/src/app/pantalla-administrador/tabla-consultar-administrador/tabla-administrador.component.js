window.onload = function() {
    listarAdministrador();
}

let listarAdministrador = async () => {
    const peticion = await fetch('http://localhost:8085/api/administrador',
        {
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "content-Type": "application/json"
            }
        }        
    )
    const administrador = await peticion.json();
    
    let contenidoTabla = '';

    for(let admin of administrador){
        let contenidoFila = `<tr>
        <td>${admin.id}</td>
        <td>${admin.nombre}</td>
        <td>${admin.cedula}</td>
        <td>${admin.sexo}</td>
        <td>${admin.edad}</td>
        <td>${admin.nacionalidad}</td>
        <td>
        <i onClick="consultarAdministradores(${admin.id})" class="material-icons button read">consultar</i>
        <i onClick="" class="material-icons button edit">editar</i>
        <i onClick="" class="material-icons button delete">borrar</i>
        <i onClick="crearUsuario(${admin.id})" class="material-icons button">Usuario</i>
        </td>
        </tr>`
        contenidoTabla += contenidoFila;
    }

    document.querySelector('#tablaAdministrador tbody').outerHTML = contenidoTabla;
}

let consultarAdministradores = (id) => {
    // Abrir una nueva ventana con el archivo consultaradministrador.html y pasar el ID del administrador en la URL
    window.location.href = `consultar-administrador.component.html?id=${id}`;
}

let crearUsuario = (id) => {
    // Abrir una nueva ventana con el archivo usuario-formulario.html y pasar el ID del administrador
    window.location.href = `pantalla-usuario-formulario.component.html?id=${id}`;
}