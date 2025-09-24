const objetos = ["Arco", "pico", "Hoz", "led", "lentes"];

let filtrar = objetos.filter(objetos => objetos.length >= (4));

function checkInString(frase, buscar) {
    return frase.toLowerCase().incluides(buscar.toLowerCase())
}
const frase = "Ana lava la tina";
console.log(checkInString(frase, "ANA"))