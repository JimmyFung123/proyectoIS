let boton = document.getElementById("boton");

boton.addEventListener("click", evento=>{
    registrarImplemento();
});

let registrarImplemento = async()=>{

let campos = {};

campos.nombre = document.getElementById("nombre").value;
campos.tipo = document.getElementById("tipo").value;
campos.material = document.getElementById("material").value;
campos.marca = document.getElementById("marca").value;
campos.cantidad = document.getElementById("cantidad").value;

const peticion = await fetch('http://localhost:8085/api/implementos/crearimplemento',	
{
    method: 'POST',
    headers: {
        'Accept': 'application/json',
        'content-Type': 'application/json'
    },
    body: JSON.stringify(campos)
});

}