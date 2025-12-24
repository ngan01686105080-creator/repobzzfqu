class LanguageDetector {
    constructor() {
        this.detectedCountry = null;
        this.detectedLanguage = null;
        this.isFirstVisit = false;
        this.init();
    }

    async init() {
        // Check if this is first visit or if we need to show language detection
        const hasVisitedBefore = localStorage.getItem('has-visited-before');
        const savedCountry = localStorage.getItem('user-country-code');
        const savedLanguage = localStorage.getItem('preferred-language');

        if (!hasVisitedBefore) {
            // First visit - detect language
            this.isFirstVisit = true;
            await this.detectAndShowLanguage();
            localStorage.setItem('has-visited-before', 'true');
        } else if (savedCountry && !savedLanguage) {
            // Has country but no manual language selection - show detection
            await this.showLanguageConfirmation(savedCountry);
        }
    }

    async detectAndShowLanguage() {
        try {
            const countryCode = await window.geoService.getCountryCode();
            const languageCode = window.geoService.getLanguageFromCountry(countryCode);

            this.detectedCountry = countryCode;
            this.detectedLanguage = languageCode;

            // Show language detection notification
            this.showLanguageNotification(countryCode, languageCode);
        } catch (error) {
            console.error('Language detection failed:', error);
            // Fallback to English
            this.showLanguageNotification('US', 'en');
        }
    }

    async showLanguageConfirmation(countryCode) {
        const languageCode = window.geoService.getLanguageFromCountry(countryCode);
        this.showLanguageNotification(countryCode, languageCode, false);
    }

    showLanguageNotification(countryCode, languageCode, isFirstVisit = true) {
        const languageNames = window.geoService.getSupportedLanguages();
        const languageName = languageNames[languageCode] || languageCode.toUpperCase();

        // Get country flag emoji (simplified mapping)
        const countryFlags = {
            'VN': '🇻🇳', 'US': '🇺🇸', 'GB': '🇬🇧', 'FR': '🇫🇷', 'DE': '🇩🇪',
            'ES': '🇪🇸', 'IT': '🇮🇹', 'JP': '🇯🇵', 'KR': '🇰🇷', 'CN': '🇨🇳',
            'TH': '🇹🇭', 'ID': '🇮🇩', 'MY': '🇲🇾', 'IN': '🇮🇳', 'RU': '🇷🇺',
            'BR': '🇧🇷', 'MX': '🇲🇽', 'AR': '🇦🇷', 'CO': '🇨🇴', 'PE': '🇵🇪'
        };
        const flag = countryFlags[countryCode] || '🌍';

        const message = isFirstVisit
            ? `We detected you're in ${flag} and set your language to ${languageName}. Is this correct?`
            : `Based on your location ${flag}, we recommend ${languageName}. Would you like to switch?`;

        // Create notification element
        const notification = document.createElement('div');
        notification.id = 'languageDetectionNotification';
        notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-md w-full mx-4';
        notification.innerHTML = `
            <div class="flex items-start justify-between">
                <div class="flex items-start space-x-3">
                    <div class="text-2xl">${flag}</div>
                    <div class="flex-1">
                        <p class="text-sm text-gray-700">${message}</p>
                    </div>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <div class="flex space-x-2 mt-3">
                <button id="confirmLanguage" class="flex-1 bg-blue-500 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-600 transition-colors">
                    Yes, use ${languageName}
                </button>
                <button id="changeLanguage" class="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-md text-sm hover:bg-gray-300 transition-colors">
                    Choose different language
                </button>
            </div>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Add event listeners
        document.getElementById('confirmLanguage').addEventListener('click', async () => {
            await window.i18n.setLanguage(languageCode, countryCode);
            notification.remove();
            this.showSuccessMessage(languageName);
        });

        document.getElementById('changeLanguage').addEventListener('click', () => {
            notification.remove();
            // Highlight the language switcher for manual selection
            const switcher = document.getElementById('languageSwitcher');
            if (switcher) {
                switcher.classList.add('highlight');
                // Remove highlight after 5 seconds
                setTimeout(() => {
                    switcher.classList.remove('highlight');
                }, 5000);
            }
        });

        // Auto-hide after 10 seconds if no interaction
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
    }

    showSuccessMessage(languageName) {
        const success = document.createElement('div');
        success.className = 'fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg';
        success.textContent = `Language set to ${languageName}`;
        document.body.appendChild(success);

        setTimeout(() => {
            success.remove();
        }, 3000);
    }

    // Force re-detection (for testing purposes)
    async forceRedetection() {
        localStorage.removeItem('user-country-code');
        localStorage.removeItem('preferred-language');
        await this.detectAndShowLanguage();
    }
}

// Initialize language detector
const languageDetector = new LanguageDetector();

// Make it globally available
window.languageDetector = languageDetector;
