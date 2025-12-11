const prompt = require("prompt-sync")();
// Carga la librería prompt-sync para leer datos desde la terminal en Node.js.

let N = parseInt(prompt("¿Cuántos números quieres sumar?: "));
// Pedimos cuántos números se van a ingresar

while (isNaN(N) || N <= 0) {
    N = parseInt(prompt("Introduce un número válido: "));
    // Validación: N debe ser un número mayor que 0
}

let suma = 0; // Acumulador de la suma total

for (let i = 1; i <= N; i++) {
    let num = parseFloat(prompt("Número " + i + ": "));
    // Pedimos cada número y lo convertimos a decimal

    while (isNaN(num)) {
        num = parseFloat(prompt("Número " + i + ": "));
        // Validación: debe ser un número válido
    }

    suma += num; // Acumulamos la suma total
}

console.log("Suma total:", suma);

// Validación con while(isNaN(num)) asegura que solo sumemos números.
// suma += num acumula el total de los números ingresados.
