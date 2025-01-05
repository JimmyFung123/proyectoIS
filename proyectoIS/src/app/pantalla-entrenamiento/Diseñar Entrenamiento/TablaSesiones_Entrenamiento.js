document.addEventListener('DOMContentLoaded',()=>{
    const userRol = localStorage.getItem('userRol');

    if(userRol === "Entrenador"){
        //Ocultar los enlaces de "Empleados" y "Usuarios"
        document.querySelectorAll('.nav-item').forEach(item => {
            if(item.textContent.includes('Empleados') || item.textContent.includes('Usuarios')){
                item.style.display = 'none';
            }
        });
    }
});

let obtenerEntrenamientos = async () => {
    const respuesta = await fetch("http://localhost:8085/api/entrenamientos");
    const entrenamientos = await respuesta.json();

    // Obtener el tbody de la tabla
    const tbody = document.getElementById("tablaEntrenamientos").querySelector("tbody");
    tbody.innerHTML = ""; // Limpiar la tabla antes de llenarla

    // Filtrar y llenar la tabla con los entrenamientos que contienen una coma en su nombre
    entrenamientos.filter(entrenamiento => entrenamiento.nombre.includes(',')).forEach(entrenamiento => {
        const fila = document.createElement("tr");
        const fecha = entrenamiento.descripcion ? entrenamiento.descripcion : `<input type="text" class="fecha-input" placeholder="DD/MM/AAAA" data-id="${entrenamiento.id}" />`;
        fila.innerHTML = `
            <td>${fecha}</td>
            <td>${entrenamiento.nombre}</td>
            <td>${entrenamiento.tipo}</td>
            <td>${entrenamiento.dificultad}</td>
            <td>${entrenamiento.duracion}</td>
            <td>  
                <i onClick="eliminarEntrenamiento(${entrenamiento.id})" class="material-icons button eliminar">delete</i>
            </td>
        `;
        tbody.appendChild(fila);
    });

    // Agregar evento para guardar la fecha en la base de datos al presionar Enter
    document.querySelectorAll('.fecha-input').forEach(input => {
        input.addEventListener('keypress', async (event) => {
            if (event.key === 'Enter') {
                const entrenamientoId = input.getAttribute('data-id');
                const fecha = input.value;
                if (validarFecha(fecha)) {
                    await guardarFecha(entrenamientoId, fecha);
                    input.parentElement.innerHTML = fecha; // Actualizar la celda con la fecha introducida
                } else {
                    alert("Formato de fecha inválido. Por favor, use el formato DD/MM/AAAA y asegúrese de que el año esté entre 2025 y 2035.");
                }
            }
        });
    });
}

// Llamar a la función para obtener y mostrar los jugadores al cargar la página
document.addEventListener("DOMContentLoaded", obtenerEntrenamientos);

// Llamar a la función cuando la pestaña se vuelve visible
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === 'visible') {
        obtenerEntrenamientos();
    }
});

function consultarEntrenamiento(id) {
    window.location.href = `../Modificar Entrenamiento/Modificar_Entrenamiento.html?id=${id}`;
}

//Funcion para eliminar jugador
async function eliminarEntrenamiento(id) {
    const confirmacion = confirm("¿Estás seguro de que deseas eliminar este Entrenamiento?");
    if (confirmacion) {
        try {
            const respuesta = await fetch(`http://localhost:8085/api/eliminarEntrenamiento/${id}`, {
                method: 'DELETE'
            });
            if (respuesta.ok) {
                alert("Entrenamiento eliminado con éxito.");
                obtenerEntrenamientos(); // Actualizar la tabla después de eliminar
            } else {
                alert("Error al eliminar el entrenamiento.");
            }
        } catch (error) {
            console.error("Error al eliminar el entrenamiento:", error);
            alert("Ocurrió un error al intentar eliminar el entrenamiento.");
        }
    }
}

// Función para validar el formato de la fecha
function validarFecha(fecha) {
    const regex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(202[5-9]|203[0-5])$/;
    return regex.test(fecha);
}

// Función para guardar la fecha en la base de datos
async function guardarFecha(id, fecha) {
    try {
        const respuesta = await fetch(`http://localhost:8085/api/actualizarFechaEntrenamiento/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ descripcion: fecha })
        });
        if (respuesta.ok) {
            alert("Fecha guardada con éxito.");
        } else {
            alert("Error al guardar la fecha.");
        }
    } catch (error) {
        console.error("Error al guardar la fecha:", error);
        alert("Ocurrió un error al intentar guardar la fecha.");
    }
}