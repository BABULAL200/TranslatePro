# Normal Website

A simple single-page website built with plain HTML, CSS, and vanilla JavaScript. Use it as a lightweight starter template or an educational example.

## Quick Start

1. Clone or download this repository.
2. Open `index.html` in any modern browser – no build step required.
3. Explore the Home, About, and Contact sections to see the site in action.

## Project Structure

```text
/
├── index.html        # Entry point
├── styles.css        # Styling rules
├── script.js         # Interactive logic + public JS API
└── docs/
    └── API.md        # Detailed API reference with examples
```

## Public JavaScript API

The site exposes a global `NormalSite` object with the following functions:

| Function | Description |
|----------|-------------|
| `init()` | Bootstraps the website: attaches event listeners. Called automatically on `DOMContentLoaded`. |
| `navigateTo(page)` | Switches the visible section to `'home'`, `'about'`, or `'contact'`. |
| `validateContactForm(data)` | Validates `{name, email, message}`. Returns `{valid, error?}`. |
| `sendContact(data)` | Simulates sending data; resolves once "sent". |

Full documentation and runnable examples are available in [`docs/API.md`](docs/API.md).

## Components

* **Navbar** – Located in `<header>`, links are bound to `navigateTo()`.
* **Sections** – Three main sections (`home`, `about`, `contact`) toggle visibility via CSS.
* **Footer** – Static informational footer.

## Contributing

Pull requests are welcome! Please follow conventional commit messages and keep code style consistent.

## License

MIT © 2025