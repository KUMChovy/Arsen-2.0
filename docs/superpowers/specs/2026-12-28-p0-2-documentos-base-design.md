# P0-2 Documentos base — diseño

## Intención

Completar la documentación base de Arsen 2.0 en P0-2 y dejar una fuente clara para la descripción general y el contexto de producto propio de cada app.

## Alcance

- Crear `PROJECT_OVERVIEW.md` con objetivo del proyecto, usuarios y funcionamiento general. Mantenerlo a nivel de proyecto y enlazar documentos fuente cuando el detalle pertenezca a otra parte.
- Crear `apps/mobile/PRODUCT.md` y `apps/admin/PRODUCT.md` con el esquema de Impeccable `PRODUCT.md`, en español y con plataforma `android` y `web`, respectivamente.
- Revisar y corregir únicamente contradicciones o huecos de `AGENTS.md`, `README.md`, `PRODUCT_SPEC.md` y `ARCHITECTURE.md` relacionados con P0-2.
- No crear `DESIGN.md` ni `DATA_MODEL.md`; no escribir código de app; no marcar P0-2 como completado.

## Decisiones confirmadas

- Arsen es una bitácora Android de entrenamiento de fuerza, local primero y usable sin red ni cuenta.
- La app móvil está dirigida a atletas que entrenan fuerza. El dueño es el único administrador web.
- La app móvil prioriza registro rápido, integridad y legibilidad del historial, uso sin conexión, edición de rutinas sin alterar entrenos pasados y flujos compactos.
- Admin ofrece un dashboard que resume catálogo, cuentas, respaldos y auditoría, y CRUD del catálogo global. También permite consultar cuentas y respaldos y eliminar cuentas; las acciones destructivas se confirman y registran.
- Voz de interfaz: español (es-MX), textos cortos centrados en el entreno. Accesibilidad móvil incluye 360 dp, TalkBack, foco visible, objetivos táctiles cómodos y letra grande.
- Identidad oscura con morado y verde ácido queda como compromiso de marca. El sistema visual se definirá en UI-1.
- Para `AGENTS.md`, `README.md` y `ARCHITECTURE.md`, la decisión vigente será dejar proveedor y plan de nube sin fijar hasta las tareas correspondientes. Se conserva el límite de costo de $0 y se aclara qué queda pendiente en cada tarea.
- El camino de construcción indicado para el init de Impeccable es código primero.

## Restricciones

- Cada dato debe tener una única ubicación canónica; otros documentos enlazan en vez de copiar listas o detalles completos.
- Mantener encabezados y marcador de esquema que Impeccable espera en los `PRODUCT.md`.
- Ejecutar Impeccable para `apps/mobile` y `apps/admin` por separado si la instalación/launcher está disponible; no ejecutar login.
- No instalar otras dependencias ni servicios, ni cambiar el alcance de P0-2.

## No objetivos

- Definir sistema visual, componentes, tokens o pantallas.
- Definir entidades o esquema de base de datos.
- Elegir proveedor o plan de nube, ni resolver las implementaciones de fases futuras.
- Cambiar el estado `[ ]` de P0-2.

## Criterio de revisión

Los cuatro documentos revisados no se contradicen; cada hecho detallado tiene un archivo canónico; el overview presenta el propósito, usuarios y funcionamiento general sin repetir el índice de tareas; los dos productos distinguen con claridad móvil y admin. El reporte final indicará cualquier limitación del flujo de Impeccable y lo que no se pudo verificar.
