# 📈 Análisis Fundamental — Curso Interactivo

Webapp educativa gratuita para aprender análisis fundamental de acciones desde cero, con herramienta interactiva para analizar empresas.

## 🌐 Demo en vivo

**https://facubelini.github.io/analisis-fundamental/**

## ✨ Características

- 📚 **Curso de 12 módulos**: De contabilidad básica hasta DCF y análisis cualitativo
- 🔧 **Herramienta de análisis**: Calculá todos los ratios financieros clave con semáforo de color
- 💹 **Calculadora DCF interactiva**: Estimá el valor intrínseco con sliders y gráfico de proyección
- 📖 **Glosario de +40 términos** en español con búsqueda
- 📊 **Datos de ejemplo precargados** para empezar sin ingresar nada (TechCo S.A.)
- 💾 **Progreso guardado** en localStorage (sin backend, sin registro)
- 📱 **100% responsive** — funciona en móvil, tablet y desktop
- 🖨️ **Exportar análisis** a PDF / imprimir

## 📚 Módulos del Curso

| # | Módulo | Dificultad |
|---|--------|------------|
| 1 | ¿Qué es el Análisis Fundamental? | Principiante |
| 2 | Contabilidad Básica para Inversores | Principiante |
| 3 | El Estado de Resultados | Principiante |
| 4 | El Balance General | Principiante |
| 5 | El Estado de Flujo de Efectivo | Intermedio |
| 6 | Ratios de Valoración (P/E, P/B, EV/EBITDA, PEG) | Intermedio |
| 7 | Ratios de Rentabilidad (ROE, ROA, ROIC) | Intermedio |
| 8 | Ratios de Endeudamiento y Liquidez | Intermedio |
| 9 | Valoración: DCF y Comparables | Avanzado |
| 10 | Análisis Cualitativo (Moat, Gerencia) | Avanzado |
| 11 | Análisis Macro y Sectorial (Porter) | Avanzado |
| 12 | Cómo Armar una Tesis de Inversión | Avanzado |

## 🛠️ Stack Técnico

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router 6** (HashRouter — compatible con GitHub Pages)
- **Recharts** (gráficos DCF)

## 💻 Instalación local

```bash
git clone https://github.com/facubelini/analisis-fundamental.git
cd analisis-fundamental
npm install
npm run dev
```

Abre en `http://localhost:5173/analisis-fundamental/`

## 📦 Build para producción

```bash
npm run build
# Genera la carpeta dist/ lista para deploy estático
```

## 🚀 Deploy (GitHub Pages)

El deploy es automático via GitHub Actions en cada push a `main`. Configurado en `.github/workflows/deploy.yml` usando `peaceiris/actions-gh-pages`.

## ⚠️ Aviso Legal

Este proyecto tiene **exclusivamente fines educativos**. No constituye asesoramiento financiero ni recomendación de inversión. El usuario debe formar su propio criterio y/o consultar a un profesional antes de tomar decisiones de inversión.

## 📄 Licencia

MIT

---
*Desarrollado con React + Vite + Tailwind CSS. Desplegado en GitHub Pages.*
