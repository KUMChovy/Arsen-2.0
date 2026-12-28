# P0-1 Proyecto base — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:executing-plans` to implement this plan task-by-task.

**Goal:** Establecer el monorepo pnpm con apps mínimas Expo Android y React web, `packages/core`, y validaciones ejecutables desde la raíz.

**Architecture:** pnpm coordina `apps/mobile`, `apps/admin` y `packages/core`. Las apps importan `core` por dependencia `workspace:` y consumen su TypeScript fuente; Vitest verifica un ejemplo puro. Amplify Gen 3 queda documentado como configuración de raíz para una tarea futura, sin inicialización.

**Tech Stack:** Node.js 24.24.0; pnpm 12.31.0; TypeScript estricto; Expo SDK 58 y `expo-dev-client`; React + Vite; ESLint + typescript-eslint; Vitest.

**Spec:** `docs/superpowers/specs/2026-12-28-p0-1-proyecto-base-design.md`, `PRODUCT_SPEC.md` P0-1.

## Global Constraints

- UI en español es-MX; código y nombres en inglés.
- Android `applicationId`: `com.arsen.app`.
- Dependencias externas con versiones exactas; sin dependencias de pago.
- `packages/core` sin imports de UI o plataforma.
- El entrenamiento es local-first; P0-1 no implementa ninguna funcionalidad de producto.
- No iniciar sesión, inicializar ni desplegar Amplify, ni crear recursos cloud.
- Compatible con PowerShell en Windows.
- No crear rama, worktree, commit, push, merge ni PR.
- No ejecutar P0-2 ni marcar IDs en `PRODUCT_SPEC.md`.

## Review Focus

- Si `core` no se enlaza desde el workspace, ambas apps deben fallar durante build/typecheck: cubierto por imports reales y builds de admin y Expo.
- Si una dependencia no se puede instalar limpiamente con las versiones fijadas: cubierto por `pnpm install --frozen-lockfile` tras regenerar lockfile, además de una instalación limpia al cierre.
- Si `applicationId` se pierde o cambia, la configuración Android debe seguir declarando `com.arsen.app`: inspección de app config y build/export; compilación nativa se reporta aparte si falta SDK.
- TypeScript de una app o core puede quedar fuera de la comprobación: cubierto por `pnpm typecheck` recursivo.
- Secretos o carpetas generadas de Expo/Amplify pueden entrar en Git: cubierto por patrones explícitos en `.gitignore` y revisión del status.

---

## Files and responsibilities

- `package.json`, `pnpm-workspace.yaml`, `pnpm-lock.yaml`, `.node-version`: toolchain, scripts raíz y resolución repetible.
- `tsconfig.base.json`, `eslint.config.mjs`: strict TypeScript y lint único del workspace.
- `.gitignore`: secretos y outputs locales/generados.
- `packages/core/*`: API TypeScript portable y prueba Vitest de ejemplo.
- `apps/mobile/*`: app Expo Android mínima, development client, import de core y config con applicationId.
- `apps/admin/*`: app Vite/React mínima que importa core.
- `AGENTS.md`, `README.md`, `ARCHITECTURE.md`: comandos reales y decisiones/estructura de nube vigentes.

### Task 1: Workspace, toolchain y validaciones de raíz

**Files:** `package.json`, `pnpm-workspace.yaml`, `.node-version`, `tsconfig.base.json`, `eslint.config.mjs`, `.gitignore`, `pnpm-lock.yaml`.

