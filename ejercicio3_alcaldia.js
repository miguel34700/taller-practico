let cantidadPersonas = parseInt(prompt("¿Cuántas personas va a registrar?"));

let salarioMinimo = 1300000;

let contBeneficiarios60_80 = 0;
let contBeneficiariosMayor80 = 0;
let contNoAplica = 0;
let presupuestoTotal = 0;

for (let i = 1; i <= cantidadPersonas; i++) {

    console.log("---- PERSONA " + i + " ----");

    let nombre = prompt("Ingrese nombre completo:");
    let edad = parseInt(prompt("Ingrese edad:"));

    let subsidio = 0;
    let porcentaje = 0;
    let categoria = "";

    if (edad >= 60 && edad <= 80) {
        porcentaje = 0.12;
        subsidio = salarioMinimo * porcentaje;
        categoria = "Adulto Mayor";
        contBeneficiarios60_80++;
    }
    else if (edad > 80) {
        porcentaje = 0.15;
        subsidio = salarioMinimo * porcentaje;
        categoria = "Adulto Mayor Senior";
        contBeneficiariosMayor80++;
    }
    else {
        categoria = "No aplica";
        contNoAplica++;
    }

    presupuestoTotal += subsidio;

    console.log("Nombre:", nombre);
    console.log("Edad:", edad);
    console.log("Categoría:", categoria);
    console.log("Subsidio: $" + subsidio);
}

console.log("=== RESUMEN FINAL ===");
console.log("Total registrados:", cantidadPersonas);
console.log("60-80 años:", contBeneficiarios60_80);
console.log("Mayores de 80:", contBeneficiariosMayor80);
console.log("No aplican:", contNoAplica);
console.log("Presupuesto total: $" + presupuestoTotal);