class HindiEnglishTranslator {
    constructor() {
        this.currentDirection = 'en-hi';
        this.initializeElements();
        this.bindEvents();
        this.loadDictionary();
    }

    initializeElements() {
        this.inputText = document.getElementById('input-text');
        this.outputText = document.getElementById('output-text');
        this.translateBtn = document.getElementById('translate-btn');
        this.swapBtn = document.getElementById('swap-btn');
        this.copyBtn = document.getElementById('copy-btn');
        this.charCount = document.querySelector('.char-count');
        this.langBtns = document.querySelectorAll('.lang-btn');
    }

    bindEvents() {
        this.translateBtn.addEventListener('click', () => this.translate());
        this.swapBtn.addEventListener('click', () => this.swapLanguages());
        this.copyBtn.addEventListener('click', () => this.copyTranslation());
        
        this.inputText.addEventListener('input', () => this.updateCharCount());
        this.inputText.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.translate();
            }
        });

        this.langBtns.forEach(btn => {
            btn.addEventListener('click', () => this.setDirection(btn.dataset.direction));
        });
    }

    loadDictionary() {
        // Basic dictionary - in a real app, you'd use an API
        this.dictionary = {
            'en-hi': {
                'hello': 'नमस्ते',
                'goodbye': 'अलविदा',
                'thank you': 'धन्यवाद',
                'please': 'कृपया',
                'yes': 'हाँ',
                'no': 'नहीं',
                'water': 'पानी',
                'food': 'खाना',
                'house': 'घर',
                'love': 'प्रेम',
                'friend': 'दोस्त',
                'family': 'परिवार',
                'good': 'अच्छा',
                'bad': 'बुरा',
                'big': 'बड़ा',
                'small': 'छोटा',
                'book': 'किताब',
                'school': 'स्कूल',
                'teacher': 'शिक्षक',
                'student': 'छात्र',
                'time': 'समय',
                'money': 'पैसा'
            },
            'hi-en': {
                'नमस्ते': 'hello',
                'अलविदा': 'goodbye',
                'धन्यवाद': 'thank you',
                'कृपया': 'please',
                'हाँ': 'yes',
                'नहीं': 'no',
                'पानी': 'water',
                'खाना': 'food',
                'घर': 'house',
                'प्रेम': 'love',
                'दोस्त': 'friend',
                'परिवार': 'family',
                'अच्छा': 'good',
                'बुरा': 'bad',
                'बड़ा': 'big',
                'छोटा': 'small',
                'किताब': 'book',
                'स्कूल': 'school',
                'शिक्षक': 'teacher',
                'छात्र': 'student',
                'समय': 'time',
                'पैसा': 'money'
            }
        };
    }

    setDirection(direction) {
        this.currentDirection = direction;
        
        // Update active button
        this.langBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.direction === direction);
        });

        // Update placeholder
        const placeholder = direction === 'en-hi' 
            ? 'Type English text here...' 
            : 'यहाँ हिंदी टेक्स्ट टाइप करें...';
        this.inputText.placeholder = placeholder;

        // Clear previous translation
        this.clearOutput();
    }

    swapLanguages() {
        const newDirection = this.currentDirection === 'en-hi' ? 'hi-en' : 'en-hi';
        
        // Swap text content
        const inputValue = this.inputText.value;
        const outputValue = this.outputText.textContent;
        
        if (outputValue && outputValue !== 'Translation will appear here...') {
            this.inputText.value = outputValue;
            this.outputText.textContent = inputValue;
        }
        
        this.setDirection(newDirection);
        this.updateCharCount();
    }

    async translate() {
        const text = this.inputText.value.trim();
        
        if (!text) {
            this.showError('Please enter some text to translate');
            return;
        }

        this.setLoading(true);

        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 500));
            
            const translation = this.performTranslation(text);
            this.displayTranslation(translation);
        } catch (error) {
            this.showError('Translation failed. Please try again.');
        } finally {
            this.setLoading(false);
        }
    }

    performTranslation(text) {
        const dict = this.dictionary[this.currentDirection];
        const words = text.toLowerCase().split(/\s+/);
        
        const translatedWords = words.map(word => {
            // Remove punctuation for lookup
            const cleanWord = word.replace(/[^\w\u0900-\u097F]/g, '');
            return dict[cleanWord] || word;
        });

        return translatedWords.join(' ');
    }

    displayTranslation(translation) {
        this.outputText.textContent = translation;
        this.outputText.classList.add('has-content');
        this.copyBtn.style.display = 'block';
    }

    setLoading(isLoading) {
        if (isLoading) {
            this.translateBtn.innerHTML = '<span class="loading"></span> Translating...';
            this.translateBtn.disabled = true;
        } else {
            this.translateBtn.innerHTML = 'Translate';
            this.translateBtn.disabled = false;
        }
    }

    showError(message) {
        this.outputText.textContent = `❌ ${message}`;
        this.outputText.classList.remove('has-content');
        this.copyBtn.style.display = 'none';
    }

    clearOutput() {
        this.outputText.textContent = 'Translation will appear here...';
        this.outputText.classList.remove('has-content');
        this.copyBtn.style.display = 'none';
    }

    updateCharCount() {
        const length = this.inputText.value.length;
        this.charCount.textContent = `${length}/500`;
        
        if (length > 450) {
            this.charCount.style.color = '#dc3545';
        } else {
            this.charCount.style.color = '#6c757d';
        }
    }

    async copyTranslation() {
        try {
            await navigator.clipboard.writeText(this.outputText.textContent);
            
            // Show feedback
            const originalText = this.copyBtn.textContent;
            this.copyBtn.textContent = '✓ Copied!';
            this.copyBtn.style.background = '#28a745';
            
            setTimeout(() => {
                this.copyBtn.textContent = originalText;
                this.copyBtn.style.background = '#667eea';
            }, 2000);
        } catch (error) {
            console.error('Failed to copy text:', error);
        }
    }
}

// Initialize the translator when page loads
document.addEventListener('DOMContentLoaded', () => {
    new HindiEnglishTranslator();
});const toggleBtn = document.getElementById("dark-mode-toggle");

// Load saved mode
if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️ Light Mode";
}

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("darkMode", "enabled");
        toggleBtn.textContent = "☀️ Light Mode";
    } else {
        localStorage.setItem("darkMode", "disabled");
        toggleBtn.textContent = "🌙 Dark Mode";
    }
});