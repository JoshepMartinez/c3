//Conjunto SET()
// Crear
const letras = new set(["a", "b", "c"])
console.log(letras);

//Agregar valores
letras.add("a");
letras.add("e");
letras.add("d");
console.log(letras);

//Eliminar valores
console.log(letras.delete("b")); //true
console.log(letras.delete("f")); //false
console.log(letras);

//Verificar si existe el elemento
console.log(letras.has("b")); //false
console.log(letras.has("a")); //true

// Iterar
strLetras= "";
letras.forEach(valor => strLetras += valor);
console.log(strLetras);

//values(): devuelve un iterador del conjunto
strLetras= "";
for(letra of letras.values()) {
    strLetras += letra;
}
console.log(strLetras);

//size tamaño del conjunto
console.log(letras.size);

//limpiar el conjunto
letras.clear()
console.log(letras);
delete letras;
console.log(letras)

// diccionario  crear
let dicc = new Map([["manzanas", 500], ["bananos", 300], ["ordenes", 200]]);
console.log(dicc);

// agregar set()
dicc.set("peras", 500);
dicc.set("duraznos", 600);
console.log(dicc);

//obtener un valor get()
console.log(dicc.get("peras"));

//obtener el tamaño
console.log(dicc.size);

// borrar una entrada
console.log(dicc.delete("peras")); //true
console.log(dicc.delete("kiwi")); //false

// si una llave existe
console.log(dicc.has("naranjas")); //true
console.log(dicc.has("peras")); //false

//iterar el duccionario
dicc.forEach((lleve, valor) => console,log(llave, " -> ", valor));

// entries(): devuelve un iterador a las parejas:valor
let text = "";
for(const [k, v] of dicc.entries()) {
    text += k + "->" + v + " - ";
}
console.log(text);

// llaves
text = "Llave del diccionario:"
for(const k of dicc.keys())
    text += k + ", ";
console.log(text);

// asincronia
console.log("INIO de la tarea");
setTimeout(() => {
    console("Tarea ejecutada tiempo despues");
}, 2000);
console.log("Fin de la tarea");

// funciones callback

const f2 = num => console.log("*".repeat(num));

function myDisplayer(some) {
    console.log(some);
}

function myCaculator(n1, n2, callback) {
    let res = n1 + n2;
    callback(res);
}

myCaculator(2, 5, myDisplayer);
myCaculator(2, 5, f2);

//fun removenum
const num = [3, 2, -3, -15, 5, 2, 8, 10, -14, 13];

const vres = remover(num, x => x>0 && x%2==0);

function remover(vec, callback) {
    let vecres = [];
    vec.forEach(num => {
        if (callback(num)) vecres.push(num);
    });
    return vecres;
}
console.log(vres);