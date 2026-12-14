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