- [x] Crear workspace para `apps/*` y `packages/*`; fijar `packageManager` a `pnpm@12.31.0`, runtime Node `24.24.0` y `saveExact`.
- [x] Declarar scripts raíz `dev`, `dev:admin`, `test`, `typecheck`, `lint`, `build` y `mobile:android`. `dev` ejecuta Metro para mobile; `build` ejecuta builds portables recursivos.
- [x] Configurar `strict: true` común y ESLint flat config con reglas recomendadas de typescript-eslint; el type-aware check lo cubre TypeScript, no ESLint.
- [x] Ignorar `node_modules`, `dist`, `coverage`, `.expo`, Android/iOS nativos generados, `.env*` salvo ejemplos, y artefactos locales/secrets de Amplify (`.secrets/`, `amplify.local.json`, `.amplify/`).
- [x] Instalar con pnpm y generar el lockfile exacto; resolver prompts de build scripts solo para dependencias que lo requieran.
- [x] Verificar que `pnpm --version` selecciona 12.31.0 y que scripts de raíz se listan/ejecutan con sus paquetes cuando estén creados.

### Task 2: Core portable y test de ejemplo

**Files:** `packages/core/package.json`, `packages/core/tsconfig.json`, `packages/core/src/index.ts`, `packages/core/src/index.test.ts`.

- [x] Escribir primero un test Vitest para `add(a: number, b: number): number`, con `add(2, 3) === 5`.
- [x] Correr test y comprobar fallo esperado por export ausente.
- [x] Implementar y exportar `add` sin dependencias.
- [x] Ejecutar test, typecheck y build de core; comprobar que pasa.

### Task 3: Apps mínimas que importan core

**Files:** `apps/mobile/package.json`, `app.json`, `tsconfig.json`, `App.tsx`; `apps/admin/package.json`, `index.html`, `tsconfig.json`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx`.

- [x] Crear app Expo Android TypeScript con `expo-dev-client`, `applicationId` `com.arsen.app` y pantalla accesible mínima que importe y muestre el resultado `add(2, 3)` desde `core`.
- [x] Crear Vite + React + TypeScript con página mínima que importe y muestre el resultado de la misma función de `core`.
- [x] Usar dependencias internas con `workspace:*` y ajustar TypeScript/bundler para importar TS fuente del paquete compartido.
- [x] Ejecutar `pnpm typecheck`, `pnpm lint` y `pnpm build`; verificar el output web y export Android.
- [x] Confirmar disponibilidad de SDK/`adb`; no están instalados, por lo que no se ejecutó compilación/instalación Android nativa.

### Task 4: Documentación y verificación final

**Files:** `README.md`, `AGENTS.md`, `ARCHITECTURE.md`.

- [x] Documentar setup y versiones en Windows/PowerShell y comandos exactos de instalar, dev, test, typecheck, lint, build, dev admin y build/instalación Android.
- [x] Reemplazar en `ARCHITECTURE.md` el supuesto directorio `amplify/` por el patrón documentado de Gen 3: `amplify.jsonc` en raíz y `migrations/` al configurar backend local; ignorar `.secrets/` y `amplify.local.json`. Explicar que P0-1 no inicializa Amplify.
- [x] Ejecutar `pnpm install --frozen-lockfile --force`, `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`; verificar admin por HTTP, ya que el navegador automatizado no estuvo disponible.
- [x] Revisar status y `.gitignore`; no editar el progreso de P0-1 ni empezar P0-2.

## Execution notes

- Ejecutar en el workspace actual autorizado; no crear rama/worktree ni commits.
- La reinstalación final desde el lockfile (`pnpm install --frozen-lockfile --force`) pasó con pnpm 12.31.0; `test` 1/1, `typecheck`, `lint` y `build` pasaron. Expo exportó el bundle Android; el servidor Metro respondió HTTP 200. El servidor Vite y el módulo React también respondieron HTTP 200, pero la herramienta de navegador no estuvo disponible para inspección visual.
- El runtime disponible para la verificación fue Node.js 26.7.0; el repo recomienda/fija Node.js 24.24.0. No se encontró Android SDK ni `adb`, así que no se verificó un development build instalado en emulador/teléfono.
- Informe final: cambios, comandos y resultados exactos, estado del build Android en hardware/emulador, verificaciones pendientes y propuesta de que la persona marque P0-1 `[x]` después de probar en teléfono/emulador y navegador.
