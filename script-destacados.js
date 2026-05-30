// Arreglo de productos destacados
const destacados = [
    {
        id: 1,
        titulo: "Película: Toy Story",
        descripcion: "Una clásica aventura de juguetes que cobran vida"
    },
    {
        id: 2,
        titulo: "Juego: Minecraft",
        descripcion: "Construye y explora mundos infinitos"
    },
    {
        id: 3,
        titulo: "Canción: Bohemian Rhapsody",
        descripcion: "Un ícono del rock de Queen"
    },
    {
        id: 4,
        titulo: "Lugar: Parque Nacional Torres del Paine",
        descripcion: "Paisajes montañosos espectaculares en Chile"
    }
];

let tarjetasSeleccionadas = [];

// Función para crear y mostrar las tarjetas
function crearTarjetas() {
    const contenedor = document.getElementById('tarjetas-container');
    contenedor.innerHTML = '';
    
    destacados.forEach(function(item) {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta';
        tarjeta.setAttribute('data-id', item.id);
        
        tarjeta.innerHTML = `
            <h3>${item.titulo}</h3>
            <p>${item.descripcion}</p>
        `;
        
        // Event listener para seleccionar/deseleccionar
        tarjeta.addEventListener('click', function() {
            seleccionarTarjeta(this, item.id);
        });
        
        contenedor.appendChild(tarjeta);
    });
}

// Función para seleccionar/deseleccionar tarjetas usando classList
function seleccionarTarjeta(elemento, id) {
    // Usar toggle para agregar o quitar la clase
    elemento.classList.toggle('seleccionada');
    
    // Actualizar el arreglo de seleccionadas
    if (elemento.classList.contains('seleccionada')) {
        if (!tarjetasSeleccionadas.includes(id)) {
            tarjetasSeleccionadas.push(id);
        }
    } else {
        tarjetasSeleccionadas = tarjetasSeleccionadas.filter(item => item !== id);
    }
    
    // Actualizar el contador
    actualizarContador();
}

// Función para actualizar el contador de tarjetas seleccionadas
function actualizarContador() {
    const contador = document.getElementById('contador-seleccionadas');
    contador.textContent = tarjetasSeleccionadas.length;
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    crearTarjetas();
    actualizarContador();
});
