# API Reference

This document describes the public JavaScript API exposed by **Normal Website**. All methods are available via the global `NormalSite` object.

---

## NormalSite.init()

```js
NormalSite.init()
```

Bootstraps the website by attaching event listeners to navigation links and the contact form. Although it is automatically invoked on `DOMContentLoaded`, you can call it manually if you dynamically inject HTML and need to re-bind listeners.

---

## NormalSite.navigateTo(pageName)

```js
NormalSite.navigateTo('about')
```

Shows the section whose `id` matches `pageName` and updates the active navigation link.

* **Parameters:**
  * `pageName` (`string`) – One of `'home'`, `'about'`, or `'contact'`.
* **Returns:** `void`

---

## NormalSite.validateContactForm(data)

```js
const result = NormalSite.validateContactForm({
  name: 'Alice',
  email: 'alice@example.com',
  message: 'Hello there!'
})

if (!result.valid) {
  console.error(result.error)
}
```

Validates the contact form input.

* **Parameters:**
  * `data` (`object`) – `{ name, email, message }`.
* **Returns:** `object` – `{ valid: boolean, error?: string }`

---

## NormalSite.sendContact(data)

```js
await NormalSite.sendContact({
  name: 'Alice',
  email: 'alice@example.com',
  message: 'Hello there!'
})
```

Simulates sending contact information to a backend service. In production you would replace the internal implementation with a `fetch()` or `XMLHttpRequest` call.

* **Parameters:**
  * `data` (`object`) – The validated form data.
* **Returns:** `Promise<void>`

---

## Example Integration

Below is a minimal example showing how you might integrate the API into another script:

```html
<!-- index.html -->
<script src="script.js"></script>
<script>
  document.addEventListener('DOMContentLoaded', () => {
    // Jump straight to the Contact page on load
    NormalSite.navigateTo('contact');
  });
</script>
```