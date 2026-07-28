# 旅ろっ！愛知 × ぐるっとツアー (Tabiro! Aichi × Gurutto Tour) - Frontend

Frontend web application for the tourism gamification project **"旅ろっ！愛知 × ぐるっとツアー"** (Tabiro! Aichi × Gurutto Tour). Built with **Nuxt 3**, this application provides an interactive experience for users to collect local Aichi mascots (Morizo & Kiccoro) through Gacha/Spin mechanics, quizzes, QR code scanning, and interactive map navigation.

The application is fully optimized for mobile devices and *in-app webview* integration (such as LINE, Instagram, WeChat, etc.).

---

## 🚀 Key Features

- 🎮 **Gacha / Spin Game**: Interactive character draw mechanism with smooth rotation animations and double-trigger prevention.
- 🆔 **Guest ID & Auto-Claim System**: Automatic tracking of unauthenticated guest sessions via a centralized `guest_id` permanently stored in `localStorage` & Cookie (10-year expiration). Guest gacha rewards and activities are automatically claimed (*auto-claim*) and linked to the user account upon Login or Registration.
- 📊 **Interactive Dashboard**: Dynamic grid view for tracking character collections, current levels, and real-time EXP reward accumulations.
- 📢 **Social Sharing (SSR Optimized)**: Share pages optimized with Server-Side Rendering (SSR) to support dynamic Open Graph (OG) metadata rendering on social platforms such as Facebook.
- 🗺️ **Interactive Map (Mapbox GL)**: Integrated custom map for tracking event locations and tour spots across the Aichi region.
- 🎫 **Claim & Redeem System**: Secure reward voucher exchange flow supported by barcode/QR code scanning.
- 🌐 **Multi-Language Support (i18n)**: Dynamic content localization based on user language preferences.
- 📱 **Mobile & WebView Optimized**: Tailored handling for iOS bounce-scroll detection, safe area layout adjustments, and video autoplay handling across various external browsers.

---

## 🆔 Guest ID Architecture & Mechanism

The application utilizes a **centralized Guest ID system** to track and secure guest user activities prior to registration or login:

1. **Initialization & Persistence (`useGuestId.ts`)**:
   - `guest_id` is dual-stored in `localStorage` (key: `GUEST_ID`) and Cookie (10-year expiration).
   - Features *auto-recovery*: if `localStorage` is cleared by the user, the system automatically restores `guest_id` from Cookie back to `localStorage`.
   - If no `guest_id` exists, the system automatically fetches a new one via `POST /gacha/guest-id` during initial page load (`setup.global.ts`) or prior to Gacha spins (`useGachaStore.ts`).

2. **Automatic Global Injection (`useFetchApi.ts`)**:
   - **HTTP Header**: Automatically attaches `X-Guest-ID` to every API request.
   - **Query Params**: Automatically appends `guest_id` to all `GET` requests.
   - **Body Payload**: Automatically merges `guest_id` into all `POST`, `PUT`, and `PATCH` request payloads.

3. **Logout Protection**:
   - `GUEST_ID` is whitelisted during local storage cleanup (`clearLocalStorageExcept`), ensuring `guest_id` is **never removed** during user logout.

---

## 🛠️ Tech Stack & Key Libraries

This application is built using the following modern frontend ecosystem:

| Category | Technology | Description |
|---|---|---|
| **Core Framework** | [Nuxt 3](https://nuxt.com/) (Vue 3, TypeScript) | SSR/Static generation & dynamic routing |
| **State Management** | [Pinia](https://pinia.vuejs.org/) & `@pinia-plugin-persistedstate/nuxt` | Global state management and local data persistence |
| **UI Components** | [PrimeVue 4](https://primevue.org/) (Preset Aura) | Feature-rich, responsive UI component library |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) & Sass (SCSS) | Utility-first CSS framework for modern layouts |
| **Interactive Map** | [Mapbox GL](https://docs.mapbox.com/mapbox-gl-js/) | High-performance custom interactive map |
| **Utilities** | Axios, Moment.js, Lodash-Debounce, Easy-Ease | HTTP handling, date manipulation, input performance optimization, and animations |

---

## 📋 System Requirements

Before starting installation, ensure your environment meets the following requirements:
- **Node.js**: Version `20.x` (LTS version strongly recommended)
- **Package Manager**: [PNPM](https://pnpm.io/) (version `9.x` recommended), though NPM, Yarn, or Bun can also be used.

---

## ⚙️ Setup & Installation

### 1. Copy Environment File
Create a copy of `.env.example` named `.env` in the root directory:

```bash
cp .env.example .env
```

Open `.env` and fill in the required environment variables (e.g. API URL, Google API key, etc.).

### 2. Install Dependencies
Use your preferred package manager to install dependencies:

```bash
# Using pnpm (recommended)
pnpm install

# Using npm
npm install

# Using yarn
yarn install

# Using bun
bun install
```

---

## 💻 CLI Commands (Scripts)

Available commands for development and production build workflows:

### Local Development
Run the local development server with Hot Module Replacement (HMR) at `http://localhost:3000`:
```bash
pnpm dev
```

### Production Build
Compile the frontend application for production deployment:
```bash
pnpm build
```

### Preview Build Result
Run a local server to test the production build locally prior to deployment:
```bash
pnpm preview
```

### Static Site Generation (SSG)
Render pages into static HTML files:
```bash
pnpm generate
```

---

## 🐳 Docker Deployment

This application includes Docker configurations to simplify containerized deployment and CI/CD pipelines.

1. Use `Dockerfile.example` for a lightweight, multi-stage production build setup.
2. Use `docker-compose.yml.example` to launch the container locally or on a staging server:

```bash
# Using Docker Compose (adjust port mapping beforehand)
docker compose up --build -d
```

---

## 🤝 Code Standards & Contribution

We maintain strict code quality standards to ensure consistency and maintainability. Please observe the following guidelines when contributing:

- **Linting & Formatter**: This project uses **ESLint** and **Prettier**. Run formatters before committing changes.
- **Git Commit & Pull Request**:
  - Write clear and descriptive commit messages.
  - All Pull Requests must use the provided PR template at [.github/pull_request_template.md](file:///.github/pull_request_template.md).
  - Ensure [CHANGELOG.md](file:///CHANGELOG.md) is updated according to release versioning standards.
