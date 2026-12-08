// Interfaz: conecta los botones con las funciones de cifrado.js
const texArea = document.querySelector(".text-area");
const mensaje = document.querySelector(".mensaje");
const aviso = document.querySelector(".informacion");
const AVISO_NORMAL = "☆ Solo Utilice Letras Minúsculas y Sin Acentos";

function botonEncriptar() {
    mensaje.value = encriptar(texArea.value);
    texArea.value = "";
    mensaje.style.backgroundImage = "none";
}

function botonDesencriptar() {
    mensaje.value = desencriptar(texArea.value);
    texArea.value = "";
    mensaje.style.backgroundImage = "none";
}

function copiarTexto() {
    const textoCopiado = mensaje.value;
    if (!textoCopiado) {
        return;
    }
    navigator.clipboard.writeText(textoCopiado).then(
        () => {
            aviso.textContent = "✓ Texto copiado al portapapeles";
        },
        () => {
            aviso.textContent = "No se pudo copiar el texto";
        }
    );
}

// Avisa (sin ventanas emergentes) si se escriben mayúsculas o tildes
texArea.addEventListener("input", () => {
    if (tieneCaracteresNoPermitidos(texArea.value)) {
        aviso.textContent = "⚠ Solo minúsculas y sin acentos (se convertirán a minúsculas)";
        aviso.style.color = "#b00020";
    } else {
        aviso.textContent = AVISO_NORMAL;
        aviso.style.color = "";
    }
});
