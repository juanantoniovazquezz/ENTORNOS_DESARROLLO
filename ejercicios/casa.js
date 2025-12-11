//realiza una casa con un tejado triangular y un rectangulo como cuerpo, que tenga una puerta
const prompt = require("prompt-sync")();
let alturaTejado = (prompt("Ingrese la altura del tejado: "));
let alturaCuerpo = (prompt("Ingrese la altura del cuerpo de la casa: "));
let anchoCuerpo = (prompt("Ingrese el ancho del cuerpo de la casa (debe ser impar): "));

// Función para dibujar el tejado
function dibujarTejado(altura) {
    for (let i = 1; i <= altura; i++) {
        let espacios = ' '.repeat(altura - i);
        let asteriscos = '*'.repeat((2 * i) - 1);
        console.log(espacios + asteriscos);
    }
}

// Función para dibujar el cuerpo de la casa con una puerta
function dibujarCuerpo(altura, ancho) {
    /*`Math.floor()` sirve para **redondear un número hacia abajo** al entero más cercano.
    En este código se usa para convertir el número decimal generado por `Math.random()` en un **número entero entre 1 y 100**.
    */
    let puertaAncho = Math.floor(ancho / 3);
    let puertaAltura = Math.floor(altura / 2);
    let puertaInicio = Math.floor((ancho - puertaAncho) / 2);       
    for (let i = 1; i <= altura; i++) {
        let linea = '';     
        for (let j = 1; j <= ancho; j++) {
            if (i > altura - puertaAltura && j > puertaInicio && j <= puertaInicio + puertaAncho) {
                linea += ' '; // Espacio para la puerta
            } else {
                linea += '*';
            }
        }
        console.log(linea);
    }
}

// Dibujar la casa
dibujarTejado(alturaTejado);
dibujarCuerpo(alturaCuerpo, anchoCuerpo);