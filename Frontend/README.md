# 🌿 Habit Tracker — Frontend

Interfaz web de Brota

> [!NOTE]
> Este es el **frontend** de Brota, un proyecto full-stack. Para la visión general del proyecto completo, consulta el [README principal](../README.md).

> [!WARNING]
> Esta parte del proyecto está **en construcción**. El sistema de diseño y las pantallas principales ya están definidos; la implementación en Angular está en curso. Las instrucciones de instalación y arranque se completarán una vez generado el proyecto.

## 📋 Descripción

El frontend consume la [API REST del backend](../Backend/README.md) y ofrece una interfaz tranquila y cuidada para el seguimiento de hábitos. La aplicación gestiona la autenticación mediante JWT, presenta los hábitos del día con su estado y racha, y permite crear, editar y registrar hábitos.

## 🛠️ Stack tecnológico

| Área              | Tecnología                                   |
| ----------------- | -------------------------------------------- |
| Framework         | Angular                                      |
| Estilos           | TailwindCSS                                  |
| Lenguaje          | TypeScript                                   |
| Reactividad       | Signals (`signal`, `computed`, `effect`)     |
| Peticiones HTTP   | `httpResource` + HTTP interceptors           |
| Gestor de paquetes| pnpm                                         |

## 🎨 Sistema de diseño

La interfaz busca una estética **calmada, minimalista y acogedora**, inspirada en la naturaleza. Modo claro únicamente (por ahora).

La [guía de movimiento](MOTION.md) recoge los tiempos, los desplazamientos y los estados de interacción de los controles.

### Paleta

| Rol                      | Color       |
| ------------------------ | ----------- |
| Fondo (marfil cálido)    | `#FAF8F3`   |
| Superficie / tarjeta     | `#FEFDFB`   |
| Verde salvia (principal) | `#7E8772`   |
| Verde oscuro (texto/acento) | `#565E4C` |
| Marrón madera (acentos)  | `#5C4630`   |
| Texto principal          | `#33291D`   |

### Tipografía

| Familia | Clase de Tailwind | Uso |
| --- | --- | --- |
| Archivo | `font-sans` | Interfaz, botones y texto general |
| Pinyon Script | `font-script` | Detalles de marca en la landing |
| Fraunces Medium | `font-serif font-medium` | Saludos y mensajes destacados del dashboard |

Para registrar una fuente, guarda el archivo WOFF2 y su licencia en [public/fonts](public/fonts/). En [src/styles.css](src/styles.css), declara el archivo y su peso en `@font-face`. Usa el mismo nombre de familia en `@theme` para crear la utilidad de Tailwind. Por ejemplo, `--font-serif` define la familia que usa `font-serif`.

El saludo del dashboard usa [Fraunces](https://fontsource.org/fonts/fraunces/use) en peso 500 y tamaño de 34 px con una base de 16 px.

```html
<h1 class="font-serif text-[2.125rem] leading-[1.18] font-medium text-bark">Buenas tardes</h1>
```

## 🖼️ Secciones diseñadas

- [x] **Dashboard** — lista de hábitos del día, con estado de completado, categoría y racha (indicador de hojas y flor para rachas largas).
- [x] **Login** — pantalla de acceso, con imagen y estética de marca.
- [x] **Registro** — creación de cuenta.
- [x] **Landing** — página de presentación pública del proyecto.
- [ ] **Crear / editar hábito**
- [ ] **Estadísticas**

## 🗺️ Roadmap

- [x] Generar el proyecto Angular en `Frontend/`~~
- [ ] Configurar el consumo de la API (servicios + `httpResource`)
- [ ] Autenticación: almacenamiento del JWT e _interceptor_ HTTP
- [ ] Protección de rutas con _guards_
- [ ] Implementar el dashboard y la gestión de hábitos
- [ ] Implementar login, registro y landing
- [ ] Pantallas de creación/edición de hábito y estadísticas
- [ ] Despliegue

## ⚙️ Puesta en marcha

> [!NOTE]
> Las instrucciones de instalación y arranque se añadirán aquí una vez terminado el proyecto de Angular.
