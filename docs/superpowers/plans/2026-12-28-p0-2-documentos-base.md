# P0-2 Documentos base Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Completar P0-2 con una descripción general concisa, contexto de producto para ambas apps y documentación de proyecto coherente.

**Architecture:** `PROJECT_OVERVIEW.md` conserva el contexto común del proyecto. Cada `apps/*/PRODUCT.md` registra solo la verdad durable propia de esa app con el esquema de Impeccable. Los documentos de entrada y arquitectura enlazan a esas fuentes canónicas en vez de duplicar sus detalles.

**Tech Stack:** Markdown, documentación existente del repositorio, Impeccable 4.x para `PRODUCT.md`.

**Spec:** `docs/superpowers/specs/2026-12-28-p0-2-documentos-base-design.md`

## Global Constraints

- Trabajar únicamente en P0-2 y no escribir código de app.
- UI y documentos de producto en español (es-MX).
- Crear `apps/mobile/PRODUCT.md` con `## Platform` igual a `android`, y `apps/admin/PRODUCT.md` con `## Platform` igual a `web`.
- No crear `DESIGN.md` ni `DATA_MODEL.md`; no marcar P0-2 como completado.
- Mantener proveedor y plan de nube pendientes, con costo máximo de $0.
- No ejecutar `impeccable login`, ni añadir dependencias o servicios.
- Pedir autorización antes de crear worktree o commit, según `AGENTS.md`.

## Review Focus

- Una app o documento atribuye a la nube proveedor/plan cuando sigue pendiente.
- `PROJECT_OVERVIEW.md` repite el listado de tareas o vuelve a copiar detalles canónicos de otros documentos.
- El PRODUCT de mobile omite funcionamiento local primero, snapshot del historial, flujo de gimnasio o accesibilidad requerida.
- El PRODUCT de admin omite rol único, alcance de gestión, confirmación destructiva o auditoría.
- El índice de documentos de README deja fuera archivos creados en P0-2 o se contradice con `PRODUCT_SPEC.md`.

---

### Task 1: Capturar el contexto canónico del proyecto y de las apps

**Files:**
- Create: `PROJECT_OVERVIEW.md`
- Create: `apps/mobile/PRODUCT.md`
- Create: `apps/admin/PRODUCT.md`

**Interfaces:**
- Consumes: decisiones aprobadas en el diseño y los documentos existentes del proyecto.
- Produces: overview común enlazable y un `PRODUCT.md` por app con el marcador `<!-- impeccable:product-schema 1 -->` y encabezados esperados.

- [x] **Step 1: Intentar Impeccable init para `apps/mobile/PRODUCT.md`**. Si el motor no está disponible y la red bloquea su instalación, aplicar el esquema documentado manualmente y registrar la limitación. Registrar la plataforma `android` y solo hechos confirmados.
- [x] **Step 2: Preparar `apps/admin/PRODUCT.md` por separado**. Si el motor de init no pudo instalarse en Step 1, aplicar el mismo esquema documentado manualmente. Registrar plataforma `web`, dueño como único administrador y hechos confirmados.
- [x] **Step 3: Redactar `PROJECT_OVERVIEW.md`** con objetivo, usuarios y funcionamiento general, enlazando a PRODUCT.md para detalles de cada app y evitando copiar la lista de tareas.
- [x] **Step 4: Revisar los tres archivos** contra el esquema de Impeccable, las fuentes del repo y la restricción de no crear DESIGN.md/DATA_MODEL.md.

### Task 2: Unificar referencias y decisiones de arquitectura

**Files:**
- Modify: `AGENTS.md`
- Modify: `README.md`
- Modify: `ARCHITECTURE.md`
- Inspect: `PRODUCT_SPEC.md`

**Interfaces:**
- Consumes: decisiones canónicas de P0-2 documentadas en Task 1 y decisión aprobada de mantener backend/plan pendientes.
- Produces: documentación de entrada y arquitectura coherente con los documentos base.

- [x] **Step 1: Actualizar `AGENTS.md`** para no fijar proveedor ni plan de nube, manteniendo la restricción de presupuesto de $0 y las instrucciones de revisar documentación vigente cuando toque elegir o integrar el backend.
- [x] **Step 2: Actualizar `README.md` y `ARCHITECTURE.md`** para que la selección de backend quede pendiente y el índice de README enlace `PROJECT_OVERVIEW.md` y los dos PRODUCT.md.
- [x] **Step 3: Revisar `PRODUCT_SPEC.md`**; modificarlo solo si hace falta para que su descripción de P0-2 y su estado concuerden con los archivos creados. El estado lo mantiene el humano.

### Task 3: Verificar coherencia y alcance

**Files:**
- Inspect: `AGENTS.md`, `README.md`, `PRODUCT_SPEC.md`, `ARCHITECTURE.md`, `PROJECT_OVERVIEW.md`, `apps/mobile/PRODUCT.md`, `apps/admin/PRODUCT.md`

**Interfaces:**
- Consumes: documentos actualizados en Tasks 1–2.
- Produces: lista de verificación de P0-2 y evidencia para el reporte final.

- [x] **Step 1: Comprobar marcadores, plataformas, links y prohibiciones** con búsquedas de texto y lectura de los archivos completos.
- [x] **Step 2: Comprobar que no se crearon `DESIGN.md`/`DATA_MODEL.md`, no hay código modificado y P0-2 sigue sin marcarse.**
- [x] **Step 3: Hacer una revisión completa del diff documental** y reportar cualquier limitación, especialmente si Impeccable init no pudo ejecutarse.

---
