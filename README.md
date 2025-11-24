# Reading List

Una aplicación ligera para mantener una lista de lecturas, construida con Vite, React y TypeScript. Esta documentación describe el propósito del proyecto, cómo ejecutarlo localmente, la estructura del repositorio y cómo contribuir.

---

**Estado:** Producción lista para desarrollo rápido
**Stack:** `Vite` · `React` · `TypeScript`

**Tabla de contenidos**

- [Visión general](#visión-general)
- [Características](#características)
- [Requisitos](#requisitos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Desarrollo](#desarrollo)
- [Pruebas](#pruebas)
- [Contribuir](#contribuir)
- [Licencia y contacto](#licencia-y-contacto)

---

## Visión general

`Reading List` es una pequeña SPA que permite gestionar una lista de libros para leer. Está diseñada como ejemplo práctico para demostrar patterns de React con TypeScript, hooks personalizados, separación de servicios y componentes reutilizables.

Objetivos principales:

- Interfaz sencilla, accesible y responsive.
- Almacenamiento local para persistencia básica.
- Código modular, bien tipado y testeable.

## Características

- Listado de libros con imágenes y metadatos.
- Filtrado por criterios configurables.
- Guardado y carga desde `localStorage`.
- Tests unitarios para componentes clave.

## Estructura del proyecto

Resumen de los archivos y carpetas más relevantes:

- `package.json` : scripts y dependencias.
- `vite.config.ts` : configuración de Vite.
- `tsconfig.json` / `tsconfig.app.json` : configuración de TypeScript.
- `public/` : activos estáticos públicos.
- `src/` : código fuente principal.
  - `main.tsx` : punto de entrada de la app.
  - `App.tsx` : componente raíz.
  - `index.css` : estilos globales.
  - `components/` : componentes React reutilizables.
    - `ReadingList.tsx` : componente principal de la lista.
    - `ReadingList.test.tsx` : tests asociados.
    - `BookImg.tsx` : componente para imágenes de libro.
  - `hooks/` : hooks personalizados (`useBooksData.ts`).
  - `interfaces/` : tipos y definiciones (`BookE.ts`, `ReadingListParams.ts`).
  - `services/` : lógica separada (filtrado, almacenamiento, eliminación).
- `books.json` : ejemplo de datos de libros.
- `README.md` : esta documentación.
- `TODO.md` : notas y tareas pendientes del proyecto.

## Desarrollo y convención de código

- Sigue la tipificación estricta de TypeScript para componentes y servicios.
- Hooks y servicios deben ser unit-testables y puros cuando sea posible.
- Separación de responsabilidades: UI en `components/`, lógica en `services/`, estados y efectos en `hooks/`.

Buenas prácticas sugeridas:

- Usa nombres descriptivos para props y funciones.
- Mantén componentes pequeños y enfocados.
- Añade tests para cualquier comportamiento no trivial.

## Pruebas

Hay tests de ejemplo en `src/components/ReadingList.test.tsx`. Ejecuta:

```bash
pnpm test
```

Si necesitas integrar `Vitest` o `Jest`, configura el script `test` en `package.json` según la herramienta elegida.

## Contribuir

Si quieres contribuir:

1. Abre un issue para discutir cambios grandes.
2. Crea una rama con un nombre descriptivo (por ejemplo `feat/filtrado-avanzado`).
3. Añade tests que cubran el comportamiento nuevo o modificado.
4. Envía un Pull Request con una descripción clara.

## Esquema de funcionamiento

### Diagrama (Mermaid)

```mermaid
flowchart LR
  B[books.json / API] --> S[getFiltredBooks]
  S --> H[hooks/useBooksData]
  H --> C[components/ReadingList]
  C --> BI[components/BookImg]
  C --> SV[services/saveInLocalStorage/onStorage/removeToList]
  C --> LS[localStorage]
  U[Usuario] --> C
```

> Nota: Si la plataforma que usas no renderiza Mermaid, a continuación hay un esquema en texto.

Diagrama (fallback ASCII):

- books.json / API
  -> services/getFiltredBooks
  -> hooks/useBooksData
  -> components/ReadingList
  -> components/BookImg
  -> services/saveInLocalStorage / onStorage / removeToList
  -> localStorage
  Usuario <-> components/ReadingList

### Flujo de datos y responsabilidades

- Carga inicial: `books.json` (o una API) proporciona los datos brutos.
- Filtrado/normalización: `services/getFiltredBooks.ts` prepara y filtra datos según parámetros.
- Estado y sincronización: `hooks/useBooksData.ts` orquesta la obtención de datos, el estado local del componente y escucha cambios de almacenamiento (`onStorage`).
- UI: `components/ReadingList.tsx` consume el hook y renderiza la lista; delega la renderización de imágenes a `components/BookImg.tsx`.
- Persistencia: `services/saveInLocalStorage.ts` y `services/removeToList.ts` gestionan guardar y eliminar elementos en `localStorage`.
- Interacciones del usuario: al marcar/elevar/eliminar un libro, el componente llama a los servicios correspondientes; el hook actualiza el estado y la UI se re-renderiza.

### Casos de uso típicos

- Visualizar lista: el hook carga y expone la lista filtrada; el componente renderiza.
- Filtrar: el componente envía parámetros al servicio de filtrado y actualiza vista.
- Añadir/eliminar: acciones invocan servicios de persistencia; el hook refleja los cambios.
- Sincronización entre pestañas: `onStorage` escucha cambios en `localStorage` y actualiza el estado.

### Archivos clave y su propósito

- `src/services/getFiltredBooks.ts` — Lógica de filtrado y transformación de datos.
- `src/hooks/useBooksData.ts` — Orquesta carga, estado y sincronización con `localStorage`.
- `src/services/saveInLocalStorage.ts` — Guardar lista/elementos en `localStorage`.
- `src/services/removeToList.ts` — Eliminar elementos y actualización de estado.
- `src/components/ReadingList.tsx` — Presentación principal y handlers de usuario.
- `src/components/BookImg.tsx` — Renderizado de imágenes de libro y accesibilidad.

Este esquema describe el flujo general; si quieres, genero un diagrama PNG/SVG y lo incluyo en `public/` con una captura en el README.
