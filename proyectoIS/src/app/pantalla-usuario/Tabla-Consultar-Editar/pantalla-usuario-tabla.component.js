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
        if(usu.username === ''){
            let contenidoFila = `<tr>
            <td>${usu.id}</td>
            <td>${usu.nombre}</td>
            <td>${usu.rol}</td>
            <td>Sin registrar</td>
            <td>
            <i onClick="registrarUsuario(${usu.id})" class="material-icons button registrar">person_add</i>
            </td>
            </tr>`
            contenidoTabla += contenidoFila;
        }else if(usu.username !== ''){
            let contenidoFila = `<tr>
            <td>${usu.id}</td>
            <td>${usu.nombre}</td>
            <td>${usu.rol}</td>
            <td>${usu.username}</td>
            <td>
            <i onClick="consultarUsuario(${usu.id})" class="material-icons button consultar">visibility</i>
            <i onClick="editarUsuario(${usu.id})" class="material-icons button editar">edit</i>
            <i onClick="" class="material-icons button eliminar">delete</i>
            </td>
            </tr>`
            contenidoTabla += contenidoFila;
        }
    }

    document.querySelector('#tablaUsuario tbody').outerHTML = contenidoTabla;
}

let registrarUsuario = (id) => {
    // Abrir una nueva ventana con el archivo usuario-formulario.html y pasar el ID del usuario en la URL
    window.location.href = `/proyectoIS/src/app/pantalla-usuario/Formulario/usuario-formulario.html?id=${id}`;
}

let consultarUsuario = (id) => {
    // Abrir una nueva ventana con el archivo pantalla-usuario-consultar.component.html y pasar el ID del usuario en la URL
    window.location.href = `pantalla-usuario-consultar.component.html?id=${id}`;
}

let editarUsuario = (id) => {
    // Abrir una nueva ventana con el archivo pantalla-usuario-editar.component.html y pasar el ID del usuario en la URL
    window.location.href = `/proyectoIS/src/app/pantalla-usuario/Tabla-Consultar-Editar/pantalla-usuario-editar.componente.html?id=${id}`;
}