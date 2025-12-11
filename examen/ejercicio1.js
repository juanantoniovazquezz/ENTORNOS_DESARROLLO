const prompt = require("prompt-sync")();

let suma = 0, max = 0, min = null;
let menos0 = 0, entre0y30 = 0, mas30 = 0;
let contador = 0;

while (true) {
    let entrada = prompt(`Temperatura debe estar entre -50 y 60 ${contador + 1} (999 para terminar): `);
    let temperatura = parseFloat(entrada);

    if (temperatura === 999) {
        console.log("\nFin de la carga de temperaturas.");
        break;
    }

    while (isNaN(temperatura) || temperatura < -50 || temperatura > 60) {
        entrada = prompt(`Valor no valido, repite la temperatura ${contador + 1}: `);
        temperatura = parseFloat(entrada);

        if (temperatura === 999) break;
    }
    contador++;
    suma += temperatura;

    if (temperatura > max) max = temperatura;
    if (min === null || temperatura < min) min = temperatura;

    if (temperatura < 0) menos0++;
    else if (temperatura <= 30) entre0y30++;
    else mas30++;
}
if (contador > 0) {
    console.log("\nResumen:");
    console.log("Menos de 0:", menos0, "\n Entre 0-30:", entre0y30, "\n Mas de 30:", mas30);
    console.log("Media:", (suma / contador).toFixed(2), "\n temperatura max:", max, "\n temperatura min:", min);
} else {
    console.log("No se ingresaron temperaturas validas.");
}
if (contador > 0) {
    console.log("\nResumen:");
    console.log("Dias registrados:", contador);
    console.log("Dias bajo 0:", menos0);
    console.log("Dias templados (0 a 30):", entre0y30);
    console.log("Dias de calor (+30):", mas30);
    console.log("Temperatura maxima:", max);
    console.log("Temperatura minima:", min);
}