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
            <i onClick="eliminarUsuaio(${usu.id})" class="material-icons button eliminar">delete</i>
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

let eliminarUsuaio = async (id) => {
    //Confirmar la acción de eliminar
    if(confirm("Pregunta de seguridad: ¿Estás seguro de eliminar el usuario?")){
        try {
            let campos = {};
            let respuesta = await fetch(`http://localhost:8085/api/usuario/${id}`);
            const usuario = await respuesta.json();
    
            if(usuario.rol === 'Administrador'){
                respuesta = await fetch(`http://localhost:8085/api/administrador/${id}`);
                const adm = await respuesta.json();
    
                campos.nombre = adm.nombre;
                campos.cedula = adm.cedula;
                campos.sexo = adm.sexo;
                campos.edad = adm.edad;
                campos.nacionalidad = adm.nacionalidad;
                campos.correo = adm.correo;
                campos.telefono = adm.telefono;
                campos.rol = adm.rol;
                campos.sueldo = adm.sueldo;
                campos.stlaboral = adm.stlaboral;
                campos.experiencia = adm.experiencia;
                campos.especializacion = adm.especializacion;
                campos.username = "";
                campos.password = "";

                respuesta = await fetch(`http://localhost:8085/api/administrador/update/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(campos),
                });

                if(respuesta.ok){
                    alert('Usuario del administrador eliminado correctamente');
                    listarUsuarios();
                }else{
                    throw new Error('Error en la eliminación');
                }

            }else if(usuario.rol === 'Entrenador'){
                respuesta = await fetch(`http://localhost:8085/api/entrenador/${id}`);
                const ent = await respuesta.json();

                campos.nombre = ent.nombre;
                campos.cedula = ent.cedula;
                campos.sexo = ent.sexo;
                campos.edad = ent.edad;
                campos.nacionalidad = ent.nacionalidad;
                campos.correo = ent.correo;
                campos.telefono = ent.telefono;
                campos.rol = ent.rol;
                campos.sueldo = ent.sueldo;
                campos.stlaboral = ent.stlaboral;
                campos.experiencia = ent.experiencia;
                campos.stcontrato = ent.stcontrato;
                campos.partdirigido = ent.partdirigido;
                campos.entrenandoEquipo = ent.entrenandoEquipo;
                campos.username = "";
                campos.password = "";

                respuesta = await fetch(`http://localhost:8085/api/entrenador/update/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(campos),
                });

                if(respuesta.ok){
                    alert('Usuario del entrenador eliminado correctamente');
                    listarUsuarios();
                }else{
                    throw new Error('Error en la eliminación');
                }
            }
        } catch (error) {
            console.error("Error al eliminar usuario: ", error);
            alert("Ocurrió un error. Inténtelo de nuevo.");
        }
        
    }
}