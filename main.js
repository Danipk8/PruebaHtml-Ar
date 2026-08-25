
// =========================================================
// FUNCIÓN PARA ABRIR LAS PUERTAS DE LA INTRO
// =========================================================

const botonEntrar = document.getElementById("entrar");
const intro = document.getElementById("intro");


if (botonEntrar && intro) {

    botonEntrar.addEventListener("click", () => {

        // Activamos la animación de apertura
        intro.classList.add("abrir");


        // Después de la animación,
        // eliminamos completamente la intro
        setTimeout(() => {

            intro.style.display = "none";

        }, 1200);

    });

}
