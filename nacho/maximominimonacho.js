const prompt = require("prompt-sync")();
// Carga la librería prompt-sync para leer datos por teclado en Node.js.

let N = parseInt(prompt("¿Cuántos números?: "));
// Pedimos la cantidad de números que se van a introducir.

while (isNaN(N) || N <= 0) {
    N = parseInt(prompt("Introduce un número válido: "));
    // Validación: N debe ser un número mayor que 0
}

let max = null; // Inicializamos máximo como null (aún no hay valor)
let min = null; // Inicializamos mínimo como null

for (let i = 1; i <= N; i++) {
    let num = parseFloat(prompt("Número " + i + ": "));
    // Pedimos cada número y lo convertimos a decimal

    while (isNaN(num)) {
        num = parseFloat(prompt("Número " + i + ": "));
        // Validación: el valor debe ser un número
    }

    // Actualizamos máximo y mínimo
    if (max === null || num > max) max = num;
    if (min === null || num < min) min = num;
}

console.log("Máximo:", max);
console.log("Mínimo:", min);

// null indica que todavía no hay valor
// Conforme entran los números, se actualizan máximo y mínimo
// Fin del programa