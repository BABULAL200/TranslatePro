// ===========================================
// LANGUAGEPRO - COMPREHENSIVE WEBSITE SCRIPT
// ===========================================

// Navigation functionality
class Navigation {
    constructor() {
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        // Mobile menu toggle
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('active');
            });
        }
        
        // Close mobile menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
            });
        });
        
        // Smooth scrolling for navigation links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });
    }
}

// Translation API simulation and functionality
class TranslationAPI {
    constructor(apiKey = 'demo-key') {
        this.apiKey = apiKey;
        this.baseUrl = 'https://api.languagepro.com/v1';
        
        // Simulated translations for demo
        this.translations = {
            'en-hi': {
                'hello': 'नमस्ते',
                'world': 'दुनिया',
                'thank you': 'धन्यवाद',
                'how are you': 'आप कैसे हैं',
                'good morning': 'सुप्रभात',
                'goodbye': 'अलविदा',
                'yes': 'हाँ',
                'no': 'नहीं',
                'please': 'कृपया',
                'sorry': 'माफ़ करें'
            },
            'hi-en': {
                'नमस्ते': 'hello',
                'दुनिया': 'world',
                'धन्यवाद': 'thank you',
                'आप कैसे हैं': 'how are you',
                'सुप्रभात': 'good morning',
                'अलविदा': 'goodbye',
                'हाँ': 'yes',
                'नहीं': 'no',
                'कृपया': 'please',
                'माफ़ करें': 'sorry'
            },
            'en-es': {
                'hello': 'hola',
                'world': 'mundo',
                'thank you': 'gracias',
                'how are you': 'cómo estás',
                'good morning': 'buenos días',
                'goodbye': 'adiós',
                'yes': 'sí',
                'no': 'no',
                'please': 'por favor',
                'sorry': 'lo siento'
            },
            'en-fr': {
                'hello': 'salut',
                'world': 'monde',
                'thank you': 'merci',
                'how are you': 'comment allez-vous',
                'good morning': 'bonjour',
                'goodbye': 'au revoir',
                'yes': 'oui',
                'no': 'non',
                'please': 's\'il vous plaît',
                'sorry': 'désolé'
            }
        };
    }
    
    async translate({ text, from, to }) {
        // Simulate API delay
        await this.delay(500);
        
        const langPair = `${from}-${to}`;
        const translationMap = this.translations[langPair];
        
        if (!translationMap) {
            throw new Error(`Translation pair ${langPair} not supported`);
        }
        
        // Simple word-by-word translation
        const words = text.toLowerCase().split(' ');
        const translatedWords = words.map(word => {
            return translationMap[word] || word;
        });
        
        const translatedText = translatedWords.join(' ');
        
        return {
            success: true,
            data: {
                translatedText: translatedText,
                from: from,
                to: to,
                confidence: 0.95
            }
        };
    }
    
    async detectLanguage(text) {
        await this.delay(300);
        
        // Simple language detection based on character patterns
        const hindiPattern = /[\u0900-\u097F]/;
        const spanishPattern = /[ñáéíóúü]/i;
        const frenchPattern = /[àâäçéèêëïîôùûüÿ]/i;
        
        let detectedLanguage = 'en'; // default
        let confidence = 0.7;
        
        if (hindiPattern.test(text)) {
            detectedLanguage = 'hi';
            confidence = 0.9;
        } else if (spanishPattern.test(text)) {
            detectedLanguage = 'es';
            confidence = 0.85;
        } else if (frenchPattern.test(text)) {
            detectedLanguage = 'fr';
            confidence = 0.85;
        }
        
        return {
            success: true,
            data: {
                detectedLanguage: detectedLanguage,
                confidence: confidence
            }
        };
    }
    
