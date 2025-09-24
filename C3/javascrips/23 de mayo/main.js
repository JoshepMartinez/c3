let duenos = [];
localStorage.getItem("duenos", JSON.stringify(duenos))
let mascotas = [];
localStorage.getItem("mascotas", JSON.stringify(mascotas))

const generarId = () => Date.now() + Math.floor(Math.random() * 1000);
const mostrarFormulario = (id) => {
  document.querySelectorAll("form").forEach(f => f.style.display = "none");
  document.getElementById(id).style.display = "block";
};

const registrarDueno = (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombreDueno").value.trim();
  const cedula = document.getElementById("cedulaDueno").value.trim();
  const telefono = document.getElementById("telefonoDueno").value.trim();
  const correo = document.getElementById("correoDueno").value.trim();

  if (!nombre || !cedula || !telefono || !correo) {
    return alert("Todos los campos son obligatorios.");
  }
  
  if (telefono <= 0) {
    return alert("El numero telefonico no puede ser negativo");
  }
  
  if (cedula <= 0) {
    return alert("La cedula no es valida");
  }

  setTimeout(() => {
    duenos.push({ id: generarId(), nombre, cedula, telefono, correo });
    localStorage.setItem("duenos", JSON.stringify(duenos));
    alert("Dueño registrado exitosamente.");
    e.target.reset();
  }, 1500);
};

const registrarMascota = (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombreMascota").value.trim();
  const especie = document.getElementById("especieMascota").value.trim();
  const edad = parseFloat(document.getElementById("edadMascota").value);
  const peso = parseFloat(document.getElementById("pesoMascota").value);
  const estado = document.getElementById("estadoMascota").value.trim();
  const cedulaDueno = document.getElementById("cedulaMascotaDueño").value.trim();

  if (!nombre || !especie || !estado || edad <= 0 || peso <= 0) {
    return alert("Datos inválidos.");
  }

  setTimeout(() => {
    const dueno = duenos.find(d => d.cedula === cedulaDueno);
    if (!dueno) return alert("Dueño no encontrado.");

    mascotas.push({ id: generarId(), nombre, especie, edad, peso, estado, dueñoId: dueno.id });
    localStorage.setItem("mascotas", JSON.stringify(mascotas));
    alert("Mascota registrada con éxito.");
    e.target.reset();
  }, 2000);
};


const listarMascotas = () => {
  if (mascotas.length === 0) return alert("No hay mascotas registradas.");
  console.clear();
  mascotas.forEach(m => {
    console.log(`${m.nombre} - ${m.especie} - Edad: ${m.edad} años - Peso: ${m.peso} kg - Estado: ${m.estado}`);
  });
};


const buscarMascotaPorNombre = (e) => {
  e.preventDefault();
  const nombre = document.getElementById("buscarNombre").value.trim();
  new Promise((resolve) => {
    setTimeout(() => {
      const resultado = mascotas.find(m => m.nombre.toLowerCase() === nombre.toLowerCase());
      resolve(resultado);
    }, 1500);
  }).then(resultado => {
    if (resultado) {
      alert(`Mascota encontrada: ${resultado.nombre} - Estado: ${resultado.estado}`);
    } else {
      alert("Mascota no encontrada.");
    }
    e.target.reset();
  });
};

const actualizarSalud = async (e) => {
  e.preventDefault();
  const nombre = document.getElementById("saludNombre").value.trim();
  const nuevoEstado = document.getElementById("nuevoEstado").value.trim();
  await new Promise(resolve => setTimeout(resolve, 1000));

  const mascota = mascotas.find(m => m.nombre.toLowerCase() === nombre.toLowerCase());
  if (mascota) {
    mascota.estado = nuevoEstado;
    alert("Estado actualizado.");
  } else {
    alert("Mascota no encontrada.");
  }
  e.target.reset();
};

const eliminarMascotaPorNombre = (e) => {
  e.preventDefault();
  const nombre = document.getElementById("eliminarNombre").value.trim();
  new Promise((resolve) => {
    setTimeout(() => {
      const index = mascotas.findIndex(m => m.nombre.toLowerCase() === nombre.toLowerCase());
      resolve(index);
    }, 2000);
  }).then(index => {
    if (index !== -1) {
      mascotas.splice(index, 1);
      alert("Mascota eliminada.");
    } else {
      alert("Mascota no encontrada.");
    }
    e.target.reset();
  });
};


const verMascotasDeDueño = async (e) => {
  e.preventDefault();
  const cedula = document.getElementById("cedulaConsulta").value.trim();
  await new Promise(resolve => setTimeout(resolve, 2000));

  const dueno = duenos.find(d => d.cedula === cedula);
  if (!dueno) return alert("Dueño no encontrado.");

  const mascotasDueno = mascotas.filter(m => m.duenoId === dueno.id);
  if (mascotasDueno.length === 0) {
    alert("Este dueño no tiene mascotas registradas.");
  } else {
    console.clear();
    mascotasDueno.forEach(m => {
      console.log(`${m.nombre} - ${m.especie} - Estado: ${m.estado}`);
    });
  }
  e.target.reset();
};