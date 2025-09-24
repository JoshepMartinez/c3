// //promesas
// const miPromesa = new Promise((resolve, reject) => {
//     const exito = false;
//     if (exito) {
//         console.log("Esperando ...");
//         setTimeout(()=> {
//             resolve("valor que devuelve la promesa")
//         }, 5000);
//     } else {
//         reject("Hubo un error en la operacion");
//     }
// })

// console.log("INICIO")

// miPromesa
//     .then( res => {
//         console.warn("No hubo error en la pagina");
//         console.log(res);
//     })
//     .catch(res => {
//         console.error("Error en la promesa");
//         console.log(res);
//     });

// console.log("FIN")
// //vector de objetos
 const datos = [
     {
         id: 1,
         title: "Iron Man",
         year: 2020,
     },
     {
         id: 1,
         title: "Spiderman: Homecomming",
         year: 2017,
     },
     {
         id: 1,
         title: "Avenger Endgame",
         year: 2019,
     }
 ]

//sincrono
const getDatos = () => {
    return datos;
};
// ***** SINCRONO *****
// console.log("INICIO");
// console.log(getDatos());
// console.log("FIN");

//asincona-callback
// const getDatosAsyncCAllback = callback => {
//     setTimeout(() => console.log(callback()), 3000)
// };

// console.log("INICIO");
// getDatosAsyncCAllback(getDatos)
// console.log("FIN");

// ****Asincrono con promesas*****
// const getDatosPromesas = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         if (datos.length > 0) {
//             resolve(getDatos());
//         } else {
//             reject("error. sin datos")
//         }
//     }, 3000);
// });

// console.log("INICIO");
// // datos = [];
// getDatosPromesas
//     .then((datos) => {console.table(datos)})
//     .catch((error) => {console.error(error)});
// console.log("FIN");

// ***** ASINCRONO CON ASYNC AWAIT *****
async function getDatosAsyncAwait() {
    try {
        const datosObtenidos = await getDatos();
        console.table(datosObtenidos)
    } catch (error) {
        console.error(error.message);
    }
}

console.log("INICIO");
getDatosAsyncAwait();
console.log("FIN");