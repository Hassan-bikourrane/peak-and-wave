# Peak & Wave Adventures — Website

A complete, modern, multilingual travel & outdoor gear e-commerce platform for **Peak & Wave Adventures**, a Moroccan nature-based adventure brand.

## Features

- **Dark / Light mode** with system preference detection + localStorage persistence
- **Advanced VFX**: custom cursor, magnetic buttons, scroll progress bar, parallax, letter animations, ripple effects, floating orbs, image shine, pulse CTAs

- **Travel Discovery**: Destinations explorer, adventure packages, interactive booking (demo)
- **E-commerce**: Product catalog, cart, wishlist, simulated checkout
- **Multilingual**: English, French, Arabic with full RTL support
- **Brand-faithful design**: Colors, typography and visual language taken from the official graphic charter
- **Pure frontend**: HTML5 + Tailwind CSS + Vanilla JavaScript (no React/Vue/backend)
- **Responsive**: Mobile-first, works on all screen sizes
- **Animations**: Scroll reveals, hover effects, micro-interactions (respects `prefers-reduced-motion`)

## Brand Colors (from Charte Graphique)

| Name              | HEX       |
|-------------------|-----------|
| Warm Orange       | `#EB7C33` |
| Ocean Blue        | `#24AEE5` |
| Black             | `#000000` |
| Deep Forest Green | `#133D33` |
| Earth Brown       | `#8D5B3C` |
| Muted Blue        | `#387784` |

Typography: Noto Serif (headings/logo) + Inter / Acumin-like sans for UI.

## How to Run

### Option 1 — Simple (recommended)

1. Open the project folder.
2. Double-click `index.html` or open it in any modern browser.

> Note: Some browsers restrict `localStorage` or modules when opening files via `file://`. If you encounter issues, use Option 2.

### Option 2 — Local server (best)

```bash
# From the peak-and-wave directory
npx serve .
# or
python -m http.server 8000
```

Then open `http://localhost:3000` (or 8000).

## Project Structure

```
peak-and-wave/
├── index.html                 # Homepage
├── pages/
│   ├── destinations.html
│   ├── destination-details.html
│   ├── adventures.html
│   ├── booking.html
│   ├── shop.html
│   ├── product-details.html
│   ├── cart.html
│   ├── checkout.html
│   ├── about.html
│   └── contact.html
├── css/
│   ├── style.css              # Design system + components
│   └── animations.css
├── js/
│   ├── translations.js        # EN / FR / AR dictionary
│   ├── destinations.js
│   ├── products.js
│   ├── cart.js                # Cart + Wishlist (localStorage)
│   └── main.js
├── assets/
│   └── logo/
└── README.md
```

## Notes

- All booking and checkout flows are **frontend demonstrations**. No real payments or reservations are processed.
- Images are loaded from Unsplash (high-quality editorial photography). For production, replace with local assets.
- Cart and wishlist persist via `localStorage`.
- Language preference is remembered across sessions.

## Contact (from brand charter)

- Phone: +212 678 910 234
- Email: info@peakwave.com
- Location: Casablanca, Morocco

---

Built according to the official Peak & Wave graphic charter.
