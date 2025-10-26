# Cristina Guzmán — Administración de Alumnos, Cursos e Inscripciones (Angular, sin standalone)

Este proyecto cumple la **Entrega Nº 2**: menú lateral, módulos de *Alumnos*, *Cursos* e *Inscripciones*,
rutas con **lazy loading**, **ABM completo** con **Angular Material Table** y servicios que exponen `Observable` con datos mockeados.

## Requisitos cubiertos
- ✅ Proyecto Angular con **NgModules** (sin standalone)
- ✅ Módulos: `alumnos/`, `cursos/`, `inscripciones/`
- ✅ Servicios con `BehaviorSubject` y Observables
- ✅ ABM (crear, editar, eliminar) en diálogos Material
- ✅ Router con lazy loading y layout con menú lateral
- ✅ Material Table + Paginator + Sort + Filtro
- ✅ Publicable en GitHub

## Cómo ejecutarlo
1. Instala dependencias
   ```bash
   npm install
   ```
2. Levanta en desarrollo
   ```bash
   npm start
   ```
3. Abre `http://localhost:4200`

> 

## Estructura
- `src/app/layout/` – Layout principal y `sidenav`
- `src/app/features/*` – Módulos y pantallas de cada entidad
- `src/app/shared/` – Material + Shared module y diálogo de confirmación
- `src/app/core/` – (reservado para interceptores/guards si los agregas)

