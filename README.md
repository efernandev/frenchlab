# eduardingo

Interfaz local para convertir los libros de francés en recorridos de aprendizaje interactivos. La unidad de estudio es una microlección por cada página didáctica del libro, identificada con su página impresa. Cada microlección presenta una explicación, ejercicios autocorregibles adicionales y feedback; las unidades y evaluaciones del libro se conservan como parte de la progresión.

## Ejecutar la aplicación

Haz doble clic en `abrir-eduardingo.bat` para iniciar el servidor local y abrir la aplicación en el navegador.

También puedes hacerlo manualmente desde la raíz del proyecto:

```powershell
python -m http.server 4173
```

Abre <http://localhost:4173>. No necesita dependencias de Python para ejecutarse.

Las lecciones completadas se guardan automáticamente en el navegador y se restauran al volver a abrir la app en la misma dirección. El almacenamiento del navegador es local: no se sincroniza y se puede borrar al limpiar los datos del sitio o cambiar de dispositivo. Usa **Descargar copia** en la página de inicio para guardar un archivo JSON fuera del navegador; **Restaurar copia** lo fusiona con el progreso existente, sin eliminar avances. Guarda el archivo en otro lugar seguro (por ejemplo, una carpeta de respaldo personal). Las direcciones `localhost` y `127.0.0.1` tienen almacenamientos distintos, así que usa siempre la misma.

Si usaste la versión anterior, el progreso guardado con la clave `bonjour` se migra automáticamente a `eduardingo`.

La página de inicio propone un reto diario basado en una lección complementaria del catálogo. Al completar lecciones se registra una racha local y se desbloquean premios por alcanzar 3, 7, 14 y 30 días consecutivos. El progreso, los días activos y los premios se guardan en este navegador; no se sincronizan entre dispositivos.

Cada lección incorpora además dos desafíos autocorregibles de recuerdo activo, reformulados sin opciones a partir de preguntas verificadas de esa misma lección. Sirven para practicar la recuperación de vocabulario y estructuras antes de avanzar; se suman a las actividades originales y también deben validarse para completar la lección.

Los exámenes finales combinan el test del recorrido con una muestra equilibrada de preguntas complementarias y desafíos de recuerdo activo. También se incluyen talleres originales C1 y C2 sobre argumentación, síntesis, interacción profesional, interpretación del implícito, precisión léxica y revisión de textos. Son material de autoría para la app y no una conversión de libros C1–C2, que no están disponibles en la biblioteca local.

## Recorridos disponibles

Los recorridos interactivos se organizan por nivel y destreza. La conversión de los libros es incremental: las lecciones incluyen referencias a las páginas de origen y se incorporan al curso a medida que se elaboran y verifican. Un recorrido solo debe considerarse completo después de auditar la cobertura de todas sus páginas didácticas.

Les explications, les questions, les réponses et les évaluations sont rédigées en français. L’interface de navigation reste en espagnol. Les cartes des leçons proposent également une prononciation en français, si le navigateur prend en charge la synthèse vocale.

Los PDFs y sus solucionarios sirven como fuentes de referencia para adaptar el contenido al formato interactivo. Las explicaciones y los ejercicios adicionales se redactan para la app, y las respuestas se comprueban antes de publicarse. Las páginas escaneadas requieren OCR y revisión; los solucionarios ayudan a verificar respuestas, pero no cuentan como páginas didácticas del recorrido.

Cada uno de los nueve recorridos incluye también lecciones complementarias sin referencia de página para ampliar la gramática, el vocabulario y la comunicación. Los cursos de comunicación añaden veinte diálogos de comprensión oral por nivel; el audio se genera con la síntesis de voz francesa disponible en el navegador, con reproducción lenta y transcripción opcional. No son grabaciones de hablantes nativos y la disponibilidad/calidad de la voz depende del dispositivo.

## Preparar texto de un PDF para autoría

El extractor conserva el número de página y avisa cuando hace falta OCR:

```powershell
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\python scripts\extract_pdf_text.py "Livre Français\A1\vocabulaire-progressif-du-franais-a11-debutant-complet-avec-200-exercices-1_compress.pdf" "content\a1-vocabulaire.json"
```

Para leer las páginas escaneadas, instala Tesseract OCR y el modelo francés `fra` de forma local. Después, ejecuta:

```powershell
python scripts\ocr_pdf.py "Livre Français\A2-B1\grammaire-progressive-du-franais-a2-b1_compress.pdf" "content\a2-grammaire.json" --tessdata "$env:LOCALAPPDATA\Tesseract-OCR\tessdata"
```

El OCR conserva el número de página para poder revisar el resultado junto al original. Extraer texto u OCR no convierte por sí solo una página en una lección: cada página didáctica debe estructurarse, recibir práctica adicional y tener sus respuestas verificadas antes de publicarse.
