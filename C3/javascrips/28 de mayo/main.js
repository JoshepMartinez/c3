function responderpreguntasofia() {
    const parrafo = document.getElementById("pregunta");
    parrafo.textContent = "Durmiendo";
}

function cambiarcolorcampers() {
    const campers = document.getElementsByClassName("campers");
    for (let i = 0; i < campers.length; i++ ){
        campers[i].style.color = "red";
    }
}

function checkearListaMercado(){
    const elementosmercado = document.getElementsByTagName("li");
    for (let i = 0; i < elementosmercado.length; i++) {
        elementosmercado[i].textContent = elementosmercado[i].textContent + "☑️";
    }
}

function cambiarbienvenida(){
    const bienvenida = document.querySelector(".bienvenida");
    bienvenida.style.backgroundColor = "pink"
}

function verAlt(){
    const imagen = document.querySelector("img");
    console.log(imagen.getAttribute("alt"));
}

function cambiarimagen(){
    const imagen = document.getElementById("imagen-gato");
    imagen.setAttribute("src", "./javascrips/28 de mayo/imagenes/gato2.webp");
}

function veratributo(){
    const imagen = document.querySelector("img");
    const atributos = imagen.getAttributeNames();
    for (const element of atributos) {
        console.log(element + " - "+ imagen.getAttribute(element))
    }
}

function habilitardesabilitar(){
    const elementoinput = document.getElementById("name");
    elementoinput.toggleAttribute("disabled")
}

function quitarlink(){
    const enlace = document.getElementById("enlace");
    enlace.removeAttribute("href");
}