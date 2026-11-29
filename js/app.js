// 1. Cambio de tema claro / oscuro
const btnTema = document.getElementById("btn-tema");
if (btnTema) {
    btnTema.addEventListener("click", function () {
        document.body.classList.toggle("tema-oscuro");
    });
}

// 2. Acordeón interactivo de preguntas frecuentes
const botonesAcordeon = document.querySelectorAll(".acordeon-titulo");
botonesAcordeon.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const contenido = boton.nextElementSibling;
        contenido.classList.toggle("abierto");
    });
});

// 3. Filtro de tarjetas en el catálogo
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const tarjetasPeliculas = document.querySelectorAll(".tarjeta-pelicula");

botonesFiltro.forEach(function (boton) {
    boton.addEventListener("click", function () {
        botonesFiltro.forEach(function (b) {
            b.classList.remove("activo-filtro");
        });
        boton.classList.add("activo-filtro");

        const categoriaSeleccionada = boton.getAttribute("data-categoria");

        tarjetasPeliculas.forEach(function (tarjeta) {
            const categoriaTarjeta = tarjeta.getAttribute("data-categoria");
            if (categoriaSeleccionada === "todos" || categoriaTarjeta === categoriaSeleccionada) {
                tarjeta.style.display = "block";
            } else {
                tarjeta.style.display = "none";
            }
        });
    });
});

// 4. Validación del formulario en el cliente
const formulario = document.getElementById("form-reserva");
if (formulario) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const pelicula = document.getElementById("pelicula").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        const errorNombre = document.getElementById("error-nombre");
        const errorCorreo = document.getElementById("error-correo");
        const errorPelicula = document.getElementById("error-pelicula");
        const errorMensaje = document.getElementById("error-mensaje");
        const confirmacion = document.getElementById("confirmacion-envio");

        errorNombre.textContent = "";
        errorCorreo.textContent = "";
        errorPelicula.textContent = "";
        errorMensaje.textContent = "";
        confirmacion.hidden = true;

        let valido = true;

        if (nombre.length < 3) {
            errorNombre.textContent = "Ingresa tu nombre completo (mínimo 3 caracteres).";
            valido = false;
        }

        if (!correo.includes("@") || !correo.includes(".")) {
            errorCorreo.textContent = "Ingresa un correo electrónico válido.";
            valido = false;
        }

        if (pelicula === "") {
            errorPelicula.textContent = "Indica el nombre de la película que deseas reservar.";
            valido = false;
        }

        if (mensaje.length < 5) {
            errorMensaje.textContent = "Escribe un mensaje de al menos 5 caracteres.";
            valido = false;
        }

        if (valido) {
            confirmacion.textContent = "Solicitud registrada para '" + pelicula + "' a nombre de " + nombre + ".";
            confirmacion.hidden = false;
            formulario.reset();
        }
    });
}