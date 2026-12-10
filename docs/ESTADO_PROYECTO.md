# Estado del Proyecto — ERSTECA

> **Memoria viva del proyecto.** Actualizar al cierre de cada sesión de trabajo antes de hacer `git push` para mantener continuidad exacta entre computadores.

## Resumen Actual
- **Última actualización:** 2026-12-10
- **Rama activa:** `main`
- **Estado del build:** ✅ Verificado (`npm ci` 0 vulnerabilidades + `tsc -b && vite build` exitoso en 3.94 s)
- **URL en producción:** https://suyinisturiz.github.io/ersteca/
- **Último hito completado:** Clonación limpia del repositorio Git y creación de la arquitectura de contexto en la nube (Opción A: `AGENTS.md`, `docs/` y skill `sesion-trabajo`).

## Trabajo en Progreso (WIP)
- Ningún cambio a medias en la interfaz.
- Pendiente definir y priorizar con el usuario la primera tanda de ajustes y mejoras sobre la landing page (ver `docs/ROADMAP.md`).

## Próximos Pasos Inmediatos
1. Abrir la carpeta clonada `D:\backend\ersteca` como workspace principal en Antigravity (en lugar del ZIP anterior `ersteca-main`).
2. Revisar y ajustar prioridades en `docs/ROADMAP.md` junto con los requerimientos adicionales del usuario.
3. Crear la primera rama de mejoras (ej. `fix/base-tecnica-y-seo`) y ejecutar los ajustes técnicos de alta prioridad.

## Bloqueos o Pendientes por Confirmar
- Confirmar si el correo `contacto@ersteca.com` en `src/data/content.ts` ya está operativo o requiere cambio.
- Confirmar si se desea un servicio de respaldo para envío de formularios (ej. Web3Forms / Formspree) además de WhatsApp y `mailto:`.

## Bitácora Reciente de Sesiones
### 2026-12-10 — Configuración de continuidad multi-PC y auditoría inicial
- **Realizado:**
  - Auditoría completa del código fuente, configuración de Vite/Tailwind y workflow de GitHub Pages.
  - Clonación limpia del repositorio desde GitHub en `D:\backend\ersteca`.
  - Creación de `AGENTS.md`, `docs/ESTADO_PROYECTO.md`, `docs/ROADMAP.md`, `docs/DECISIONES.md`, `.nvmrc` y el skill `.agents/skills/sesion-trabajo/SKILL.md`.
- **Siguiente paso:** Seleccionar y ejecutar las mejoras priorizadas en ramas controladas.
