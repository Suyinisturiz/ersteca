---
description: Reglas permanentes, arquitectura y protocolo de continuidad multi-PC para el proyecto ERSTECA.
---

# AGENTS.md — ERSTECA Web Corporativa B2B

Este archivo define el contexto permanente y las reglas de trabajo que Antigravity debe seguir en cualquier computador al abrir este repositorio.

## 1. Identidad del Proyecto
- **Cliente / Marca:** ERSTECA (RIF `J-506738163`), firma de ingeniería e integración tecnológica en Valencia, Estado Carabobo, Venezuela.
- **Propósito:** Landing page corporativa B2B de infraestructura crítica llave en mano (Respaldo Eléctrico UPS Industrial, Conectividad/Fibra, Seguridad Electrónica con IA, Ingeniería Llave en Mano).
- **Repositorio:** `https://github.com/Suyinisturiz/ersteca`
- **Producción (GitHub Pages):** `https://suyinisturiz.github.io/ersteca/`

## 2. Stack Técnico y Estructura
- **Stack:** React 18 + TypeScript 5 + Vite 6 + Tailwind CSS 3 + Framer Motion + Lenis + Lucide React.
- **Node recomendado:** v20 (ver `.nvmrc`, alineado con `.github/workflows/deploy.yml`).
- **Estructura principal:**
  - `src/data/content.ts` — **Fuente única de verdad** para textos, datos de contacto, redes, servicios, ecosistema, metodología y roles.
  - `src/components/` — Secciones de la landing (`Navbar`, `Hero`, `SilentRisks`, `BentoServices`, `InteractiveEcosystem`, `TurnkeyTimeline`, `RoleSolutions`, `ContactSection`, `Footer`, `FloatingWhatsApp`).
  - `src/components/ui/` — Componentes reutilizables (`SectionHeader`, `SpotlightCard`, `SocialIcons`).
  - `public/` — Activos estáticos (`favicon.svg`, `images/logo-light.png`, `images/logo-dark.png`).
  - `docs/` — Memoria viva, roadmap y registro de decisiones del proyecto.
  - `.agents/skills/` — Procedimientos operativos reutilizables (incluye `sesion-trabajo`).

## 3. Reglas de Diseño, Contenido y Código
- **Paleta corporativa (Regla 60-30-10 en `tailwind.config.js`):**
  - Superficies principales: `anthracite` (`#22252A` / `#17191D`) y `slatebg` (`#F4F6F7`).
  - Acento técnico: `petrol` (`#2D6A68` / `#48A9A6`).
  - Acento de conversión (CTA) y alertas: `signal` (`#E04F26`).
- **Tipografías:** `Space Grotesk` (`font-display`), `Inter` (`font-sans`), `JetBrains Mono` (`font-mono`).
- **Idioma y tono:** Español profesional, ejecutivo y técnico B2B. No usar textos genéricos ni placeholder sin confirmar.
- **Contenido desacoplado:** Preferir editar textos/links en `src/data/content.ts` en lugar de escribir texto fijo dentro de componentes.
- **Rutas de activos (GitHub Pages):** El proyecto usa `base: './'` en `vite.config.ts` y se sirve en `/ersteca/`. Usar siempre rutas relativas (`./...` en HTML o `${import.meta.env.BASE_URL}...` en TSX) para archivos de `public/`. Nunca usar rutas absolutas `/images/...` o `/favicon.svg`.

## 4. Comandos Estándar
```bash
npm ci           # Instalación limpia según package-lock.json
npm run dev      # Servidor de desarrollo local
npm run build    # Verificación TypeScript (tsc -b) + build de producción (dist/)
npm run preview  # Vista previa local del build compilado
```

## 5. Control de Versiones y Seguridad
- **Rama `main` = Producción:** Cada `push` a `main` dispara `.github/workflows/deploy.yml` y publica automáticamente en GitHub Pages.
- **Flujo de trabajo controlado:**
  - Para mejoras, ajustes o trabajo en progreso, crear una rama dedicada (`feat/<nombre>`, `fix/<nombre>`, `chore/<nombre>`).
  - Antes de hacer merge a `main`, ejecutar obligatoriamente `npm run build` sin errores.
  - Si una sesión queda a medias, guardar el avance con un commit `wip: <resumen>` en la rama de trabajo y hacer `git push` para retomarlo en otro PC sin afectar producción.
- **Seguridad (Repositorio Público):** **NUNCA** guardar contraseñas, API keys, tokens, archivos `.env` reales, precios internos ni datos privados de clientes en el código ni en `docs/`.

## 6. Protocolo de Continuidad Multi-PC
- **Al iniciar una sesión** (o ante "inicia sesión" / "retomemos"): activar el skill `sesion-trabajo` (o leer `docs/ESTADO_PROYECTO.md` y `docs/ROADMAP.md`, y revisar `git status` / `git pull`).
- **Al finalizar una sesión** (o ante "cierra sesión"): activar el skill `sesion-trabajo` para verificar el build, actualizar `docs/ESTADO_PROYECTO.md` y `docs/ROADMAP.md`, registrar decisiones relevantes en `docs/DECISIONES.md` y preparar el commit/push.
