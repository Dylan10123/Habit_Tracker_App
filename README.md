<div align="center">

# 🌱 Brota

Una aplicación web para el seguimiento de hábitos, construida como proyecto full-stack de portafolio. Registra tus hábitos diarios y semanales, marca tu progreso y observa cómo crecen tus rachas con el tiempo.

</div>

---

## Sobre el proyecto

Brota es una aplicación de seguimiento de hábitos pensada en torno a una idea sencilla: los pequeños gestos diarios, sostenidos en el tiempo, echan raíces y florecen. La interfaz busca un espacio tranquilo y calmado, inspirado en la naturaleza, que acompañe sin abrumar.

El proyecto está desarrollado con el stack **MEAN** (MongoDB, Express, Angular, Node.js) y **TypeScript** de extremo a extremo, tanto en el servidor como en el cliente.

> [!NOTE]
> Este es un proyecto de portafolio en desarrollo activo. El backend está completo y probado; el frontend se encuentra en construcción.

---

## Stack tecnológico

| Capa              | Tecnologías                                           |
| ----------------- | ----------------------------------------------------- |
| **Backend**       | Node.js, Express, TypeScript, MongoDB Atlas, Mongoose |
| **Frontend**      | Angular, TypeScript, TailwindCSS                      |
| **Autenticación** | JWT (JSON Web Tokens), bcrypt                         |
| **Utilidades**    | date-fns (cálculo de fechas y rachas)                 |
| **Tooling**       | pnpm, tsx, ES Modules                                 |

---

## Funcionalidades

- **Autenticación de usuarios** — registro e inicio de sesión con contraseñas cifradas mediante bcrypt y sesiones gestionadas con JWT.
- **Gestión de hábitos** — crea, edita y elimina hábitos, con soporte para objetivos diarios y semanales.
- **Registro diario** — marca los días completados de cada hábito.
- **Cálculo de rachas** — seguimiento automático de rachas consecutivas, con lógica diferenciada para hábitos diarios y semanales.
- **Estadísticas** — visualiza tu progreso y constancia a lo largo del tiempo.

---

## Estructura del repositorio

Este repositorio es un **monorepo** que agrupa el backend y el frontend en carpetas independientes, cada una con su propia gestión de dependencias.

```
Brota/
├── Backend/          # API REST (Node.js + Express + TypeScript)
│   ├── src/
│   ├── package.json
│   └── ...
├── Frontend/         # Aplicación web (Angular)  ·  en construcción
│   └── ...
├── .gitignore
└── README.md         # Estás aquí
```

---

## Puesta en marcha

### Requisitos previos

- Node.js (versión 24.19.0)
- pnpm
- Una cuenta de MongoDB Atlas con un clúster configurado

### Backend

```bash
cd Backend
pnpm install
```

Crea un archivo `.env` en la carpeta `Backend/` con las siguientes variables:

```bash
PORT=3000
MONGO_URI=tu_url_de_conexion_de_mongodb_atlas
JWT_SECRET=tu_clave_secreta
```

Arranca el servidor en modo desarrollo:

```bash
pnpm dev
```

> [!TIP]
> También he tenido algunos problemass con la conexión que he podido solucionar autorizando mi IP en el apartado _Network Access_ de Atlas.

### Frontend

> [!NOTE]
> El frontend en Angular se encuentra en desarrollo. Las instrucciones de instalación y arranque se añadirán aquí una vez esté disponible.

---

## Endpoints principales de la API

| Método   | Ruta             | Descripción                                                     |
| -------- | ---------------- | --------------------------------------------------------------- |
| `POST`   | `/auth/register` | Registro de un nuevo usuario                                    |
| `POST`   | `/auth/login`    | Inicio de sesión (devuelve un JWT)                              |
| `GET`    | `/habits`        | Lista los hábitos del usuario                                   |
| `POST`   | `/habits`        | Crea un hábito                                                  |
| `PUT`    | `/habits/:id`    | Edita un hábito                                                 |
| `DELETE` | `/habits/:id`    | Elimina un hábito                                               |
| `POST`   | `/logs/:id`      | Registra o actualiza el estado de un hábito en una fecha        |
| `GET`    | `/logs`          | Consulta el historial de registros (filtrable por hábito y mes) |
| `GET`    | `/stats/:id`     | Devuelve la racha actual de un hábito                           |

> [!IMPORTANT]
> Todas las rutas excepto las de autenticación requieren un token JWT válido en la cabecera `Authorization: Bearer <token>`.

---

## Estado del desarrollo

- [x] Configuración del proyecto y conexión a MongoDB Atlas
- [x] Modelos de datos (usuarios, hábitos, registros)
- [x] Autenticación con JWT y middleware de protección de rutas
- [x] CRUD completo de hábitos
- [x] Sistema de registros diarios
- [x] Servicio de estadísticas y cálculo de rachas
- [ ] Frontend en Angular
- [ ] Despliegue

---
