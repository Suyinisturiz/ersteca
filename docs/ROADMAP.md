# Roadmap de Ajustes y Mejoras — ERSTECA

> Lista viva y priorizada de tareas. Marcar con `[x]` al completarlas y agregar nuevas solicitudes del negocio en la fase correspondiente.

## Fase 0 — Base Operativa y Continuidad Multi-PC
- [x] Clonar repositorio Git limpiamente (`https://github.com/Suyinisturiz/ersteca.git`).
- [x] Crear `AGENTS.md` con reglas permanentes del proyecto.
- [x] Crear documentación de contexto vivo (`docs/ESTADO_PROYECTO.md`, `docs/ROADMAP.md`, `docs/DECISIONES.md`).
- [x] Crear skill de inicio y cierre de sesión (`.agents/skills/sesion-trabajo/SKILL.md`).
- [x] Añadir `.nvmrc` alineado con Node 20 de GitHub Actions.
- [x] Subir estructura inicial de contexto a GitHub.
- [x] Abrir `D:\backend\ersteca` como workspace principal en Antigravity (y eliminar el ZIP anterior `ersteca-main` cuando se desee).

## Fase 1 — Identidad, Correcciones Técnicas y SEO (Alto Impacto / Bajo Riesgo)
- [x] **Prominencia de marca e intro corporativa:** Aumentar tamaño del logo (`Navbar`, `Footer`, `RoleSolutions`), añadir `BrandIntro` breve (~1.25 s) y brillo de energía enmascarado en el logo.
- [x] **Isotipo vectorial oficial y razón social completa:** Vectorizar isotipo fiel al dossier (`isotipo-light.svg`, `isotipo-dark.svg`), actualizar `favicon.svg` y mostrar `ENERGY RED SOLUCIONES, TECNOLOGÍA Y ELECTRICIDAD, C.A.` en toda la landing.
- [x] **Datos corporativos del dossier y privacidad:** Actualizar correo a `energyredsoluciones@gmail.com`, agregar ambos teléfonos (`+58 414-4346225` / `+58 424-4743541`) e ignorar `docs/*.pdf` en `.gitignore`.
- [x] **Favicon en GitHub Pages:** Cambiar `href="/favicon.svg"` por `href="./favicon.svg"` en `index.html`.
- [ ] **SEO, Open Graph y JSON-LD:** Agregar `og:title`, `og:description`, `og:image`, `og:url`, Twitter Cards, canonical y datos estructurados `Organization`/`LocalBusiness` en `index.html`.
- [ ] **Smooth scroll sin conflictos:** Integrar navegación por anclas (`#contacto`, `#soluciones`, etc.) con `lenis.scrollTo()` y evitar conflicto con CSS `scroll-smooth`.
- [ ] **Precisión móvil en `InteractiveEcosystem`:** Fijar proporción `aspect-[15/8]` en el contenedor del plano SVG y los botones hotspot para evitar desalineación en pantallas pequeñas.
- [ ] **Limpieza de URL de TikTok en `src/data/content.ts`:** Limpiar parámetros de tracking sobrantes de la URL de TikTok.

## Fase 2 — Conversión, Accesibilidad y Calidad de Código
- [ ] **Formulario de contacto más confiable (`ContactSection.tsx`):** Evaluar envío directo silencioso (Web3Forms / Formspree / webhook) como respaldo a WhatsApp + botón de "Copiar resumen" + asociar `htmlFor`/`id` en todos los inputs.
- [ ] **Accesibilidad de navegación (`Navbar.tsx`):** Añadir `aria-expanded`, cierre de menú móvil con tecla `Escape` e indicador visual de sección activa.
- [ ] **Optimización de activos:** Revisar pesos de `logo-light.png` / `logo-dark.png` (agregar `width`/`height` o migrar a WebP/SVG optimizado).
- [ ] **CI/CD preventivo:** Ampliar `.github/workflows/deploy.yml` (o crear `ci.yml`) para validar `npm run build` en `pull_request` antes de mergear a `main`.
- [ ] **Calidad local:** Evaluar agregar ESLint + Prettier con configuración ligera para TypeScript/React.

## Fase 3 — Mejoras Comerciales y Evolución B2B (Por Definir)
- [x] Sección de **Equipamiento & Suministro Industrial** (`EquipmentShowcase.tsx`) con galería fotográfica editorial de División I y División II.
- [x] Sección de **Dirección General & Filosofía Corporativa** (`LeadershipPhilosophy.tsx`) con retrato ejecutivo del CEO, Misión, Visión y 4 Valores Corporativos.
- [ ] Agregar nombre propio del CEO en `src/data/content.ts` cuando el cliente lo confirme.
- [ ] Sección de **Casos de Éxito / Proyectos Ejecutados** (fotografías reales de instalaciones, racks, UPS, fibra).
- [ ] Franja de **Marcas / Partners Tecnológicos** con los que trabaja ERSTECA.
- [ ] Sección de **Preguntas Frecuentes (FAQ)** enfocada a gerentes de planta y TI.
- [ ] **Analítica web ligera** (ej. Cloudflare Web Analytics o GA4) y medición de clics en botones de WhatsApp.
- [ ] *(Espacio reservado para ajustes específicos solicitados por el usuario).*
