// programa de sueldos hecho por un novato con prompt-sync
// intento que funcione y ya está xd

const prompt = require("prompt-sync")();

// pedir número de empleados
let N = Number(prompt("Cuántos empleados hay? "));

while (isNaN(N) || N <= 0) {
    console.log("Número no válido. Tiene que ser mayor que 0.");
    N = Number(prompt("Cuántos empleados hay? "));
}

// contadores
let contMenos1000 = 0;
let cont1000a2000 = 0;
let contMas2000 = 0;

let suma = 0;
let max = null;
let min = null;

// pedir sueldos
for (let i = 1; i <= N; i++) {

    let sueldo = Number(prompt("Sueldo del empleado " + i + ": "));

    while (isNaN(sueldo) || sueldo < 0) {
        console.log("Error, mete un número válido.");
        sueldo = Number(prompt("Sueldo del empleado " + i + ": "));
    }

    // clasificar
    if (sueldo < 1000) {
        contMenos1000++;
    } else if (sueldo <= 2000) {
        cont1000a2000++;
    } else {
        contMas2000++;
    }

    // acumular
    suma += sueldo;

    if (max === null || sueldo > max) max = sueldo;
    if (min === null || sueldo < min) min = sueldo;
}

// media
let media = suma / N;

// mostrar datos
console.log("\n--- RESULTADOS ---");
console.log("Sueldos < 1000: " + contMenos1000);
console.log("Sueldos 1000-2000: " + cont1000a2000);
console.log("Sueldos > 2000: " + contMas2000);
console.log("Sueldo medio: " + media.toFixed(2));
console.log("Sueldo max: " + max);
console.log("Sueldo min: " + min);
