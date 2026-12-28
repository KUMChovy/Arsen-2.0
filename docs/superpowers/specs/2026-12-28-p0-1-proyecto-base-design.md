# P0-1: Proyecto base

## Intención

Dejar Arsen 2.0 como un monorepo pnpm instalable y verificable desde Windows/PowerShell. `apps/mobile` arranca como app Expo Android con TypeScript y development build; `apps/admin` arranca como página React web; `packages/core` es TypeScript sin dependencias de UI/plataforma, se importa desde ambas apps y tiene una prueba unitaria.

## Alcance

- Workspace pnpm con versiones exactas, lockfile y versión de Node/pnpm documentadas y fijadas.
- TypeScript estricto, ESLint con reglas recomendadas de typescript-eslint y Vitest para pruebas del paquete `core` (sin lint con información de tipos).
- Scripts desde la raíz: `dev`, `test`, `typecheck`, `lint` y `build`; `dev` inicia mobile y habrá un comando explícito para admin.
- App móvil Android mínima, configurada con `com.arsen.app`, más `expo-dev-client` para compilación local de desarrollo.
- Página React/Vite mínima que importa un valor exportado por `core`.
- `.gitignore` para dependencias, salidas de build, nativos generados, secretos locales y artefactos locales de Amplify.
- Actualizar `ARCHITECTURE.md` y `README.md`; completar los comandos en `AGENTS.md`.
- Usar el patrón actual de Amplify Gen 3 en la documentación. El repositorio no inicializa Amplify, no inicia sesión y no crea recursos.

## Fuera de alcance

- Funcionalidad de entrenamiento, navegación, persistencia o diseño de producto.
- Crear o desplegar recursos AWS, ejecutar `aws amplifygen3`, iniciar sesión o instalar Docker.
- Crear `PROJECT_OVERVIEW.md` o documentos `PRODUCT.md`; corresponden a P0-2.
- Generar y versionar proyectos nativos Android. Expo los generará al correr la compilación local.

## Decisiones

- Monorepo coordinado por `pnpm-workspace.yaml`; las dependencias externas se fijan con versión exacta y el paquete local se importa con `workspace:`.
- Vitest prueba la lógica portable en `packages/core`; ESLint/type-aware `typescript-eslint` valida el código TypeScript del workspace.
- `pnpm dev` abre Expo/Metro para Android; `pnpm dev:admin` abre Vite para admin.
- El applicationId Android es `com.arsen.app` (confirmado por la persona usuaria).
- Fijar Node.js `24.24.0` (LTS) y pnpm `12.31.0` (versión publicada vigente al preparar este diseño).
- `pnpm build` corre builds portables de todos los paquetes: TypeScript de `core`, Vite para admin y `expo export --platform android` para el bundle móvil. La compilación nativa/instalación en emulador queda en `pnpm mobile:android` y requiere Android SDK.
- AWS Amplify Gen 3 no documenta una carpeta de fuente `amplify/` como Gen 2. Su configuración es `amplify.jsonc` en la raíz; cuando se agregue el backend local, las migraciones SQL van en `migrations/`, y `.secrets/` junto con `amplify.local.json` son locales/ignorados. P0-1 solo documenta esta estructura, sin ejecutar `local init` ni crearla.
- La pantalla móvil y la página web son placeholders funcionales y accesibles, sin estilo de producto. El sistema visual se decide en UI-1.

## Restricciones

- Comandos compatibles con Windows y PowerShell.
- Sin dependencias pagadas, sin secretos en el repositorio y sin cloud en P0-1.
- Mantener `packages/core` libre de imports de React, Expo, SQLite y Amplify.
- No marcar P0-1 como completado; la persona usuaria marca `[x]` después de validar en teléfono/emulador y navegador.

## Verificación esperada

Desde una instalación limpia: `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`; luego iniciar admin con `pnpm dev:admin`. Para móvil: con Android Studio/SDK y un emulador o teléfono disponible, `pnpm mobile:android` compila/instala el development build y `pnpm dev` inicia Metro.
