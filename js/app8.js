// *** Variables ***
const carrito = document.querySelector('#carrito');
const contenedorCarrito = document.querySelector('#lista-carrito tbody');
const vaciarCarritoBtn = document.querySelector('#vaciar-carrito');
const listaCursos = document.querySelector('#lista-cursos');
const buscadorInput = document.querySelector('#buscador'); // Variable para el buscador

// Inicializamos carrito desde LocalStorage o vacío
let articulosCarrito = JSON.parse(localStorage.getItem('articulosCarrito')) || [];

// *** Event Listeners ***
cargarEventListeners();

function cargarEventListeners() {
    // Dispara cuando se presiona "Agregar Carrito"
    listaCursos.addEventListener('click', añadirCurso);

    // Cuando se elimina un curso del carrito
    carrito.addEventListener('click', eliminarCurso);

    // Vaciar el carrito
    vaciarCarritoBtn.addEventListener('click', () => {
        articulosCarrito = []; // Reseteamos el arreglo
        limpiarHTML(); // Eliminamos todo el HTML
        localStorage.removeItem('articulosCarrito'); // Limpiamos storage
        actualizarTotal(); // Reseteamos total
    });

    // DOM Loaded: Para mostrar lo que haya en Storage al cargar
    document.addEventListener('DOMContentLoaded', () => {
        carritoHTML();
    });

    // MEJORA 1: Buscador en tiempo real
    buscadorInput.addEventListener('input', filtrarCursos);
}

// *** Funciones ***

// Función para añadir cursos al carrito
function añadirCurso(e) {
    e.preventDefault();
    if (e.target.classList.contains('agregar-carrito')) {
        const cursoSeleccionado = e.target.parentElement.parentElement;
        leerDatosCurso(cursoSeleccionado);
        
        // MEJORA 3: Feedback visual al usuario
        mostrarNotificacion('Curso agregado al carrito');
    }
}

// Elimina cursos del carrito
function eliminarCurso(e) {
    if (e.target.classList.contains('borrar-curso')) {
        const cursoId = e.target.getAttribute('data-id');

        // Eliminar del arreglo de articulosCarrito por el data-id
        articulosCarrito = articulosCarrito.filter(curso => curso.id !== cursoId);

        carritoHTML(); // Iterar sobre el carrito y mostrar su HTML
    }
}

// Lee el contenido del HTML al que le dimos click y extrae la información del curso
function leerDatosCurso(curso) {
    // Crear un objeto con el contenido del curso actual
    const infoCurso = {
        imagen: curso.querySelector('img').src,
        titulo: curso.querySelector('h4').textContent,
        precio: curso.querySelector('.precio span').textContent,
        id: curso.querySelector('a').getAttribute('data-id'),
        cantidad: 1
    };

    // Revisa si un elemento ya existe en el carrito
    const existe = articulosCarrito.some(curso => curso.id === infoCurso.id);
    if (existe) {
        // Actualizamos la cantidad
        const cursos = articulosCarrito.map(curso => {
            if (curso.id === infoCurso.id) {
                curso.cantidad++;
                return curso; // Retorna el objeto actualizado
            } else {
                return curso; // Retorna los objetos que no son los duplicados
            }
        });
        articulosCarrito = [...cursos];
    } else {
        // Agregamos el curso al arreglo de carrito
        articulosCarrito = [...articulosCarrito, infoCurso];
    }

    carritoHTML();
}

