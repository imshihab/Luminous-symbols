# Luminous Symbols (Unofficial Preview)

A lightweight preview project for the **Luminous Symbols** icon font extracted from Google Gemini’s source code.

This repository is for **visual reference and research purposes only**.

> All icon assets belong to Google. This project is not affiliated with, endorsed by, or connected to Google.

---

## 📦 Contents

- `index.html` – Icon preview demo page
- `index.css` – Styling + font setup
- `fonts/` – Contains the `.woff2` icon font file

---

## 🧩 Usage

The icon font is loaded via CSS using `@font-face`:

```css
@font-face {
    font-family: "LuminousSymbols";
    src: url("fonts/Luminous_Symbols.woff2")format('woff2');
}
```

Then used like:

```css
.icon {
  font-family: "Luminous Symbols";
}
```

## 📁 Project Structure
```
.
├── index.html
├── index.css
├── fonts/
│   └── Luminous_Symbols.woff2
└── README.md
```

## ⚠️ Disclaimer

This repository does not claim ownership of any icon assets.

All rights belong to their respective owner:
[Google](https://www.google.com)

This project is shared strictly for educational, archival, and UI exploration purposes.


