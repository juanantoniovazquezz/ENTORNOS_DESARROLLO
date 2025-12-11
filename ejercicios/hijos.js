/*Desarrollar un algoritmo que permita ingresar la cantidad de hijos de N personas de una empresa, donde ninguno de ellos es pareja de otro, validando que este valor no sea negativo. 
Se declararán las variables junto con su tipo y ámbito bloque.Por tanto, se pedirá el número de personas, 
cada pareja sólo cuenta una, y a continuación, se solicitará el número de hijos por cada persona.
Luego mostrar un cuadro resumen con la cantidad de personas que tienen hijos y los que no. Además, 
mostrar el promedio de hijos por persona, número máximo de hijos, el número mínimo de hijos. (3,3 puntos)
*/
const prompt = require("prompt-sync")();
function calcularHijos() {
    let numPersonas = Number(prompt("Ingrese la cantidad de personas en la empresa:"));                                   
    while (isNaN(numPersonas) || numPersonas <= 0) {
        numPersonas = Number(prompt("Valor inválido. Ingrese un número positivo para la cantidad de personas:"));
    }               
    let totalHijos = 0;         
    let personasConHijos = 0;   
    let personasSinHijos = 0;
    let maxHijos = -1;
    let minHijos = Number.MAX_SAFE_INTEGER;

    for (let i = 0; i < numPersonas; i++) {
        let numHijos = Number(prompt(`Ingrese la cantidad de hijos de la persona ${i + 1}:`));
        while (isNaN(numHijos) || numHijos < 0) {
            numHijos = Number(prompt(`Valor inválido. Ingrese un número no negativo para la cantidad de hijos de la persona ${i + 1}:`));
        }

        totalHijos += numHijos;

        if (numHijos > 0) {
            personasConHijos++;
        } else {
            personasSinHijos++;
        }

        if (numHijos > maxHijos) {
            maxHijos = numHijos;
        }

        if (numHijos < minHijos) {
            minHijos = numHijos;
        }
    }

    let promedioHijos = totalHijos / numPersonas;

    console.log("Resumen:");
    console.log(`Cantidad de personas con hijos: ${personasConHijos}`);
    console.log(`Cantidad de personas sin hijos: ${personasSinHijos}`);
    console.log(`Promedio de hijos por persona: ${promedioHijos.toFixed(2)}`);
    console.log(`Número máximo de hijos: ${maxHijos}`);
    console.log(`Número mínimo de hijos: ${minHijos}`);
}

calcularHijos();