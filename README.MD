# CTA Block – Custom Gutenberg Block (Dynamic)

Custom Call To Action block built with WordPress Block API v2 and React.
This block is dynamically rendered using PHP (`render_callback`) and includes separate styling for the editor and frontend.

---

## 🚀 Features

- Dynamic Gutenberg block (server-side rendered)
- Built with Block API v2
- Custom attributes (title, description, button, image, size)
- Responsive 2-column layout (image + content)
- Editor and frontend styles separated
- SCSS architecture
- Modern landing-style design
- Sanitized output for security (PHP)

---

## 🛠 Tech Stack

- WordPress
- Gutenberg (Block API v2)
- React
- @wordpress/scripts
- SCSS
- PHP (render_callback)

---

## 📋 Requirements

- WordPress 6.0+
- Node.js 18+
- npm 9+

---

## 📦 Installation (Development)

Clone repository inside:

wp-content/plugins/

```bash
git clone https://github.com/your-username/cta-gutenberg-block.git
cd cta-gutenberg-block
npm install
npm run build