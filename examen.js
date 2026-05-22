let ListasGastos = [];

let formulario = document.getElementById("formGasto");
let nombre = document.getElementById("nombreGasto");
let monto = document.getElementById("montoGasto");
let error = document.getElementById("error");
let total = document.getElementById("totalGastos");

window.onload = function() {

    let datosGuardados = localStorage.getItem("ListaGatos");

    if (datosGuardados != null) {
        ListasGastos = JSON.parse(datosGuardados);
        mostarTotal();
    }
};

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombreGasto = nombre.value;
    let montoGasto = Number(monto.value);

    if (nombreGasto.length < 3) {
        error.textContent = "El nombre del gasto debe tener al menos 3 caracteres.";
        return;
    }

    if (montoGasto <= 0) {
        error.textContent = "El monto debe ser mayor a 0";
        return;
    }
    error.textContent = "";

    let gasto = {
        nombre: nombreGasto,
        monto: montoGasto
    };

    ListasGastos.push(gasto);
    localStorage.setItem("ListaGatos", JSON.stringify(ListasGastos));
    mostarTotal();

    formulario.reset();
});

function mostarTotal() {
    let total = 0;

    for (let i = 0; i < ListasGastos.length; i++) {
        total = ListasGastos[i].monto;
    }

    document.getElementById("totalDisplay").textContent = total;
}