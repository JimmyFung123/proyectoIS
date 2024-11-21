window.onload = function() {
    listarAdministrador();
}

let listarAdministrador = async () =>{
    try {
        const peticion = await fetch('http://localhost:8085/api/administrador',{
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        });
        
        if(!peticion.ok){
            throw new Error('Error en la petición');
        }
        
        const administrador = await peticion.json();
        let contenidoTabla = '';

        for(let admin of administrador){
            let contenidoFila = `<tr>
            <td>${admin.id}</td>
            <td>${admin.nombre}</td>
            <td>${admin.cedula}</td>
            <td>${admin.sexo}</td>
            <td>${admin.edad}</td>
            <td>${admin.sueldo}</td>
            <td>
            <i onClick="consultarAdministradores(${admin.id})" class="material-icons button read">Consultar</i>
            <i onClick="editarAdministrador(${admin.id})" class="material-icons button edit">Editar</i>
            <i onClick="eliminarAdministrador(${admin.id})" class="material-icons button delete">Borrar</i>
            <i onClick="crearUsuario(${admin.id})" class="material-icons button">Usuario</i>
            </td>
            </tr>`
            contenidoTabla += contenidoFila;
        }
    
        document.querySelector('#tablaAdministrador tbody').innerHTML = contenidoTabla;    
    } catch (error) {
        console.error("Erro en el servidor: ", error);
    }
    
}

let consultarAdministradores = (id) =>{
    // Abrir una nueva ventana con el archivo consultaradministrador.html y pasar el ID del administrador en la URL
    window.location.href = `administrador-consultar.html?id=${id}`;
}

let editarAdministrador= (id) =>{
    // Abrir una nueva ventana con el archivo editaradministrador.html y pasar el ID del administrador en la URL
    window.location.href = `administrador-editar.html?id=${id}`
}

let eliminarAdministrador = async(id) =>{
    //Confirmar la acción de eliminar
    if(confirm("Pregunta de seguridad: ¿Estas seguro de eliminar el administrador?")){
        try {
            const peticion = await fetch(`http://localhost:8085/api/administrador/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            if(!peticion.ok){
                throw new Error('Error en la eliminación')
            }else{
                alert("Administrador eliminado exitosamente");
                listarAdministrador();
            }
        } catch (error) {
            console.error("Error en el servidor: ",error);
            alert("Error al eliminar el administrador");
        }
    }
}

let crearUsuario = (id) =>{
    // Abrir una nueva ventana con el archivo usuario-formulario.html y pasar el ID del administrador
    window.location.href = `usuario-crear.html?id=${id}`;
}

function volver(){
    window.history.back(); //Regresa a la página anterior
}