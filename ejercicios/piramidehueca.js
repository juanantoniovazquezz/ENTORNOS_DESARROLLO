/* realiza una piramide hueca*/
const prompt = require("prompt-sync")();
let n = parseInt(prompt("Ingrese la altura de la pirámide hueca: "));
    function piramidehueca(n) {
        for (let i = 1; i <= n; i++) {
            let espacios = ' '.repeat(n - i);
            let linea = '';
            for (let j = 1; j <= (2 * i - 1); j++) {
                if (i === n) {
                    linea += '*'; // La base siempre llena
                } else if (j === 1 || j === (2 * i - 1)) {
                    linea += '*';
                } else {
                    linea += ' ';
                }
            }
            console.log(espacios + linea);
        }
    }   
piramidehueca(n);