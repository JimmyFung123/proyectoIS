window.onload = function() {
    listarPersonal();
}

let listarPersonal = async () =>{
    try {
        const peticion = await fetch('http://localhost:8085/api/personal',{
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        });
        
        if(!peticion.ok){
            throw new Error('Error en la petición');
        }
        
        const personal = await peticion.json();
        let contenidoTabla = '';

        for(let person of personal){
            let contenidoFila = `<tr>
            <td>${person.id}</td>
            <td>${person.nombre}</td>
            <td>${person.cedula}</td>
            <td>${person.sexo}</td>
            <td>${person.edad}</td>
            <td>${person.sueldo}</td>
            <td>
            <i onClick="consultarPersonales(${person.id})" class="material-icons button consultar">visibility</i>
            <i onClick="editarPersonal(${person.id})" class="material-icons button editar">edit</i>
            <i onClick="eliminarPersonal(${person.id})" class="material-icons button eliminar">delete</i>
            </td>
            </tr>`
            contenidoTabla += contenidoFila;
        }
    
        document.querySelector('#tablaPersonal tbody').innerHTML = contenidoTabla;    
    } catch (error) {
        console.error("Erro en el servidor: ", error);
    }
    
}

let consultarPersonales = (id) =>{
    // Abrir una nueva ventana con el archivo consultarpersonal.html y pasar el ID del personal en la URL
    window.location.href = `personal-consultar.html?id=${id}`;
}

let editarPersonal= (id) =>{
    // Abrir una nueva ventana con el archivo editarpersonal.html y pasar el ID del personal en la URL
    window.location.href = `personal-editar.html?id=${id}`
}

let eliminarPersonal = async(id) =>{
    //Confirmar la acción de eliminar
    if(confirm("Pregunta de seguridad: ¿Estas seguro de eliminar el personal?")){
        try {
            const peticion = await fetch(`http://localhost:8085/api/personal/delete/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            if(!peticion.ok){
                throw new Error('Error en la eliminación')
            }else{
                alert("personal eliminado exitosamente");
                listarPersonal();
            }
        } catch (error) {
            console.error("Error en el servidor: ",error);
            alert("Error al eliminar el personal");
        }
    }
}

function volver(){
    window.location.href = "/proyectoIS/src/app/Empleados/menu/menu.html";
}