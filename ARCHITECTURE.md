# ARCHITECTURE.md

Cómo se construye Arsen 2.0 y cómo se conectan sus partes. Las entidades viven en `DATA_MODEL.md` (se crea en DB-1).

## 1. Vista general

```mermaid
flowchart LR
  subgraph Telefono
    UI[apps/mobile: pantallas] --> UC[Casos de uso]
    UC --> CORE[packages/core]
    UC --> REPO[Repositorios]
    REPO --> DB[(SQLite)]
  end
  ADMIN[apps/admin] --> CORE
  UC -. cuenta, respaldo, catálogo .-> API[Proveedor de nube por definir]
  ADMIN -. catálogo, cuentas, respaldos, auditoría .-> API
  API --> PG[(Base de datos con RLS)]
```

SQLite es la fuente de verdad del entrenamiento. La app completa funciona sin red y sin cuenta.

## 2. Estructura

```
apps/
  mobile/            Expo, Android
    src/
      app/           rutas y navegación (solo composición)
      features/      workout, routine, catalog, history, progress, settings, account
      ui/            sistema de diseño y tema
      data/          SQLite, migraciones, repositorios, seed
      platform/      notificaciones, archivos, imágenes, Health Connect
      cloud/         integración del proveedor elegido, respaldo, catálogo remoto
  admin/             React web
packages/
  core/              cálculos, validación, tipos y formatos de intercambio
docs/superpowers/    diseños y planes
```

Las carpetas, configuración y formato de migraciones de nube se definen cuando DB-0/DB-1 seleccionen un proveedor compatible con el presupuesto de $0. P0-1 no inicia sesión ni crea recursos de nube.

## 3. Reglas de dependencia

- `packages/core` no importa React, Expo, SQLite ni detalles del proveedor de nube. Recibe datos y devuelve datos; la fecha actual entra como parámetro.
- Las pantallas no ejecutan SQL ni llaman a la nube. Usan casos de uso de su `feature`.
- Solo `data/` conoce SQLite. Las vistas no llaman directamente a la nube; los casos de uso y adaptadores de cada app encapsulan las API del proveedor seleccionado.
- Una `feature` no importa archivos internos de otra. Lo compartido sube a `ui/`, `data/` o `core`.
- Las apps no se importan entre sí.

En la fase 1 las pantallas reciben datos falsos con los mismos tipos de `core` que usarán después, para cambiar la fuente sin rehacer la interfaz.

## 4. Flujos

**Registrar una serie:** la pantalla valida con `core`, el repositorio escribe en SQLite en una transacción, la interfaz se actualiza y empieza el descanso. Nada espera a la red.

**Entreno en curso:** se persiste en SQLite desde la primera acción. Cerrar la app no pierde nada. El temporizador guarda la hora de fin, no un contador en memoria.

**Historial:** cada sesión guarda una copia de los nombres y objetivos que necesita para mostrarse. Se relaciona por ID. Renombrar o borrar una rutina no la cambia.

**Respaldo:** instantánea consistente, formato versionado, compresión y subida. Restaurar valida el formato y la versión, muestra vista previa, guarda una copia local y aplica todo en una transacción. Las preferencias propias del dispositivo se excluyen.

**Catálogo:** el admin publica y la app descarga los cambios cuando hay red. Se aplican por ID estable. Archivar oculta un ejercicio, nunca lo borra del historial. Los ejercicios propios y favoritos del usuario no se tocan.

**Archivos externos** (respaldo, rutina compartida, importación): se validan en `core` antes de tocar la base, con límite de tamaño y versión de formato.

## 5. Seguridad

- La autorización se hace cumplir en la nube con RLS, no ocultando botones.
- El rol de administrador se asigna fuera de la app y se comprueba en el servidor.
- Las acciones destructivas del admin quedan en `admin_audit`.
- La app no incluye secretos. La sesión se guarda en almacenamiento seguro del dispositivo.
- Los registros de errores no incluyen datos de entrenamiento, salud ni credenciales.

## 6. Pruebas

| Capa | Qué se prueba |
| --- | --- |
| `core` | Cálculos, validación y formatos, con pruebas unitarias |
| `data` | Repositorios y migraciones desde versiones anteriores |
| Nube | Políticas de acceso con dos cuentas |
| Interfaz | Flujos críticos y verificación en teléfono |

## 7. Plataforma

Health Connect y el widget necesitan código nativo, así que se usa una compilación de desarrollo de Expo y no solo Expo Go. P0-1 agrega `expo-dev-client`; `pnpm mobile:android` compila e instala el development build con Expo CLI y Android SDK local. `pnpm build` exporta el bundle Android sin necesitar el toolchain nativo.

## 8. Decisiones pendientes

Cada una se resuelve en su tarea, con aprobación, y se anota aquí. No agregar dependencias antes.

| Decisión | Tarea |
| --- | --- |
| Navegación, componentes base y gestos | UI-1, UI-2 |
| Acceso a SQLite y herramienta de migraciones | DB-1, DB-2 |
| Librería de validación para reglas de producto | E1 (evaluar junto con la primera regla concreta; P0-1 no incorpora una dependencia de validación) |
| Monorepo y validaciones de base | P0-1: pnpm workspaces, TypeScript estricto, ESLint + typescript-eslint, Vitest; Node.js 24.24.0 y pnpm 12.31.0 |
| ApplicationId Android | P0-1: `com.arsen.app` |
| Build raíz vs. build nativo | P0-1: `build` hace builds portables de core/admin y export Android; `mobile:android` compila e instala el binario con SDK local |
| Proveedor y plan de nube | DB-0/DB-1: elegir una opción dentro del presupuesto de $0 y definir configuración/migraciones según documentación vigente |
| Dónde viven las imágenes publicadas por el admin sin S3 | DB-4 |
| Si las imágenes subidas por el usuario entran en el respaldo y su tamaño máximo | A3, F3 |
| Límites del proveedor/plan elegido frente a 5 respaldos por usuario | DB-5 |
| Gráficas | D1 |
