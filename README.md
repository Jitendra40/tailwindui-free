# Tailwind UI Components (`tailui.in`)

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883.svg)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.3-38bdf8.svg)

A clean, open-source library of **290+ Tailwind CSS v4 UI components**—ready to copy as **HTML**, **Vue 3 SFC**, or **React TSX**, or install directly via the **shadcn CLI** without cloning the repository.

**Live Demo:** [https://tailui.in/](https://tailui.in/)

---

## Features

- **Multi-Framework Copy Tabs:** Switch cleanly between **HTML**, **Vue 3**, and **React JSX/TSX** on every component preview.
- **shadcn-Compatible Registry:** Install individual components straight into your app without cloning the entire repo:
  - Vue (`shadcn-vue`):
    ```bash
    npx shadcn-vue@latest add https://tailui.in/r/animated3d-3d-perspective-tilt-cards.json
    ```
  - React (`shadcn`):
    ```bash
    npx shadcn@latest add https://tailui.in/r/react/animated3d-3d-perspective-tilt-cards.json
    ```
- **Live Dark Mode & CSS Variable Theme Switcher:** Toggle preview Light/Dark mode and test Tailwind v4 accent colors (`Indigo`, `Violet`, `Sky`, `Emerald`, `Rose`, `Amber`) before copying.
- **Animated & 3D UI Blocks:** Lightweight CSS 3D perspective tilt cards, bento grids, border beams, marquees, and glass docks with `prefers-reduced-motion` support.
- **AI-Friendly Prompts & `llms.txt`:**
  - **AI Spec (~150 tokens):** Token-friendly architectural prompt + `shadcn CLI` link for Cursor, ChatGPT, and Claude.
  - **AI + Code:** Full prompt with cleaned component markup.
  - **`llms.txt` Discovery:** Point AI tools to [https://tailui.in/llms.txt](https://tailui.in/llms.txt) to browse and pull any component.
- **Cmd+K Quick Search:** Jump directly to any component category or full-page template.
- **Responsive Viewport Tester:** Test `Mobile`, `Small`, `Medium`, `Large`, and `Full Width` previews side-by-side.

---

## Quick Local Setup (Clean Clone)

```bash
git clone https://github.com/Jitendra40/tailwindui-free.git
cd tailwindui-free
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Generates the shadcn registry in `public/r/` and starts Vite dev server |
| `npm run build` | Generates the registry, type-checks with `vue-tsc`, and builds `dist/` |
| `npm run preview` | Previews the production `dist/` build locally |
| `npm run generate:registry` | Regenerates `public/r/` (gitignored) and `public/sitemap.xml` |

---

## Support & Hire Me

- **Available for Frontend / Vue / Tailwind CSS work:** [reelinvite08@gmail.com](mailto:reelinvite08@gmail.com)
- **Sponsor this open-source project:** [github.com/sponsors/Jitendra40](https://github.com/sponsors/Jitendra40)

---

## License

MIT License — see [LICENSE](LICENSE). Free for personal and commercial projects.
