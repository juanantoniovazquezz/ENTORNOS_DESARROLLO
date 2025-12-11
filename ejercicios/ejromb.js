const prompt = require("prompt-sync")();

// función que dibuja un rombo
function dibujarRombo(altura) {
    if (altura <= 0 || altura % 2 === 0) {
        return -1; // altura inválida
    }

    let mitad = Math.floor(altura / 2);

    // parte superior (incluye la fila central)
    for (let i = 0; i <= mitad; i++) {
        let espacios = " ".repeat(mitad - i);   // espacios a la izquierda
        let asteriscos = "*".repeat(2 * i + 1); // cantidad de asteriscos
        console.log(espacios + asteriscos);
    }

    // parte inferior
    for (let i = mitad - 1; i >= 0; i--) {
        let espacios = " ".repeat(mitad - i);
        let asteriscos = "*".repeat(2 * i + 1);
        console.log(espacios + asteriscos);
    }

    return 0; // éxito
}

// pedir altura al usuario
let altura = Number(prompt("Introduce la altura del rombo (impar y mayor que 0): "));

let resultado = dibujarRombo(altura);

if (resultado === -1) {
    console.log("Altura inválida. Debe ser impar y mayor que 0.");
}
