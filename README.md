# Aethera | Next-Gen AI Design & Development Landing Page

A premium, state-of-the-art responsive landing page for **Aethera**, a futuristic AI design and development agency. Built using a pure, framework-free web stack (HTML5, Vanilla CSS, and modular ES6 JavaScript), this project leverages a dark theme with modern glassmorphism, dynamic scrolling animations, fluid typography, and interactive features.

## 🚀 Live Demo Features

1. **Premium Dark Glassmorphic Design**: An elegant aesthetic built with clean radial background glows, transparent glass cards (`backdrop-filter: blur(12px)`), and thin borders.
2. **Interactive Cursor Glow**: A custom JavaScript tracker mapping pointer coordinates onto CSS custom properties (`--mouse-x`, `--mouse-y`) to power a responsive glow spotlight on service cards.
3. **Responsive Hamburger Menu**: Smooth CSS transitions toggle a slide-in sidebar on mobile and tablet displays.
4. **Scroll Fade-Ins**: Uses an efficient `IntersectionObserver` to trigger fade-in and slide-up animations as sections enter the viewport.
5. **Contact Form Validation**: Form submissions are validated client-side and simulated using a loading spinner with feedback states.
6. **AI-Generated Art Assets**: Premium, high-quality images generated via Gemini models serve as the visual centerpieces.

## 📂 Project Structure

```text
Task-01-Responsive-Landing-Page/
├── index.html
├── css/
│   ├── style.css         # Core CSS layout, variables, typography, animations
│   ├── navbar.css        # Glassmorphic header, desktop links, mobile hamburger menu
│   └── responsive.css    # Media queries for fluid responsive breakpoints
├── js/
│   ├── script.js         # Mobile navbar trigger, cursor tracking, contact validation
│   └── scroll.js         # Sticky header transformations, scroll fade-ins, smooth anchors
├── images/
│   ├── logo.png          # Glowing agency branding asset
│   ├── hero.png          # Hero backdrop graphic
│   ├── about.png         # About section collaborative visual
│   ├── services/
│   └── icons/
├── fonts/
└── assets/
```

## 🛠️ Technologies Used

- **Markup**: Semantic HTML5 (header, nav, section, footer, form).
- **Styling**: CSS Custom Properties (Variables), Flexbox, CSS Grid, Transitions/Animations.
- **Fonts**: Google Fonts ("Outfit" and "Plus Jakarta Sans").
- **Icons**: Responsive inline SVG icons.
- **Scripting**: Vanilla ES6 JavaScript (DOM manipulation, Event listeners, Intersection Observer).

## 💻 Running the Project

To view the landing page locally:

1. Clone or download the directory structure.
2. Double-click the `index.html` file to open it in any web browser, or use a development server such as VS Code's "Live Server" extension.
3. No build steps, dependencies, or framework compilation packages are needed. It works right out of the box!
