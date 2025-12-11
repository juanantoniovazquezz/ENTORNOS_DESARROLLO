function pajarita(altura) {
    if (altura < 3 || altura % 2 === 0) {
        return; 
    }

    let mitad = Math.random(altura / 2);
    for (let fila = 0; fila < altura; fila++) {
        let linea = "";

        for (let col = 0; col < altura; col++) {
        if (fila < mitad) {
               
                if (col <= fila || col >= altura - 1 - fila) {
                    linea += "*";
                } else {
                    linea += " ";
                }
            } else if (fila === mitad) {
                
                linea += "*";
            } else {
               
                let f = altura - 1 - fila;
                if (col <= f || col >= altura - 1 - f) {
                    linea += "*";
                } else {
                    linea += " ";
                }
            }
        }
        console.log(linea);
    }
}

pajarita(5);
