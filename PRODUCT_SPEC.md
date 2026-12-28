# PRODUCT_SPEC.md

Funcionalidades y progreso de Arsen 2.0. 

## Cómo usar este archivo

- Se trabaja de arriba hacia abajo. El orden ya respeta las dependencias.
- `Requiere:` indica lo que debe estar `[x]` además de lo anterior en la misma fase.
- Solo el humano marca `[x]`, después de probar.
- Los IDs no cambian ni se reutilizan aunque cambie el orden.

## Fase 0: Definición

- [x] **P0-1 Proyecto base.** Monorepo con `apps/mobile`, `apps/admin`, `packages/core` y la carpeta de la nube; TypeScript estricto, lint y pruebas funcionando. Completa los comandos en `AGENTS.md` y `README.md`.
- [x] **P0-2 Documentos base.** Revisar `AGENTS.md`, `README.md`, `PRODUCT_SPEC.md` y `ARCHITECTURE.md`; crear `PROJECT_OVERVIEW.md` y el `PRODUCT.md` de cada app. `DESIGN.md` nace en UI-1 y `DATA_MODEL.md` en DB-1.

## Fase 1: Interfaz (con datos falsos)

- [ ] **UI-1 Sistema de diseño.** Tema oscuro (morado y verde ácido) y componentes: botón, tarjeta, hoja inferior, campo numérico, confirmación, deshacer, vacío, carga y error.
- [ ] **UI-2 Navegación.** Pestañas Entreno, Rutina, Historial y Progreso; Ajustes y Cuenta en el encabezado.
- [ ] **UI-3 Prototipo de entreno.** Entreno, registro de serie, descanso y resumen se recorren completos.
- [ ] **UI-4 Prototipo de rutina.** Rutinas, días, selector y editor de ejercicio.
- [ ] **UI-5 Prototipo de consulta y ajustes.** Historial, detalle, progreso, ajustes, acceso y cuenta.

## Fase 2: Base de datos y nube

- [ ] **DB-1 Modelo de datos y esquema local.** Primero escribir `DATA_MODEL.md` (entidades, relaciones, reglas) a partir de este archivo. Tablas mínimas: `exercise`, `routine`, `routine_day`, `routine_exercise`, `session`, `session_exercise`, `set_log`, `muscle_target`, `body_measurement`, `deload_cycle`, `settings`, `session_health`. Todas con `id` UUIDv7, `created_at`, `updated_at`, `deleted_at`.
- [ ] **DB-2 Migraciones.** Actualizar la app conserva los datos.
- [ ] **DB-3 Catálogo inicial.** Se carga una sola vez, con IDs estables e imágenes WebP ligeras. Solo contenido e imágenes con licencia que permita usarlos.
- [ ] **DB-0 Decisión y cuenta de nube** (manual, lo hace el humano). Elegir proveedor y plan compatibles con el presupuesto de $0; activar MFA y alertas de presupuesto antes de crear recursos. No se inicia ningún servicio de pago.
- [ ] **DB-4 Modelo de nube.** `profile`, `backup`, `catalog_exercise`, `admin_audit`, con sus políticas de acceso. Actualizar `DATA_MODEL.md`. Requiere: DB-0.
- [ ] **DB-5 Prueba técnica del proveedor elegido.** Desde Expo en un teléfono: registrarse, iniciar sesión, guardar y leer un respaldo; otra cuenta no puede leerlo. Si algo falla, se busca primero la solución dentro del proveedor elegido y se consulta antes de cambiar de servicio.
- [ ] **DB-6 Importador de JSON externo** (opcional). Importa un archivo que entrega el humano y muestra lo que no pudo emparejar. Requiere: DB-3 y un archivo de ejemplo.

## Fase 3: Preferencias, catálogo y rutinas

- [ ] **E1 Preferencias.** Unidad y discos; se preguntan en el primer arranque.
- [ ] **A1 Catálogo.** Una sola lista; buscar y filtrar por músculo y equipo; favoritos y recientes.
- [ ] **A2 Ejercicio propio.** Crear y editar con formulario corto, alias y notas; opciones avanzadas plegadas.
- [ ] **A3 Imagen de ejercicio.** Usar incluida o subir una; se comprime y tiene miniatura.
- [ ] **A4 Rutinas.** Crear, activar, renombrar, duplicar y borrar; partir de una plantilla. Solo una activa.
- [ ] **A5 Asistente de rutina.** Crear rutina guiada por nombre, días y ejercicios; se puede terminar y ajustar después.
- [ ] **A6 Días.** Crear, editar, duplicar y reordenar; con día fijo de la semana o en rotación.
- [ ] **A7 Ejercicios del día.** Definir series, reps, RIR, descanso y calentamiento; reordenar, mover de día; superseries y circuitos.
- [ ] **A8 Compartir rutina.** Exportar e importar por archivo o QR. Compartir por enlace queda pendiente hasta la fase 7.

## Fase 4: Entrenamiento

