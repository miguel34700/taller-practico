let opcion;
let totalcuenta = 0
let totaldecombos  =0 

let totaldecombo1 =0;
let totaldecombo2 =0
let totaldecombo3 =0
do {
    console.log(" ----- buerguer express -----");
    console.log("combo 1: ----clasica ---- (hamburguesa sencilla + papas + gaseosa): $15.000");
    console.log("combo 2: ---- doble poder ---- (Hamburguesa doble + papas grandes + gaseosa): $22.000");
    console.log("combo 3: ----megan fest ---- ( hamburguesa triple + papas + malteada + postre): $35.000");
    opcion = parseInt(prompt ( "ingrese el numero del combo que desa ordenar (1, 2, 3) "));
    if (opcion >= 1 && opcion <= 3) {
        let cantidad = parseInt(prompt("cuantos combos deseas ordenar ?"));
    if (opcion === 1) {
        totaldecombo1 = cantidad * 15000;
        totaldecombos += totaldecombo1;
    } else if (opcion === 2) {
        totaldebombo2 = cantidad * 22000;
        totaldecombos += totaldecombo2;
    } else if (opcion === 3) {
        totaldecombo3 = cantidad * 35000;
        totaldecombos += totaldecombo3;
    }
    lef subtotal = precioscombo*cantidada;
    totalcuenta += subtotal;
} else {
    console.log("subtotal $ + subtotal");
    console.log("total acomulado $ + totalcuenta");
}
} while (opcion !== 4);
console.log ("--- cuenta final ---");
console.log("combo clasico: " + contadorcombo1 + " total: $ " + totaldecombo1);
console.log("combo doble poder: " + contadorcombo2 + " total: $ " + totaldecombo2);
console.log("combo mega fest: " + contadorcombo3 + " total: $ " + totaldecombo3);
console.log("total cuenta: $ " + totalcuenta);