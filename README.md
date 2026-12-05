# Você Clicaria?

A cinematic digital investigation game built with **React**, **TypeScript**, and **Vite**, designed for widescreen desktop environments (16:9). You assume the role of **Rafael Costa**, a digital incident analyst and technician in Santa Ifigênia (SP), operating the **Mesa Digital** (Desk OS) to investigate suspicious links, emails, billing requests, social profiles, and job postings before others fall victim—without confusing caution with paranoia.

---

## Game Overview & Core Pillars

- **Interactive 2.5D Menu & Scene**: Main menu featuring keyboard navigation (`↑` `↓` `Enter`) and mouse interaction over a noir-tech nighttime office with window rain parallax, skippable introductory prologue, and simulated computer boot sequence.
- **Mesa Digital (Simulated OS)**: Neutral monochrome noir-tech workspace with desktop icons, taskbar, draggable/minimizable/maximizable windows (*ZapVer*, *CaixaPostal*, *Navegador*, *ConectaBR*, *ConsultaLocal*, *Dossiê*, *Ferramentas*, *Evidências*), and Escape pause modal.
- **Multi-Tab Browser & Local Search Engine**: Forward/back navigation, functional address bar, distinct visual layouts per website profile, and offline local search engine *AchaTudo* (`achatudo.example`).
- **Intelligence over Memorization**: Clean appearance and HTTPS padlocks do not prove legitimacy; simple visuals or steep discounts do not prove fraud.
- **100% Local & Secure**: Zero external runtime network calls, all domains use `.example`, and all case data is entirely fictional.

---

## Campaign (12 Cases + Tutorial)

The game features an immersive narrative campaign spanning 12 distinct investigation cases plus an interactive tutorial practice case (*Tutorial: The Phishing Voucher*), covering e-commerce fraud, phishing emails, invoice spoofing, social impersonation, job recruitment scams, and ambiguous "silent call" cases requiring judicious *Inconclusive* verdicts.

---

## Technology Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand (desk state, window manager, local persistence)
- **Audio**: Web Audio API (procedural SFX, UI clicks, ambient night rain)
- **Testing**: Vitest (unit & integration tests for case engines, tools, achievements, and save migration)

---

## Project Structure

```text
src/
  assets/images/         # Local visual assets & pixel portraits
  audio/                 # Procedural Web Audio API sound engine
  components/
    apps/                # Simulated desktop apps (ZapVer, CaixaPostal, Navegador, ConectaBR, ConsultaLocal)
    desktop/             # Workstation shell, window manager, and desktop grid
    phone/               # Simulated smartphone & messaging apps
    screens/             # Main menu, opening sequence, boot, investigation workbench, settings
    tools/               # Dossier, analysis tools, and evidence inspector
    ui/                  # OS windows, coach panels, and notification toasts
  data/                  # Modular case definitions (12 cases + tutorial) and achievements
  engine/                # Case evaluation engine, domain lookup, and reactive world simulator
  persistence/           # Save migration and localStorage synchronization
  store/                 # Global Zustand state store
  types/                 # TypeScript type contracts
  i18n/                  # PT-BR and EN localization dictionary
```

---

## Requirements

- **Node.js**: v18.x or v20.x+ recommended
- **npm**: v9.x or higher (or compatible package manager)

---

## Local Development

To clone, install, and run the project locally:

```bash
# Clone the repository
git clone https://github.com/your-username/voce-clicaria.git
cd voce-clicaria

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`.

---

## Testing

Run unit tests and type checks:

```bash
# Run unit & integration tests
npm test

# Run type checking
npm run lint
```

---

## Production Build

To generate an optimized production build in the `dist/` directory:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## GitHub Workflow

1. Initialize git (if not already initialized):
   ```bash
   git init
   git branch -M main
   ```
2. Add files and make initial commit:
   ```bash
   git add .
   git commit -m "feat: complete production preparation for Voce Clicaria"
   ```
3. Connect remote repository and push:
   ```bash
   git remote add origin https://github.com/your-username/voce-clicaria.git
   git push -u origin main
   ```

Use semantic commit messages (e.g., `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).

---

## Vercel Deployment

This project is configured for seamless deployment on Vercel as a client-side Single Page Application (SPA).

1. Log in to [Vercel](https://vercel.com/).
2. Click **Add New...** → **Project** and import your GitHub repository.
3. Vercel automatically detects the **Vite** framework preset with the following defaults:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. **Environment Variables**: No external environment variables or backend credentials are required for standard gameplay.
5. Click **Deploy**. Vercel will provision a production URL (`*.vercel.app`).
6. (Optional) Configure a custom domain in Vercel project settings.

---

## Persistence

Player progression (case reports, unlocked achievements, custom profile settings, and active investigation state) is automatically persisted locally using browser `localStorage` via resilient save migration routines (`saveMigration.ts`). No backend database or cloud synchronization is required.
