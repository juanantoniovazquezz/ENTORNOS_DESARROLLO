const prompt = require("prompt-sync")();  // Librería para leer datos por consola

// Pedir la altura del hueco del número 8
let altoHueco = Number(prompt("Introduce la altura del hueco del 8: "));
while (isNaN(altoHueco) || altoHueco <= 0) {  // Validación del dato
    console.log("Error: debe ser un número mayor que 0.");
    altoHueco = Number(prompt("Introduce la altura del hueco del 8: "));
}

// Pedir el ancho del hueco del número 8
let anchoHueco = Number(prompt("Introduce el ancho del hueco del 8: "));
while (isNaN(anchoHueco) || anchoHueco <= 0) {  // Validación del dato
    console.log("Error: debe ser un número mayor que 0.");
    anchoHueco = Number(prompt("Introduce el ancho del hueco del 8: "));
}

// El ancho total del 8 = 3 * a cada lado + el ancho del hueco
let anchoTotal = 3 + anchoHueco + 3;

// Función que dibuja el número 8
function dibujar8(altoHueco, anchoHueco) {
    let anchoTotal = 3 + anchoHueco + 3;

    // Línea completamente llena de asteriscos (*****...)
    let lineFull = "*".repeat(anchoTotal);

    // Línea con hueco: 3 * , hueco, y 3 *
    // Ejemplo: ***   ***
    let lineHollow = "***" + " ".repeat(anchoHueco) + "***";

    // Parte superior del 8 (dos líneas llenas)
    console.log(lineFull);
    console.log(lineFull);

    // Hueco superior (altoHueco líneas huecas)
    for (let i = 0; i < altoHueco; i++) {
        console.log(lineHollow);
    }

    // Parte central del 8 (dos líneas llenas)
    console.log(lineFull);
    console.log(lineFull);

    // Hueco inferior (altoHueco líneas huecas)
    for (let i = 0; i < altoHueco; i++) {
        console.log(lineHollow);
    }

    // Parte inferior del 8 (dos líneas llenas)
    console.log(lineFull);
    console.log(lineFull);
}

// Dibujar el número 8
console.log("\nDIBUJANDO EL NÚMERO 8:\n");
dibujar8(altoHueco, anchoHueco);
