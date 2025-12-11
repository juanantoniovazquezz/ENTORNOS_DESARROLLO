//piramide asteriscos
let base = 7;  // debe ser IMPAR


for (let i = 1; i <= base; i += 2) {
    let espacios = (base - i) / 2;
    console.log(" ".repeat(espacios) + "*".repeat(i));
}




//i aumenta de 1 en 1 o 2 en 2 según queremos filas impares.


//repeat repite espacios y asteriscos.


//base-i/2 centra la pirámide.
