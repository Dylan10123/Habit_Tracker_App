# 🪴 Habit Tracker — Backend

API REST para crear hábitos, registrarlos día a día y visualizar el progreso a través de rachas y estadísticas.

> [!NOTE]
> Este es el **backend** de Brota, un proyecto full-stack. Para la visión general del proyecto completo, consulta el [README principal](../README.md).

> [!WARNING]
> Este proyecto está en **desarrollo activo**. La arquitectura, los endpoints y las funcionalidades pueden cambiar a medida que avanza la implementación del frontend.

## 📋 Descripción

Este es un proyecto de portfolio para practicar el stack **MEAN**. La idea central es sencilla: el usuario define hábitos que quiere mantener (beber agua, leer, hacer ejercicio...), los marca como completados cada día, y la aplicación calcula automáticamente las rachas para ayudarle a mantener la constancia.

El backend está **completo y probado**. Expone una API REST con autenticación, gestión de hábitos, registro diario y cálculo de rachas.

## 🛠️ Stack tecnológico

| Capa               | Tecnología                     |
| ------------------ | ------------------------------ |
| Backend            | Node.js + Express + TypeScript |
| Base de datos      | MongoDB Atlas (Mongoose)       |
| Autenticación      | JWT + bcrypt                   |
| Fechas y rachas    | date-fns                       |
| Gestor de paquetes | pnpm                           |
| Ejecución TS       | tsx (ES Modules)               |

## 📁 Estructura

La estructura interna de la carpeta `Backend/`:

```
Backend/
├── src/
│   ├── config/
│   │   └── db.ts              # conexión a MongoDB
│   ├── middleware/
│   │   └── auth.ts            # verificación de JWT
│   ├── models/
│   │   ├── User.ts
│   │   ├── Habit.ts
│   │   └── Log.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   ├── habit.routes.ts
│   │   ├── log.routes.ts
│   │   └── stats.routes.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   ├── habit.controller.ts
│   │   ├── log.controller.ts
│   │   └── stats.controller.ts
│   ├── services/
│   │   └── stats.service.ts   # lógica de rachas
│   ├── types/
│   │   └── express.d.ts       # extensión de tipos de Express
│   ├── api.http                 # test para las rutas
│   └── app.ts                 # punto de entrada
├── .env
├── tsconfig.json
├── nodemon.json
└── package.json
```

## 🔌 Endpoints

| Método   | Ruta                    | Descripción                          |
| -------- | ----------------------- | ------------------------------------ |
| `POST`   | `/auth/register`        | Registro de usuario                  |
| `POST`   | `/auth/login`           | Login → devuelve JWT                 |
| `GET`    | `/habits`               | Listar hábitos del usuario           |
| `POST`   | `/habits`               | Crear hábito                         |
| `PUT`    | `/habits/:id`           | Editar hábito                        |
| `DELETE` | `/habits/:id`           | Eliminar hábito                      |
| `POST`   | `/logs/:id`             | Registrar/actualizar día completado  |
| `GET`    | `/logs?habitId=&month=` | Historial (filtrable por hábito/mes) |
| `GET`    | `/stats/:id`            | Racha actual de un hábito            |

> [!IMPORTANT]
> Todas las rutas excepto las de autenticación (`/auth/*`) requieren un token JWT válido en la cabecera `Authorization: Bearer <token>`.

## 🗺️ Roadmap

- [x] Inicializar el proyecto (TypeScript, Express, pnpm, tsx, ES Modules)
- [x] Conectar MongoDB Atlas
- [x] Crear modelos (`User`, `Habit`, `Log`)
- [x] Autenticación completa (registro, login, middleware JWT)
- [x] CRUD de hábitos
- [x] Endpoint de logs diarios (con _upsert_)
- [x] Lógica de estadísticas (cálculo de rachas diarias y semanales)
- [ ] Integrar frontend (Angular)
- [ ] Estadísticas adicionales (promedio semanal, cumplimiento mensual)
- [ ] Despliegue

## ⚙️ Puesta en marcha

```bash
# Desde la carpeta Backend/
# Instalar dependencias
pnpm install

# Arrancar en modo desarrollo
pnpm dev
```

Crea un archivo `.env` dentro de `Backend/` con las siguientes variables:

```bash
PORT=3000
MONGO_URI=tu_conexion_a_mongodb_atlas
JWT_SECRET=una_clave_larga_y_aleatoria
```

## 🧩 Problemas conocidos

> [!TIP]
> **Conexión a MongoDB Atlas.** La cadena de conexión debe incluir el nombre de la base de datos al final de la URI (por ejemplo, `...mongodb.net/habit-tracker`). Además, tu IP debe estar autorizada en el apartado _Network Access_ del panel de Atlas.

> [!TIP]
> **Error `querySrv ECONNREFUSED` en Windows.** En algunos entornos de Windows, Node no resuelve correctamente los registros DNS de Atlas. La solución que he aplicado en este proyecto es forzar unos servidores DNS conocidos antes de conectar, mediante `dns.promises.setServers(['8.8.8.8', '8.8.4.4'])` en la configuración de la conexión. Este ajuste debería ser innecesario en entornos Linux.
