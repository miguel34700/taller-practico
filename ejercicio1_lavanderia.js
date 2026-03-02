
let cantidadClientes = parseInt(prompt("¿Cuántos clientes va a registrar hoy?"));

let costoPorHora = 5000;
let acumuladorIngresos = 0;
let contadorDescuentos = 0;

for (let i = 1; i <= cantidadClientes; i++) {

    console.log("----- CLIENTE " + i + " -----");

    let nombreCliente = prompt("Ingrese el nombre del cliente:");
    let horasAlquiler = parseInt(prompt("Ingrese las horas de alquiler:"));

    let costoTotal = horasAlquiler * costoPorHora;
    let descuento = 0;

    if (horasAlquiler > 12) {
        descuento = costoTotal * 0.30;
        contadorDescuentos++;
    }

    let totalPagar = costoTotal - descuento;

    let mensaje = (descuento > 0) ? "CON DESCUENTO" : "SIN DESCUENTO";

    console.log("Nombre:", nombreCliente);
    console.log("Horas alquiladas:", horasAlquiler);
    console.log("Subtotal: $" + costoTotal);
    console.log("Descuento: $" + descuento + " — " + mensaje);
    console.log("Total a pagar: $" + totalPagar);

    acumuladorIngresos += totalPagar;
}

console.log("===== RESUMEN DEL DÍA =====");
console.log("Clientes atendidos:", cantidadClientes);
console.log("Ingreso total: $" + acumuladorIngresos);
console.log("Clientes con descuento:", contadorDescuentos);