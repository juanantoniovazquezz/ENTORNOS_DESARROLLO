const prompt = require("prompt-sync")();

// Función para leer un número positivo
function leerNumeroPositivo(mensaje) {
    let num = Number(prompt(mensaje));
    while (isNaN(num) || num <= 0) {
        console.log("Error: debe ser un número mayor que 0.");
        num = Number(prompt(mensaje));
    }
    return num;
}

// Función para dibujar triángulo centrado
function dibujarTriangulo(filas) {
    for (let i = 1; i <= filas; i++) {
        let espacios = " ".repeat(filas - i);
        let asteriscos = "*".repeat(2*i - 1);
        console.log(espacios + asteriscos);
    }
}

// Ahora sí, pedimos la altura y dibujamos
let altura = leerNumeroPositivo("Introduce altura del triángulo: ");
dibujarTriangulo(altura);
