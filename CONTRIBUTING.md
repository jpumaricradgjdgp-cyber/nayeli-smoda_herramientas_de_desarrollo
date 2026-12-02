# Cómo contribuir a Nayeli's moda

Estas reglas mantienen el historial limpio y hacen que cada cambio sea revisable.

## 1. Ramas

1. Actualiza `develop` y crea tu rama desde ella:
   ```bash
   git switch develop
   git pull
   git switch -c feature/<área>
   ```
2. Usa los prefijos acordados: `feature/`, `fix/`, `docs`, `review/`, `release/`, `hotfix/`.
3. **Nunca** abras un PR de una funcionalidad hacia `main`. La rama base es `develop`.
4. Configura tu identidad antes del primer commit, con el correo verificado en tu GitHub:
   ```bash
   git config user.name "Tu Nombre"
   git config user.email "tu-correo-de-github"
   ```

## 2. Mensajes de commit (Conventional Commits)

Formato: `tipo(alcance): descripción en presente`

| Tipo | Cuándo usarlo | Ejemplo |
| --- | --- | --- |
| `feat` | Nueva funcionalidad | `feat(ui): agrega filtro por talla en el catálogo` |
| `fix` | Corrección de un error | `fix(backend): devuelve 404 si el producto no existe` |
| `docs` | Solo documentación | `docs: explica el orden de las migraciones` |
| `test` | Pruebas nuevas o corregidas | `test(backend): cubre la cancelación de pedidos` |
| `refactor` | Cambio interno sin cambiar el comportamiento | `refactor(backend): extrae la validación de variantes` |
| `ci` | Workflows de GitHub Actions | `ci: construye la imagen Docker en cada PR` |
| `chore` | Mantenimiento (dependencias, configuración) | `chore: actualiza Angular a 20.1` |

Alcances usados: `ui`, `backend`, `db`, `testing`, `git`. Un commit debe hacer **una sola cosa**.

## 3. Pull requests y revisión de código

1. Sube tu rama y abre el PR hacia `develop` completando la plantilla.
2. Asigna como revisor a **otro integrante**. Nadie fusiona su propio PR.
3. El revisor usa *Review changes*:
   - **Comment** para preguntas.
   - **Request changes** si hay que corregir algo. Las correcciones se hacen en la misma rama
     o en una rama `review/<tema>`.
   - **Approve** cuando el cambio está listo.
4. Solo se fusiona con **1 aprobación** y las pruebas de GitHub Actions en verde.
5. Al fusionar, borra la rama con *Delete branch*.

## 4. Conflictos de fusión

Si GitHub indica conflictos, resuélvelos en tu rama:

```bash
git switch feature/<área>
git fetch origin
git merge origin/develop          # aparecen los archivos en conflicto
# edita cada archivo, elimina los marcadores <<<<<<< ======= >>>>>>>
git add <archivos>
git commit                        # el mensaje de merge queda en el historial
git push
```

## 5. Protección de ramas (configuración del repositorio)

En GitHub: **Settings → Branches → Add branch protection rule** para `main` y `develop`:

- Require a pull request before merging → Require approvals: **1**.
- Require status checks to pass → Backend Java 21, Imagen Docker del backend, Frontend Angular.
- Do not allow bypassing the above settings.

## 6. Entregas

1. `git switch -c release/<versión> develop` y ajusta documentación y versión.
2. PR de `release/<versión>` hacia `main`; al fusionar, crea la etiqueta:
   `git tag -a v<versión> -m "..." && git push origin v<versión>`.
3. Devuelve `main` a `develop` (back-merge) y borra la rama de release.
