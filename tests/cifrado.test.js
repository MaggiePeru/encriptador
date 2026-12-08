const test = require("node:test");
const assert = require("node:assert/strict");
const { encriptar, desencriptar, tieneCaracteresNoPermitidos } = require("../cifrado.js");

test("encripta todas las vocales, no solo la primera", () => {
    assert.equal(encriptar("hola mundo"), "hoberlai mufatndober");
    assert.equal(encriptar("gato"), "gaitober");
});

test("encripta una frase con varias vocales repetidas", () => {
    assert.equal(encriptar("eee"), "enterenterenter");
});

test("desencripta el resultado", () => {
    assert.equal(desencriptar("hoberlai mufatndober"), "hola mundo");
    assert.equal(desencriptar("gaitober"), "gato");
});

test("encriptar y desencriptar son inversas para texto en minúsculas", () => {
    for (const frase of ["programacion en java", "me gusta python", "xyz", "", "aeiou", "queso y pan"]) {
        assert.equal(desencriptar(encriptar(frase)), frase);
    }
});

test("convierte a minúsculas", () => {
    assert.equal(encriptar("HOLA"), "hoberlai");
});

test("no cambia consonantes ni espacios", () => {
    assert.equal(encriptar("brr  tt"), "brr  tt");
});

test("detecta mayúsculas y tildes", () => {
    assert.equal(tieneCaracteresNoPermitidos("Hola"), true);
    assert.equal(tieneCaracteresNoPermitidos("canción"), true);
    assert.equal(tieneCaracteresNoPermitidos("hola ñandú".replace("ú", "u")), false);
    assert.equal(tieneCaracteresNoPermitidos("hola mundo"), false);
});
