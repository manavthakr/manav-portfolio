# Manav Thakur — Personal Portfolio

A fully animated, dark-themed personal portfolio website built with vanilla HTML, CSS, and JavaScript. No frameworks or build tools required — just open `index.html` in a browser.

## Project Structure

```
manav-portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles (variables, layout, components, responsive)
└── js/
    ├── particles.js    # Animated particle network canvas background
    ├── cursor.js       # Custom glowing cursor with ring follower
    ├── typewriter.js   # Cycling typewriter effect in hero section
    ├── animations.js   # Scroll-reveal + animated skill progress bars
    └── main.js         # Mobile menu, smooth scroll, active nav highlighting
```

## Features

- ✅ Animated particle network background (mouse-reactive)
- ✅ Custom glowing cursor with ring follower
- ✅ Typewriter cycling through role titles
- ✅ Scroll-triggered section reveal animations
- ✅ Animated skill progress bars
- ✅ 3D hover effects on project & skill cards
- ✅ Fully responsive (mobile hamburger menu)
- ✅ Active nav link highlight on scroll
- ✅ No dependencies, no build step

## How to Use

1. Unzip the folder
2. Open `index.html` in any modern browser
3. To deploy online: upload to GitHub Pages, Netlify, or Vercel (drag & drop `index.html`)

## Customisation

- **Colors**: Edit CSS variables at the top of `css/style.css` under `:root {}`
- **Content**: All text/content is in `index.html`
- **Roles (typewriter)**: Edit the `roles` array in `js/typewriter.js`
- **Skill bars**: Change `data-w` attribute values in `index.html` (0–100)
- **Add projects**: Copy a `.proj-card` block in `index.html` and update content

## Deployment (Free Options)

### GitHub Pages
1. Push project to a GitHub repo
2. Go to Settings → Pages → Source: main branch
3. Your site is live at `https://yourusername.github.io/repo-name`

### Netlify (Drag & Drop)
1. Go to [netlify.com](https://netlify.com)
2. Drag the `manav-portfolio` folder onto the dashboard
3. Done — live in seconds

---

Built for Manav Thakur · B.E. CS Engineering · Chandigarh University · Batch 2027
