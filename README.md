# ArreTech

Sistema web de **gestión operativa para un taller de reparación y venta de equipos de cómputo**. Centraliza en una sola aplicación el inventario de refacciones, los tickets de servicio, las ventas de mostrador, los clientes y la administración de usuarios, con acceso diferenciado por rol.

Es un proyecto académico de la materia Fundamentos de IA. Este repositorio contiene el **frontend**; los datos viven en una API independiente (ver [Backend](#backend)).

## Qué incluye

| Módulo | Ruta | Para qué sirve |
|---|---|---|
| Panel de Control | `/panel` | Resumen del inventario, alertas de reabastecimiento y tickets activos |
| Tickets de servicio | `/tickets` | Recepción de equipos, seguimiento por estado, asignación de técnico, piezas y costos |
| Ventas directas | `/ventas` | Ventas de mostrador con carrito de uno o varios productos |
| Catálogo y Refacciones | `/catalogo` | Productos, precios y existencias |
| Movimientos | `/movimientos` | Entradas y salidas manuales de inventario |
| Clientes | `/clientes` | Registro y consulta de clientes |
| Historial de operaciones | `/historial` | Tickets y ventas en una sola lista, de solo lectura |
| Usuarios y Roles | `/usuarios` | Alta, edición, desactivación y baja de usuarios |
| Bitácora de auditoría | `/bitacora` | Registro de las acciones sensibles del sistema |

### Roles

El menú y las rutas se ajustan al rol de quien inicia sesión. El backend valida los permisos de forma independiente.

| Rol | Puede |
|---|---|
| **Administrador** | Todo, incluida la gestión de usuarios, productos y la bitácora |
| **Ventas/Caja** | Clientes, tickets, ventas directas e historial |
| **Técnicos** | Consultar clientes, atender tickets y agregar o quitar piezas |
| **Bodega** | Consultar el catálogo y registrar movimientos de inventario |

## Tecnologías

- [Next.js](https://nextjs.org) 16 (App Router, Cache Components y `proxy.ts`) y React 19
- TypeScript
- [HeroUI](https://www.heroui.com) 2 y Tailwind CSS 4
- [lucide-react](https://lucide.dev) para los iconos

## Requisitos

- Node.js 20.9 o superior
- npm

## Puesta en marcha

```bash
npm install
```

Crea un archivo `.env.local` en la raíz:

```bash
ARRETECH_API_URL=https://arretech-backend.onrender.com
```

Si no defines la variable, la aplicación usa esa misma dirección. Cámbiala si ejecutas el backend en otro lugar.

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) e inicia sesión con una cuenta registrada en el backend. Las cuentas de prueba las proporciona el equipo.

### Scripts

| Comando | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Sirve la compilación de producción |
| `npm run lint` | Revisión con ESLint |

## Cómo está organizado

```
app/            Rutas y páginas (login y panel con sesión)
features/       Un módulo por carpeta: componentes, servicios, tipos y utilidades
components/     Interfaz compartida (layout y componentes de UI reutilizables)
lib/            Conexión con la API, sesión y permisos, formato y exportación a CSV
config/         Navegación del menú
proxy.ts        Protección de rutas según la sesión y el rol
```

Cada módulo de `features/` sigue la misma estructura: `components/` para la interfaz, `services/` para hablar con el backend (lecturas y acciones del servidor), además de `types.ts` y `utils.ts`.

La sesión se guarda en cookies `httpOnly`. El navegador nunca llama directamente a la API: todas las peticiones salen desde el servidor de Next.js.

## Backend

La aplicación consume una API REST propia, publicada en [arretech-backend.onrender.com](https://arretech-backend.onrender.com/docs), con su documentación interactiva en `/docs`. La primera petición puede tardar unos segundos si el servicio estaba inactivo.

## Licencia y créditos

Este es un proyecto **privado**. Todos los derechos están reservados; consulta [LICENSE](LICENSE).

La licencia del proyecto **no cubre** el contenido de terceros:

- **Fotografía de la pantalla de inicio de sesión** (`features/auth/assets/tecnico-reparacion.jpg`): ["hombre reparando teléfono inteligente Android"](https://unsplash.com/es/fotos/hombre-reparando-telefono-inteligente-android-K7OUs6y_cm8), de [Clint Bustrillos](https://unsplash.com/es/@clintbustrillos) en [Unsplash](https://unsplash.com). Se usa bajo la [Licencia Unsplash](https://unsplash.com/es/licencia), que permite usarla gratis, también con fines comerciales, pero no vender copias sin modificar ni usarla para crear un servicio similar a Unsplash.
- **Tipografía Geist**, mediante `next/font`, y las demás dependencias de `package.json`, con sus propias licencias.
