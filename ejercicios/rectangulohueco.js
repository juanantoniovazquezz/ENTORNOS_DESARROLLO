
let filas = 4;
let columnas = 10;


for (let i = 1; i <= filas; i++) {
    let linea = "";


    for (let j = 1; j <= columnas; j++) {
        if (i == 1 || i == filas || j == 1 || j == columnas) {
            linea += "*";
        } else {
            linea += " ";
        }
    }


    console.log(linea);
}




//Igual que cuadrado hueco, pero distinto número de filas y columnas.


//Bordes = *, interior = espacios.


