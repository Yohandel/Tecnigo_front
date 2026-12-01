# TecniGO — Frontend

Aplicación web para la plataforma de servicios técnicos TecniGO. Está construida con React, TypeScript, Vite y Tailwind CSS, y consume la API ASP.NET Core del proyecto TecniGO.

## Requisitos

- Node.js 22.
- pnpm 10.34.3 (versiones declaradas en `.mise.toml`).
- Para ejecutar la API localmente: .NET 9 SDK, SQL Server y la configuración de base de datos requerida por el backend.

## Ejecutar en desarrollo

### 1. Iniciar la API

La API está en un repositorio/proyecto separado. Configura primero su conexión a base de datos y ejecuta:

```powershell
Set-Location 'D:\Projects\Projects\TecniGO\src\TecniGO.API'
dotnet run --launch-profile http
```

El perfil `http` inicia la API en `http://localhost:5020`, que es el destino predeterminado del proxy de desarrollo del frontend.

### 2. Iniciar el frontend

Desde la raíz de este repositorio:

```powershell
Copy-Item .env.example .env.local
pnpm install
pnpm dev
```

Vite sirve la aplicación en `http://localhost:8443`. Si el puerto está ocupado, el servidor no cambia automáticamente de puerto.

El archivo `.env.local` puede dejar `VITE_API_BASE_URL` vacío para usar el proxy local `/api`. Para apuntar el frontend a otra API, configura esa variable con una URL que incluya `/api`, por ejemplo:

```dotenv
VITE_API_BASE_URL=https://api.ejemplo.com/api
```

En despliegues con frontend y API en distintos orígenes, configura también CORS en el backend. Las variables `VITE_*` se incorporan al bundle del navegador: no pongas contraseñas, claves privadas ni otros secretos en ellas.

## Comandos

```bash
pnpm dev                 # Servidor local con recarga en caliente
pnpm build               # Compilación de producción
pnpm preview             # Vista local de la compilación
pnpm exec tsc --noEmit   # Comprobación de tipos
```

El proyecto no tiene actualmente un script de pruebas automatizadas.

## Arquitectura

```text
src/
├── app/
│   ├── providers/       # Providers globales y ErrorBoundary
│   └── router/          # Enrutamiento y protección por rol
├── components/          # Componentes compartidos
├── features/
│   ├── auth/            # Inicio de sesión, registro y contexto de sesión
│   ├── platform/        # Espacio de trabajo y mantenimientos compartidos
│   ├── requests/
│   ├── assignments/
│   ├── quotes/
│   ├── payments/
│   └── ratings/         # Servicios y tipos de cada módulo
├── services/            # Cliente HTTP común
├── utils/               # Utilidades
├── App.tsx              # Providers y router raíz
└── main.tsx             # Entrada de React
```

Los mantenimientos disponibles dependen del rol y de los permisos de la API. El espacio administrativo incluye usuarios, técnicos, categorías, servicios, solicitudes, asignaciones, cotizaciones, pagos y calificaciones.

SweetAlert2 confirma las acciones de eliminación o desactivación; React-Toastify muestra los resultados de las operaciones y los errores al cargar datos.

## Limitaciones conocidas

- **Sesión no persistente:** el JWT se mantiene en memoria mediante React Context. Al recargar o cerrar la pestaña se debe iniciar sesión nuevamente.
- **Direcciones y zonas:** la API expone `GET`, `POST`, `PUT` y `DELETE` en `/api/Direcciones`, y `GET /api/Zonas` para consultar zonas activas. Los clientes solo pueden consultar y administrar sus propias direcciones; los administradores pueden gestionarlas para clientes. No se pueden eliminar direcciones vinculadas a solicitudes; la API también valida que cada solicitud use una dirección de su cliente.
- **Relaciones:** los formularios muestran las entidades en selectores y envían sus IDs a la API; el backend sigue validando las relaciones y los permisos.
- **Alta de técnicos:** el registro seguro crea una cuenta con rol Cliente. Para crear una ficha técnica, un administrador debe cambiar primero el rol de una cuenta a Técnico y luego registrar la ficha en el módulo Técnicos.
- **Pagos:** el mantenimiento registra y consulta datos de pagos, pero no procesa transacciones ni se conecta con una pasarela de pago.
- **Baja de cuentas:** usuarios y técnicos se desactivan; no se eliminan físicamente desde la interfaz.
- **Inicio y contenido de demostración:** la pantalla Inicio funciona como acceso a los módulos. Algunos componentes y datos de demostración antiguos siguen en el código y no representan información en vivo de la API.
- **Configuración de producción:** el proxy de Vite solo se usa durante desarrollo. En producción hay que configurar `VITE_API_BASE_URL`, el acceso de red y CORS del backend.
- **Contrato del backend:** los cambios recientes de servicios y las rutas administrativas de técnicos requieren que la API desplegada incluya las versiones actualizadas de sus controladores.

## Seguridad y estado

El token se envía en el encabezado `Authorization: Bearer` para las operaciones protegidas. El frontend protege las vistas y oculta acciones según el rol, pero la autorización efectiva debe mantenerse en el backend.

La sesión global se administra con React Context. Los datos, formularios, estados de carga y errores de cada módulo se mantienen localmente en sus componentes; no se utiliza Redux ni Zustand.
