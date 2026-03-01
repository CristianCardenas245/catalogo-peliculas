const peliculas = [
  { id: 1, titulo: "Inception", genero: "Ciencia Ficción", anio: 2010 },
  { id: 2, titulo: "Interstellar", genero: "Ciencia Ficción", anio: 2014 },
  { id: 3, titulo: "Titanic", genero: "Romance", anio: 1997 },
  { id: 4, titulo: "The Dark Knight", genero: "Acción", anio: 2008 },
  { id: 5, titulo: "Coco", genero: "Animación", anio: 2017 }
];

let datos = [];
let filtradas = [];

const btnCargar = document.getElementById("btnCargar");
const btnLimpiar = document.getElementById("btnLimpiar");
const buscador = document.getElementById("buscador");
const contenedor = document.getElementById("contenedor");
const estado = document.getElementById("estado");
const kpiTotal = document.getElementById("kpiTotal");
const kpiFiltradas = document.getElementById("kpiFiltradas");

function render(lista) {
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No hay resultados.</p>";
    kpiFiltradas.textContent = "0";
    return;
  }

  lista.forEach(peli => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <h3>${peli.titulo}</h3>
      <p>Género: ${peli.genero}</p>
      <p>Año: ${peli.anio}</p>
    `;
    contenedor.appendChild(div);
  });

  kpiFiltradas.textContent = lista.length;
}

btnCargar.addEventListener("click", () => {
  datos = [...peliculas];
  filtradas = [...datos];
  kpiTotal.textContent = datos.length;
  estado.textContent = "Estado: Datos cargados";
  console.log("Películas cargadas:", datos);
  render(filtradas);
});

btnLimpiar.addEventListener("click", () => {
  datos = [];
  filtradas = [];
  contenedor.innerHTML = "";
  kpiTotal.textContent = "0";
  kpiFiltradas.textContent = "0";
  estado.textContent = "Estado: Sin cargar";
  console.log("Datos limpiados");
});

buscador.addEventListener("input", () => {
  const texto = buscador.value.toLowerCase();
  filtradas = datos.filter(p =>
    p.titulo.toLowerCase().includes(texto) ||
    p.genero.toLowerCase().includes(texto)
  );
  render(filtradas);
});

console.log("App lista para usar.");

console.log("JS conectado correctamente");