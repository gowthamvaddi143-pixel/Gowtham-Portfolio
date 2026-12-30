# Vaddi Gowtham — Portfolio

Personal portfolio website for **Vaddi Gowtham**, a Front-End UI & React Developer based in Hyderabad, India.

## Tech Stack

- React 19 & Vite 8
- Bootstrap 5 & Bootstrap Icons
- EmailJS (`@emailjs/browser`) for the contact form
- Custom responsive CSS with accessible focus and reduced-motion support

## Sections

- **Hero** — Clear Front-End UI & React Developer introduction, core stack, resume download, and GitHub / LinkedIn / Email links
- **About** — Concise overview, education, and availability
- **Skills** — Front-End UI & React, Backend & APIs, and developer tools
- **Projects** — Clean cards with tech stack tags, Live Demo, and GitHub repository actions
- **Contact** — Validated EmailJS contact form alongside direct email, phone, and social links

## Getting Started

```bash
npm install
npm run dev
```

## Environment Variables

Copy `.env.example` to `.env.local` in the project root and set your EmailJS public key:

```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

## Scripts

- `npm run dev` — Start the local Vite development server
- `npm run build` — Build for production into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the project

## Customization Notes

- Update `profile.linkedin` in `src/App.jsx` with your personal LinkedIn profile URL.
- Add `demoLink` URLs to entries in the `projects` array in `src/App.jsx` as each project is deployed.
- Update `public/GOWTHAM_RESUME (3).pdf` whenever your resume changes.
