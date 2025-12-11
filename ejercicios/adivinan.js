/*3. El  juego de adivinar un número. El valor a adivinar lo tendremos puesto en una variable el valor que nosotros queramos.

El número será entre 1 y 100. El programa debe dar pistas de si el número a adivinar es mayor o menor que el introducido.

Tendremos que hacer los siguientes subprocesos (funciones):

leerNumero(): Pide un numero y hasta que el usuario no escribe un valor entre 1 y 100,   vuelve a pedir el valor.

comprobarValor(numeroUsuario, numeroCorrecto): comprueba si el número es correcto; éste  devuelve un número
que puede ser:  0: los dos numeros son iguales  1:
el numeroUsuario es mayor que el numeroCorrecto  -1: el numeroUsuario es menor que el numeroCorrecto. 
*/
// Importamos la librería prompt-sync para poder leer datos desde la consola
const prompt = require("prompt-sync")();

// Función que pide al usuario un número válido entre 1 y 100
function leerNumero() {
    let numero;
    do {
        // Pedimos el número y lo convertimos a entero
        numero = parseInt(prompt("Ingrese un número entre 1 y 100:"));
    } while (
        isNaN(numero) || // Repite si no es un número
        numero < 1 ||    // Repite si es menor a 1
        numero > 100     // Repite si es mayor a 100
    );
    return numero; // Devuelve el número válido
}

// Función que compara el número ingresado con el número correcto
function comprobarValor(numeroUsuario, numeroCorrecto) {
    if (numeroUsuario === numeroCorrecto) {
        return 0;  // 0 significa que acertó
    } else if (numeroUsuario > numeroCorrecto) {
        return 1;  // 1 indica que el número ingresado es mayor al correcto
    } else {
        return -1; // -1 indica que el número ingresado es menor al correcto
    }
}

// Función principal del juego
function jugarAdivinarNumero() {
    // Genera un número aleatorio entre 1 y 100
    const numeroCorrecto = Math.floor(Math.random() * 100) + 1; 
    let numeroUsuario;
    let resultado;

    // Bucle que se repite hasta que el usuario adivine el número
    do {
        numeroUsuario = leerNumero(); // Pedimos número al usuario
        resultado = comprobarValor(numeroUsuario, numeroCorrecto); // Comparamos

        // Mensajes según el resultado de la comparación
        if (resultado === 1) {
            console.log("El número a adivinar es menor.");
        } else if (resultado === -1) {
            console.log("El número a adivinar es mayor.");
        } else {
            console.log("¡Felicidades! Has adivinado el número.");
        }
    } while (resultado !== 0); // Repite mientras no acierte
}

// Llamamos a la función para iniciar el juego
jugarAdivinarNumero();
