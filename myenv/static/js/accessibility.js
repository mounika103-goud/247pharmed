class AccessibilityManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.language = localStorage.getItem('language') || 'en';
        this.contrast = localStorage.getItem('contrast') || 'normal';
        this.initializeSettings();
        this.initializeChatbot();
        this.initializeVoiceSearch();
    }

    initializeSettings() {
        document.documentElement.setAttribute('data-theme', this.theme);
        document.documentElement.setAttribute('data-contrast', this.contrast);
        document.documentElement.lang = this.language;
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        document.documentElement.setAttribute('data-theme', this.theme);
    }

    setLanguage(lang) {
        this.language = lang;
        localStorage.setItem('language', lang);
        document.documentElement.lang = lang;
        this.translatePage();
    }

    toggleContrast() {
        this.contrast = this.contrast === 'normal' ? 'high' : 'normal';
        localStorage.setItem('contrast', this.contrast);
        document.documentElement.setAttribute('data-contrast', this.contrast);
    }

    initializeVoiceSearch() {
        if ('webkitSpeechRecognition' in window) {
            const recognition = new webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.lang = this.language;

            recognition.onresult = (event) => {
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    searchInput.value = event.results[0][0].transcript;
                    searchInput.dispatchEvent(new Event('input'));
                }
            };

            // Add voice search button
            const searchContainer = document.querySelector('.search-container');
            if (searchContainer) {
                const voiceButton = document.createElement('button');
                voiceButton.className = 'btn voice-btn';
                voiceButton.innerHTML = '<i class="fas fa-microphone"></i>';
                voiceButton.onclick = () => recognition.start();
                searchContainer.appendChild(voiceButton);
            }
        }
    }

    initializeChatbot() {
        const chatbot = {
            isOpen: false,
            messages: [],

            toggle() {
                this.isOpen = !this.isOpen;
                const chatWindow = document.getElementById('chatWindow');
                chatWindow.style.display = this.isOpen ? 'block' : 'none';
            },

            async sendMessage(message) {
                this.messages.push({ role: 'user', content: message });
                // Add AI response logic here
                const response = await this.getAIResponse(message);
                this.messages.push({ role: 'assistant', content: response });
                this.updateChat();
            },

            async getAIResponse(message) {
                // Implement AI response logic
                return "I'm here to help! How can I assist you?";
            },

            updateChat() {
                const chatContent = document.getElementById('chatContent');
                chatContent.innerHTML = this.messages.map(msg => `
                    <div class="chat-message ${msg.role}">
                        <div class="message-content">${msg.content}</div>
                    </div>
                `).join('');
                chatContent.scrollTop = chatContent.scrollHeight;
            }
        };

        window.aiAssistant = chatbot;
    }

    translatePage() {
        // Implement translation logic here
        const translations = {
            en: { search: 'Search', home: 'Home' },
            hi: { search: 'खोज', home: 'होम' },
            te: { search: 'వెతకండి', home: 'హోమ్' }
        };

        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            element.textContent = translations[this.language][key] || element.textContent;
        });
    }
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', () => {
    window.accessibility = new AccessibilityManager();
});
