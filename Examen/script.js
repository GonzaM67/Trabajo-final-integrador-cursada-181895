// CONSIGNA 1 //

let diccionario=[{
palabra:"peregrino",
definicion:"Persona Que anda o viaja por tierras extrañas que presentan dificultades."
},{
palabra:"berenjena",
definicion:"planta de fruto comestible, generalmente anual, del género Solanum dentro de la familia de las solanáceas",
},{
palabra:"bucle",
definicion:"secuencia de instrucciones de código que se ejecuta repetidas veces de rizo que se forma en determinadas cosas. ",
},{
palabra:"estetoscopio",
definicion:"Instrumento médico que sirve para explorar los sonidos producidos por los órganos de las cavidades del pecho y del abdomen.",
},{
palabra:"recoleccion",
definicion:"Acción o actividad de recolectar los frutos de la tierra. Conjunto de frutos recolectados.",
}]
let palabraIngresada = document.getElementById("palabra");
let Cuadro = document.getElementById("recuadroCeleste");
let botonIngresar = document.getElementById("botonDiccionario");

botonIngresar.addEventListener("click", () => {
    let palabra = palabraIngresada.value.trim().toLowerCase();
    for (let i = 0; i < diccionario.length; i++) {
        if (palabra === diccionario[i].palabra.trim().toLocaleLowerCase()) {
            Cuadro.innerHTML = ` <p>Su definición es: ${diccionario[i].definicion}</p>`;
            return;
        }
    }
    Cuadro.innerHTML = `<p>Lo sentimos nuestro diccionario no dispone de esta definicion por el momento.</p>`;
} )

// CONSIGNA 2 //

let cantidad = 0;
let total = 0;

let botonComprar = document.querySelector(".card button")
let botonSacarProducto = document.getElementById("sacarItem")
let ContadorCanasto = document.querySelector(".circulo")
let TotalProducto = document.querySelector(".total p")

botonComprar.addEventListener("click", () => {
    cantidad++;
    total += 2500;
    ContadorCanasto.innerHTML = cantidad;
    TotalProducto.innerHTML = `TOTAL: $${total}`;
} )
botonSacarProducto.addEventListener("click", () => {
    if (cantidad > 0) {
        cantidad--;
        total -= 2500;
        ContadorCanasto.innerHTML = cantidad;
        TotalProducto.innerHTML = `TOTAL: $${total}`;
    }
} )

// CONSIGNA 3 //

let usuarioAdministrador = "Cosme Fulanito";
let password = "Admin123";
let productos=[{
nombre: "remera",
precio: 2500,
stock: 40
},{
nombre: "buzo",
precio: 5750,
stock: 32
}]
    
document.getElementById("btn-agregar-producto").addEventListener("click", () => {
    let usuarioIngresado = prompt("Ingrese su usuario administrador");
    let passwordIngresada = prompt("Ingrese su contraseña");

       if (usuarioIngresado === usuarioAdministrador && passwordIngresada === password) {
           let nombreProducto = prompt("Ingrese el nombre del producto");
           let precioProducto = Number(prompt("Ingrese el precio del producto"));
           let stockProducto = Number(prompt("Ingrese el stock del producto"));
           productos.push({nombre: nombreProducto, precio: precioProducto, stock: stockProducto});
           mostrarProductos();
        }
       else {
          alert("Usuario o contraseña incorrectos");
        }
});

function mostrarProductos() {
  const contenedor = document.getElementById("lista-productos");
  if (!contenedor) return;

  contenedor.innerHTML = "";

  for (let i = 0; i < productos.length; i++) {
    const nombreItem = productos[i].nombreProducto || productos[i].nombre;

    contenedor.innerHTML += `
      <div class="card-producto">
        <h2>${nombreItem}</h2>
        <p>Precio: $${productos[i].precio}</p>
        <p>Stock: ${productos[i].stock} unidades</p>
      </div>
    `;
  }
}
mostrarProductos();

// CONSIGNA 4 //
let cancion=["mi","barba","tiene","tres","pelos"];

document.getElementById("fraseCancion").innerHTML = cancion.join(" ");

document.getElementById("btn-sacar").addEventListener("click", () => {
    let PalabraCancion = document.getElementById("inputCancion").value.trim().toLowerCase();
    if (cancion.indexOf(PalabraCancion) !== -1) {
        cancion.splice(cancion.indexOf(PalabraCancion), 1);
        document.getElementById("fraseCancion").innerHTML = cancion.join(" "); alert(`La palabra "${PalabraCancion}" ha sido eliminada de la canción.`);
    } else {
        alert(`La palabra "${PalabraCancion}" no se encuentra en la canción.`);
    }
})
 
// CONSIGNA 5 //

