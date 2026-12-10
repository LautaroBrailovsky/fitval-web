# FitVal web

La web del gimnasio FitVal con React, TypeScript, Redux Toolkit (RTK Query) y React Router.

- **Web publicada (Netlify):** https://fitval-lautaro.netlify.app
- **API (NestJS en Render):** https://api-fitval-lautarobrailovsky.onrender.com/api/v1/plans (la raíz da 404 porque no tiene ruta) · [Swagger](https://api-fitval-lautarobrailovsky.onrender.com/docs)
- Versión solo con json-server (primera parte): etiqueta [`v1-json-server`](https://github.com/LautaroBrailovsky/fitval-web/tree/v1-json-server)

> Render gratis se duerme: la primera carga puede tardar hasta un minuto.

## Cómo arrancarla (con mi API)

1. Arranca la API [`api-fitval-nestjs`](https://github.com/LautaroBrailovsky/api-fitval-nestjs) en http://localhost:3000 (con `CORS_ORIGIN=http://localhost:5173` en su `.env`).
2. La web:

```bash
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:3000/api/v1
npm run dev            # http://localhost:5173
```

## Cómo arrancarla con json-server (primera parte)

```bash
# en el .env: VITE_API_URL=http://localhost:3001  (y la versión v1-json-server del código)
npm run api     # json-server con db.json en http://localhost:3001 (en otra terminal)
npm run dev     # la web en http://localhost:5173
```

Usuarios de prueba de json-server (en `db.json`):

| Correo | Contraseña | Rol |
|---|---|---|
| `staff@fitval.es` | `staff1234` | staff |
| `lucia@gym.com` | `lucia1234` | socia |

Si llenas `db.json` de pruebas: `cp db.initial.json db.json`.

Tests: `npx vitest run`.

## Capturas

### Planes

![Planes](docs/capturas/planes.png)

### Horario buscando yoga

![Horario con yoga](docs/capturas/horario-yoga.png)

### Detalle de una clase

![Detalle](docs/capturas/detalle.png)

### Login

![Login](docs/capturas/login.png)

### Registro

![Registro](docs/capturas/registro.png)

### Panel del personal

![Panel](docs/capturas/panel.png)

## Capturas en Netlify (con la API de Render)

### Login de staff → Panel

![Panel en Netlify](docs/capturas/netlify-panel.png)

### Crear clase (Fuerza)

![Crear clase](docs/capturas/netlify-crear.png)

### Borrar la clase

![Borrar clase](docs/capturas/netlify-borrar.png)

### Recargar /staff

![Recargar staff](docs/capturas/netlify-recargar.png)

### Socio: entra y va a /classes

![Socio en clases](docs/capturas/netlify-socio-clases.png)

### Socio pide /staff → vuelve a /

![Socio sin permiso](docs/capturas/netlify-socio-staff.png)

### Ejercicio 5.1: `CORS_ORIGIN` con otra web

Con `CORS_ORIGIN=https://otra-web.netlify.app` en Render la API ya no manda `Access-Control-Allow-Origin` para mi web y el navegador bloquea la respuesta. Luego lo dejé otra vez en `https://fitval-lautaro.netlify.app`.

![CORS roto](docs/capturas/netlify-cors-roto.png)
