document.addEventListener("DOMContentLoaded", () => {
    const btnCarta = document.getElementById("btnCarta");
    const btnCupon = document.getElementById("btnCupon");
    const carta = document.getElementById("carta");
    const cupon = document.getElementById("cupon");

    function hideWithTransition(element) {
        element.classList.remove("visible");
        element.classList.add("hidden");
        setTimeout(() => {
            element.classList.add("invisible");
        }, 400); // igual al tiempo de transición en el CSS
    }

    function showWithTransition(element) {
        element.classList.remove("hidden", "invisible");
        element.classList.add("visible");
    }

    function toggleElement(element) {
        if (element.classList.contains("visible")) {
            hideWithTransition(element);
        } else {
            showWithTransition(element);
        }
    }

    btnCarta.addEventListener("click", () => {
        toggleElement(carta);
        hideWithTransition(cupon);
    });

    btnCupon.addEventListener("click", () => {
        toggleElement(cupon);
        hideWithTransition(carta);
    });
});


