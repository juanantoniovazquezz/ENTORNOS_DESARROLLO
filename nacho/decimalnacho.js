const prompt = require("prompt-sync")();
// Carga la librería prompt-sync para pedir datos por teclado en Node.js.

let texto = prompt("Introduce un número: ");
// prompt() siempre devuelve texto (string), aunque escribas un número.

let entero = parseInt(texto);     // Convierte a entero
let decimal = parseFloat(texto);  // Convierte a decimal

console.log("Como entero:", entero);
console.log("Como decimal:", decimal);


// 1. console.log()
// Sirve para mostrar un mensaje o un valor en pantalla.
// Solo muestra información, NO pide datos al usuario.


// 2. prompt()
// Ejemplo:
// const prompt = require("prompt-sync")();
// let nombre = prompt("Tu nombre: ");
//
// Sirve para pedir información al usuario.
// Siempre devuelve una cadena de texto (string).
// Aunque escribas un número, te devuelve "5", NO el número 5.
// Por eso hay que convertirlo usando parseInt o parseFloat.


// 3. parseInt()
// Convierte un texto a un número entero.
// Ejemplo:
// parseInt("20") → 20
// parseInt("20.7") → 20
// parseInt("hola") → NaN
//
// Se usa cuando necesitas números sin decimales (contadores, edades, opciones de menú, etc.).


// 4. parseFloat()
// Convierte un texto a un número decimal.
// Ejemplo:
// parseFloat("12.5") → 12.5
// parseFloat("12.5abc") → 12.5
// parseFloat("hola") → NaN
//
// Se usa cuando el valor puede tener decimales (sueldos, precios, medidas, etc.).
// Fin del programa.