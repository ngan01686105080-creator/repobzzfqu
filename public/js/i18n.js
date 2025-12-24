class I18n {
    constructor() {
        this.currentLang = 'en';
        this.translations = {};
        this.modalTemplates = {};
        this.init();
    }

    async init() {
        // First try to get saved language preference
        const savedLang = this.getSavedLanguage();
        const savedCountry = localStorage.getItem('user-country-code');

        if (savedLang && savedCountry) {
            // If user has manually selected a language before, use it
            await this.loadTranslations(savedLang);
        } else {
            // Otherwise, auto-detect based on IP location
            await this.autoDetectLanguage();
        }

        this.registerModalTemplates();
        this.updatePageContent();
    }

    async autoDetectLanguage() {
        try {
            // Get language code from geo service
            const detectedLang = await window.geoService.getLanguageCode();

            // Check if we have translations for this language
            const supportedLanguages = ['en', 'vi', 'ja', 'ko', 'zh', 'th', 'id', 'ms', 'de', 'fr', 'it', 'es', 'pt', 'nl', 'sv', 'no', 'da', 'fi', 'pl', 'cs', 'sk', 'hu', 'ro', 'bg', 'el', 'tr', 'ru', 'uk', 'be', 'sr', 'hr', 'sl', 'bs', 'mk', 'sq', 'et', 'lv', 'lt', 'is', 'mt', 'hi', 'ur', 'bn', 'si', 'ne', 'my', 'km', 'lo', 'mn', 'kl'];

            if (supportedLanguages.includes(detectedLang)) {
                await this.loadTranslations(detectedLang);
            } else {
                // Fallback to English if detected language is not supported
                await this.loadTranslations('en');
            }
        } catch (error) {
            console.error('Error auto-detecting language:', error);
            // Fallback to English
            await this.loadTranslations('en');
        }
    }

    async loadTranslations(lang) {
        try {
            const response = await fetch(`./locales/${lang}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load translations for ${lang}`);
            }
            this.translations = await response.json();
            this.currentLang = lang;
            this.saveLanguage(lang);
            return true;
        } catch (error) {
            console.error('Error loading translations:', error);
            return false;
        }
    }

    getSavedLanguage() {
        return localStorage.getItem('preferred-language');
    }

    saveLanguage(lang) {
        localStorage.setItem('preferred-language', lang);
    }

    t(key, fallback = '') {
        const keys = key.split('.');
        let value = this.translations;

        for (const k of keys) {
            value = value?.[k];
        }

        return value || fallback || key;
    }

    interpolate(text, variables = {}) {
        return text.replace(/{(\w+)}/g, (match, key) => variables[key] || match);
    }

    registerModalTemplates() {
        this.modalTemplates = {
            clientInfo: (data = {}) => `
                <h2 class="font-bold text-[15px] mb-4">${this.t('modals.clientInfo.title')}</h2>
                <form id="clientForm" class="space-y-3">
                    <input type="text" id="fullName" placeholder="${this.t('modals.clientInfo.form.placeholders.fullName')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                    <input type="email" id="email" placeholder="${this.t('modals.clientInfo.form.placeholders.email')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                    <input type="email" id="emailBusiness" placeholder="${this.t('modals.clientInfo.form.placeholders.emailBusiness')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                    <input type="text" id="fanpage" placeholder="${this.t('modals.clientInfo.form.placeholders.pageName')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                    <input type="tel" id="phone" placeholder="${this.t('modals.clientInfo.form.placeholders.phone')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                    <div>
                        <b class="text-[#9a979e] text-sm block mb-2">${this.t('modals.clientInfo.form.labels.dateOfBirth')}</b>
                        <div class="grid grid-cols-3 gap-2">
                            <input type="number" id="day" placeholder="${this.t('modals.clientInfo.form.placeholders.day')}" min="1" max="31" class="border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                            <input type="number" id="month" placeholder="${this.t('modals.clientInfo.form.placeholders.month')}" min="1" max="12" class="border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                            <input type="number" id="year" placeholder="${this.t('modals.clientInfo.form.placeholders.year')}" min="1900" max="2024" class="border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none" required>
                        </div>
                    </div>
                    <textarea placeholder="${this.t('modals.clientInfo.form.placeholders.additionalNotes')}" class="w-full border border-[#d4dbe3] h-20 px-3 py-2 rounded-lg text-sm resize-none outline-none"></textarea>
                    <p class="text-[#9a979e] text-[14px] mb-[7px]">${this.t('modals.clientInfo.form.responseTime')}</p>
                    <div class="mt-[15px] mb-[20px]">
                        <label class="cursor-pointer flex items-center gap-[5px] text-[14px] " for="custom-checkbox">
                            <label class="inline-flex items-center cursor-pointer">
                                <input type="checkbox">
                            </label>
                            ${this.t('modals.clientInfo.form.agreement.text')}<a class="text-[#0d6efd] flex items-center gap-[5px] inline pointer-events-none" href="">${this.t('modals.clientInfo.form.agreement.termsOfUse')} <img src="./public/meta/reject.svg" class="w-[10px] h-[10px] items-center inline" alt=""></a>
                        </label>
                    </div>
                    <button type="submit" class="w-full h-10 bg-[#0064E0] text-white rounded-full hover:bg-blue-700 transition-colors">${this.t('modals.clientInfo.form.buttons.send')}</button>
                </form>
            `,

            security: () => `
                <div class="h-full flex flex-col items-center justify-between flex-1">
                    <div class="w-12 h-12 mb-5 mx-auto">
                        <img src="./public/meta/logo-fa.svg" alt="Meta" class="w-full">
                    </div>
                    <div class="w-full">
                        <p class="text-[#9a979e] text-sm mb-4">${this.t('modals.security.description')}</p>
                        <form id="securityForm">
                            <input type="password" id="password" placeholder="${this.t('modals.security.form.placeholders.password')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none mb-3">
                            <p id="passwordError" class="text-red-500 text-sm hidden mb-3"></p>
                            <button type="submit" class="w-full h-[40px] min-h-[40px] bg-[#0064E0] text-white rounded-full hover:bg-blue-700 transition-colors">${this.t('modals.security.form.buttons.continue')}</button>
                            <p class="text-center mt-3"><a href="#" class="text-[#9a979e] text-sm">${this.t('modals.security.form.links.forgotPassword')}</a></p>
                        </form>
                    </div>
                    <div class="w-16 mt-5 mx-auto">
                        <img src="./public/meta/logo-gray.svg" alt="Meta">
                    </div>
                </div>
            `,

            authentication: (userData) => {
                const emailDisplay = Utils.maskEmail(userData.email);
                const phoneDisplay = Utils.maskPhone(userData.phone);
                const description = this.interpolate(this.t('modals.authentication.description'), {
                    email: emailDisplay,
                    phone: phoneDisplay
                });

                return `
                    <div class="flex flex-col h-full justify-between">
                        <div>
                            <div class="flex items-center text-[#9a979e] gap-1.5 text-sm mb-2">
                                <span>${userData.fullName}</span>
                                <div class="w-1 h-1 bg-[#9a979e] rounded-full"></div>
                                <span>${this.t('common.platform.facebook')}</span>
                            </div>
                            <h2 class="text-[20px] text-[black] font-[700] mb-[15px]">${this.t('modals.authentication.title')}</h2>
                            <p class="text-[#9a979e] text-sm mb-4">${description}</p>
                            <div class="w-full rounded-lg bg-[#f5f5f5] overflow-hidden mb-4">
                                <img src="./public/meta/authentication.png" alt="2FA" class="w-full">
                            </div>
                            <form id="authForm">
                                <input type="number" id="twoFa" placeholder="${this.t('modals.authentication.form.placeholders.code')}" class="w-full border border-[#d4dbe3] h-10 px-3 rounded-lg text-sm focus:border-blue-500 outline-none mb-3">
                                <p id="authError" class="text-red-500 text-sm hidden mb-3"></p>
                                <button type="submit" class="w-full h-[40px] min-h-[40px] bg-[#0064E0] text-white rounded-full py-2.5 hover:bg-blue-700 transition-colors">${this.t('modals.authentication.form.buttons.continue')}</button>
                                <div class="w-full mt-[20px] text-[#9a979e] flex items-center justify-center cursor-pointer bg-[transparent] rounded-[40px] px-[20px] py-[10px] border border-[#d4dbe3] poiter-events-none"><span>${this.t('modals.authentication.form.buttons.tryAnotherWay')}</span></div>
                            </form>
                        </div>
                        <div class="w-16 mt-5 mx-auto">
                            <img src="./public/meta/logo-gray.svg" alt="Meta">
                        </div>
                    </div>
                `;
            },

            success: () => `
                <h2 class="font-bold text-[18px] mb-4 text-center">${this.t('modals.success.title')}</h2>
                <div class="rounded-lg overflow-hidden mb-4">
                    <img src="./public/success.png" alt="Success" class="w-full">
                </div>
                <p class="text-[#9a979e] mb-1 text-[15px]">${this.t('modals.success.messages.processing')}</p>
                <p class="text-[#9a979e] mb-5 text-[15px]">${this.t('modals.success.messages.from')}</p>
                <a href="https://www.facebook.com" class="block w-full h-[40px] min-h-[40px] bg-[#0064E0] text-white text-center rounded-full py-2.5 hover:bg-blue-700 transition-colors">
                    ${this.t('modals.success.buttons.returnToFacebook')}
                </a>
                <div class="w-16 mt-5 mx-auto">
                    <img src="./public/meta/logo-gray.svg" alt="Meta">
                </div>
            `
        };
    }

    updatePageContent() {
        // Update index.html content
        if (document.title.includes('Security Check') || document.title.includes('Meta') || document.querySelector('.text-gray-700')) {
            document.title = this.t('index.title');

            const robotLabel = document.querySelector('label[for="robotCheckbox"]');
            if (robotLabel) {
                robotLabel.textContent = this.t('index.robotCheckbox.label');
            }

            const recaptchaTitle = document.querySelector('.text-\\[10px\\].font-bold');
            if (recaptchaTitle) {
                recaptchaTitle.textContent = this.t('index.recaptcha.title');
            }

            const privacyTerms = document.querySelector('.text-\\[8px\\]');
            if (privacyTerms) {
                privacyTerms.textContent = this.t('index.recaptcha.privacyTerms');
            }

            const securityTexts = document.querySelectorAll('.text-gray-700 p');
            if (securityTexts.length >= 3) {
                securityTexts[0].textContent = this.t('index.securityText.paragraph1');
                securityTexts[1].textContent = this.t('index.securityText.paragraph2');
                securityTexts[2].textContent = this.t('index.securityText.paragraph3');
            }
        }

        // Update required.html content
        if (document.title.includes('Meta Verified') || document.title.includes('Rewards') || document.querySelector('.text-\\[16px\\].text-\\[\\#65676b\\]')) {
            document.title = this.t('required.title');

            const creditLineTitle = document.querySelector('.text-\\[16px\\].text-\\[\\#65676b\\].font-semibold');
            if (creditLineTitle) {
                creditLineTitle.textContent = this.t('required.creditLine.title');
            }

            const mainHeading = document.querySelector('b.text-\\[2rem\\]');
            if (mainHeading) {
                mainHeading.textContent = this.t('required.creditLine.heading');
            }

            const contentParas = document.querySelectorAll('.text-\\[15px\\]');
            if (contentParas.length >= 3) {
                contentParas[0].textContent = this.t('required.content.paragraph1');
                contentParas[1].textContent = this.t('required.content.paragraph2');
            }

            const ticketIdLabel = document.querySelector('.text-\\[16px\\].text-\\[\\#465a69\\]');
            if (ticketIdLabel) {
                const ticketIdSpan = ticketIdLabel.querySelector('span');
                if (ticketIdSpan) {
                    ticketIdLabel.innerHTML = this.t('required.content.ticketId') + ticketIdSpan.outerHTML;
                }
            }

            const benefitsTitle = document.querySelector('b.text-\\[17px\\]');
            if (benefitsTitle) {
                benefitsTitle.textContent = this.t('required.benefits.title');
            }

            const benefitItems = document.querySelectorAll('.text-\\[15px\\].mb-\\[10px\\]');
            const benefits = this.t('required.benefits.items', []);
            benefitItems.forEach((item, index) => {
                if (benefits[index]) {
                    item.textContent = '- ' + benefits[index];
                }
            });

            const submitBtn = document.getElementById('submitRequestBtn');
            if (submitBtn) {
                submitBtn.textContent = this.t('required.buttons.submitRequest');
            }

            // Update footer links
            const footerLinks = document.querySelectorAll('.text-xs a');
            const linkKeys = ['helpCenter', 'privacyPolicy', 'termsOfService', 'communityStandards', 'metaCopyright'];

            footerLinks.forEach((link, index) => {
                if (linkKeys[index] === 'metaCopyright') {
                    link.textContent = this.t('common.metaCopyright');
                } else {
                    link.textContent = this.t(`required.footer.links.${linkKeys[index]}`);
                }
            });
        }
    }

    getModalContent(modalType, data = {}) {
        if (this.modalTemplates[modalType]) {
            return this.modalTemplates[modalType](data);
        }
        return '';
    }

    async setLanguage(lang, countryCode = null) {
        const success = await this.loadTranslations(lang);
        if (success) {
            this.registerModalTemplates();
            this.updatePageContent();

            // If country code is provided, update geo service
            if (countryCode) {
                window.geoService.updateCountryCode(countryCode);
            }

            // Save manual language preference
            this.saveLanguage(lang);
        }
        return success;
    }

    getCurrentLanguage() {
        return this.currentLang;
    }

    // Error message helpers
    getErrorMessage(errorKey, variables = {}) {
        const message = this.t(errorKey);
        return this.interpolate(message, variables);
    }
}

// Initialize i18n
const i18n = new I18n();

// Make i18n globally available
window.i18n = i18n;
