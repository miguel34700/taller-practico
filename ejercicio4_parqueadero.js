let opcionMenu = 0;

let contMotos = 0;
let contCarros = 0;
let contCamionetas = 0;
let ingresoTotal = 0;
let sumaHoras = 0;
let totalVehiculos = 0;

while (opcionMenu !== 2) {

    console.log("1. Registrar vehículo");
    console.log("2. Cerrar jornada");

    opcionMenu = parseInt(prompt("Seleccione opción:"));

    if (opcionMenu === 1) {

        let tipoVehiculo = parseInt(prompt("1=Moto 2=Carro 3=Camioneta"));
        let horas = parseInt(prompt("Horas de permanencia:"));

        let tarifaHora = 0;

        if (tipoVehiculo === 1) {
            tarifaHora = 2000;
            contMotos++;
        }
        else if (tipoVehiculo === 2) {
            tarifaHora = 4000;
            contCarros++;
        }
        else if (tipoVehiculo === 3) {
            tarifaHora = 6000;
            contCamionetas++;
        }
        else {
            console.log("Tipo inválido");
            continue;
        }

        let costoTotal = tarifaHora * horas;
        let descuento = 0;

        if (horas > 8) {
            descuento = costoTotal * 0.20;
        }

        let totalPagar = costoTotal - descuento;

        ingresoTotal += totalPagar;
        sumaHoras += horas;
        totalVehiculos++;

        console.log("Total a pagar: $" + totalPagar);
    }
}

console.log("=== CIERRE DE JORNADA ===");
console.log("Motos:", contMotos);
console.log("Carros:", contCarros);
console.log("Camionetas:", contCamionetas);
console.log("Total vehículos:", totalVehiculos);
console.log("Ingreso total: $" + ingresoTotal);

if (totalVehiculos > 0) {
    console.log("Promedio horas:", sumaHoras / totalVehiculos);
}