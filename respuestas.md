# Respuestas – web de FitVal

## Pregunta 1

Se ve la web (por ahora "Hola, FitVal"), con un 200. Sin el `_redirects`, Netlify buscaría un archivo `lo-que-sea` que no existe y daría su página de 404, porque las rutas las maneja React Router en el navegador, no el servidor.

## Pregunta 2

El `setTimeout` seguiría vivo y a los 5 segundos intentaría hacer `setSlow(true)` en un componente que ya no está en pantalla. Con la limpieza (`clearTimeout`) el temporizador se cancela al desmontar.
