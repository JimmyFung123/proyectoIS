window.onload = function() {
    listarEntrenador();
}

let listarEntrenador = async () =>{
    try {
        const peticion = await fetch('http://localhost:8085/api/entrenador',{
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        });
        
        if(!peticion.ok){
            throw new Error('Error en la petición');
        }
        
        const entrenador = await peticion.json();
        let contenidoTabla = '';

        for(let entre of entrenador){
            let contenidoFila = `<tr>
            <td>${entre.id}</td>
            <td>${entre.nombre}</td>
            <td>${entre.cedula}</td>
            <td>${entre.sexo}</td>
            <td>${entre.edad}</td>
            <td>${entre.sueldo}</td>
            <td>
            <i onClick="consultarEntrenadores(${entre.id})" class="material-icons button consultar">visibility</i>
            <i onClick="editarEntrenador(${entre.id})" class="material-icons button editar">edit</i>
            <i onClick="eliminarEntrenador(${entre.id})" class="material-icons button eliminar">delete</i>
            </td>
            </tr>`
            contenidoTabla += contenidoFila;
        }
    
        document.querySelector('#tablaEntrenador tbody').innerHTML = contenidoTabla;    
    } catch (error) {
        console.error("Erro en el servidor: ", error);
    }
    
}

let consultarEntrenadores = (id) =>{
    // Abrir una nueva ventana con el archivo consultarEntrenador.html y pasar el ID del Entrenador en la URL
    window.location.href = `Entrenador-consultar.html?id=${id}`;
}

let editarEntrenador= (id) =>{
    // Abrir una nueva ventana con el archivo editarEntrenador.html y pasar el ID del Entrenador en la URL
    window.location.href = `Entrenador-editar.html?id=${id}`
}

let eliminarEntrenador = async(id) =>{
    //Confirmar la acción de eliminar
    if(confirm("Pregunta de seguridad: ¿Estas seguro de eliminar el Entrenador?")){
        try {
            const peticion = await fetch(`http://localhost:8085/api/Entrenador/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            if(!peticion.ok){
                throw new Error('Error en la eliminación')
            }else{
                alert("Entrenador eliminado exitosamente");
                listarEntrenador();
            }
        } catch (error) {
            console.error("Error en el servidor: ",error);
            alert("Error al eliminar el Entrenador");
        }
    }
}

function volver(){
    window.location.href = "/proyectoIS/src/app/Empleados/menu/menu.html";
}