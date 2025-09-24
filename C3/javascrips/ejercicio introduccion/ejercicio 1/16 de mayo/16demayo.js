//arrays
const campers = ["Carlos", "Luisa", "Karol", "Camila", "Jesus"];
// recorrido por indices
for(let i=0; i < campers.length; ++i)
    console.log(campers[i]);

console.log("*".repeat(30));
// for ..of : recorrido por elementos
for(let camper of campers)
    console.log(camper);

// ******METODOS DE LOS ARRAYS*********

// 1. push(): agrega uno o mas elementos al final
campers.push("Sandrith");
console.log(campers);

//2. pop(): elimina el ultimo elemento de array
let elem = campers.pop();
console.log(elem);
console.log(campers);

// 3. shift(): elimina el primer elemento
elem = campers.shift();
console.log(elem);
console.log(campers);

// 4. unshift(): agrega al principio del array
campers.unshift("Pedro");
console.log(campers);

// 5. slice(): devuelve una parte del array
console.log(campers.slice(1, 4));

// 6. splice(): agrega o elimina elementos y los devuelve
console.log(campers.splice(1, 3));
console.log(campers);
console.log(campers.splice(1, 0, "Javier", "Hugo"));
console.log(campers)

// 7. concat(): une dos o mas array y devuelve el nuevo array
const grupoC4 = campers.concat(["Orlando", "Nicolas", "Andrey"]);
console.log(grupoC4);

// 8. join(): une todos los  elementos de una array en una cadena de texto separarda por un caracter
console.log(campers.join(" * "));

// 9. indexof: devuelve el indice del primer elemento. -1 si no encuentra el elemento
console.log(campers.indexOf("Hugo"));
console.log(campers);

// 10. foreach
campers.forEach(camper => console.log(camper.toUpperCase()));

// 11. map.
const nuevoArr = campers.map(elem => {
    if (elem === "") return "";
    let vcar = elem.split("");
    let carv = vcar.reverse();
    return carv.join("");
});
console.log(nuevoArr);

// 12. filter
console.log(campers);
nuevoArr = campers.filter(elem => elem.toLowerCase().charAt(0) >= "1");
console.log(nuevoArr);

// 13. Reduce
let valor = campers.reduce((previus, current) => previus + current + ",", ",");
console.log(valor);

// ******MATRICES******
function crearMatrices(fil, col) {
    let mat = [];
    for(let i = 0; i<fil; i++)
        mat[i] = new Array(col);

    return mat;
}

function crearMatricesValor(fil, col, valor) {
    let mat = [];
    for(let i = 0; i<fil; i++) {
        mat[i] = new Array(col);
        for(let j=0; j < col; j++)
            mat[i][j] = valor;
    }

    return mat;
}

function printMatriz(mat) {
    for(let f=0; f < mat.length; ++f) {
        let fila = "";
        for(let c=0; c < mat[f].length; ++c) {
            fila += mat[f][c] + "\t";
        }
        console.log(fila);
    }
}

let matriz = crearMatrices(3,2);
printMatriz(matriz);
console.table(matriz)