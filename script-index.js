// Arreglo de meriendas
const meriendas = [
    { nombre: "Sandwich de Jamón y Queso", precio: "$2.50" },
    { nombre: "Tostadas con Mermelada", precio: "$1.80" },
    { nombre: "Brownie de Chocolate", precio: "$3.00" },
    { nombre: "Galletas de Avena", precio: "$1.50" },
    { nombre: "Alfajor", precio: "$2.20" },
    { nombre: "Bizcocho de Vainilla", precio: "$2.80" }
];

// Función para mostrar las meriendas usando forEach
function mostrarMeriendas() {
    const contenedor = document.getElementById('meriendas-list');
    
    // Limpiar el contenedor
    contenedor.innerHTML = '';
    
    // Usar forEach para iterar sobre el arreglo
    meriendas.forEach(function(merienda) {
        const card = document.createElement('div');
        card.className = 'merienda-card';
        card.innerHTML = `
            <h3>${merienda.nombre}</h3>
            <p class="precio">${merienda.precio}</p>
            <p>¡Deliciosa opción para tu merienda!</p>
        `;
        contenedor.appendChild(card);
    });
}

// Función para mostrar la cantidad de meriendas
function mostrarCantidad() {
    const cantidad = meriendas.length;
    const texto = document.getElementById('cantidad-texto');
    
    if (cantidad > 0) {
        texto.textContent = `Total de meriendas disponibles: ${cantidad}`;
        texto.style.display = 'block';
    }
}

// Event listener para el botón
document.getElementById('btn-cantidad').addEventListener('click', function() {
    mostrarCantidad();
});

// Mostrar meriendas al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    mostrarMeriendas();
});
