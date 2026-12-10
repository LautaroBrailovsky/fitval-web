# Respuestas – web de FitVal

## Pregunta 1

Se ve la web (por ahora "Hola, FitVal"), con un 200. Sin el `_redirects`, Netlify buscaría un archivo `lo-que-sea` que no existe y daría su página de 404, porque las rutas las maneja React Router en el navegador, no el servidor.

## Pregunta 2

El `setTimeout` seguiría vivo y a los 5 segundos intentaría hacer `setSlow(true)` en un componente que ya no está en pantalla. Con la limpieza (`clearTimeout`) el temporizador se cancela al desmontar.

## Pregunta 3

Al recargar el texto sigue en el buscador y el filtro se mantiene, porque está en la URL (`?activity=yoga`). Al ir atrás va quitando letras, porque cada cambio de la búsqueda es una entrada del historial. Con un `useState` se perdería al recargar y "atrás" no lo cambiaría.

## Pregunta 4

La segunda vez no sale ninguna petición nueva (o casi ninguna): RTK Query ya tiene en caché el resultado de cada búsqueda (`s`, `sp`, `spi`, `spin`) y lo reutiliza durante un rato (60 s por defecto) sin volver a pedirlo.

## Pregunta 5

Sí, sigo dentro al recargar. En `localStorage` solo hay la clave `token` con `token-fake-2` (ni correo ni rol). A una API de verdad no le serviría porque no es un JWT firmado: cualquiera podría escribir `token-fake-1` a mano y hacerse pasar por el staff.

## Pregunta 6

Sí, el `curl` borró el Crossfit sin token. `ProtectedRoute` solo esconde la página en el navegador, no protege los datos: cualquiera puede llamar a la API directamente. Quien tiene que protegerlo de verdad es la API (comprobar el token y el rol en el `DELETE`).

## Pregunta 7

RTK Query. `getClasses` tiene `providesTags: ["Class"]` y `createClass` tiene `invalidatesTags: ["Class"]`: al crear, la etiqueta "Class" queda invalidada y RTK Query vuelve a pedir solo todas las queries que la daban (la tabla y el horario). Sin el `invalidatesTags` la clase se guardaba pero la tabla no cambiaba hasta recargar.