    async getSupportedLanguages() {
        await this.delay(200);
        
        return {
            success: true,
            data: {
                languages: [
                    { code: 'en', name: 'English' },
                    { code: 'hi', name: 'Hindi' },
                    { code: 'es', name: 'Spanish' },
                    { code: 'fr', name: 'French' },
                    { code: 'de', name: 'German' }
                ]
            }
        };
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Translation Widget Component
class TranslationWidget {
    constructor(options = {}) {
        this.options = {
            apiKey: options.apiKey || 'demo-key',
            containerId: options.containerId || 'translation-widget',
            defaultFrom: options.defaultFrom || 'en',
            defaultTo: options.defaultTo || 'hi',
            onTranslate: options.onTranslate || null,
            ...options
        };
        
        this.api = new TranslationAPI(this.options.apiKey);
        this.debounceTimer = null;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        const inputText = document.getElementById('inputText');
        const fromLang = document.getElementById('fromLang');
        const toLang = document.getElementById('toLang');
        
        if (inputText) {
            inputText.addEventListener('input', (e) => {
                this.updateCharCount(e.target.value);
                this.debouncedTranslate();
            });
        }
        
        if (fromLang) {
            fromLang.addEventListener('change', () => {
                this.debouncedTranslate();
            });
        }
        
        if (toLang) {
            toLang.addEventListener('change', () => {
                this.debouncedTranslate();
            });
        }
    }
    
    updateCharCount(text) {
        const charCount = document.getElementById('charCount');
        if (charCount) {
            charCount.textContent = text.length;
            
            // Update color based on limit
            if (text.length > 4500) {
                charCount.style.color = '#ef4444';
            } else if (text.length > 4000) {
                charCount.style.color = '#f59e0b';
            } else {
                charCount.style.color = '#64748b';
            }
        }
    }
    
    debouncedTranslate() {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.translateText();
        }, 500);
    }
    
    async translateText() {
        const inputText = document.getElementById('inputText');
        const outputText = document.getElementById('outputText');
        const fromLang = document.getElementById('fromLang');
        const toLang = document.getElementById('toLang');
        
        if (!inputText || !outputText || !fromLang || !toLang) return;
        
        const text = inputText.value.trim();
        if (!text) {
            outputText.value = '';
            return;
        }
        
        if (text.length > 5000) {
            outputText.value = 'Text too long. Maximum 5000 characters allowed.';
            return;
        }
        
        try {
            outputText.value = 'Translating...';
            
            const result = await this.api.translate({
                text: text,
                from: fromLang.value,
                to: toLang.value
            });
            
            if (result.success) {
                outputText.value = result.data.translatedText;
                
                if (this.options.onTranslate) {
                    this.options.onTranslate(result);
                }
            } else {
                outputText.value = 'Translation failed. Please try again.';
            }
        } catch (error) {
            console.error('Translation error:', error);
            outputText.value = 'Translation error. Please try again later.';
        }
    }
    
    setLanguages(from, to) {
        const fromLang = document.getElementById('fromLang');
        const toLang = document.getElementById('toLang');
        
        if (fromLang) fromLang.value = from;
        if (toLang) toLang.value = to;
    }
    
    destroy() {
        clearTimeout(this.debounceTimer);
    }
}

// Language Selector Component
class LanguageSelector {
    constructor(options = {}) {
        this.options = {
            containerId: options.containerId || 'language-selector',
            placeholder: options.placeholder || 'Select language...',
            searchable: options.searchable || true,
            onChange: options.onChange || null,
            ...options
        };
        
        this.selectedLanguage = null;
        this.languages = [
            { code: 'en', name: 'English' },
            { code: 'hi', name: 'Hindi' },
            { code: 'es', name: 'Spanish' },
            { code: 'fr', name: 'French' },
            { code: 'de', name: 'German' }
        ];
        
        this.init();
    }
    
    init() {
        this.render();
        this.bindEvents();
    }
    
    render() {
        const container = document.getElementById(this.options.containerId);
        if (!container) return;
        
        const html = `
            <div class="language-selector-custom">
                <select class="language-select">
                    <option value="">${this.options.placeholder}</option>
                    ${this.languages.map(lang => 
                        `<option value="${lang.code}">${lang.name}</option>`
                    ).join('')}
                </select>
            </div>
        `;
        
        container.innerHTML = html;
    }
    
