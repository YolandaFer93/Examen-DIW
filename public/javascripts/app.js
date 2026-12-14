/*
 * Filtra las tarjetas del listado según el color elegido en #filtro-color (HU3).
 *
 * 1. Se escucha el evento 'change' del select de colores.
 * 2. Se lee el color seleccionado (vacío si se elige "Todos").
 * 3. Se recorren todas las tarjetas (.tarjeta) del listado.
 * 4. Se compara su atributo data-color con el color elegido:
 *    - Si coincide, o si se ha elegido "Todos", la tarjeta se muestra.
 *    - Si no coincide, se oculta añadiendo la clase CSS "oculto".
 */
const filtroColor = document.querySelector("#filtro-color");

filtroColor?.addEventListener("change", () => {
    const color = filtroColor.value;
    document.querySelectorAll(".tarjeta").forEach(tarjeta => {
        const visible = !color || tarjeta.dataset.color === color;
        if (visible) {
            tarjeta.classList.remove("oculto");
        } else {
            tarjeta.classList.add("oculto");
        }
    });
});

/*
 * Galería de la ficha: cambia la imagen principal al pulsar una miniatura (HU6).
 *
 * 1. Se busca la imagen principal (#imagen-principal) y todas las miniaturas (.miniatura).
 * 2. A cada miniatura se le añade un evento 'click'.
 * 3. Al pulsarla, se copia su src y su alt a la imagen principal.
 * 4. Se marca la miniatura pulsada con la clase "activa" y se quita de las demás.
 * No se recarga la página: solo se cambia el DOM.
 */
const imagenPrincipal = document.querySelector("#imagen-principal");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(miniatura => {
    miniatura.addEventListener("click", () => {
        imagenPrincipal.src = miniatura.src;
        imagenPrincipal.alt = miniatura.alt;
        miniaturas.forEach(m => m.classList.remove("activa"));
        miniatura.classList.add("activa");
    });
});

/*
 * Evita el borrado accidental de camisetas desde la ficha (HU13).
 * Al enviar el formulario #form-eliminar, pide confirmación al administrador.
 * Si cancela, se impide el envío del formulario con ev.preventDefault().
 */
document.querySelector("#form-eliminar")?.addEventListener("submit", (ev) => {
    const confirmacion = confirm("¿Seguro que quieres eliminar esta camiseta?");
    if (!confirmacion) ev.preventDefault();
});