# 🏋️‍♂️ IRONPEAK // Kurnool's Elite Luxury Cinematic Gym

[![React](https://img.shields.io/badge/React-19-blue.svg?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/Animations-GSAP_&_Framer_Motion-green.svg?logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Welcome to **IRONPEAK Fitness**, a high-end, cinematic client-side single-page application built for Kurnool's premier elite luxury fitness destination. Crafted to engineer absolute physical transformations, the application provides an immersive visual experience mirroring the premium quality, expert coaching, and architectural aesthetics of the physical gym.

---

## 🌟 Project Overview

**IRONPEAK** is designed as a conversion-driven luxury brand portal. It offers prospective fitness enthusiasts and elite athletes in Kurnool, Andhra Pradesh, an immersive exploration of gym facilities, pricing structures, weekly schedules, transformations, and customized training plans. 

### Key Objectives
* **Cinematic First Impressions:** Deliver an Awwwards-level visual layout with atmospheric gradients, animated nodes, interactive gauges, and custom smooth scrolling to reflect luxury.
* **Frictionless Onboarding:** Engage users with custom biometric calculators and a zero-password booking funnel that channels client details directly into the gym's concierge desk.
* **Speed & Performance:** Keep operations client-side using React 19, Tailwind CSS v4, and modern hardware-accelerated animations for instantaneous repaints and layout updates.

---

## ✨ Features

- **🎬 Premium Cinematic UI/UX:**
  - **Film Grain Noise Overlays:** Real-time dynamic SVG noise texture generating cinematic visual depth.
  - **Atmospheric Lighting:** Animated neon red and gold glowing nodes floating in the background using `framer-motion` keyframes.
  - **Glassmorphism Elements:** High-end glass containers with real-time backdrop blur filter repaints (`backdrop-blur-xl`).
  - **Custom Luxury Scrollbar:** Fluid dark scroll bar with red accent hovers matching the gym's branding.
- **📊 Dynamic Biometric Calculators:**
  - **SVG BMI Biometric Scan:** Real-time gauge rendering client weight and height calculations with custom color-coded needles.
  - **Daily Calorie (TDEE) Gauge:** Interactive basal metabolic rate and activity multipliers that dynamically update energy requirements.
- **📅 Weekly Class Timetable Planner:**
  - Responsive tab grid for days (Monday-Sunday).
  - Detailed slot layouts containing timing range, program name, coach assignment, and real-time slot availability.
  - Predefined deep-linking hooks to automatically select class programs inside the onboarding sheet.
- **📱 Concierge-Driven Onboarding Funnel:**
  - Onboarding client details are collected securely and processed into pre-formatted, premium WhatsApp message templates.
  - Users are seamlessly redirected to the WhatsApp Business endpoint, eliminating registration friction.
- **✨ High-Fidelity Motion Design:**
  - **Lenis Smooth Scroll:** Luxurious exponential easing transitions for non-intrusive, elegant page scrolling.
  - **GSAP Sync Ticker:** Synchronized scroll ticks linked to hardware graphics rendering.
  - **Magnetic Hovers:** Custom elements with subtle pull effects drawing interactions.

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Description |
| :--- | :--- | :--- | :--- |
| **Core Framework** | **React** | `^19.2.6` | Component reactivity, states, and hooks. |
| **Compiler & Bundler**| **Vite** | `^8.0.12` | Ultra-fast Hot Module Replacement (HMR). |
| **Styling System** | **Tailwind CSS** | `^4.3.0` | Next-generation CSS framework utilizing `@theme` configs. |
| **Smooth Scroller** | **Lenis** | `^1.3.23` | Deliberately weighted luxury scrolling. |
| **Animation Core** | **GSAP** | `^3.15.0` | Dynamic render updates and GSAP ticker sync. |
| **UI Physics** | **Framer Motion** | `^12.40.0` | Declarative transitions and keyframe nodes. |
| **Slider System** | **Swiper** | `^12.1.4` | Drag-responsive carousel cards. |
| **SEO Management** | **React Helmet Async**| `^3.0.0` | Multi-head meta injection for crawlers. |
| **Icons Library** | **React Icons** | `^5.6.0` | Lucide & Feather icon packs. |

---

## 📂 Folder Structure

```bash
IRONPEAK-BASIC-DEMO-1/
├── dist/                  # Optimized production-ready build output
├── node_modules/          # Local npm dependencies
├── public/                # Static assets (favicons, manifest, robot.txt)
├── src/
│   ├── assets/            # Local images (hero graphics, logos)
│   ├── components/        # Highly reusable UI components
│   │   ├── Container.jsx       # Custom-width flex containment layout
│   │   ├── GlassCard.jsx       # Blur, borders, and magnetic properties
│   │   ├── GlowBackground.jsx  # Floating keyframed brand glows
│   │   ├── GradientOverlay.jsx # Top/bottom high-contrast vignette filters
│   │   ├── MotionContainer.jsx # Framer-motion entrance wrappers
│   │   ├── NoiseTexture.jsx    # SVG procedural noise layer
│   │   ├── PrimaryButton.jsx   # Elite call-to-action button
│   │   ├── SecondaryButton.jsx # Outline action button
│   │   ├── SectionHeading.jsx  # Standardized cinematic section title
│   │   └── SmoothScroll.jsx    # Lenis & GSAP ScrollTrigger configuration
│   ├── hooks/             # Custom React hooks
│   │   └── useMagnetic.js      # Physics-based mouse pull effect
│   ├── layouts/           # Page structural grids
│   │   └── GlobalLayout.jsx    # Core cinematic shell & grain wrapping
│   ├── pages/             # Application sub-pages
│   │   ├── Home.jsx            # Dynamic Landing Page
│   │   ├── ProgramsPage.jsx    # Core Gym Packages Details
│   │   ├── TrainersPage.jsx    # Coach Profiles & Certifications
│   │   ├── SchedulePage.jsx    # Dynamic Timetable & Booking
│   │   ├── TransformationsPage.jsx # Transformations Grid & Sliding Deck
│   │   ├── TourPage.jsx        # Gallery & Interactive Layout
│   │   ├── BlogsPage.jsx       # Article Index page
│   │   ├── BlogPostPage.jsx    # Rich Text Reading Layout
│   │   └── JoinPage.jsx        # Biometric Onboarding & WhatsApp API Flow
│   ├── sections/          # Content layout components
│   │   ├── Header.jsx          # Responsive fixed luxury navigation
│   │   ├── Hero.jsx            # Cinematic opening pitch
│   │   ├── Marquee.jsx         # Smooth infinite announcements ticker
│   │   ├── Calculators.jsx     # BMI, Calorie, and timing tools
│   │   └── Footer.jsx          # Multi-column luxury sitemap
│   ├── styles/            # Styling architecture
│   │   └── global.css          # Tailwind imports, fonts, fluid typography
│   ├── App.jsx            # Reactive client-side routing logic
│   └── main.jsx           # React app mount bootstrap
├── vite.config.js         # Path aliases and tailwind compiler configurations
├── eslint.config.js       # Lint configurations
├── package.json           # Scripts, dependencies, and project manifest
└── README.md              # Documentation
```

---

## ⚙️ Installation

To set up **IRONPEAK** locally, follow these simple setup instructions:

### 1. Prerequisites
Ensure you have the latest LTS version of [Node.js](https://nodejs.org/) installed (Node 18+ recommended) and `npm` or `yarn`.

### 2. Clone the Repository
```bash
git clone https://github.com/your-username/ironpeak-fitness.git
cd "IRONPEAK BASIC DEMO 1"
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
Start the local server with hot module reloading:
```bash
npm run dev
```
The server will boot, and you can open the local application at: `http://localhost:5173/`

### 5. Validate and Lint
To verify style rules and catch syntax issues:
```bash
npm run lint
```

### 6. Build for Production
Create an optimized, minified production build inside the `dist` directory:
```bash
npm run build
```

---

## 🔒 Environment Variables

As a client-first serverless architecture, the core app runs configuration variables locally to ensure instant response speeds. Create a `.env` file in the root folder to customize external endpoints:

```env
# Optional client side configurations for WhatsApp Desk
VITE_WHATSAPP_CONCIERGE_PHONE="+918500090000"
VITE_GYM_EMAIL="concierge@ironpeak.fit"
VITE_API_BASE_URL="https://api.ironpeak.fit/v1"
```

*Note: In the demo configuration, the WhatsApp Business link points directly to the elite concierge desk at `+91 85000 90000`.*

---

## 📡 API Documentation & WhatsApp Concierge Flow

The platform relies on a zero-database client-to-concierge communication engine. 

### WhatsApp Deep-Link Format
When a user submits the **Biometric Onboarding Form**, local states are sanitized, URI-encoded, and output to the WhatsApp send endpoint:

**Endpoint:** `https://wa.me/918500090000?text={ENCODED_PAYLOAD}`

#### Request Fields
| Parameter | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | **Yes** | Full name of the user |
| `phone` | `string` | **Yes** | Contact number for verification |
| `email` | `string` | **Yes** | Client email address |
| `goal` | `string` | **No** | Selection (e.g. Muscle Building, Fat Loss) |
| `plan` | `string` | **No** | Selected Plan (Basic, Standard, Premium, Elite) |
| `timing` | `string` | **No** | Target morning/evening slot |
| `experience`| `string` | **No** | Lift experience level (Beginner, Intermediate, Advanced) |
| `message` | `string` | **No** | Custom medical alerts/notes |

#### Pre-formatted Payload Sample:
```text
Hello IronPeak Fitness,
I want to join your gym.

Name: John Doe
Phone: 9876543210
Email: john@example.com
Selected Plan: Premium
Goal: Muscle Building
Preferred Timing: Morning (05:00 AM - 11:00 AM)
Experience Level: Intermediate
Message: Looking for personal trainer allocations.

Please contact me.
```

---

## 🔐 Authentication & Authorization

To maintain a luxury consumer experience, the application operates a frictionless entry funnel:
1. **Frictionless Anonymous Funnel:** Users can fully explore the platform, compute private BMI statistics, view weekly timetables, and evaluate pricing packages without logging in.
2. **Concierge Authorization Model:** Booking confirmation and memberships are verified externally by the concierge staff via the direct WhatsApp Handshake. This eliminates complex login panels and credentials while keeping user data private.

---

## 💾 State Architecture & Database Design

This project uses a **Serverless Local State Design** where all processing happens client-side, reducing server load and protecting user privacy.

```mermaid
graph TD
    A[User Inputs Metrics / Selection] --> B[React Local useState Hooks]
    B --> C[Biometric Calculation Engines]
    C -->|Calculate BMI| D1[SVG Needle Gauge Rotation]
    C -->|Calculate Calories| D2[TDEE Needle Gauge Rotation]
    A -->|Select Timetable Class| E[URL Query Param Parser]
    E -->|Onboarding Page Sync| F[WhatsApp Concierge Payload]
    F -->|Instant Handshake| G[WhatsApp Business Web Interface]
```

### Biometric Formulas Utilized

#### 1. Body Mass Index (BMI)
$$\text{BMI} = \frac{\text{Weight (kg)}}{\left(\frac{\text{Height (cm)}}{100}\right)^2}$$

#### 2. Basal Metabolic Rate (BMR) - Harris-Benedict Equation
* **Male:** 
  $$\text{BMR} = 88.362 + (13.397 \times W) + (4.799 \times H) - (5.677 \times A)$$
* **Female:** 
  $$\text{BMR} = 447.593 + (9.247 \times W) + (3.098 \times H) - (4.330 \times A)$$

*Where $W = \text{Weight in kg}$, $H = \text{Height in cm}$, and $A = \text{Age in years}$.*

#### 3. Total Daily Energy Expenditure (TDEE)
$$\text{TDEE} = \text{BMR} \times \text{Activity Level Multiplier}$$

---

## 🛠️ Build Scripts

All built-in system operations defined inside `package.json`:

* `npm run dev`: Boots the local hot-reloading development server powered by Vite.
* `npm run build`: Compiles optimized and tree-shaked production builds using PostCSS and Tailwind.
* `npm run lint`: Scans directory components using ESLint rules.
* `npm run preview`: Launches a local dev server to preview the built production bundle prior to deployment.

---

## 🚀 Deployment

The project is fully structured to deploy instantly on modern static hosts.

### Option A: Vercel (Recommended)
1. Install Vercel CLI or log into your [Vercel Dashboard](https://vercel.com).
2. Connect your GitHub/GitLab repository.
3. Configure the following build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
4. Click **Deploy**.

### Option B: Docker Containers
For containerized local setups, use the following `Dockerfile` outline:
```dockerfile
# Build step
FROM node:20-alpine as build-stage
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production step
FROM nginx:alpine
COPY --from=build-stage /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

---

## 📸 Screenshots

*Below are placeholders for the premium visual features of the platform:*

### Cinematic Landing Page Hero
![Hero section placeholder](https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop)
*High-end cinematic opening overlay with dark vignette borders and gold typography.*

### Interactive Biometric Gauges
![Calculator section placeholder](https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop)
*Real-time SVG radial gauges displaying custom body composition indexes.*

---

## ⚡ Performance Optimizations

* **GSAP Ticker Integration:** Hooks frame changes directly to the browser repaint ticker to prevent animation stuttering.
* **Touch Multipliers Throttling:** Throttles physics scrolling on mobile displays (iPhone SE/S20) to maintain stable frame rates.
* **Fluid Typographic clamp():** Uses CSS `clamp()` to scale heading typography seamlessly without custom layout recalculations.
* **Dynamic SVGs:** Renders radial gauges using inline lightweight vector graphics instead of canvas libraries or image assets.

---

## 🐞 Known Limitations & TODOs

- **Subpage Navigation Listening:** Since the custom routing uses standard state triggers, typing URLs directly into the browser path bar (e.g., `/join`) requires web server rewrite rules mapping back to `index.html`.
- **Mock Map coordinates:** The location map in the Timings section displays a static visual preview pinned on Park Road, Kurnool.

---

## 🚀 Future Roadmap

- [ ] **Interactive 3D Virtual Tour:** Add direct support for Spline or three.js three-dimensional walk-through rooms.
- [ ] **Payments Desk:** Integrate Razorpay or Stripe to allow direct premium membership purchases online.
- [ ] **Customer Profile Hub:** Provide users with custom metric trackers to save BMI history locally in IndexedDB.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Author

**IRONPEAK Brand Concierge Desk**
* 📍 **Location:** 8-4-152/2, Park Road, Kurnool, Andhra Pradesh - 518002
* 📞 **Phone:** [+91 85000 90000](tel:+918500090000)
* 📧 **Email:** concierge@ironpeak.fit
* 🌐 **Website:** [ironpeak.fit](https://ironpeak.fit)