    bindEvents() {
        const select = document.querySelector(`#${this.options.containerId} .language-select`);
        if (select) {
            select.addEventListener('change', (e) => {
                this.selectedLanguage = e.target.value;
                if (this.options.onChange) {
                    const language = this.languages.find(lang => lang.code === e.target.value);
                    this.options.onChange(language);
                }
            });
        }
    }
    
    setLanguage(code) {
        const select = document.querySelector(`#${this.options.containerId} .language-select`);
        if (select) {
            select.value = code;
            this.selectedLanguage = code;
        }
    }
    
    getSelectedLanguage() {
        return this.languages.find(lang => lang.code === this.selectedLanguage);
    }
    
    refresh() {
        this.render();
        this.bindEvents();
    }
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function swapLanguages() {
    const fromLang = document.getElementById('fromLang');
    const toLang = document.getElementById('toLang');
    const inputText = document.getElementById('inputText');
    const outputText = document.getElementById('outputText');
    
    if (fromLang && toLang) {
        // Swap language selections
        const temp = fromLang.value;
        fromLang.value = toLang.value;
        toLang.value = temp;
        
        // Swap text content
        if (inputText && outputText) {
            const tempText = inputText.value;
            inputText.value = outputText.value;
            outputText.value = tempText;
        }
        
        // Trigger translation if there's text
        if (window.translationWidget && inputText.value.trim()) {
            window.translationWidget.translateText();
        }
    }
}

async function copyTranslation() {
    const outputText = document.getElementById('outputText');
    if (outputText && outputText.value) {
        try {
            await navigator.clipboard.writeText(outputText.value);
            
            // Visual feedback
            const copyBtn = event.target;
            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✓';
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 1000);
            
            showNotification('Translation copied to clipboard!', 'success');
        } catch (error) {
            console.error('Failed to copy:', error);
            showNotification('Failed to copy translation', 'error');
        }
    }
}

function speakTranslation() {
    const outputText = document.getElementById('outputText');
    const toLang = document.getElementById('toLang');
    
    if (outputText && outputText.value && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(outputText.value);
        
        // Set language based on target language
        const langMap = {
            'en': 'en-US',
            'hi': 'hi-IN',
            'es': 'es-ES',
            'fr': 'fr-FR',
            'de': 'de-DE'
        };
        
        if (toLang && langMap[toLang.value]) {
            utterance.lang = langMap[toLang.value];
        }
        
        utterance.rate = 0.8;
        utterance.pitch = 1;
        
        speechSynthesis.speak(utterance);
        
        showNotification('Playing translation...', 'info');
    } else {
        showNotification('Speech synthesis not supported', 'error');
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 24px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '10000',
        transform: 'translateX(400px)',
        transition: 'transform 0.3s ease',
        maxWidth: '300px'
    });
    
    // Set background color based on type
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Contact form handler
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Simulate form submission
    const submitButton = event.target.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';
    
    setTimeout(() => {
        // Reset form
        event.target.reset();
        
        // Reset button
        submitButton.disabled = false;
        submitButton.textContent = originalText;
        
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        
        console.log('Contact form submitted:', data);
    }, 2000);
}

// Animation observers for scroll effects
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .api-section, .component-docs, .example-section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation
    window.navigation = new Navigation();
    
    // Initialize translation widget
    window.translationWidget = new TranslationWidget({
        onTranslate: (result) => {
            console.log('Translation completed:', result);
        }
    });
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize syntax highlighting if Prism is loaded
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
    
    console.log('LanguagePro website initialized successfully!');
});

// Global API for external use
window.LanguagePro = {
    TranslationAPI,
    TranslationWidget,
    LanguageSelector,
    scrollToSection,
    swapLanguages,
    copyTranslation,
    speakTranslation,
    showNotification
};

// Export for use as module (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        TranslationAPI,
        TranslationWidget,
        LanguageSelector
    };
}