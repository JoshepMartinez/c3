//objetos
const persona = {
    nombre: "Dani",
    edad: 20,
    esTrabajador: true,
    familia: ["Miguel", "Maria"],
    direccion: {
        calle: "Calle de la piruleta",
        numero: 13,
        ciudad: "Barcelona",
    },
    caminar: function() {
        console.log("Estoy caminando");
    }
};

console.log(persona.nombre);
console.log(persona["esTrabajador"]);
console.log(persona.familia[1]);
console.log(persona.direccion.ciudad);
persona.caminar();
persona.direccion.ciudad = "Madrid";
console.log(persona.direccion.ciudad);

console.log(persona)

const cadena = JSON.stringify(persona);   //json.strimgify: es para convertir un codigo a texto
console.log("*".repeat(20));
console.log(cadena);

const persona2 = JSON.parse(cadena);    //json.parse: es para convertir un tipo texto a codigo
console.log("*".repeat(20));
console.log(persona2);
//.this