// let x = 5
// x+= 6 //x= x +6
// console.log(x)
// //x++ //x =x+1
// console.log(x++)
// console.log(x)
// console.log(5 =="5")
// console.log(5 ==="5")
// let x = 5 > 7 //false
// let y = 6 =="6" //true
// console.log(x || y) //x true y y false= true
//console.log(x && y) //x true y y false=false
// let edad = Number(prompt("Porfavor ingrese su edad"))
// if (edad < 18) {
//     alert("usted es un niño")
// }else if (edad < 50) {
//     alert("Usted es un adulto")
// }else {
//     alert("Usted es un adulto mayor")
// }

// console.log((edad < 18) ? "No puede entrar": "Puede entrar")
// alert((edad < 18) ? "No puede entrar": "Puede entrar")
// let opc_menu = Number(prompt("Ingrese 1. para saludar 2. para despedirce 3. para nada"))
// switch (opc_menu) {
//     case 1:
//         console.log("Hola mundo");
//         break
//     case 2:
//         console.log("Adios mundo cruel");
//         break
//     case 3:
//         console.log("...")
//         break
//     default:
//         console.log("Lea bien");
// }

// let dia = Number(prompt("Escriba el numero de la semana"))

// switch (dia) {
//     case 1:
//         console.log("Lunes")
//         break;
//     case 2:
//         console.log("Martes")
//         break;
//     case 3:
//         console.log("Miercoles")
//         break;
//     case 4:
//         console.log("Jueves")
//         break
//     case 5:
//         console.log("Viernes")
//         break;
//     case 6:
//         console.log("Sabado")
//         break;
//     case 7:
//         console.log("Domingo")
//         break;
//     case 8:
//         console.log("Lunes x2")
//         break;
//     default:
//         console.log("Amigo dese cuenta")
//         break;
// }
// for (let i = 0; i <= 5; i++) {
//     console.log(i)
// }

// let carros = ["Toyota","Mazda","Chevrolet"]

// for (let i = 0; i < carros.length; i++) {
//     const element = carros
//     console.log(element)
// }

// for (const i of carros) {
//     console.log(i)
// }

do {
    opc = Number("Ingrese el numero del dia que quiere o 0 para salir")
    switch (opc) {
        case 1:
            console.log("Lunes")
            break;
        case 2:
            console.log("Martes")
            break;
        case 3:
            console.log("Miercoles")
            break;
        case 4:
            console.log("Jueves")
            break
        case 5:
            console.log("Viernes")
            break;
        case 6:
            console.log("Sabado")
            break;
        case 7:
            console.log("Domingo")
            break;
        case 0:
            console.log("Bye")
            break;
        default:
            console.log("Abra el google maps y ubiquese")
            break;
        
    }
}while (opc ==0)