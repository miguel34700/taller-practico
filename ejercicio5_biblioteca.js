let cantidadUsuarios = parseInt(prompt("¿Cuántos usuarios devuelven libros hoy?"));

let totalMultas = 0;
let totalLibros = 0;
let librosConRetraso = 0;
let librosPuntuales = 0;

for (let i = 1; i <= cantidadUsuarios; i++) {

    console.log("---- USUARIO " + i + " ----");

    let nombre = prompt("Nombre del usuario:");
    let cantidadLibros = parseInt(prompt("¿Cuántos libros devuelve? (máx 3)"));

    while (cantidadLibros > 3) {
        cantidadLibros = parseInt(prompt("Máximo 3 libros. Ingrese nuevamente:"));
    }

    let multaUsuario = 0;

    for (let j = 1; j <= cantidadLibros; j++) {

        let diasPrestamo = parseInt(prompt("Días de préstamo del libro " + j + ":"));
        let diasRetraso = diasPrestamo - 7;
        let multaLibro = 0;

        if (diasRetraso > 0 && diasRetraso <= 15) {
            multaLibro = diasRetraso * 1500;
            librosConRetraso++;
        }
        else if (diasRetraso > 15) {
            multaLibro = (diasRetraso * 1500) + 10000;
            librosConRetraso++;
        }
        else {
            librosPuntuales++;
        }

        multaUsuario += multaLibro;
        totalMultas += multaLibro;
        totalLibros++;

        console.log("Libro", j, "Multa: $" + multaLibro);
    }

    let estado = multaUsuario === 0 ? "PUNTUAL" : "CON RETRASO";

    console.log("Multa total usuario: $" + multaUsuario + " — " + estado);
}

console.log("=== RESUMEN BIBLIOTECA ===");
console.log("Usuarios atendidos:", cantidadUsuarios);
console.log("Total libros:", totalLibros);
console.log("Libros puntuales:", librosPuntuales);
console.log("Libros con retraso:", librosConRetraso);
console.log("Multas recaudadas: $" + totalMultas);