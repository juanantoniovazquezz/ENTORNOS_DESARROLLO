
let n=5;
for(let i=1;i<=n;i++){
    console.log(" ".repeat(n-i)+"*".repeat(i*2-1));
}
//Primera mitad: aumenta número de asteriscos, reduce espacios a la izquierda.


for(let i=n-1;i>=1;i--){
    console.log(" ".repeat(n-i)+"*".repeat(i*2-1));
}
//Segunda mitad: disminuye asteriscos, aumenta espacios, simetría.


//repeat repite espacios y asteriscos.