- [ ] **B1 Entreno de hoy.** Muestra el día que toca y explica por qué.
- [ ] **B2 Cambiar entreno.** Un selector de rutina y día; avisa si ya hay series registradas.
- [ ] **B3 Registrar serie.** Peso, reps y RIR precargados; confirmar con un toque; repetir la última.
- [ ] **B4 Editar series.** Editar, borrar y deshacer; agregar drop sets.
- [ ] **B5 Calentamiento.** Calcula los pesos de calentamiento según el peso de trabajo y el protocolo. Requiere: E1.
- [ ] **B6 Última sesión.** Compara serie contra serie con la vez anterior.
- [ ] **B7 Ajustar sesión.** Omitir, restaurar, reordenar, agregar y sustituir (con sugerencias del mismo músculo) sin cambiar la rutina.
- [ ] **B8 Notas.** Nota de sesión, de ejercicio y nota fija (por ejemplo, ajuste de máquina); ver indicaciones.
- [ ] **B9 Finalizar.** Resumen con series, volumen, récords y comparación; una sesión sin terminar se puede retomar. El cálculo de récords vive en `packages/core` y D3 lo reutiliza.
- [ ] **B10 Actualizar rutina.** Al cargar un día toma los valores de la última sesión completada; avisa qué cambió y permite revertir.
- [ ] **B11 Subir peso.** Si las 2 últimas sesiones cumplen series, reps máximas y RIR objetivo con el mismo peso, propone el peso exacto según los discos. Requiere: E1.
- [ ] **B12 Semana de descarga.** Sugiere con motivo, permite programar, activar u omitir; reduce series y peso.
- [ ] **B13 Calculadora de discos.** Desde el campo de peso, muestra qué poner según barra y discos disponibles. Requiere: E1.
- [ ] **B14 Temporizador de descanso.** Inicia al registrar la serie; vibra y notifica al terminar, incluso con la pantalla apagada.

## Fase 5: Historial y progreso

- [ ] **C1 Historial.** Calendario y lista con filtros en una sola sección.
- [ ] **C2 Detalle de sesión.** Ver y editar con el mismo editor de series del entreno.
- [ ] **C3 Sesión manual.** Registrar un entreno en una fecha pasada desde el calendario.
- [ ] **C4 Acciones de historial.** Duplicar, mover y borrar, con confirmación o deshacer.
- [ ] **D1 Resumen de progreso.** 4, 8, 12 semanas o todo; pocas métricas, cada una explicada.
- [ ] **D2 Detalle por ejercicio.** Gráfica de 1RM estimada y volumen, con semanas de descarga marcadas.
- [ ] **D3 Récords.** Lista de récords y aviso al momento de lograr uno.
- [ ] **D4 Exportar progreso.** CSV o JSON desde un solo diálogo, eligiendo dónde guardar.
- [ ] **D5 Series semanales por músculo.** Definir el objetivo y comparar las series hechas por músculo y semana.

## Fase 6: Datos

- [ ] **E2 Respaldo local.** Exportar, fusionar o reemplazar, con vista previa.
- [ ] **E3 Borrar registros.** Todos, por rutina o por fechas; exporta una copia antes. Requiere: E2.

## Fase 7: Cuenta y respaldo

- [ ] **F1 Invitado.** Usar todo sin cuenta y crearla después sin perder datos.
- [ ] **F2 Acceso.** Registro, inicio y cierre de sesión con correo o Google; recuperar contraseña. Requiere: DB-5.
- [ ] **F3 Respaldo manual.** Sube un respaldo comprimido a la base de datos; restaurar muestra vista previa y pide confirmación. Requiere: E2.
- [ ] **F4 Respaldo automático.** En segundo plano cuando hay cambios y red; avisa si lleva mucho sin respaldar.
- [ ] **F5 Versiones y conflictos.** Conserva 5 respaldos; si otro dispositivo subió uno distinto, pregunta.

## Fase 8: Admin web

- [ ] **G1 Catálogo global.** Dashboard con resumen del catálogo y CRUD del catálogo global: crear y editar borradores, gestionar imágenes, publicar y archivar; carga por lotes y vista previa móvil. La app recibe los cambios sin alterar rutinas ni historial.
- [ ] **G2 Cuentas.** El dashboard resume cuentas y respaldos; el admin permite ver usuarios y respaldos y eliminar cuentas. Cada usuario puede borrar la suya desde la app.
- [ ] **G3 Auditoría.** El dashboard resume la auditoría y ofrece el registro de toda acción destructiva. El registro en `admin_audit` se escribe desde G1 y G2.

## Fase 9: Extras y v2

- [ ] **H1 Health Connect.** Permiso opcional; pulso y calorías por sesión. Sin permiso todo sigue funcionando.
- [ ] **H2 Notificaciones.** Sesión pendiente y respaldo, activables por separado. Requiere: F4.
- [ ] **H3 Guía inicial.** Un recorrido corto, omitible, y buenos estados vacíos.
- [ ] **D6 Peso corporal y medidas (v2).** Registrar por fecha y ver su evolución en gráficas.
- [ ] **H4 Widget (v2).** Muestra el entreno de hoy y lo abre con un toque.
