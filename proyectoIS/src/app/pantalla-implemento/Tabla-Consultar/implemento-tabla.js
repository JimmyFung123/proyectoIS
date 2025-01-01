document.addEventListener('DOMContentLoaded',()=>{
    const userRol = localStorage.getItem('userRol');

    if(userRol === "Entrenador"){
        //Ocultar los enlaces de "Empleados" y "Usuarios"
        document.querySelectorAll('.nav-item').forEach(item => {
            if(item.textContent.includes('Empleados') || item.textContent.includes('Usuarios')){
                item.style.display = 'none';
            }
        });

        //Ocultar el botón de "Agregar Implemento"
        document.getElementById('btnAgregarImplemento').style.display = 'none';
    }
});

window.onload = function() {
    listarImplementos();
}

let listarImplementos = async () => {
    const peticion = await fetch('http://localhost:8085/api/implementos',
        {
            method: 'GET',
            headers: {
                "Accept": "application/json",
                "content-Type": "application/json"
            }
        }        
    )
    const implemento = await peticion.json();
    
    const userRol = localStorage.getItem('userRol');
    let contenidoTabla = '';

    for(let imp of implemento){
        let contenidoFila = `<tr>
        <td>${imp.id}</td>
        <td>${imp.nombre}</td>
        <td>${imp.cantidad}</td>
        <td>
            <i onClick="consultarImplementos(${imp.id})"class="material-icons button read">visibility</i>
            <i onClick="editarImplemento(${imp.id})"class="material-icons button edit">edit</i>
            ${userRol !== "Entrenador" ?`
            <i onClick="borrarImplemento(${imp.id})"class="material-icons button delete">delete</i>
            ` : ''}
        </td>
        </tr>`
        contenidoTabla += contenidoFila;
    }

    document.querySelector('#tablaImplementos tbody').outerHTML = contenidoTabla;
}

let editarImplemento = (id) => {
    window.location.href = `../Modificar-Implemento/implemento-editar.html?id=${id}`;
}

let borrarImplemento = async (id) => {
    const confirmacion = confirm("¿Estas seguro de borrar este implemento?");
    if (confirmacion){
        try{
            const peticion = await fetch('http://localhost:8085/api/implementos/eliminar/'+id,
                {
                    method: 'DELETE',
                    headers: {
                        "Accept": "application/json",
                        "content-Type": "application/json"
                    }
                }
            )
        }catch(error){
            console.error("Error al eliminar el implemento:", error);
            alert("Ocurrio un error al intentar eliminar el implemento.");
        }
    }
    listarImplementos();
}

let consultarImplementos = (id) => {
    // Abrir una nueva ventana con el archivo consultarJugador.html y pasar el ID del jugador en la URL
    window.location.href = `implemento-consultar.html?id=${id}`;
}