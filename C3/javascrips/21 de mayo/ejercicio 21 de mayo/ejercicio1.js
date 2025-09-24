async function pedirGranos() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Buscando granos.....");
            resolve("Si hay granos");
        }, 2000);
    });
}
async function prepararCafe() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("preparando cafe.....");
            resolve("cafe preparando");
        }, 5000);
    });
}
async function servirCafe() {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("sirviendo cafe.....");
            resolve("cafe servido");
        }, 2000);
    });
}
async function hacerCafe() {
    try {
        await pedirGranos();
        await prepararCafe();
        await servirCafe();
        console.log("cafe listos");
    } catch(error){
        console.error(error.message);
    }
}

console.log(hacerCafe());