# Nayeli's moda

[![Pruebas](https://github.com/jpumaricradgjdgp-cyber/nayeli-smoda_herramientas_de_desarrollo/actions/workflows/pruebas.yml/badge.svg?branch=main)](https://github.com/jpumaricradgjdgp-cyber/nayeli-smoda_herramientas_de_desarrollo/actions/workflows/pruebas.yml)

Tienda en línea de moda femenina desarrollada en el curso **Herramientas de Desarrollo** (UTP).
El proyecto aplica Git y GitHub para trabajar en equipo: Git Flow, una rama por integrante,
Conventional Commits, pull requests revisados por otro integrante y pruebas automáticas en cada PR.

**Sitio publicado:** https://nayelismoda.shop

## Entrega académica

- [Reglas de contribución: ramas, commits y revisión](CONTRIBUTING.md)
- [Modelo de datos](backend/db/MODELO_DATOS.md) y [creación de la base](backend/db/README.md)
- [Informe del Avance 2 y matriz del equipo](docs/INFORME_AVANCE_2.md)
- [Índice de evidencias](docs/EVIDENCIAS.md)
- [Ejercicio controlado de conflictos](docs/CONFLICTOS.md)
- [Preparación del lanzamiento](docs/LANZAMIENTO.md)
- [Guion de exposición](docs/GUION_EXPOSICION.md)

## Funcionalidades

- Catálogo por categorías con filtros, detalle de producto y variantes de talla y color.
- Carrito, checkout y pago por coordinar con evidencia de pago.
- Registro, inicio de sesión con correo o Google (JWT) y recuperación de contraseña.
- Favoritos con alertas de rebaja, perfil del cliente y probador virtual.
- Recomendación de talla según medidas.
- Panel de administración: productos, pedidos, pagos, correo, reportes de ventas y módulos de ML
  (predicción y simulador de demanda, entrenamiento automático de tallas).

## Tecnologías

| Capa | Tecnología |
| --- | --- |
| Frontend | Angular 20, TypeScript, Tailwind CSS v4 |
| Backend | Java 21, Spring Boot 3.4, Spring Security + JWT, Spring Data JPA |
| Base de datos | PostgreSQL en Supabase (esquema privado `monarca`) |
| Pruebas | JUnit 5 + Mockito + MockMvc (103 pruebas) y compilación de Angular |
| CI | GitHub Actions: pruebas, imagen Docker y build del frontend |
| Despliegue | Docker en Railway (backend) y Vercel (frontend) |

## Estructura del repositorio

```
├── backend/                 API REST con Spring Boot
│   ├── src/main/java/...    controller, service, repository, model, dto, security, exception
│   ├── src/test/java/...    pruebas unitarias
│   ├── db/                  esquema, migraciones, diagnóstico y modelo de datos
│   ├── Dockerfile           imagen multi-etapa sin privilegios
│   └── .env.example         variables de entorno (sin valores reales)
├── frontend/                aplicación Angular
│   ├── src/app/core/        servicios de API, sesión, carrito y favoritos
│   ├── src/app/features/    una carpeta por página (catálogo, carrito, admin, ...)
│   ├── public/img/          imágenes del sitio
│   └── vercel.json          despliegue y proxy de /api
├── .github/                 workflow de CI y plantilla de pull request
├── CONTRIBUTING.md          reglas de ramas, commits y revisión
└── docs/                    informes y evidencias del curso
```

## Puesta en marcha local

Requisitos: Java 21, Node.js 22 y una base PostgreSQL con el esquema `monarca`.

### 1. Base de datos

Ejecuta en el SQL Editor de Supabase los scripts de `backend/db` en el orden que indica
[backend/db/README.md](backend/db/README.md). El backend usa `ddl-auto=validate` y no crea tablas.

### 2. Backend

```bash
cd backend
cp .env.example .env      # completa DB_URL, DB_USERNAME, DB_PASSWORD y JWT_SECRET
./mvnw spring-boot:run
```

En VS Code también puedes usar la configuración **Backend Monarca** de *Run and Debug*, que carga
`backend/.env`. El archivo `.env` está en `.gitignore`: nunca lo subas al repositorio.
La API queda en `http://localhost:8080/api`; `GET /api/health` sirve para comprobarla.

### 3. Frontend

```bash
cd frontend
npm ci
npm start
```

Abre `http://localhost:4200`. El proxy de desarrollo envía `/api` al backend local.

## Pruebas

```bash
cd backend && ./mvnw verify "-Dtest=!BackendApplicationTests" -Dsurefire.failIfNoSpecifiedTests=false
cd frontend && npm run build
```

`BackendApplicationTests` levanta la aplicación completa y requiere la base real; el resto usa
mocks. GitHub Actions ejecuta lo mismo en cada pull request y además construye la imagen Docker.

## Despliegue

| Parte | Dónde | Cómo |
| --- | --- | --- |
| Frontend | Vercel — https://nayelismoda.shop | `frontend/vercel.json` sirve Angular y reenvía `/api` al backend |
| Backend | Railway | Imagen construida con `backend/Dockerfile`; variables de entorno en Railway |
| Base de datos | Supabase | Esquema privado `monarca`, sin exposición en la API pública |

## Flujo de trabajo con Git

Usamos **Git Flow**. Las reglas completas están en [CONTRIBUTING.md](CONTRIBUTING.md).

| Rama | Propósito |
| --- | --- |
| `main` | Versión estable publicada. Solo recibe `release/*` y `hotfix/*`. Cada entrega lleva una etiqueta (`v3.0`, `v4.0`). |
| `develop` | Integración del trabajo del equipo. Base de toda rama nueva. |
| `feature/<área>` | Una funcionalidad. Sale de `develop` y vuelve por PR revisado. |
| `fix/<tema>` | Corrección durante el desarrollo. |
| `docs` | Documentación del proyecto. |
| `review/<tema>` | Cambios pedidos en una revisión de código. |
| `release/<versión>` | Preparación de una entrega; se fusiona en `main` y vuelve a `develop`. |
| `hotfix/<tema>` | Corrección urgente desde `main`; vuelve a `main` y a `develop`. |

## Equipo

| Integrante | Actividad | Rama |
| --- | --- | --- |
| Luz Daniela Grandez Cayo | Interfaz de usuario y estilos | `feature/ui` |
| Josue Daniel Gonzales Pumaricra | Lógica de negocio en el backend y coordinación | `feature/backend` |
| Ian Arturo Callirgos Huamán | Conexión y modelo de la base de datos | `feature/database` |
| Diego Alexander Chavez Villegas | Pruebas unitarias, CI y validación | `feature/testing` |
| Jordy Jacobo Espinoza Molina | Documentación | `docs` |
| Todos | Revisión cruzada de código | `review/*` |

## Poda de ramas

Una rama se elimina solo cuando ya está integrada:

```bash
git fetch --prune origin
git merge-base --is-ancestor origin/<rama> origin/develop && echo integrada
git push origin --delete <rama>
git branch -d <rama>
```

Se conservan `main` y `develop`; las ramas `release/*` y `hotfix/*` se borran al cerrarse.
