# ✨ Pro5 Portfolio Template UI

<p align="center">
  <strong>Free modern portfolio template UI built with React, Vite, TypeScript, and Vanilla CSS.</strong>
</p>

<p align="center">
  <a href="https://biyos.pages.dev"><strong>🌐 Live Demo</strong></a>
  ·
  <a href="#-features"><strong>Features</strong></a>
  ·
  <a href="#-quick-start"><strong>Quick Start</strong></a>
  ·
  <a href="#-customize-this-template"><strong>Customize</strong></a>
  ·
  <a href="#-deploy"><strong>Deploy</strong></a>
</p>

---

## 🚀 Overview

**Pro5 Portfolio Template UI** is a clean, responsive, and easy-to-customize personal website template for developers, creators, students, freelancers, and indie makers.

The template is designed to help you quickly publish a polished portfolio with a hero profile section, product/project cards, contact buttons, social links, smooth reveal animations, and SEO-friendly metadata.

> Live demo: **https://biyos.pages.dev**

Use it as a starter UI, customize the content, then deploy it to Cloudflare Pages, Vercel, Netlify, or any static hosting platform.

---

## ✨ Features

- ⚡ Built with **React + Vite + TypeScript**
- 🎨 Styled with **Vanilla CSS** — no CSS framework lock-in
- 📱 Fully responsive layout for mobile, tablet, and desktop
- 🧩 Product/project showcase cards
- 🔗 Contact buttons and social media links
- 🪄 Smooth scroll reveal animations
- 🧠 SEO-ready HTML metadata
- 🗺️ Includes `robots.txt` and `sitemap.xml`
- ☁️ Easy deployment to Cloudflare Pages, Vercel, or Netlify
- 🧼 Simple file structure for beginners to edit

---

## 🛠️ Tech Stack

| Tool | Purpose |
| --- | --- |
| React | UI components |
| Vite | Fast dev/build tooling |
| TypeScript | Safer development |
| Vanilla CSS | Custom styling without framework lock-in |
| Cloudflare Pages | Static hosting for the live demo |

---

## 📦 Quick Start

Clone the repository:

```bash
git clone https://github.com/ltntai/portfolio-template-ui.git
cd portfolio-template-ui
```

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

```txt
http://localhost:5173/
```

---

## 🏗️ Build

```bash
npm run build
```

The production files will be generated in:

```txt
dist/
```

Preview the production build locally:

```bash
npm run preview
```

---

## 🎯 Customize This Template

Edit these files to make the template yours:

| File | What to change |
| --- | --- |
| `src/App.tsx` | Name, intro text, email, phone, social links, product/project links |
| `src/App.css` | Layout, colors, cards, buttons, animations, responsive styles |
| `src/index.css` | Global CSS reset and base styles |
| `src/assets/profile.png` | Profile avatar / main image |
| `index.html` | SEO title, description, Google verification, social preview metadata |
| `public/robots.txt` | Search engine crawl rules |
| `public/sitemap.xml` | URLs submitted to Google Search Console |

### Recommended edits before publishing

- Replace the profile image with your own avatar.
- Change the hero name and description in `src/App.tsx`.
- Update product cards with your real projects.
- Update email, phone number, and social links.
- Change SEO title and description in `index.html`.
- Change `https://biyos.pages.dev/` in `index.html`, `robots.txt`, and `sitemap.xml` to your own domain.

---

## 🔍 SEO Setup

This template includes basic SEO files and metadata so your portfolio can be indexed by search engines.

### Included SEO files

```txt
public/robots.txt
public/sitemap.xml
index.html
```

### Google Search Console

After deploying your site:

1. Go to **Google Search Console**.
2. Add your live website URL.
3. Choose the **HTML tag** verification method.
4. Copy the verification meta tag.
5. Paste it inside the `<head>` section of `index.html`.
6. Deploy again.
7. Submit your sitemap:

```txt
https://your-domain.com/sitemap.xml
```

### Example SEO keywords

`portfolio template UI`, `React portfolio template`, `Vite portfolio template`, `TypeScript portfolio`, `developer portfolio template`, `personal website template`, `free portfolio UI`, `responsive portfolio website`, `modern portfolio design`, `Cloudflare Pages portfolio`

---

## ☁️ Deploy

### Cloudflare Pages

Use these settings when connecting the GitHub repository:

```txt
Framework preset: Vite
Build command: npm run build
Build output directory: dist
```

Manual deploy with Wrangler:

```bash
npm run build
npx wrangler pages deploy dist --project-name your-project-name
```

### Vercel

```txt
Framework preset: Vite
Build command: npm run build
Output directory: dist
```

### Netlify

```txt
Build command: npm run build
Publish directory: dist
```

---

## 🧑‍💻 Who Is This For?

This template is useful for:

- Developers who need a quick portfolio website
- Students building a personal profile page
- Freelancers showcasing services and projects
- Indie makers linking deployed products
- Creators who want a clean personal landing page

---

## 🤝 Contributing

Contributions are welcome. You can fork this repository, improve the UI, fix bugs, or suggest new sections.

If you use this template, a star ⭐ on the repository is appreciated.

---

## 📄 License

MIT License — free to use, customize, and share.

---

## 🙌 Credit

Created by **Lê Tấn Tài**.

- GitHub: https://github.com/ltntai
- Live demo: https://biyos.pages.dev
