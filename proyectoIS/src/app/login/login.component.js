let boton = document.getElementById('btnIniciarSecion');

async function cargarListaUsuarios(username,password){
    try {
        const peticion = await fetch('http://localhost:8085/api/usuario',{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            }
        });
        const listaUsuarios = await peticion.json();
    
        for(let usuario of listaUsuarios){
            if(usuario.username === username && usuario.password === password){
                //Almacena el rol del usuario en el localStorage
                localStorage.setItem('userRol', usuario.rol);
                return true;
            }
        }
        
        return false;    
    } catch (error) {
       console.error('Error al cargar la lista de usuarios: ', error); 
       return false;
    }
    
}

async function iniciarSeccion(evento){
    evento.preventDefault();

    const usuario = document.getElementById('campoUsuario').value;
    const password = document.getElementById('campoPassword').value;
    
    if(!usuario || !password){
        alert('Por favor, ingrese el nombre de usuario y la contraseña');
        return;
    }else{
        if(await cargarListaUsuarios(usuario,password)){
            window.location.href = '/proyectoIS/src/app/pantalla-inicio/pantalla-inicio.component.html';
        }else if(await cargarListaUsuarios(usuario,password) === false){
            alert('Usuario y/o contreseña incorrectos');
        }
    }
}

boton.addEventListener('click', iniciarSeccion);