// Muestra el Carrito de compras en el HTML
function carritoHTML() {
    // Limpiar el HTML previo
    limpiarHTML();

    // Recorre el carrito y genera el HTML
    articulosCarrito.forEach(curso => {
        const { imagen, titulo, precio, cantidad, id } = curso;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <img src="${imagen}" width="100">
            </td>
            <td>${titulo}</td>
            <td>${precio}</td>
            <td>${cantidad}</td>
            <td>
                <a href="#" class="borrar-curso" data-id="${id}">X</a>
            </td>
        `;

        // Agrega el HTML del carrito en el tbody
        contenedorCarrito.appendChild(row);
    });

    // MEJORA 2: Calcular y mostrar Total
    actualizarTotal();

    // Agregar el carrito de compras al storage
    sincronizarStorage();
}

function sincronizarStorage() {
    localStorage.setItem('articulosCarrito', JSON.stringify(articulosCarrito));
}

// Elimina los cursos del tbody
function limpiarHTML() {
    while (contenedorCarrito.firstChild) {
        contenedorCarrito.firstChild.remove();
    }
}

// MEJORA 1: Función de filtrado (Buscador)
function filtrarCursos(e) {
    const texto = e.target.value.toLowerCase();
    const cursos = listaCursos.querySelectorAll('.card');
    let resultadosEncontrados = false; // Bandera para saber si encontramos algo

    cursos.forEach(curso => {
        const titulo = curso.querySelector('h4').textContent.toLowerCase();
        
        if (titulo.indexOf(texto) !== -1) {
            curso.parentElement.style.display = 'block'; // Mostrar
            resultadosEncontrados = true; // Marcamos que sí hubo coincidencia
        } else {
            curso.parentElement.style.display = 'none'; // Ocultar
        }
    });

    // Llamamos a la función que muestra u oculta el mensaje de error
    mostrarMensajeNoResultados(resultadosEncontrados);
}

// Función auxiliar para gestionar el mensaje de "No encontrado"
function mostrarMensajeNoResultados(encontrado) {
    const existeAlerta = document.querySelector('#mensaje-no-resultados');

    if (!encontrado) {
        // Si NO se encontró nada y NO existe la alerta, la creamos
        if (!existeAlerta) {
            const mensaje = document.createElement('div');
            mensaje.id = 'mensaje-no-resultados';
            mensaje.textContent = 'No existen cursos con ese nombre. Intenta con otra búsqueda.';
            mensaje.classList.add('mensaje-alerta'); // Clase para CSS
            
            // Lo insertamos después del título de ofertas
            document.querySelector('#encabezado').after(mensaje);
        }
    } else {
        // Si SÍ se encontró algo y existe la alerta, la borramos
        if (existeAlerta) {
            existeAlerta.remove();
        }
    }
}

// MEJORA 2: Función para calcular total
function actualizarTotal() {
    // El precio viene como "1€", necesitamos limpiarlo para operar matemáticas
    const total = articulosCarrito.reduce((total, curso) => {
        const precioNumero = Number(curso.precio.replace('€', ''));
        return total + (precioNumero * curso.cantidad);
    }, 0);

    // Verificar si ya existe la fila del total para no duplicarla, o crearla al final
    const existeTotal = document.querySelector('#carrito-total-row');
    if(existeTotal) {
        existeTotal.remove();
    }

    if(articulosCarrito.length > 0) {
        const row = document.createElement('tr');
        row.id = 'carrito-total-row';
        row.innerHTML = `
            <td colspan="2" style="font-weight:bold; text-align:right;">Total:</td>
            <td style="font-weight:bold;">${total}€</td>
            <td></td>
            <td></td>
        `;
        contenedorCarrito.appendChild(row);
    }
}

// MEJORA 3: Notificación flotante (Toast)
function mostrarNotificacion(mensaje) {
    // Verificar si ya hay una notificación para no acumularlas
    const notificacionPrevia = document.querySelector('.notificacion-toast');
    if(notificacionPrevia) {
        notificacionPrevia.remove();
    }

    const notificacion = document.createElement('div');
    notificacion.classList.add('notificacion-toast');
    notificacion.textContent = mensaje;

    // Insertar en el body
    document.body.appendChild(notificacion);

    // Eliminar después de 3 segundos
    setTimeout(() => {
        notificacion.classList.add('ocultar'); // Para animación de salida si se desea en CSS
        setTimeout(() => {
            notificacion.remove();
        }, 500);
    }, 3000);
}