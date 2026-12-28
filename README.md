# Arsen 2.0

Registro de entrenamiento de fuerza para Android. Funciona sin conexión y sin cuenta; la nube complementa el uso local con cuentas, respaldos, catálogo global y auditoría administrativa. Incluye un panel web para el dueño.

**Estado:** en definición (fase 0). El avance está en [`PRODUCT_SPEC.md`](PRODUCT_SPEC.md).

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `apps/mobile` | App Android (Expo, TypeScript, SQLite) |
| `apps/admin` | Panel web (React) |
| `packages/core` | Cálculos y validación compartidos |

## Requisitos y configuración (Windows / PowerShell)

- Node.js `24.24.0` (archivo `.node-version`).
- pnpm `12.31.0` (`packageManager` en `package.json`).
- Para Android local: Android Studio, Android SDK y un emulador configurado o un teléfono conectado.

Instala Node.js 24.24.0 y pnpm 12.31.0. Si pnpm aún no está instalado, desde PowerShell:

```powershell
npm install --global pnpm@12.31.0
```

Desde la raíz del repositorio:

```powershell
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

## Desarrollo

```powershell
# Inicia Metro para Android (después de instalar una development build)
pnpm dev

# Compila e instala la development build en el emulador/dispositivo
pnpm mobile:android

# Inicia el panel web
pnpm dev:admin
```

`pnpm build` compila `packages/core`, construye el panel Vite y exporta el bundle JS Android de Expo. No compila ni instala el binario nativo; eso requiere Android Studio/SDK y `pnpm mobile:android`.

Abre la URL que imprime Vite para revisar admin. La app móvil usa el applicationId Android `com.arsen.app`.

## Nube

P0-1 no inicia sesión ni configura la nube. La decisión de proveedor, plan y configuración se mantiene en [ARCHITECTURE.md](ARCHITECTURE.md); su preparación y validación corresponden a DB-0/DB-1/DB-5.

## Documentos

| Archivo | Para qué |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Reglas para agentes de IA |
| [`PRODUCT_SPEC.md`](PRODUCT_SPEC.md) | Funcionalidades y progreso |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Cómo está construido |
| [`PROJECT_OVERVIEW.md`](PROJECT_OVERVIEW.md) | Objetivo, usuarios y funcionamiento general |
| [`apps/mobile/PRODUCT.md`](apps/mobile/PRODUCT.md) | Contexto de producto de la app Android |
| [`apps/admin/PRODUCT.md`](apps/admin/PRODUCT.md) | Contexto de producto del panel web |
| `DATA_MODEL.md` | Datos y relaciones (DB-1) |
