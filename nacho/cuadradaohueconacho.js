let lado = 6;


for (let i = 1; i <= lado; i++) {
    let linea = "";


    for (let j = 1; j <= lado; j++) {
        if (i == 1 || i == lado || j == 1 || j == lado) {
            linea += "*";
        } else {
            linea += " ";
        }
    }


    console.log(linea);
}


//* solo en los bordes (fila 1, última fila, columna 1, última columna).
//Interior = espacio.
