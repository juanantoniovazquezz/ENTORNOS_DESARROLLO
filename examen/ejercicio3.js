const prompt = require("prompt-sync")();
function generarDigitoSecreto(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function generarCodigoSecreto() {
    let primerDigito = generarDigitoSecreto(0, 9);
    let segundoDigito = generarDigitoSecreto(0, 9);
    return [primerDigito, segundoDigito];
}
function leerIntento() {
    while (true) {
        let primer = prompt("Introduce el primer dígito (0-9): ");
        let segundo = prompt("Introduce el segundo dígito (0-9): ");

        primer = parseInt(primer);
        segundo = parseInt(segundo);

        if (isNaN(primer) || isNaN(segundo) || primer < 0 || primer > 9 || segundo < 0 || segundo > 9) {
            console.log("Entrada inválida. Ambos dígitos deben ser números entre 0 y 9.");
        } else {
            return [primer, segundo];
        }
    }
}
function evaluarIntento(codigoSecreto, intento) {
    let resultado = [];

    for (let i = 0; i < 2; i++) {
        if (intento[i] === codigoSecreto[i]) {
            resultado.push(0); 
        } else if (intento[i] > codigoSecreto[i]) {
            resultado.push(-1); 
        } else {
            resultado.push(1); 
        }
    }

    return resultado;
}

function jugarCajaFuerte() {
  
    console.log("La clave está formada por 2 dígitos, cada uno entre 0 y 9.");
    
    let codigoSecreto = generarCodigoSecreto();
    let acierto = false;

    while (!acierto) {
        let intento = leerIntento();
        let resultado = evaluarIntento(codigoSecreto, intento);

        for (let i = 0; i < 2; i++) {
            if (resultado[i] === 0) {
                console.log("Dígito " + (i+1) + ": igual al secreto");
            } else if (resultado[i] === -1) {
                console.log("Dígito " + (i+1) + ": mayor que el secreto");
            } else {
                console.log("Dígito " + (i+1) + ": menor que el secreto");
            }
        }

        if (resultado[0] === 0 && resultado[1] === 0) {
            console.log("¡Has abierto la caja fuerte! Has acertado la clave.");
            acierto = true;
        }
    }
}
jugarCajaFuerte();
