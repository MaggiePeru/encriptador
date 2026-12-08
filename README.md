# Encriptador de texto

[![CI](https://github.com/MaggiePeru/encriptador/actions/workflows/ci.yml/badge.svg)](https://github.com/MaggiePeru/encriptador/actions)

**Demo:** https://maggieperu.github.io/encriptador/ *(disponible cuando GitHub Pages esté activado)*

Aplicación web que **encripta y desencripta texto** reemplazando las vocales por claves. Desafío del bootcamp **Alura Latam** hecho con HTML, CSS y JavaScript puro.

> **English summary:** Vanilla JS text encrypter (Alura challenge). Vowels are replaced by keys (e→enter, i→imes, a→ai, o→ober, u→ufat) and decrypted back. Cipher logic is separated from the UI and tested with Node's built-in test runner.

## Cómo funciona

| Vocal | Clave |
|---|---|
| e | `enter` |
| i | `imes` |
| a | `ai` |
| o | `ober` |
| u | `ufat` |

Ejemplo: `hola mundo` → `hoberlai mufatndober`

- Solo se admiten **minúsculas y sin acentos**; la app avisa si escribes otra cosa y convierte a minúsculas.
- Botón **Copiar** para llevar el resultado al portapapeles.

## Qué demuestra

- Manipulación del DOM y eventos con JavaScript.
- Lógica separada de la interfaz (`cifrado.js`) y **pruebas automáticas** sin dependencias (`node --test`).
- Expresiones regulares para reemplazar todas las vocales en una sola pasada.
- Publicación automática en GitHub Pages.

## Cómo ejecutarlo

Abre `index.html` en el navegador. Para las pruebas:

```bash
npm test
```

## Autora

Madeleine — [@MaggiePeru](https://github.com/MaggiePeru)
