
let nieveActiva = true;
let lucesActivas = true;
let musicaActiva = false;

const contenedorNieve = document.getElementById("snow-container");
const luces = document.getElementById("luces");
const musica = document.getElementById("musica");

// Crear nieve
function crearNieve() {
    if (!nieveActiva) return;

    const copo = document.createElement("div");
    copo.className = "nieve";
    copo.textContent = "❄";

    copo.style.left = Math.random() * 100 + "vw";
    copo.style.fontSize = (Math.random() * 15 + 10) + "px";
    copo.style.opacity = Math.random() * 0.7 + 0.3;
    copo.style.animationDuration = (Math.random() * 4 + 4) + "s";

    contenedorNieve.appendChild(copo);

    setTimeout(() => {
        copo.remove();
    }, 8500);
}

// Generar copos continuamente
const intervaloNieve = setInterval(() => {
    crearNieve();
}, 180);

// Prender y apagar nieve
function cambiarNieve() {
    nieveActiva = !nieveActiva;

    if (!nieveActiva) {
        contenedorNieve.innerHTML = "";
    }
}

// Prender y apagar luces
function cambiarLuces() {
    lucesActivas = !lucesActivas;

    if (lucesActivas) {
        luces.classList.remove("apagadas");
    } else {
        luces.classList.add("apagadas");
    }
}

// Prender y apagar música
async function cambiarMusica() {
    if (!musicaActiva) {
        try {
            await musica.play();
            musicaActiva = true;
        } catch (error) {
            alert("No se pudo reproducir la música. Revisa tu archivo MP3.");
        }
    } else {
        musica.pause();
        musicaActiva = false;
    }
}

// Crear carta personalizada
function crearCarta() {
    const destinatario = document.getElementById("destinatario").value.trim();
    const remitente = document.getElementById("remitente").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!destinatario || !remitente || !mensaje) {
        alert("Por favor, completa los nombres y el mensaje navideño.");
        return;
    }

    const resultado = document.getElementById("resultado");
    const texto = document.getElementById("texto-carta");

    texto.textContent =
        "Querido/a " + destinatario + ":\n\n" +
        mensaje + "\n\n" +
        "Con mucho cariño,\n" + remitente + " ❤️\n\n" +
        "¡Feliz Navidad y próspero Año Nuevo! 🎄✨";

    resultado.style.display = "block";
    resultado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
