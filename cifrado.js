// Lógica de cifrado (sin DOM, para poder probarla con Node).
const CODIGO = { e: "enter", i: "imes", a: "ai", o: "ober", u: "ufat" };
const DECODIGO = Object.fromEntries(Object.entries(CODIGO).map(([v, c]) => [c, v]));

/** Reemplaza cada vocal por su código, en una sola pasada y en todo el texto. */
function encriptar(texto) {
    return texto.toLowerCase().replace(/[eiaou]/g, (vocal) => CODIGO[vocal]);
}

/** Revierte el cifrado: enter→e, imes→i, ai→a, ober→o, ufat→u. */
function desencriptar(texto) {
    return texto.toLowerCase().replace(/enter|imes|ai|ober|ufat/g, (codigo) => DECODIGO[codigo]);
}

/** true si el texto tiene mayúsculas o vocales con tilde (no permitidas). */
function tieneCaracteresNoPermitidos(texto) {
    return /[A-ZÁÉÍÓÚÜáéíóúü]/.test(texto);
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { encriptar, desencriptar, tieneCaracteresNoPermitidos };
}
