alert("Ingrese la nota a calcular")
let nota = Number(prompt());
let resultado = nota * 8 + 1;
alert(`Su nota es: ${resultado}`);
alert("Ingrese su peso porfavor")
let peso = Number(prompt());
alert("Ingrese su estatura porfavor")
let estatura = Number(prompt())
let resultadoimc = peso / estatura * estatura
alert(`Su Masa Corporal es : ${resultadoimc}`)
alert("Ingrese la hipotenusa del triangulo")
let hipotenusa = Number(prompt())
alert("Ingrese el cateto opuesto del triangulo")
let catetoo = Number(prompt())
alert("Ingrese el cateto adyacente del triangulo")
let catetoa = Number(prompt())
let s = hipotenusa + catetoo + catetoa / 2
let a = Math.sqrt(s*(s-hipotenusa)*(s-catetoo)*(s-catetoa))
alert(`El area es: ${a}`)
alert("Ingrese la cantidad de lados del poligono")
let c = Number(prompt())
let resultadoc = (c-2)* 180 / c
alert(`El angulo interno es: ${resultadoc}`)