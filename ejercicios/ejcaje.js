/*Simulador sencillo de cajero automático (3,3 puntos)
Se desea programar un pequeño simulador de cajero automático para gestionar el saldo de una cuenta bancaria.
El saldo inicial estará guardado en una variable (por ejemplo, comenzando en 0 o en el valor que se decida).
El programa mostrará repetidamente un menú con estas opciones:
Consultar saldo
Ingresar dinero
Retirar dinero
Salir
Mientras el usuario no elija la opción 4, el menú seguirá apareciendo.
Se deberán implementar, al menos, los siguientes funciones:
leerOpcionMenu():
Muestra el menú y pide una opción al usuario.
Valida que la opción esté entre 0 y 3; si no lo está, vuelve a pedirla.
Devuelve la opción seleccionada.
leerCantidadPositiva():
Pide una cantidad de dinero.
Hasta que el usuario no escriba un valor mayor que 0, vuelve a pedir el valor.
Devuelve la cantidad válida.
actualizarSaldo(saldo, cantidad, tipoOperacion):
Recibe el saldo actual, una cantidad y el tipo de operación ("ingreso" o "retiro").
Si es un ingreso, suma la cantidad al saldo y devuelve el nuevo saldo.
Si es un retiro:
Si la cantidad es mayor que el saldo actual, la función no cambia el saldo y devolverá por ejemplo -1 para indicar error (saldo insuficiente).
En caso contrario, resta la cantidad y devuelve el nuevo saldo.
+7
*/
const prompt = require("prompt-sync")(); 
// Cargamos la librería prompt-sync para poder pedir datos al usuario desde la consola.

// ----------------------------
//      SALDO INICIAL
// ----------------------------
let saldo = 0;   // Aquí guardamos el dinero que tiene el usuario en el cajero.


// ----------------------------
// FUNCIÓN: Mostrar menú y leer la opción elegida
// ----------------------------
function leerOpcionMenu() {

    // Mostramos el menú cada vez que se llama esta función
    console.log("\n--- CAJERO AUTOMÁTICO ---");
    console.log("1. Consultar saldo");
    console.log("2. Ingresar dinero");
    console.log("3. Retirar dinero");
    console.log("4. Salir");

    // Pedimos la opción al usuario
    let opcion = Number(prompt("Elige una opción (1-4): "));

    // Validamos que el usuario NO ponga letras ni números fuera del rango
    while (isNaN(opcion) || opcion < 1 || opcion > 4) {
        console.log("Opción inválida. Debe ser entre 1 y 4.");
        opcion = Number(prompt("Elige una opción (1-4): "));
    }

    return opcion; // Devolvemos la opción correcta
}


// ----------------------------
// FUNCIÓN: Leer una cantidad positiva
// ----------------------------
function leerCantidadPositiva() {

    // Pedimos la cantidad de dinero
    let cantidad = Number(prompt("Introduce la cantidad: "));

    // Comprobamos que sea un número > 0 (no aceptamos negativos, 0, ni letras)
    while (isNaN(cantidad) || cantidad <= 0) {
        console.log("Cantidad inválida. Debe ser mayor que 0.");
        cantidad = Number(prompt("Introduce la cantidad: "));
    }

    return cantidad;  // Devolvemos la cantidad válida
}


// ----------------------------
// FUNCIÓN: Actualizar el saldo según la operación
// tipoOperacion puede ser "ingreso" o "retiro"
// ----------------------------
function actualizarSaldo(saldo, cantidad, tipoOperacion) {

    // Si es un ingreso simplemente sumamos la cantidad
    if (tipoOperacion === "ingreso") {
        saldo += cantidad;       // saldo = saldo + cantidad
        return saldo;            // devolvemos el nuevo saldo
    } 
    
    // Si es un retiro:
    else if (tipoOperacion === "retiro") {

        // Comprobamos si hay suficiente saldo para retirar
        if (cantidad > saldo) {
            return -1;  // devolvemos -1 para indicar ERROR de saldo insuficiente
        } else {
            saldo -= cantidad;   // restamos la cantidad del saldo
            return saldo;        // devolvemos el nuevo saldo
        }
    }
}


// ----------------------------
//          PROGRAMA PRINCIPAL
// ----------------------------
let opcion;  // variable donde guardamos la opción elegida

do {
    // Mostramos menú y obtenemos la opción
    opcion = leerOpcionMenu();

    // ----- Opción 1: Consultar saldo -----
    if (opcion === 1) {
        console.log("Saldo actual: " + saldo + " €");
    }

    // ----- Opción 2: Ingresar dinero -----
    else if (opcion === 2) {
        let cantidad = leerCantidadPositiva();            // Pedimos cuánto ingresar
        saldo = actualizarSaldo(saldo, cantidad, "ingreso"); // Sumamos al saldo
        console.log("Dinero ingresado correctamente. Nuevo saldo: " + saldo + " €");
    }

    // ----- Opción 3: Retirar dinero -----
    else if (opcion === 3) {
        let cantidad = leerCantidadPositiva();          // Cantidad que quiere retirar
        let resultado = actualizarSaldo(saldo, cantidad, "retiro");

        if (resultado === -1) {                          // Si devuelve -1, es que no había dinero suficiente
            console.log("Saldo insuficiente. Operación cancelada.");
        } else {
            saldo = resultado;                           // Si todo está bien, actualizamos el saldo
            console.log("Dinero retirado correctamente. Nuevo saldo: " + saldo + " €");
        }
    }

    // ----- Opción 4: Salir -----
    else if (opcion === 4) {
        console.log("Gracias por usar el cajero. ¡Hasta luego!");
    }

} while (opcion !== 4);   // Repetimos el menú hasta que el usuario elija 4 (salir)
// Fin del programa