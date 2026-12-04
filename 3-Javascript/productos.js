let principal = document.querySelector("#lista-productos");
let estado = document.querySelector("#estado-productos");

fetch("../1-JSON/mis%20productos.json")
  .then(function(retorno) {
    return retorno.json();
  })
  .then(function(datos) {
    console.log(datos);

    datos.forEach(function(producto) {
      principal.innerHTML +=
        "<article>" +
        "<h4>" + producto.nombre + "</h4>" +
        "<p>" + producto.descripcion + "</p>" +
        "<p class='precio'>" + Number(producto.precio).toFixed(2) + " €</p>" +
        "<p>Categoría: " + producto.categoria + "</p>" +
        "</article>";
    });

    estado.textContent = datos.length
      ? ""
      : "Todavía no hay productos disponibles.";
  })
  .catch(function(error) {
    console.error("No se pudieron cargar los productos:", error);

    if (window.location.protocol === "file:") {
      estado.textContent =
        "Abre esta página con Live Server para cargar los productos.";
    } else {
      estado.textContent =
        "No se pudieron cargar los productos: " + error.message;
    }
  });