let InteresNoche = document.querySelector(".noche");
let InteresDiaNoche = document.getElementById("SeccionDiaNoche");

InteresNoche.addEventListener("mouseenter", () => {
    InteresDiaNoche.style.backgroundColor = "darkblue";
    document.querySelector(".murcielago-png").style.display = "block";
});
InteresNoche.addEventListener("mouseleave", () => {
    InteresDiaNoche.style.backgroundColor = "";
    document.querySelector(".murcielago-png").style.display = "none";
});

// CONSIGNA 6 //

// Funcion 1 //

const turnos = [
{
especialidad: "Cardiología",
paciente: "Marcos González",
diaturno: 1,
horario: "09:30"
},
{
especialidad: "Dermatología",
paciente: "Juana Pérez",
diaturno: 3,
horario: "11:00"
},
{
especialidad: "Pediatría",
paciente: "Lucio Fernández",
diaturno: 4,
horario: "15:45"
},
{
especialidad: "Traumatología",
paciente: "Carla Ruiz",
diaturno: 5,
horario: "08:15"
}
]

const diasSemana = ["","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

document.getElementById("btnBuscarTurno").addEventListener("click", () => {
    const especialidadBuscada = document.getElementById("inputEspecialidad").value;
    const resultado = filtrarPorEspecialidad(especialidadBuscada);
    const contenedor = document.getElementById("resultadoTurnos");
    contenedor.innerHTML = "";
    
    if (typeof resultado === "string") {
        contenedor.innerHTML = `<p>${resultado}</p>`;
    } else {
        resultado.forEach(turno => {
            contenedor.innerHTML += `
                <div class="turno">
                    <p><strong>Especialidad:</strong> ${turno.especialidad}</p>
                    <p><strong>Paciente:</strong> ${turno.paciente}</p>
                    <p><strong>Día:</strong> ${diasSemana[turno.diaturno]}</p>
                    <p><strong>Horario:</strong> ${turno.horario}</p>
                </div>
            `;
        });
    }
});
function normalizarTexto(texto) {
    return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
function filtrarPorEspecialidad(especialidadBuscada) {
    let buscada = normalizarTexto(especialidadBuscada);
    let coinciden = turnos.filter(turno => normalizarTexto(turno.especialidad) === buscada);
       if (coinciden.length > 0) {
           return coinciden;
       }
       else {
           return "No se poseen turnos agendados para la especialidad solicitada";
       }
    }

// Funcion 2 //

document.getElementById("btnProximoTurno").addEventListener("click", () => {
    let diaActual = Number(document.getElementById("selectDiaActual").value);
    let proximo = obtenerProximoTurno(diaActual);
    let contenedorProximo = document.getElementById("resultadoProximoTurno");

    if (!proximo) {
        contenedorProximo.innerHTML = "<p>No hay turnos disponibles.</p>";
        return;
    }

    contenedorProximo.innerHTML = `
        <div class="turno">
            <p><strong>Especialidad:</strong> ${proximo.especialidad}</p>
            <p><strong>Paciente:</strong> ${proximo.paciente}</p>
            <p><strong>Día:</strong> ${diasSemana[proximo.diaturno]}</p>
            <p><strong>Horario:</strong> ${proximo.horario}</p>
        </div>
    `;
});
function obtenerProximoTurno(diaActual) {
    let proximoTurno = null;
    let menorDistancia = Infinity;

    turnos.forEach(turno => {
        let distancia = (turno.diaturno - diaActual + 7) % 7;
           if (distancia === 0) distancia = 7;

           if (distancia < menorDistancia) {
            menorDistancia = distancia;
            proximoTurno = turno;
           } 
});
    return proximoTurno;
}

// CONSIGNA 7 //

let arrayContraseña = ["!","$","*"];

document.getElementById("formularioContraseña").addEventListener("submit", (e) => {
    e.preventDefault();
    let pass1 = document.getElementById("pass1").value;
    let pass2 = document.getElementById("pass2").value;
    if (pass1.length < 9) {
        alert("La contraseña debe tener almenos 9 caracteres.");
        return;
    }
    if (!arrayContraseña.some(caracter => pass1.includes(caracter))) {
        alert("La contraseña debe contener almenos un caracter especial.");
        return;
    }
    if (pass1 !== pass2) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    alert("Contraseña confirmada correctamente.");
    document.getElementById("formularioContraseña").reset()
});

// CONSIGNA 8 //

let ArrayTallerMecanico = [];

function TallerMecanico(marca, año, titular) {
    this.marca = marca;
    this.año = año;
    this.titular = titular;
    this.reparado = false;
} 

function agregarVehiculo(marca, año, titular) {
    if (
    !marca || marca.toString().trim() === "" || 
    !titular || titular.toString().trim() === "" ||
    año === undefined || año === null ||año <= 0 || Number.isNaN(Number(año))
    ) {
       return "No podemos agregar el vehículo ya que falta completar un dato";
    }
    let nuevoVehiculo = new TallerMecanico(marca, Number(año), titular);
    ArrayTallerMecanico.push(nuevoVehiculo);
    return ArrayTallerMecanico;
}

document.getElementById("btnAgregarVehiculo").addEventListener("click", () => {
    let marca = document.getElementById("inputMarca").value;
    let año = Number(document.getElementById("inputAño").value);
    let titular = document.getElementById("inputTitular").value;

    let respuesta = agregarVehiculo(marca, año, titular);

    if (typeof respuesta === "string") {
        alert(respuesta);
        return;
    }
    alert("Vehiculo agregado correctamente.");
    document.getElementById("inputMarca").value = "";
    document.getElementById("inputAño").value = "";
    document.getElementById("inputTitular").value = "";
});

// CONSIGNA 9 //

let productosEscolares =[{
nombre: "agenda 2026",
precio:35000,
stock:100
},{
nombre: "cartuchera",
precio:11400,
stock:22
},{
nombre: "pluma",
precio:30000,
stock:3
},{
nombre: "crayones jumbo",
precio:4600,
stock:47
},{
nombre: "cuaderno a4",
precio:8100,
stock:111
}] 

function modificarStock(nombreProducto, cantidad) {
    let productoEncontrado = productosEscolares.find((item) => item. nombre.toLowerCase() === nombreProducto.trim().toLowerCase());
    if (!productoEncontrado) {
        return "producto no encontrado"
    }
    let cantNum = Number(cantidad);
    if (Number.isNaN(cantNum) || cantNum <= 0) {
        return "La cantidad tiene que ser un numero positivo"
    }
    if (cantNum > productoEncontrado.stock) {
        return "No hay stock suficiente"
    }
    productoEncontrado.stock -= cantNum
    if (productoEncontrado.stock === 0) {
        return `Nos quedamos sin el producto ${productoEncontrado.nombre}, reponer!`;
    }
    else {
        return `Cantidad restante del producto ${productoEncontrado.nombre}: ${productoEncontrado.stock}`;
    }
}  

document.getElementById("btnModificarStock").addEventListener("click", () => {
    let nombre = document.getElementById("inputProductoStock").value;
    let cant = document.getElementById("inputCantidadStock").value;
    
    let mensaje = modificarStock(nombre, cant);
    
    alert(mensaje);
    document.getElementById("inputProductoStock").value = "";
    document.getElementById("inputCantidadStock").value = "";
})

// CONSIGNA 10 //

let pacientes =[{
nombre:"Pepito",
edad:2,
tipo:"perro",
veterinario:"Julia"
},{
nombre:"Merlin",
edad:10,
tipo:"gato",
veterinario:"Marcos"
},{
nombre:"Pipo",
edad:12,
tipo:"hamster",
veterinario:"Julia"
},{
nombre:"Ara",
edad:4,
tipo:"perro",
veterinario:"Luciano"
},{
nombre:"Berlin",
edad:8,
tipo:"gato",
veterinario:"Nora"
},{
nombre:"Nino",
edad:3,
tipo:"perro",
veterinario:"Marcos"
}]

function buscarPaciente (paciente, veterinario) {
    let pacienteEncontrado = pacientes.find((item) => item.nombre.toLowerCase() === paciente.toLowerCase());
    if (!pacienteEncontrado) {
        return `No se encuentra el paciente ${paciente} entre los pacientes de la veterinaria`;
    }    
    if (pacienteEncontrado.veterinario.toLowerCase() !== veterinario.toLowerCase()
    ) { return `El paciente ${paciente} no esta asignado entre los pacientes de 
      ${veterinario}`;
    }
    return pacienteEncontrado;
}

document.getElementById("btnBuscarPaciente").addEventListener("click", () => {
    let nombrePac = document.getElementById("inputPaciente").value.trim();
    let nombreVet = document.getElementById("inputVeterinario").value.trim();

    let resultado = buscarPaciente(nombrePac, nombreVet);
    let contenedor = document.getElementById("resultadoPaciente");
    
    if (typeof resultado === "string") {
       
        contenedor.textContent = resultado;
    } 
    
    else {
        let textoPaciente = `Paciente encontrado: ${resultado.nombre} (${resultado.tipo}, ${resultado.edad} años) - Veterinario: ${resultado.veterinario}`;
       
        contenedor.textContent = textoPaciente
    }

    document.getElementById("inputPaciente").value = "";
    document.getElementById("inputVeterinario").value = "";
});