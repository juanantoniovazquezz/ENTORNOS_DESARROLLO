


let altura = 5;
//Determina cuántas filas tendrá el triángulo.


for (let i = altura; i >= 1; i--) {
//El bucle empieza en la fila más ancha y baja hasta 1:
//i = 5 → primera fila
//i = 4 → segunda fila
//i = 3 → tercera fila
//…
//i = 1 → última fila
    let espacios = altura - i;
//Cálculo de los espacios al inicio:
//Fila 1 (i=5): espacios = 0
//Fila 2 (i=4): espacios = 1
//Fila 3 (i=3): espacios = 2
//...
//Fila final (i=1): espacios = 4
//Esto inclina el triángulo hacia abajo.
    let estrellas = i * 2 - 1;
//Cálculo de asteriscos:
//Fila 1 (i=5): 9 estrellas
//Fila 2 (i=4): 7 estrellas
//Fila 3 (i=3): 5 estrellas
//Fila 4 (i=2): 3 estrellas
//Fila 5 (i=1): 1 estrella
    console.log(" ".repeat(espacios) + "*".repeat(estrellas));
//Imprimir fila:
//Une espacios + estrellas.
}
//repeat() crea cadenas repetidas de espacios y asteriscos.