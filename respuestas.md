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

## Pregunta 8

La línea importante: `Access to fetch at 'http://localhost:3002/api/v1/plans' from origin 'http://localhost:5180' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.` La API sí recibió la petición y respondió (con `curl` da 200), pero sin la cabecera `Access-Control-Allow-Origin`, así que es el **navegador** el que bloquea la respuesta. Postman no es un navegador y no aplica CORS, por eso ahí funciona.

## Pregunta 9

Lleva `{ "sub": 3, "iat": ..., "exp": ... }`: el id del usuario, cuándo se creó y cuándo caduca. No lleva el rol. Por eso hace falta `GET /auth/me`: la web le pregunta a la API quién es ese usuario y la API lee el rol actual de la base de datos (si le cambian el rol, se nota sin volver a hacer login).

## Diario de errores

Todos los arreglé con Claude (Claude Code): le daba el error de la consola o de la pestaña Red y el código de la API, y miramos la causa antes de cambiar nada.

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| "No se han podido cargar los planes." y en consola `blocked by CORS policy` | Mi API no tenía `enableCors`, así que no mandaba `Access-Control-Allow-Origin` | `enableCors` con `CORS_ORIGIN` en `app.config.ts` de la API (PR en `api-fitval-nestjs`) | Por qué salía el error de CORS si la API respondía. Bien a la primera: es cosa de la API, no de React |
| Buscar "yoga" daba las 7 clases (200) | Mi API filtra con `?activity=`, no con `?activity:contains=` de json-server | `getClasses` en `src/app/api.ts` | Por qué no filtraba, con la petición de Red y el `@Get()` del controlador. Bien a la primera |
| Login: "Error 404" (`GET /users?email=...`) | Mi API no tiene `/users`: el login es `POST /auth/login` y devuelve `{ accessToken }`, y el usuario sale de `GET /auth/me` | `authService.ts` (POST con el body) y `getMe` en `api.ts` (`/auth/me`) | Qué cambiar en el `authService` para usar el login de mi API. Bien a la primera |
| Crear clase: 400 `property trainerName should not exist` | El `CreateClassDto` no tiene `trainerName` y la API rechaza los campos de más (`forbidNonWhitelisted`). El nombre lo pone la API con el JOIN | Quité `trainerName` del body en `CreateClassForm.tsx` y del tipo `NewGymClass` | Qué significaba el 400 comparándolo con el DTO. Bien a la primera |
| Registro: 404 `Cannot POST /api/v1/users` | La ruta es `POST /auth/register` y el rol lo decide la API (si mando `role` da 400) | `register` en `api.ts`: URL nueva y sin `role` en el body | Qué ruta y qué campos usar mirando el `AuthController` y el `RegisterDto`. Bien a la primera |
| Nada fallaba, pero en Red los `id` venían como números (`"id": 1`) | json-server usa texto, mi API números | `types.ts`: `id: number` en `Plan`, `GymClass` y `User`, y `deleteClass` recibe un número | Si había que cambiar los tipos aunque funcionara. Sí: los tipos tienen que decir la verdad |
| Con la sesión vieja (`token-fake-1`), `/auth/me` daba 401 y el token falso se quedaba en `localStorage` | El token de json-server no es un JWT, la API lo rechaza | `useCurrentUser.ts`: si `/me` da 401, `loggedOut()` | Cómo detectar el 401 de `/me` para cerrar la sesión. Bien a la primera |
| En Netlify los planes salían como "MA√±ANAS" y "B√°SICO" (en local bien) | Los nombres con tilde se guardaron mal al cargar los datos en Supabase; el `schema.sql` está bien en UTF-8 | `UPDATE plans` de esos dos nombres en el SQL Editor de Supabase (no cambia código) | Si era cosa de la web o de los datos. Con `curl` a `/plans` se veía que la API ya los mandaba mal |
| (Corrección del profe) Con la API caída el login enseñaba "Failed to fetch", y si fallaba `/auth/me` no salía ningún mensaje y el token se quedaba guardado | El `catch` hacía `(e as Error).message`, pero `as` no convierte nada: el error de `fetch` es un `TypeError` en inglés y el de RTK Query es un objeto sin `.message`. Además el `loggedIn` ya se había hecho | `LoginPage.tsx`: en el `catch` hago `loggedOut()`, y compruebo con `instanceof Error` (y que no sea `TypeError`) antes de enseñar el mensaje; si no, "No se ha podido conectar con la API." | Que me explicara la corrección y cómo comprobar el tipo de error en vez de dar por hecho que es un `Error` |
