//funciones nombradas
// function sumar(a, b) {
//     return a + b;
// }

// let res = sumar(2, 3);
// console.log("resultado; ", res);


//funciones anonimas
// const funCalArea = function(base, altura) {
//     return base * altura /2;
// }

// let res = funCalArea(3, 2);
// console.log("El area es: ", res);


//funciones flechas
// const sumar = (a, b) => a + b;

// const funCalArea = (base, altura) => { return base * altura /2}

// const saludo = nombre => `Hola ${nombre}`;

// const mensaje = () => console.log("Grupo C3")

// let res1 = sumar (3, 2);
// let res2 = funCalArea(3, 2);
// console.log("Resulta de la suma es: ", res1);
// console.log("Resultado del area es: ", res2);
// console.log(saludo("Brayan"));

// mensaje();

//cadenas
let cadena = "Grupo C4";
console.log(cadena.length);
//charAt : extrae el caracter de la posicion que indique
console.log(cadena.charAt(3));
//slice: ectrae un subcadena 
console.log(cadena.slice(3));
// replace: reemplaza todas las ocurrencias de una subcadena
let cad2 = cadena.replace("4", "3")
console.log(cadena, cad2);
// toUppercase(): convierte a mayusculas
console.log(cadena.toUpperCase());
// toLowercase(); convierte todo a minuscula
console.log(cadena.toLowerCase());
//concat(): concatena cadenas
console.log(cadena.concat(", ").concat(cadena));
// repeat(): repite una cadena n veces
console.log("*".repeat(20));
//trim(): Elimina los espacios en blancos externos a una cadena
let cad3 = " ".repeat(10).concat("\t".repeat(2)).concat(cad2).concat(" ".repeat(5));
console.log("[" + cad3 + "]");
console.log("[" +cad3.trimStart()+ "]");
console.log("[" +cad3.trimEnd()+ "]");
console.log("[" +cad3.trim()+ "]");
//indexof : devuelve la posicion de la primera aparicion de una subcadena en una cadena y -1 sino esta.
console.log(cad2.indexOf("C4") < 0 ? "no esta" : "si esta");
console.log(cad2.indexOf("C3") < 0 ? "no esta" : "si esta");
//LastIndexof(): Devuelve la posicion de la ultima aparicion y -1 si no esta
let cad5 = "Los salones de Campus son: Sputnik, aplo, artemisa. Sputnik es el salon actual de C3";
console.log(cad5.indexOf("Sputnik, 10"));
console.log(cad5.lastIndexOf("Sputnik", cad5.length - 10));
//includes(): Devuelve true o false  si una cadena esta contenida dentro de otra
console.log(cad5.includes("Sputnik"));
//startWidth(): Devuelve true o false si una cadena comienza con otra.
console.log(cad5.startsWith("Sputnik"));