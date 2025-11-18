# Proyecto: Ampliación del Carrito de Compras (JS Moderno)

Este proyecto es una mejora y refactorización de una aplicación web existente de "Carrito de Compras". El objetivo principal ha sido implementar nuevas funcionalidades utilizando manipulación avanzada del DOM, eventos y LocalStorage, asegurando un código limpio y mantenible.

## Mejoras Implementadas

Se han desarrollado tres nuevas funcionalidades principales que no existían en el código legado:

### 1. Buscador de Cursos en Tiempo Real
- **Descripción:** Se activó el formulario de búsqueda superior. Ahora permite filtrar los cursos mostrados en la parrilla escribiendo el nombre del curso.
- **Implementación Técnica:** Se utiliza el evento `input` para detectar cada pulsación de tecla. Se itera sobre las tarjetas (`.card`) y se manipula la propiedad `style.display` del elemento padre para ocultar los que no coinciden con la búsqueda.

### 2. Cálculo Automático del Total
- **Descripción:** El carrito ahora muestra una fila final con la suma total del precio de los cursos seleccionados.
- **Implementación Técnica:** Se utiliza el método `.reduce()` de los Arrays en JavaScript. Se implementó lógica para limpiar el string de precio (eliminando el símbolo "€") y convertirlo a número para realizar operaciones matemáticas precisas.

### 3. Sistema de Notificaciones (Toast)
- **Descripción:** Mejora de la experiencia de usuario (UX) proporcionando feedback visual inmediato al agregar un curso. Aparece una alerta flotante en la esquina superior derecha.
- **Implementación Técnica:** Creación dinámica de elementos HTML (`createElement`) e inyección en el `body`. Uso de `setTimeout` para eliminar automáticamente la notificación tras 3 segundos, evitando la saturación del DOM.

##  Tecnologías y Conceptos Aplicados

- **Event Delegation:** Uso eficiente de listeners en elementos padre.
- **DOM Scripting:** Creación, lectura y eliminación de nodos HTML.
- **LocalStorage:** Persistencia de datos (carrito y cantidades) tras recargar la página.
- **Array Methods:** Uso de `map`, `filter`, `reduce` y `some` para gestión de estado.
- **CSS Animations:** Estilos personalizados para las notificaciones.

## Instrucciones de Instalación

1. Clonar el repositorio.
2. Abrir el archivo `index.html` en cualquier navegador.
3. No se requiere instalación de dependencias (Node/NPM) ya que es JavaScript puro.