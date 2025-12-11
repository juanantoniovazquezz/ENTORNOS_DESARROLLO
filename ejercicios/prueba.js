/* realiza una piramide normal*/
const prompt = require("prompt-sync")();
let n = prompt("Ingrese la altura de la pirámide: ");
    function piramide(n) {
        for (let i = 1; i <= n; i++) {
            let espacios = ' '.repeat(n - i);
            let asteriscos = '*'.repeat((2 * i) - 1);
            console.log(espacios + asteriscos);
        }
    }   
piramide(n);




