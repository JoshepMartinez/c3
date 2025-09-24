// *********** localStorage ***************
// localStorage.setItem("tema", "oscuro");

// let carro = {
//     marca: "Mazda",
//     placa: "ABC123",
//     color: "Negro",
//     pais: "Colombia"
// }

// localStorage.setItem("Vehiculo", JSON.stringify(carro));

// console.log(JSON.parse(localStorage.getItem("Vehiculo", JSON.stringify(carro))));

var usuarios = {};

function registrarUsuario() {
  if (usuarios == null) {
    usuarios = {};
  }
  var nombre = prompt("Ingrese su nombre");
  var telefono = prompt("Ingrese su telefono");
  var documento = prompt("Ingrese su documento");
  var edad = Number(prompt("Ingrese su edad"));
  let usuario = {
    nombre: nombre,
    telefono: telefono,
    documento: documento,
    edad: edad,
  };
  usuarios[documento] = usuario;
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

function mostrarUsuarios() {
  for (let llave in usuarios) {
    console.log("**************************");
    console.log("usuario con documento -> " + llave);
    console.log(usuarios[llave]);
    console.log("**************************");
  }
}

function actualizarUsuario() {
  let documento = prompt("Ingrese el documento a actualizar!!");
  if (usuarios[documento]) {
    var nombre = prompt("Ingrese su nombre", usuarios[documento].nombre);
    var telefono = prompt("Ingrese su nombre", usuarios[documento].telefono);
    var edad = Number(prompt("Ingrese su nombre", usuarios[documento].edad));
    let usuario = {
      nombre: nombre,
      telefono: telefono,
      documento: documento,
      edad: edad,
    };
    usuarios[documento] = usuario;
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  } else {
    console.log("usuario no existe!!");
  }
}

function borrarUsuario(){
    let documento = prompt("Ingrese el documento a borrar!!");
    if (usuarios[documento]) {
        delete usuarios[documento];
        alert("usuario eliminado!!")
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

    }else{
        console.log("usuario no existe!!");
    }
}

do {
  usuarios = JSON.parse(localStorage.getItem("usuarios"));
  var opc = Number(
    prompt(
      "Ingrese\n1. Para crear usuario\n2. Para Mostrar usuarios\n3. Para actualizar usuarios\n4. Para eliminar usuarios\n0.para salir"
    )
  );
  switch (opc) {
    case 1:
      registrarUsuario();
      break;
    case 2:
      mostrarUsuarios();
      break;
    case 3:
      actualizarUsuario();
      break;
    case 4:
        borrarUsuario();
        break;
    case 0:
      alert("Ciao");
      break;
    default:
      alert("Lea bien!!");
  }
} while (opc !== 0);