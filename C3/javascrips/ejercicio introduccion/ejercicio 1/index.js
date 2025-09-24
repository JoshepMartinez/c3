setTimeout(function() {
    alert("ingrese su nombre")
    const nombre = String(prompt());
    alert(`Hola se Bienvenido ${nombre}`);
    alert("Encontrar el area de un triangulo")
    alert("Ingrese la base del triangulo")
    let base = Number(prompt())
    alert("Ingrese la altura del triangulo")
    let altura = Number(prompt())
    let s = base * altura / 2
    alert(`El area es: ${s}`)
}, 2000);