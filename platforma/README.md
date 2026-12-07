# Plataforma educativa — BELENTANI

Sitio estático completo: marca, inicio, quiénes somos, propuesta, licencia y
curso con lecciones interactivas. Incluye un simulador de ordenador con Office.

## Cómo verlo
```bash
node scripts/serve.mjs      # http://127.0.0.1:8099
```

## Estructura
- `index.html` — inicio.
- `nosotros.html`, `propuesta.html`, `licencia.html`.
- `curso/` — índice y una página por lección.
- `simulador/` — ordenador ficticio con Office y plantillas.
- `data/ingles.json` — fuente de verdad del curso.
- `scripts/generate.mjs` — regenera el sitio.
- `scripts/check-links.mjs` — verifica enlaces (0 rotos).

## Licencia
MIT. Los datos abiertos conservan su atribución.