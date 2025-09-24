let numero = Number(prompt("Ingrese un numero para saber si es primo o no"))

let esPrimo = true;

for (let i = 2; i < numero/2; i++) {
    if (numero % i == 0) {
        esPrimo = false;
        break
    }
}

console.log((esPrimo? "El numero es primo": "El numero no es primo"));