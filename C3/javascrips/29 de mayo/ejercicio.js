const contenedor = document.getElementById("contenedor");

const listaPrincipal = document.createElement("ul");

const encabezado = document.createElement("li");
const encabezadoTexto = document.createElement("strong");
encabezadoTexto.textContent = "Personajes de Rick and Morty:";
encabezado.appendChild(encabezadoTexto);
listaPrincipal.appendChild(encabezado);

contenedor.appendChild(listaPrincipal);

fetch("https://rickandmortyapi.com/api/character")
  .then(respuesta => respuesta.json())
  .then(datos => {
    datos.results.forEach(personaje => {
      const itemPersonaje = document.createElement("li");
      
      const detalles = document.createElement("ul");
      
      const propiedades = {
        Identificacion: personaje.id,
        Nombre: personaje.name,
        Estado: personaje.status,
        Especie: personaje.species,
        Tipo: personaje.type,
        Genero: personaje.gender,
        Origen: personaje.origin.name,
        Localizacion: personaje.location.name,
        Imagen: personaje.image,
      };

      for (const [clave, valor] of Object.entries(propiedades)) {
        const detalle = document.createElement("li");

        if (clave === "Imagen") {
            const img = document.createElement("img");
            img.src = valor;
            img.alt = personaje.name;
            img.width = 200;
            detalle.appendChild(img);
          } else {
            detalle.textContent = `${clave}: ${valor}`;
          }
        detalles.appendChild(detalle);
      }

      itemPersonaje.appendChild(detalles);
      listaPrincipal.appendChild(itemPersonaje);
    });
  })
  .catch(e => {
    const error = document.createElement("h3");
    error.textContent = "Error al traer personajes 😔";
    contenedor.appendChild(error);
  });