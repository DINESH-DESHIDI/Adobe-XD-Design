# PopX — Mobile UI Demo

A pixel-perfect, responsive React app showcasing a mobile-first design. The entire UI is displayed as a centered mobile frame (390×844px) on desktop, with full navigation and form handling.

## Features

- ✅ Mobile-first responsive design
- ✅ Centered mobile frame with shadow/border styling
- ✅ Full page navigation with React Router v6
- ✅ Controlled form inputs with validation-ready structure
- ✅ Smooth scrolling within mobile frame
- ✅ CSS Modules for scoped styling
- ✅ Real avatar images with camera icon overlay
- ✅ Fully accessible components

## Pages

- **Welcome** (`/`) — Landing page with sign-up / login CTAs
- **Sign Up** (`/signup`) — Registration form with validation fields
- **Login** (`/login`) — Simple email/password form
- **Account Settings** (`/account-settings`) — User profile with avatar and settings toggles

## Tech Stack

- **React 18** + **Vite**
- **React Router DOM v6**
- **CSS Modules** (no Tailwind)
- **Inter font** from Google Fonts
- Zero external UI libraries

## Setup & Development

```bash
npm install
npm run dev
```

Open http://localhost:5174 in your browser.

## Build & Deployment

```bash
npm run build
```

Deploy the `dist/` folder to:
- **Vercel** (zero-config)
- **Netlify** (zero-config)
- **Any static hosting** (GitHub Pages, Cloudflare Pages, etc.)

### Deployment Steps

1. Push code to GitHub
2. Connect repo to Vercel or Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

## Design System

- **Primary Color:** `#6C25FF` (Purple)
- **Background:** `#FFFFFF`
- **Text Dark:** `#1D1D1D`
- **Text Muted:** `#7C7C7C`
- **Border Radius:** 8px
- **Spacing Grid:** 16px / 24px
- **Font:** Inter (300, 400, 600, 700, 800)

## Project Structure

```
src/
├── components/          # Reusable (Button, Input, Avatar)
│   ├── Button.jsx
│   ├── Button.module.css
│   ├── Input.jsx
│   ├── Input.module.css
│   ├── Avatar.jsx
│   └── Avatar.module.css
├── pages/              # Route pages
│   ├── Welcome.jsx
│   ├── Welcome.module.css
│   ├── Signup.jsx
│   ├── Signup.module.css
│   ├── Login.jsx
│   ├── Login.module.css
│   ├── AccountSettings.jsx
│   └── AccountSettings.module.css
├── styles/             # Global styles
│   ├── global.css
│   └── App.module.css
├── assets/             # Icons & images
│   └── avatar.svg
├── App.jsx            # Router setup
└── main.jsx           # Entry point
```

## Mobile Frame

The mobile frame is **390×844px** and centered on desktop via CSS flexbox with a subtle shadow. All pages scale responsively within this constraint.

```css
.mobileFrame {
  width: 390px;
  height: 844px;
  border-radius: 28px;
  box-shadow: 0 20px 40px rgba(15, 15, 15, 0.12);
  overflow-y: auto;
  overflow-x: hidden;
}
```

## Live Demo

[Add your deployed URL here]

## License

MIT

