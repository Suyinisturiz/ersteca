---
name: sesion-trabajo
description: >-
  Gestiona el inicio y el cierre controlado de sesiones de trabajo multi-PC para
  el proyecto ERSTECA. Activar cuando el usuario pida iniciar sesión, retomar el
  proyecto, revisar el estado actual, cerrar sesión, guardar contexto en la nube
  o hacer handoff antes de cambiar de computador.
---

# Skill: Gestión de Sesión Multi-PC (ERSTECA)

Este procedimiento garantiza continuidad exacta y segura al trabajar en el proyecto ERSTECA desde distintos computadores usando GitHub como fuente de verdad.

---

## Flujo A: Inicio de Sesión ("inicia sesión", "retomemos", "en qué quedamos")

1. **Verificar estado de Git y sincronizar con la nube:**
   - Ejecutar `git status`, `git branch -a` y `git fetch --all --prune`.
   - Comprobar si la rama actual está detrás de `origin` (`git status -sb`).
   - Si no hay cambios locales sin guardar y la rama está detrás, ejecutar `git pull --ff-only`. Si hay cambios locales o divergencia, avisar al usuario antes de tocar nada.

2. **Cargar la memoria viva del proyecto:**
   - Leer `docs/ESTADO_PROYECTO.md`.
   - Leer `docs/ROADMAP.md`.
   - Si la tarea involucra cambios de arquitectura, diseño o despliegue, consultar también `docs/DECISIONES.md`.

3. **Presentar resumen ejecutivo al usuario:**
   - Rama activa y estado de sincronización con GitHub.
   - Último hito completado y cualquier trabajo en progreso (WIP) o bloqueo abierto.
   - Siguientes 2-3 tareas recomendadas del `ROADMAP.md`.
   - Si el usuario va a iniciar una mejora nueva y está en `main`, proponer crear una rama dedicada (`feat/...`, `fix/...`, `chore/...`) antes de editar código.

---

## Flujo B: Cierre de Sesión ("cierra sesión", "guarda contexto", "handoff")

1. **Validar integridad del proyecto (obligatorio si se tocó código o config):**
   - Ejecutar `npm run build` para verificar compilación TypeScript (`tsc -b`) y bundle de Vite (`dist/`).
   - Si el build falla, corregirlo antes de cerrar o documentar explícitamente el fallo en `docs/ESTADO_PROYECTO.md` dentro de una rama de trabajo (nunca subir un build roto a `main`).

2. **Revisión de seguridad (Repositorio Público):**
   - Ejecutar `git status` y `git diff --stat`.
   - Confirmar que no existan archivos `.env`, credenciales, API keys, tokens ni información privada de clientes en los archivos modificados o nuevos.

3. **Actualizar la memoria viva en `docs/`:**
   - **`docs/ESTADO_PROYECTO.md`:**
     - Actualizar fecha, rama activa, estado del último build y último hito completado.
     - Detallar claramente cualquier trabajo a medias en **Trabajo en Progreso (WIP)** y los **Próximos Pasos Inmediatos** para que otro computador pueda retomar en 1 minuto.
     - Agregar una entrada breve en la **Bitácora Reciente de Sesiones** (mantener las últimas 5-10 sesiones para evitar que el archivo crezca sin control).
   - **`docs/ROADMAP.md`:** Marcar como `[x]` lo completado y agregar nuevas tareas detectadas durante la sesión.
   - **`docs/DECISIONES.md`:** Agregar un nuevo `ADR-XXX` únicamente si se tomó una decisión técnica, visual o de negocio importante.

4. **Commit y sincronización con la nube:**
   - Revisar `git status` y `git diff --stat` tras actualizar `docs/`.
   - Proponer o ejecutar el commit con un mensaje claro y descriptivo (usar prefijo `wip:` si el cambio queda a medias en una rama de trabajo).
   - Ejecutar `git push` de la rama activa a `origin` y confirmar que el working tree quede limpio (`nothing to commit, working tree clean`).
   - Confirmar al usuario en qué rama quedó guardado el avance para retomarlo desde otro PC.
