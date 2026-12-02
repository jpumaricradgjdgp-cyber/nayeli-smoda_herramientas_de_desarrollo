# Registro de versiones

El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y las versiones
corresponden a las entregas del curso, marcadas con etiquetas en `main`.

## [v4.0] — Proyecto Final

### Agregado
- Frontend en Angular 20 + Tailwind CSS v4 (PR #27): catálogo, carrito, checkout, favoritos,
  perfil, probador virtual, login con Google y panel de administración con módulos de ML.
- Backend ampliado (PR #25): favoritos con alertas, recomendación de tallas, pagos con evidencia,
  reportes de ventas, correo con Resend y Dockerfile para el despliegue.
- Esquema reproducible y 5 migraciones de la base de datos (PR #26).
- CI unificada: pruebas del backend, imagen Docker y build de Angular (PR #24).
- Guía de contribución con Conventional Commits y revisión cruzada (PR #23).
- Página Nosotros con los cinco integrantes del grupo y su rama asignada.

### Cambiado
- La marca pasa a ser Nayeli's moda y el repositorio a `nayeli-smoda_herramientas_de_desarrollo`.
- El frontend HTML/JS (`fronted/`) se reemplaza por `frontend/` (Angular); queda en la etiqueta v3.0.
- Todas las imágenes del sitio se sirven desde `frontend/public/img`.

### Corregido
- Los PR 18 a 21 se habían fusionado directo en `main`; se devolvieron a `develop` (back-merge).
- El manejador global de errores responde 400 y 404 con mensaje en lugar de HTTP 500.

### Eliminado
- `PEDIDOS.md` y `PRUEBAS.md`, que describían el frontend y servicios reemplazados.

## [v3.0] — Avance 3

- Refactorización de `ProductoService`, manejador global de errores y frontend con estados de carga.
- README principal y modelo de datos.
- Runner de CI fijado a Ubuntu 24.04.
- Poda de 17 ramas integradas.
