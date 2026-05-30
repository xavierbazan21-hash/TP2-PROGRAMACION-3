// Arreglo de productos con categorías
const productos = [
    { id: 1, nombre: "Manzana", categoria: "fruta", descripcion: "Fruta crujiente y dulce" },
    { id: 2, nombre: "Banana", categoria: "fruta", descripcion: "Rica en potasio" },
    { id: 3, nombre: "Galletas Integrales", categoria: "otro", descripcion: "Saludables y deliciosas" },
    { id: 4, nombre: "Naranja", categoria: "fruta", descripcion: "Llena de vitamina C" },
    { id: 5, nombre: "Yogur Natural", categoria: "otro", descripcion: "Probióticos naturales" },
    { id: 6, nombre: "Fresa", categoria: "fruta", descripcion: "Pequeña pero sabrosa" }
];

let productosMostrados = [];

// Función para mostrar productos usando map
function mostrarProductos(lista) {
    const contenedor = document.getElementById('listado-container');
    const mensaje = document.getElementById('mensaje-filtro');
    
    contenedor.innerHTML = '';
    productosMostrados = lista;
    
    // Usar map para crear elementos HTML
    lista.map(function(producto) {
        const card = document.createElement('div');
        card.className = `producto-card ${producto.categoria}`;
        
        card.innerHTML = `
            <h4>${producto.nombre}</h4>
            <span class="categoria-badge">${producto.categoria.toUpperCase()}</span>
            <p>${producto.descripcion}</p>
        `;
        
        contenedor.appendChild(card);
    });
    
    // Mostrar mensaje informativo
    if (lista.length === productos.length) {
        mensaje.textContent = `Mostrando todos los productos (${lista.length})`;
    } else {
        mensaje.textContent = `Mostrando solo frutas (${lista.length} de ${productos.length})`;
    }
}

// Función para filtrar solo frutas usando filter
function mostrarSoloFrutas() {
    // Usar filter para obtener solo las frutas
    const frutas = productos.filter(function(producto) {
        return producto.categoria === 'fruta';
    });
    
    mostrarProductos(frutas);
    
    // Marcar el botón activo
    document.getElementById('btn-todos').classList.remove('btn-active');
    document.getElementById('btn-frutas').classList.add('btn-active');
}

// Función para mostrar todos
function mostrarTodos() {
    mostrarProductos(productos);
    
    // Marcar el botón activo
    document.getElementById('btn-frutas').classList.remove('btn-active');
    document.getElementById('btn-todos').classList.add('btn-active');
}

// Event listeners para los botones
document.getElementById('btn-todos').addEventListener('click', function() {
    mostrarTodos();
});

document.getElementById('btn-frutas').addEventListener('click', function() {
    mostrarSoloFrutas();
});

// Inicializar mostrando todos los productos
document.addEventListener('DOMContentLoaded', function() {
    mostrarTodos();
});
