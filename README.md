# LanguagePro - Advanced Translation Platform

A comprehensive, modern translation website with API documentation, component library, and developer tools.

## 🌟 Features

- **Modern UI/UX**: Clean, responsive design with smooth animations
- **Real-time Translation**: Instant translation with debounced input
- **Multi-language Support**: Support for 5+ languages (English, Hindi, Spanish, French, German)
- **API Documentation**: Complete RESTful API documentation with examples
- **Component Library**: Ready-to-use JavaScript components
- **Developer Tools**: SDKs and integration examples for multiple platforms
- **Interactive Examples**: Live code examples for React, Node.js, Python, and cURL
- **Mobile Responsive**: Fully responsive design for all devices
- **Accessibility**: WCAG compliant with proper semantic markup

## 🚀 Quick Start

1. **Clone or download** the repository
2. **Open** `index.html` in your browser
3. **Start translating** - no setup required!

## 📁 Project Structure

```
languagepro/
├── index.html          # Main website file
├── style.css           # Comprehensive styling
├── app.js             # JavaScript functionality
└── README.md          # Documentation (this file)
```

## 🎯 Sections Overview

### 1. Home/Hero Section
- Eye-catching gradient background with grid pattern
- Call-to-action buttons for main features
- Responsive design with smooth animations

### 2. Features Section
- Grid layout showcasing platform capabilities
- Hover effects and animations
- Icon-based feature cards

### 3. Translation Tool
- Real-time translation with debounced input
- Language selection dropdowns
- Character counter with visual feedback
- Copy and text-to-speech functionality
- Language swap feature

### 4. API Documentation
- Complete REST API documentation
- Authentication guide
- Request/response examples
- Error handling documentation
- Interactive code blocks with syntax highlighting

### 5. Component Library
- **TranslationWidget**: Embeddable translation component
- **LanguageSelector**: Dropdown component for language selection
- **TranslationAPI**: JavaScript client for API interaction
- Detailed props and methods documentation

### 6. Integration Examples
- **React**: Component integration example
- **Node.js**: Server-side implementation
- **Python**: API client implementation
- **cURL**: Command-line examples

### 7. Contact & Support
- Contact form with validation
- Support information
- Email integration

## 🛠️ API Reference

### Base URL
```
https://api.languagepro.com/v1
```

### Authentication
```http
Authorization: Bearer YOUR_API_KEY
```

### Endpoints

#### Translate Text
```http
POST /translate
Content-Type: application/json

{
  "text": "Hello, world!",
  "from": "en",
  "to": "hi"
}
```

#### Get Supported Languages
```http
GET /languages
```

#### Detect Language
```http
POST /detect
Content-Type: application/json

{
  "text": "Bonjour le monde"
}
```

## 💻 JavaScript Components

### TranslationWidget

```javascript
const widget = new TranslationWidget({
  apiKey: 'your-api-key',
  containerId: 'translation-widget',
  defaultFrom: 'en',
  defaultTo: 'hi',
  onTranslate: (result) => {
    console.log('Translation:', result);
  }
});
```

#### Methods
- `translate(text, from, to)` - Translate text
- `setLanguages(from, to)` - Set language pair
- `destroy()` - Clean up component

### TranslationAPI

```javascript
const api = new TranslationAPI('your-api-key');

// Translate text
const result = await api.translate({
  text: 'Hello world',
  from: 'en',
  to: 'hi'
});

// Detect language
const detection = await api.detectLanguage('Bonjour');

// Get supported languages
const languages = await api.getSupportedLanguages();
```

### LanguageSelector

```javascript
const selector = new LanguageSelector({
  containerId: 'language-selector',
  placeholder: 'Select language...',
  searchable: true,
  onChange: (language) => {
    console.log('Selected:', language);
  }
});
```

## 🎨 Styling & Theming

The website uses a modern design system with:

- **Colors**: Blue primary (#2563eb), neutral grays
- **Typography**: Inter font family for clean readability
- **Spacing**: Consistent 8px grid system
- **Animations**: Smooth transitions and hover effects
- **Responsive**: Mobile-first approach with breakpoints

### CSS Custom Properties
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #64748b;
  --success-color: #10b981;
  --error-color: #ef4444;
  --border-radius: 8px;
  --spacing-unit: 1rem;
}
```

## 📱 Responsive Design

- **Desktop**: Full layout with sidebar navigation
- **Tablet**: Stacked layout with touch-friendly controls
- **Mobile**: Single column with hamburger menu

### Breakpoints
- Mobile: `max-width: 768px`
- Small mobile: `max-width: 480px`

## 🔧 Browser Support

- **Modern browsers**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Features used**: 
  - CSS Grid & Flexbox
  - ES6+ JavaScript
  - Fetch API
  - Intersection Observer
  - Speech Synthesis API

## 🚀 Performance Features

- **Debounced translation**: Reduces API calls during typing
- **Lazy loading**: Components load as needed
- **Optimized animations**: GPU-accelerated transforms
- **Minimal dependencies**: Vanilla JavaScript with optional Prism.js

## 🎯 Accessibility

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **Keyboard navigation**: Full keyboard support
- **Screen reader friendly**: ARIA labels and descriptions
- **Color contrast**: WCAG AA compliant colors
- **Focus management**: Visible focus indicators

## 🔐 Security Features

- **Input validation**: Client-side validation for all forms
- **XSS prevention**: Proper input sanitization
- **CORS ready**: Configurable for production environments

## 🛠️ Development

### Local Development
1. Open `index.html` in a modern web browser
2. No build process required - everything runs in the browser
3. Use browser dev tools for debugging

### Production Deployment
1. Upload files to your web server
2. Configure HTTPS (recommended)
3. Update API endpoints in `app.js`
4. Set up proper CORS headers

## 📚 Usage Examples

### Basic Translation
```javascript
// Initialize the API
const api = new LanguagePro.TranslationAPI('your-api-key');

// Translate text
try {
  const result = await api.translate({
    text: 'Hello world',
    from: 'en',
    to: 'hi'
  });
  console.log(result.data.translatedText); // "हैलो वर्ल्ड"
} catch (error) {
  console.error('Translation failed:', error);
}
```

### Custom Widget
```javascript
// Create custom translation widget
const customWidget = new LanguagePro.TranslationWidget({
  apiKey: 'your-api-key',
  containerId: 'my-translator',
  defaultFrom: 'en',
  defaultTo: 'es',
  onTranslate: (result) => {
    // Handle translation result
    document.getElementById('output').textContent = result.data.translatedText;
  }
});
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

- **Email**: [bpsanchori5@gmail.com](mailto:bpsanchori5@gmail.com)
- **Documentation**: [API Documentation](#api-docs)
- **Issues**: Report bugs or request features

## 🎉 Acknowledgments

- **Design inspiration**: Modern web design trends
- **Icons**: Unicode emoji characters
- **Fonts**: Google Fonts (Inter)
- **Syntax highlighting**: Prism.js library

---

**Built with ❤️ by BP Sanchore**

*LanguagePro - Breaking language barriers with technology*