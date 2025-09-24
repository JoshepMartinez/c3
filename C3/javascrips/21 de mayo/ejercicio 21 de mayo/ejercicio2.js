async function Obtener_Ingredientes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Buscando ingredientes.....");
            resolve("Si hay ingredientes");
        }, 2000);
    });
}
async function Mezclar_Ingredientes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Mezclando ingredientes.....");
            resolve("MEzclar ingredientes");
        }, 1000);
    });
}
async function Cocinar_Ingredientes() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Cocinando.....");
            resolve("cocinar los ingredientes");
        }, 3000);
    });
}
async function Preparar_receta() {
    try {
        await Obtener_Ingredientes();
        await Mezclar_Ingredientes();
        await Cocinar_Ingredientes();
        console.log("Ya esta lista la receta");
    } catch(error){
        console.error(error.message);
    }
}

console.log(Preparar_receta());