


const prompt = require("prompt-sync")();
// Carga la librería para leer datos desde la terminal en Node.js usando prompt-sync.

let N = parseInt(prompt("Número de empleados: "));
while (N <= 0 || isNaN(N)) N = parseInt(prompt("Número de empleados: "));
// Pide el número de empleados.
// parseInt → convierte a número entero.
// while → asegura que sea mayor que 0 y un número válido.

let suma = 0, max = 0, min = null;
let menos1000 = 0, entre1000y2000 = 0, mas2000 = 0;
// Inicializa contadores y acumuladores:
// suma → total de sueldos
// max → sueldo máximo
// min → sueldo mínimo
// rangos → cuántos empleados están en cada categoría

for (let i = 1; i <= N; i++) {
    let sueldo = parseFloat(prompt(`Sueldo empleado ${i}: `));
    while (sueldo < 0 || isNaN(sueldo)) sueldo = parseFloat(prompt(`Sueldo empleado ${i}: `));
    // Bucle para pedir el sueldo de cada empleado.
    // parseFloat → convierte a decimal.
    // Valida que no sea negativo.

    suma += sueldo;                   // Suma acumulada de sueldos
    if (sueldo > max) max = sueldo;   // Actualiza máximo
    if (min === null || sueldo < min) min = sueldo; // Actualiza mínimo

    // Clasificación según el rango de sueldo
    if (sueldo < 1000) menos1000++;
    else if (sueldo <= 2000) entre1000y2000++;
    else mas2000++;
}

// Muestra resultados
console.log("\nResumen:");
console.log("Menos de 1000:", menos1000, "| Entre 1000-2000:", entre1000y2000, "| Más de 2000:", mas2000);
console.log("Media:", (suma / N).toFixed(2), "| Máx:", max, "| Mín:", min);
// .toFixed(2) → muestra la media con dos decimales.
// Fin del programa.
