/*Realiza una escalera de asteriscos, con anchura 8, altura escalon fija 3, num piso 4, 
  cada escalón empieza en la mitad del anterior*/
const prompt = require("prompt-sync")();
const anchura = 8;
const alturaEscalon = 3;
const numPisos = 4;
const desplazamiento = anchura / 2;

function escalera() {
    for (let piso = numPisos - 1; piso >= 0; piso--) {
        for (let fila = 0; fila < alturaEscalon; fila++) {
            let espacios = ' '.repeat(desplazamiento * piso);
            let linea = espacios + '*'.repeat(anchura);
            console.log(linea);
        }
    }
}
escalera();
