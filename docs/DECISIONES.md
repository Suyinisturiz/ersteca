# Registro de Decisiones (ADR) — ERSTECA

> Documenta brevemente el **por qué** de las decisiones técnicas, de diseño y operativas para evitar contradicciones entre sesiones o computadores.

---

## ADR-001: Contenido centralizado sin CMS
- **Fecha:** 2026-12-08 (documentado 2026-12-10)
- **Estado:** Aceptada
- **Decisión:** Mantener todos los textos, teléfonos, correo, enlaces sociales, servicios, nodos del ecosistema y metodología en `src/data/content.ts`.
- **Motivo:** Sitio corporativo B2B estático desplegado en GitHub Pages; evita costos de backend/CMS y facilita actualizaciones rápidas y tipadas con TypeScript.

## ADR-002: `base: './'` en Vite para GitHub Pages en subruta
- **Fecha:** 2026-12-08 (documentado 2026-12-10)
- **Estado:** Aceptada
- **Decisión:** Configurar `base: './'` en `vite.config.ts` y referenciar recursos de `public/` con rutas relativas (`./...` o `${import.meta.env.BASE_URL}...`).
- **Motivo:** El sitio se publica en `https://suyinisturiz.github.io/ersteca/` (subruta, no raíz de dominio). Las rutas absolutas `/...` rompen recursos en producción.

## ADR-003: Identidad visual corporativa 60-30-10
- **Fecha:** 2026-12-08 (documentado 2026-12-10)
- **Estado:** Aceptada
- **Decisión:** Mantener la paleta `anthracite` + `slatebg` (60%), `petrol` (30%) y `signal` (10% para CTA y energía crítica), junto con `Space Grotesk`, `Inter` y `JetBrains Mono`.
- **Motivo:** Proyectar precisión industrial, confianza ejecutiva B2B y coherencia directa con los logotipos oficiales de ERSTECA.

## ADR-004: Contexto en la nube como código (Opción A)
- **Fecha:** 2026-12-10
- **Estado:** Aceptada
- **Decisión:** Almacenar el contexto de trabajo para Antigravity dentro del mismo repositorio GitHub mediante `AGENTS.md`, `docs/` (`ESTADO_PROYECTO.md`, `ROADMAP.md`, `DECISIONES.md`) y `.agents/skills/sesion-trabajo/SKILL.md`.
- **Motivo:** Permite retomar el trabajo desde cualquier computador con un simple `git pull`, sin servicios externos adicionales y con historial auditable.
- **Restricción crítica:** Mientras el repositorio sea público, **nunca** almacenar credenciales, API keys, precios internos ni datos privados de clientes en estos archivos.
