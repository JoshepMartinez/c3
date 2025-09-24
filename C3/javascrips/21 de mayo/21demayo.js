// // async await
// async function getPoke(nombre) {
//     const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;
//     const respuesta = await fetch(url);

//     if (!respuesta.ok) {
//         throw new Error("Error. Pokemon no existe.");
//     }

//     const json = await respuesta.json();

//     return json.sprites.front_default;
// }

// (async function() {
//     try{
//         let urlImg = await getPoke("pikachu");
//         console.log(urlImg);

//         urlImg = await getPoke("charmander");
//         console.log(urlImg);
//     } catch (error) {
//         console.error(error.message);
//     }
// })();
// fetch - promesas
// const fetchProm = fetch("https://jsonplaceholder.typicode.com/todos/1");

// fetchProm
//     .then(res => res.json())
//     .then(rta => console.log(rta))
//     .catch(error => console.log(error.message));