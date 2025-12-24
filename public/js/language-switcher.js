class LanguageSwitcher {
    constructor() {
        this.supportedLanguages = window.geoService.getSupportedLanguages();
        this.init();
    }

    init() {
        this.createSwitcher();
        this.bindEvents();
    }

    // createSwitcher() {
    //     // Create language switcher container
    //     const switcher = document.createElement('div');
    //     switcher.id = 'languageSwitcher';
    //     switcher.className = 'fixed top-4 right-4 z-50';

    //     // Create dropdown button
    //     const dropdown = document.createElement('div');
    //     dropdown.className = 'relative inline-block text-left';

    //     const button = document.createElement('button');
    //     button.type = 'button';
    //     button.className = 'inline-flex justify-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500';
    //     button.id = 'languageButton';
    //     button.innerHTML = `
    //         <span id="currentLanguage">${this.supportedLanguages[window.i18n.getCurrentLanguage()]}</span>
    //         <svg class="-mr-1 ml-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    //             <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd" />
    //         </svg>
    //     `;

    //     // Create dropdown menu
    //     const menu = document.createElement('div');
    //     menu.className = 'origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden';
    //     menu.id = 'languageMenu';

    //     const menuItems = Object.entries(this.supportedLanguages).map(([code, name]) => {
    //         return `
    //             <button class="language-option w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900" data-lang="${code}">
    //                 ${name}
    //             </button>
    //         `;
    //     }).join('');

    //     menu.innerHTML = `<div class="py-1">${menuItems}</div>`;

    //     dropdown.appendChild(button);
    //     dropdown.appendChild(menu);
    //     switcher.appendChild(dropdown);

    //     // Add to page
    //     document.body.appendChild(switcher);
    // }

    bindEvents() {
        const button = document.getElementById('languageButton');
        const menu = document.getElementById('languageMenu');

        // Toggle dropdown
        button.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!button.contains(e.target)) {
                menu.classList.add('hidden');
            }
        });

        // Language selection
        document.querySelectorAll('.language-option').forEach(option => {
            option.addEventListener('click', async (e) => {
                const lang = e.target.dataset.lang;

                // Find a country code that maps to this language
                const countryCode = this.findCountryCodeForLanguage(lang);
                await window.i18n.setLanguage(lang, countryCode);

                document.getElementById('currentLanguage').textContent = this.supportedLanguages[lang];
                menu.classList.add('hidden');
            });
        });
    }

    findCountryCodeForLanguage(languageCode) {
        // Get the language mapping from geo service
        const mapping = window.geoService.languageMapping;

        // Find the first country that maps to this language
        for (const [countryCode, lang] of Object.entries(mapping)) {
            if (lang === languageCode) {
                return countryCode;
            }
        }

        // Default fallback
        return 'US';
    }
}

// Initialize language switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LanguageSwitcher();
});
