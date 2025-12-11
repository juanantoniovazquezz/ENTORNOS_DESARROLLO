const prompt = require("prompt-sync")();
//1. Variables iniciales
let h = Number(prompt("Introduce la altura de la h "));
while (isNaN(h) || h <= 0) {  // Validación del dato
    console.log("Error: debe ser un número mayor que 0.");
    h = Number(prompt("Introduce la altura de la h "));
}
//h es la altura del hueco del 8.
//Si h = 2, entonces los huecos tienen 2 filas de alto.


let ancho = Number(prompt("Introduce el ancho de la h "));
while (isNaN(ancho) || ancho <= 0) {  // Validación del dato
    console.log("Error: debe ser un número triple de h");
    ancho = Number(prompt("Introduce el ancho de la h "));
}

//El ancho TOTAL del 8 será siempre el triple del hueco.
//Ejemplo: si h = 2, entonces ancho = 6.
//Así el 8 queda proporcionado.


//**2. Función para imprimir una línea llena de * **
function lineaLlena() {
    return "*".repeat(ancho);
}
//"*".repeat(ancho) significa: repetir * tantas veces como indique ancho.



//Si ancho = 6, imprime:
//******


//3. Función para imprimir una línea con hueco
function lineaHueco() {
    return "*".repeat(h) + " ".repeat(ancho - 2*h) + "*".repeat(h);
}
//*.repeat(h) → borde izquierdo
//" ".repeat(ancho - 2*h) → espacios del centro
//*.repeat(h) → borde derecho
//Ejemplo con h = 2:
//izquierda: "**"
//hueco: " " (dos espacios)
//derecha: "**"
//Resultado:
//**  **


/*
██████  Parte superior (lleno)
██  ██  Hueco superior
██████  Parte central (lleno)
██  ██  Hueco inferior
██████  Parte inferior (lleno)
*/


//5.Parte superior del 8
for (let i = 0; i < h; i++) {
    console.log( lineaHueco() );
}
//Repite h veces la línea llena (******).
//Con h = 2, imprime:
//******
//******


//6. Parte del hueco superior
for (let i = 0; i < h; i++) {
    console.log( lineaHueco() );
}
//Repite h veces la línea con hueco (** **).
//**  **
//**  **


//7. Parte central
for (let i = 0; i < h; i++) {
    console.log( lineaLlena() );
}
//******
//******


//8. Parte del hueco inferior
for (let i = 0; i < h; i++) {
    console.log( lineaHueco() );
}
//**  **
//**  **


//9. Parte inferior del 8
for (let i = 0; i < h; i++) {
    console.log( lineaHueco() );
}
//******
//******
// Fin del programa