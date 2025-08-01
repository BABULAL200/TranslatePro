/**
 * Navigation and form handling for Normal Website.
 *
 * Public API (exposed via window.NormalSite):
 *   - init()
 *   - navigateTo(pageName)
 *   - validateContactForm(formData)
 *   - sendContact(formData)
 */

(() => {
  'use strict';

  /**
   * Initializes the website: attaches navigation click handlers and contact form listener.
   * This is called automatically on DOMContentLoaded but can be called manually as well.
   */
  function init() {
    // Navigation link handling
    document.querySelectorAll('nav a').forEach(anchor => {
      anchor.addEventListener('click', event => {
        event.preventDefault();
        navigateTo(anchor.dataset.page);
      });
    });

    // Contact form submission handling
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', async event => {
        event.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const validation = validateContactForm(data);
        if (!validation.valid) {
          showMessage(validation.error, true);
          return;
        }

        await sendContact(data);
      });
    }
  }

  /**
   * Navigates to the specified page by showing the corresponding section and updating nav links.
   *
   * @param {string} pageName - One of 'home', 'about', or 'contact'.
   */
  function navigateTo(pageName) {
    if (!pageName) return;

    // Toggle page sections
    document.querySelectorAll('section.page').forEach(section => {
      section.classList.toggle('active', section.id === pageName);
    });

    // Toggle active nav link styling
    document.querySelectorAll('nav a').forEach(anchor => {
      anchor.classList.toggle('active', anchor.dataset.page === pageName);
    });
  }

  /**
   * Validates the contact form data.
   *
   * @param {Object} data - Object containing name, email, and message keys.
   * @returns {{valid: boolean, error?: string}}
   */
  function validateContactForm(data) {
    if (!data.name || !data.email || !data.message) {
      return { valid: false, error: 'All fields are required.' };
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email)) {
      return { valid: false, error: 'Invalid email format.' };
    }

    return { valid: true };
  }

  /**
   * Simulates sending contact information to a backend service.
   * In a real-world application you would replace this with a fetch() call.
   *
   * @param {Object} data - The validated contact form data.
   * @returns {Promise<void>}
   */
  async function sendContact(data) {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 500));
    showMessage('Thank you! Your message has been sent.', false);
  }

  /**
   * Displays a success or error message beneath the contact form.
   *
   * @param {string} message - The text to display.
   * @param {boolean} isError - Whether the message represents an error.
   */
  function showMessage(message, isError) {
    const output = document.getElementById('contactMsg');
    if (!output) return;
    output.textContent = message;
    output.classList.remove('hidden');
    output.style.color = isError ? 'red' : 'green';
  }

  // Expose public API for external use or testing
  window.NormalSite = {
    init,
    navigateTo,
    validateContactForm,
    sendContact
  };

  // Automatically initialize when DOM is ready
  document.addEventListener('DOMContentLoaded', init);
})();