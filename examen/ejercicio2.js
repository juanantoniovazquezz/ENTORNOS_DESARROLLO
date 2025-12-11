
function dibujarH(altura) {

    if (altura < 5 || altura % 2 === 0) {
        console.log("La altura tiene que ser impar y mayor o igual a 5");
        return;
    }

    let huecoEnBloques = (altura - 1) / 2; 

    for (let i = 0; i < altura; i++) {

        let linea = "";
        linea += "***";
        if (i === huecoEnBloques) {
            linea += "*********";   
        } else {
            linea += "         ";  
        } 
        linea += "***";
        console.log(linea);
        nºEspacios = huecoEnBloques * 3;
    }
}
dibujarH(7);
