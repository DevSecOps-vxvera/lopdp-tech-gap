# LOPDP Assess — Evaluación GAP tecnológica

Aplicación web estática para evaluar los 57 controles tecnológicos y 18 dominios de la propuesta técnica (sección 8, diciembre de 2026), con referencias normativas, criterios y evidencias sugeridas. No incluye datos del cliente ni resultados precargados.

## Publicación en GitHub Pages

1. Crea un repositorio, por ejemplo `lopdp-tech-gap`.
2. Sube **el contenido de esta carpeta** a la rama `main`, con `index.html` en la raíz.
3. Abre **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Selecciona `main` y `/ (root)`; guarda. La URL publicada se mostrará en Settings → Pages.
5. Prueba que cargue el Dashboard y realiza una evaluación de prueba. No almacenes datos reales en el repositorio.

No requiere npm, compilación, CDN, servidor de aplicación ni tokens. Se puede probar localmente mediante `python3 -m http.server 8000` desde esta carpeta y abriendo `http://localhost:8000`.

## Uso
- Configura el alcance, responsable, sistema y tratamientos especiales.
- Registra inventario y flujos como metadatos, sin datos de titulares.
- Evalúa cada control con estado, madurez, evidencia, brecha y, en su caso, riesgo y plan de acción.
- Usa el dashboard, el plan de brechas y el informe para revisar resultados.
- Exporta la matriz y plan a CSV; desde el informe, usa imprimir/guardar como PDF del navegador.
- Exporta JSON para respaldos y restauración entre navegadores. La importación reemplaza el trabajo actual previa confirmación.
- El estado, los comentarios y resultados se guardan en localStorage en el navegador. No hay autenticación, sincronización ni cifrado de los registros locales. La aplicación no transmite los resultados. GitHub Pages aloja código público: no subas JSON de evaluaciones, datos personales, secretos ni evidencias reales. Protege los archivos exportados y usa referencias a repositorios internos autorizados.

## Criterios de cálculo
- Cumplimiento estricto: C / (C + CP + NC).
- Cumplimiento ponderado: (C + 0,5 × CP) / (C + CP + NC).
- Madurez: promedio de niveles 0–5 / 5.
- Cobertura: controles evaluados o no aplicables justificados / 57.
- No aplica y pendiente quedan fuera del denominador de cumplimiento y madurez.
- Riesgo orientativo: impacto × probabilidad (1–5); bajo 1–5, medio 6–11, alto 12–19, crítico 20–25. No es un umbral obligatorio de la SPDP. 
- Los controles de gran escala, IA, biometría, datos crediticios y videovigilancia se evalúan según el tratamiento; no se excluyen automáticamente.
- Estados, madurez, catálogo y referencias se basan en la propuesta. Las pruebas sugeridas y fórmula ponderada son criterios operativos de la herramienta, no obligaciones regulatorias independientes.
- Valida la vigencia de referencias y la aplicabilidad concreta en el [marco normativo oficial SPDP](https://www.spdp.gob.ec/marco-normativo/).

## Pruebas
`node tests/smoke.cjs`: verifica catálogo, cálculos, validación de importación, escape de CSV/HTML y generación de vistas mediante un entorno DOM simulado.
