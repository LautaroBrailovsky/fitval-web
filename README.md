# FitVal web

La web del gimnasio FitVal con React, TypeScript, Redux Toolkit (RTK Query) y React Router.

## Cómo arrancarla

```bash
npm install
cp .env.example .env
npm run api     # json-server con db.json en http://localhost:3001 (en otra terminal)
npm run dev     # la web en http://localhost:5173
```

Usuarios de prueba (en `db.json`):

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
