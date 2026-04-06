# Rahmat Agus Nuryady — Portfolio

A modern, animated portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

- **Smooth animations** — scroll-reveal, typewriter effect, particle canvas, skill bars
- **Modern dark aesthetic** — ember/clay color palette with glass morphism
- **Fully responsive** — mobile-first design with hamburger menu
- **Static export** — deployable to Netlify, Vercel, GitHub Pages
- **Sections:** Hero · About · Skills · Experience · Projects · Contact

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
```

This generates a static `out/` folder ready for deployment.

---

## 🌐 Deploy to Netlify

### Option A — Netlify CLI (recommended)

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build the project
npm run build

# Deploy (preview)
netlify deploy --dir=out

# Deploy to production
netlify deploy --dir=out --prod
```

### Option B — Netlify UI (drag & drop)

1. Run `npm run build` locally
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag and drop the `out/` folder onto the Netlify dashboard

### Option C — GitHub + Netlify CI/CD (best for ongoing updates)

1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project**

3. Connect your GitHub account and select the repository

4. Netlify auto-detects the `netlify.toml` — build settings are pre-configured:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`

5. Click **Deploy site** — done! Every `git push` auto-deploys.

---

## 🛠 Customization

### Update personal info
Edit content directly in each component file:

| Section | File |
|---|---|
| Hero typewriter roles | `components/Hero.tsx` → `roles` array |
| About bio & values | `components/About.tsx` |
| Skills & percentages | `components/Skills.tsx` → `skillCategories` |
| Work experience | `components/Experience.tsx` → `experiences` |
| Projects | `components/Projects.tsx` → `projects` |
| Contact links | `components/Contact.tsx` → `contacts` |
| Social links | `components/Footer.tsx` |

### Change colors
Edit CSS variables in `app/globals.css`:
```css
:root {
  --ember: #e8613a;   /* primary accent */
  --moss: #4a7c59;    /* secondary accent */
  --clay: #c8b89a;    /* warm neutral */
  --ink: #0a0a0f;     /* background */
  --ivory: #f5f0e8;   /* foreground text */
}
```

### Add your photo
Replace the geometric avatar in `components/About.tsx` with an `<img>` tag:
```tsx
<img
  src="/your-photo.jpg"
  alt="Rahmat Agus Nuryady"
  className="w-full h-full object-cover rounded-2xl"
/>
```
Put your photo in the `public/` folder.

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css       # Global styles, CSS variables, animations
│   ├── layout.tsx        # Root layout with fonts & metadata
│   └── page.tsx          # Main page composition
├── components/
│   ├── Navbar.tsx        # Sticky nav with smooth scroll & mobile menu
│   ├── Hero.tsx          # Animated hero with particles & typewriter
│   ├── About.tsx         # About section with animated card
│   ├── Skills.tsx        # Skill bars + tech bubble cloud
│   ├── Experience.tsx    # Tabbed work history
│   ├── Projects.tsx      # Project card grid with hover effects
│   ├── Contact.tsx       # Contact form + social links
│   └── Footer.tsx        # Footer with socials
├── public/               # Static assets (add your photo here)
├── netlify.toml          # Netlify deployment config
├── next.config.js        # Next.js static export config
├── tailwind.config.js    # Tailwind theme extensions
└── package.json
```

## 🎨 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Custom CSS
- **Animations:** CSS transitions, Canvas API, Intersection Observer
- **Fonts:** DM Serif Display · DM Sans · DM Mono (Google Fonts)
- **Deployment:** Netlify (static export)

---

Made with ♥ by Rahmat Agus Nuryady
