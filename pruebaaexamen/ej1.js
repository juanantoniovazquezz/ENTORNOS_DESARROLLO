
const prompt = require("prompt-sync")();
// Carga la librería para leer datos desde la terminal en Node.js usando prompt-sync.

let N = parseInt(prompt("Número de empleados: "));
while (N <= 0 || isNaN(N)) N = parseInt(prompt("Número de empleados: "));
// Pide el número de empleados.
// parseInt → convierte a número entero.
// while → asegura que sea mayor que 0 y un número válido.

let suma = 0, max = 0, min = null;
let menos500 = 0, entre500y1500 = 0, mas1500 = 0;
// Inicializa contadores y acumuladores:
// suma → total de sueldos
// max → sueldo máximo
// min → sueldo mínimo
// rangos → cuántos empleados están en cada categoría

for (let i = 1; i <= N; i++) {
    let ventas = parseFloat(prompt(`venta empleado ${i}: `));
    while (ventas < 0 || isNaN(ventas)) ventas = parseFloat(prompt(`venta empleado ${i}: `));
    // Bucle para pedir el sueldo de cada empleado.
    // parseFloat → convierte a decimal.
    // Valida que no sea negativo.

    suma += ventas;                   // Suma acumulada de sueldos
    if (ventas > max) max = ventas;   // Actualiza máximo
    if (min === null || ventas < min) min = ventas; // Actualiza mínimo

    // Clasificación según el rango de sueldo
    if (ventas < 500) menos500++;
    else if (ventas <= 1500) entre500y1500++;
    else mas1500++;
}

// Muestra resultados
console.log("\nResumen:");
console.log("Menos de 500:", menos500, "| Entre 500-1500:", entre500y1500, "| Más de 1500:", mas1500);
console.log("Media:", (suma / N).toFixed(2), "| Máx:", max, "| Mín:", min);
// .toFixed(2) → muestra la media con dos decimales.
// Fin del programa.
