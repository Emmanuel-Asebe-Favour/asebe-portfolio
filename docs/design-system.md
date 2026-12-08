# ASEBE editorial design system

ASEBE pairs oversized Bodoni Moda with Inter for copy and controls. Both fonts are served locally. The dark theme uses a near-black canvas, warm ivory text, and muted gold. Light mode uses warm paper tones with the same typographic hierarchy. The theme follows the system preference until the visitor makes a choice.

| Role | Light | Dark |
| --- | --- | --- |
| Canvas | `#f5f1e8` | `#151412` |
| Raised surface | `#f9f5ed` | `#1c1a17` |
| Hover surface | `#ebe4d9` | `#29251f` |
| Primary text | `#25201b` | `#f3ecdf` |
| Supporting text | `#5f5348` | `#c6bba9` |
| Accent and focus | `#6b5038` | `#cbb28e` |
| Rules | `#cfc3b3` | `#51483e` |
| Interactive control borders | `#8c7a67` | `#81745f` |

Use the shared `84rem` maximum measure, fluid gutters, uppercase section labels, and generous section spacing. The hero and flagship project use a low-contrast geometric grid. Asebe AI Agent receives a full-width showcase with a larger heading and a separate technology and highlights column on larger screens. Other featured cards form a three-column row on desktop. Experience uses ordered rows and rules, Academic Background keeps cards stacked vertically, and References shifts from one to two columns at `48rem`.

Decorative cards and section dividers use subtle rules; interactive theme and filter controls use a stronger dedicated border token. Browser-computed border-to-surface contrast measured 3.66:1 and 3.79:1 in light mode and 4.03:1 and 3.80:1 in dark mode (theme control, then filters).

The expanded masthead uses a keyboard-operable disclosure below `84rem` and direct navigation above it, leaving room for enlarged text without clipping. Project filters use native fields and an announced result count. Case studies and articles use a shared detail layout with a prominent title and a measured reading column. The hero uses a short scroll-driven translation where supported. Hover, scroll, and detail-page motion respect reduced-motion preferences, and links and controls keep a visible focus outline.

Palette and typography are defined in [globals.css](../src/styles/globals.css). Component layout and treatment are in [editorial.module.css](../src/styles/editorial.module.css).
