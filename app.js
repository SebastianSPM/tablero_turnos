const turnos = [
    {
        codigo: "A-001",
        nombre: "Sebastian Pereira",
        tramite: "Medicina general",
        modulo: "Modulo 1",
        atendido: false,
    },
    {
        codigo: "A-002",
        nombre: "Luisa Gomez",
        tramite: "Revisión clinica",
        modulo: "modulo 2",
        atendido: false,
    },
    {
        codigo: "A-003",
        nombre: "Enrique Torres",
        tramite: "Ordenamiento de exámenes",
        modulo: "modulo 3",
        atendido: false,
    },
    {
        codigo: "A-004",
        nombre: "Fernanda Meza",
        tramite: "Remisión a especialista",
        modulo: "modulo 4",
        atendido: false,
    },
    {
        codigo: "A-005",
        nombre: "María Restrepo",
        tramite: "Emisión de fórmulas médicas",
        modulo: "modulo 1",
        atendido: false,
    },
    {
        codigo: "A-006",
        nombre: "Kevin Paredes",
        tramite: "Dolor de espalda crónico",
        modulo: "modulo 2",
        atendido: false,
    }
]

const visornumero = document.getElementById("visornumero");
const visormodulo = document.getElementById("visormodulo");
const buscador = document.getElementById("buscador");
const contadorFila = document.getElementById("contadorFila");
const listaEspera = document.getElementById("listaEspera");
const btnLlamar = document.getElementById("btnLlamar");
const mensajeVacio = document.getElementById("mensajeVacio");

const pintarFila = () => {
    listaEspera.innerHTML = "";
    mensajeVacio.textContent = ""

    listaEspera.innerHTML = turnos.map(lista =>
        `
        <li class="turno ${lista.atendido ? "turno--atendido" : ""}" data-codigo="${lista.codigo}" data-modulo="${lista.modulo}">
            <span class="turno__codigo">${lista.codigo}</span>
            <div class="turno__datos">
            <p class="turno__nombre">${lista.nombre}</p>
            <p class="turno__tramite">${lista.tramite} - ${lista.modulo}</p>
            </div>
            <span class="${lista.atendido ? "turno--atendido" : "turno__estado"}">
                ${lista.atendido ? "Atendido" : "En espera"}
            </span>
            <button class="turno__cancelar" data-cancelar="botonCancelar">Cancelar</button>
        </li>
        `
    ).join("")
}

pintarFila()

listaEspera.addEventListener("click", (event) => {
    if(!event.target.classList.contains("turno__cancelar")){
        return;
    }

    const li = event.target.closest(".turno")
    const codigo = li.dataset.codigo

    const indice = turnos.findIndex(turno => turno.codigo === codigo);

    if(indice !== -1){
        turnos.splice(indice, 1)
    }

    pintarFila()
})

const llamarSiguiente = () => {
    btnLlamar.addEventListener("click", () => {
        const siguiente = turnos.find(turno => !turno.atendido);

        if(!siguiente){
            visornumero.textContent = "— — —"
            mensajeVacio.textContent = "No hay turnos cargados."
            visormodulo.textContent = "No hay más turnos"
            return;
        }

        siguiente.atendido = true;
        visornumero.textContent = siguiente.codigo
        visormodulo.textContent = siguiente.modulo

        pintarFila()
        actualizarContador()

    })
}

llamarSiguiente()

const actualizarContador = () => {
    const espera = document.querySelectorAll(".turno:not(.turno--atendido)");
    contadorFila.textContent = espera.length
}

actualizarContador()

const aplicarBusqueda = () => {
    buscador.addEventListener("input", (event) => {
        const texto = event.target.value.toLowerCase();
        const filas = document.querySelectorAll(".turno")

        filas.forEach(filas => {
            const contenido = filas.textContent.toLocaleLowerCase();

            if(contenido.includes(texto)){
                filas.classList.remove("turno--oculto")
            }else{
                filas.classList.add("turno--oculto")
            }
        })
    })
}

aplicarBusqueda()