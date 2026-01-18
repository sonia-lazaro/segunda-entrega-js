// Obras a la venta
let obras = [
  {
    titulo: "cuadrocirculos",
    tecnica: "Mixta: colores soft y marcadores",
    medida: "35x50 cm",
    precio: 30,
    imagen: "obras-Solaz/cuadrocirculos.jpg"
  },
  {
    titulo: "cuadroamanecerenciudad",
    tecnica: "Colores y marcadores",
    medida: "35x50 cm",
    precio: 30,
    imagen: "obras-Solaz/cuadroamanecerenciudad.jpg"
  },
  {
    titulo: "cuadrocirculosmadera",
    tecnica: "Colores soft sobre papel Kraft",
    medida: "30x40 cm",
    precio: 25,
    imagen: "obras-Solaz/cuadrocirculosmadera.jpg"
  },
  {
    titulo: "cuadrovialactea",
    tecnica: "Mixta: marcadores y lápices",
    medida: "35x50 cm",
    precio: 50,
    imagen: "obras-Solaz/cuadrovialactea.jpg"
  },
  {
    titulo: "cuadroestrella",
    tecnica: "Marcadores y lápices",
    medida: "35x50 cm",
    precio: 50,
    imagen: "obras-Solaz/cuadroestrella.jpg"
  }
];

// Carrito vacío inicio
let carrito = [];

// Selección de elementos del DOM
const galeria = document.getElementById("galeria");
const carritoDiv = document.getElementById("carrito");
const totalSpan = document.getElementById("total");
const finalizarBtn = document.getElementById("finalizar");

// Obras en la galería
function renderObras() {
  galeria.innerHTML = "";

  obras.forEach((o) => {
    const item = document.createElement("div");
    item.classList.add("obra");

    item.innerHTML = `
      <h4>${o.titulo}</h4>
      <p><strong>Técnica:</strong> ${o.tecnica}</p>
      <p><strong>Medida:</strong> ${o.medida}</p>
      <p><strong>Precio:</strong> U$D ${o.precio}</p>
      ${o.imagen ? `<img src="${o.imagen}" alt="${o.titulo}">` : ""}
    `;

    // Botón agregar al carrito
    const btn = document.createElement("button");
    btn.textContent = "Agregar al carrito";
    btn.onclick = () => {
      carrito.push(o);
      renderCarrito();
    };

    item.appendChild(btn);
    galeria.appendChild(item);
  });
}

// Mostrar el carrito
function renderCarrito() {
  carritoDiv.innerHTML = "";
  let total = 0;

  carrito.forEach((o) => {
    const item = document.createElement("div");
    item.classList.add("obra");

    item.innerHTML = `
      <h4>${o.titulo}</h4>
      <p>Precio: U$D ${o.precio}</p>
    `;

    carritoDiv.appendChild(item);
    total += o.precio;
  });

  totalSpan.textContent = total;
}

// Finalizar compra
finalizarBtn.addEventListener("click", () => {
  if (carrito.length === 0) {
    alert("El carrito está vacío. Agregá alguna obra primero.");
  } else {
    alert("¡Gracias por tu compra! Tus obras serán preparadas.");
    carrito = []; // vacía el carrito
    renderCarrito();
  }
});

// Render inicial
renderObras();
renderCarrito();