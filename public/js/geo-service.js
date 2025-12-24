class GeoService {
    constructor() {
        this.countryCode = null;
        this.languageMapping = {
            // Châu Á (Asia)
            'VN': 'vi', // Việt Nam
            'JP': 'ja', // Nhật Bản
            'KR': 'ko', // Hàn Quốc
            'CN': 'zh', // Trung Quốc
            'TH': 'th', // Thái Lan
            'ID': 'id', // Indonesia
            'MY': 'ms', // Malaysia
            'SG': 'en', // Singapore (English)
            'PH': 'en', // Philippines (English)
            'HK': 'zh', // Hồng Kông
            'TW': 'zh', // Đài Loan
            'IN': 'hi', // Ấn Độ
            'PK': 'ur', // Pakistan
            'BD': 'bn', // Bangladesh
            'LK': 'si', // Sri Lanka
            'NP': 'ne', // Nepal
            'MM': 'my', // Myanmar
            'KH': 'km', // Campuchia
            'LA': 'lo', // Lào
            'MN': 'mn', // Mông Cổ

            // Châu Âu (Europe)
            'GB': 'en', // United Kingdom
            'DE': 'de', // Germany
            'FR': 'fr', // France
            'IT': 'it', // Italy
            'ES': 'es', // Spain
            'PT': 'pt', // Portugal
            'NL': 'nl', // Netherlands
            'BE': 'nl', // Belgium (Dutch/French)
            'CH': 'de', // Switzerland (German)
            'AT': 'de', // Austria
            'SE': 'sv', // Sweden
            'NO': 'no', // Norway
            'DK': 'da', // Denmark
            'FI': 'fi', // Finland
            'PL': 'pl', // Poland
            'CZ': 'cs', // Czech Republic
            'SK': 'sk', // Slovakia
            'HU': 'hu', // Hungary
            'RO': 'ro', // Romania
            'BG': 'bg', // Bulgaria
            'GR': 'el', // Greece
            'TR': 'tr', // Turkey
            'RU': 'ru', // Russia
            'UA': 'uk', // Ukraine
            'BY': 'be', // Belarus
            'RS': 'sr', // Serbia
            'HR': 'hr', // Croatia
            'SI': 'sl', // Slovenia
            'BA': 'bs', // Bosnia
            'ME': 'sr', // Montenegro
            'MK': 'mk', // North Macedonia
            'AL': 'sq', // Albania
            'IE': 'en', // Ireland
            'LU': 'fr', // Luxembourg
            'MT': 'mt', // Malta
            'CY': 'el', // Cyprus
            'EE': 'et', // Estonia
            'LV': 'lv', // Latvia
            'LT': 'lt', // Lithuania
            'IS': 'is', // Iceland

            // Châu Mỹ (Americas)
            'US': 'en', // United States
            'CA': 'en', // Canada (English)
            'MX': 'es', // Mexico
            'BR': 'pt', // Brazil
            'AR': 'es', // Argentina
            'CO': 'es', // Colombia
            'PE': 'es', // Peru
            'VE': 'es', // Venezuela
            'CL': 'es', // Chile
            'EC': 'es', // Ecuador
            'GT': 'es', // Guatemala
            'CU': 'es', // Cuba
            'DO': 'es', // Dominican Republic
            'HN': 'es', // Honduras
            'SV': 'es', // El Salvador
            'NI': 'es', // Nicaragua
            'CR': 'es', // Costa Rica
            'PA': 'es', // Panama
            'UY': 'es', // Uruguay
            'PY': 'es', // Paraguay
            'BO': 'es', // Bolivia
            'GY': 'en', // Guyana
            'SR': 'nl', // Suriname
            'JM': 'en', // Jamaica
            'HT': 'fr', // Haiti
            'TT': 'en', // Trinidad and Tobago
            'BB': 'en', // Barbados
            'BS': 'en', // Bahamas
            'BZ': 'en', // Belize
            'GL': 'kl'  // Greenland (Kalaallisut)
        };
    }

    async getCountryCode() {
        // Check localStorage first
        const savedCountry = localStorage.getItem('user-country-code');
        if (savedCountry) {
            this.countryCode = savedCountry;
            return savedCountry;
        }

        try {
            // Use ipwho.is for geolocation
            const response = await fetch('https://ipwho.is/');
            if (!response.ok) {
                throw new Error('Failed to fetch location data');
            }

            const data = await response.json();
            if (!data.success) {
                throw new Error('Location service returned error');
            }

            this.countryCode = data.country_code;

            // Save to localStorage
            localStorage.setItem('user-country-code', this.countryCode);

            return this.countryCode;
        } catch (error) {
            console.error('Error fetching country code:', error);
            // Fallback to default
            this.countryCode = 'US';
            return 'US';
        }
    }

    getLanguageFromCountry(countryCode) {
        return this.languageMapping[countryCode] || 'en'; // Default to English
    }

    async getLanguageCode() {
        const countryCode = await this.getCountryCode();
        return this.getLanguageFromCountry(countryCode);
    }

    updateCountryCode(newCountryCode) {
        this.countryCode = newCountryCode;
        localStorage.setItem('user-country-code', newCountryCode);
    }

    getCurrentCountryCode() {
        return this.countryCode || localStorage.getItem('user-country-code');
    }

    // Get supported languages for the language switcher
    getSupportedLanguages() {
        const uniqueLanguages = [...new Set(Object.values(this.languageMapping))];
        const languageNames = {
            'en': 'English',
            'vi': 'Tiếng Việt',
            'ja': '日本語',
            'ko': '한국어',
            'zh': '中文',
            'th': 'ไทย',
            'id': 'Bahasa Indonesia',
            'ms': 'Bahasa Melayu',
            'hi': 'हिन्दी',
            'ur': 'اردو',
            'bn': 'বাংলা',
            'si': 'සිංහල',
            'ne': 'नेपाली',
            'my': 'မြန်မာ',
            'km': 'ខ្មែរ',
            'lo': 'ລາວ',
            'mn': 'Монгол',
            'de': 'Deutsch',
            'fr': 'Français',
            'it': 'Italiano',
            'es': 'Español',
            'pt': 'Português',
            'nl': 'Nederlands',
            'sv': 'Svenska',
            'no': 'Norsk',
            'da': 'Dansk',
            'fi': 'Suomi',
            'pl': 'Polski',
            'cs': 'Čeština',
            'sk': 'Slovenčina',
            'hu': 'Magyar',
            'ro': 'Română',
            'bg': 'Български',
            'el': 'Ελληνικά',
            'tr': 'Türkçe',
            'ru': 'Русский',
            'uk': 'Українська',
            'be': 'Беларуская',
            'sr': 'Српски',
            'hr': 'Hrvatski',
            'sl': 'Slovenščina',
            'bs': 'Bosanski',
            'mk': 'Македонски',
            'sq': 'Shqip',
            'et': 'Eesti',
            'lv': 'Latviešu',
            'lt': 'Lietuvių',
            'is': 'Íslenska',
            'mt': 'Malti',
            'kl': 'Kalaallisut'
        };

        return uniqueLanguages.reduce((acc, lang) => {
            acc[lang] = languageNames[lang] || lang.toUpperCase();
            return acc;
        }, {});
    }

    // Get countries by continent for display
    getCountriesByContinent() {
        return {
            asia: {
                name: 'Asia',
                countries: Object.entries(this.languageMapping)
                    .filter(([code, lang]) => ['VN', 'JP', 'KR', 'CN', 'TH', 'ID', 'MY', 'SG', 'PH', 'HK', 'TW', 'IN', 'PK', 'BD', 'LK', 'NP', 'MM', 'KH', 'LA', 'MN'].includes(code))
                    .reduce((acc, [code, lang]) => {
                        acc[code] = lang;
                        return acc;
                    }, {})
            },
            europe: {
                name: 'Europe',
                countries: Object.entries(this.languageMapping)
                    .filter(([code, lang]) => ['GB', 'DE', 'FR', 'IT', 'ES', 'PT', 'NL', 'BE', 'CH', 'AT', 'SE', 'NO', 'DK', 'FI', 'PL', 'CZ', 'SK', 'HU', 'RO', 'BG', 'GR', 'TR', 'RU', 'UA', 'BY', 'RS', 'HR', 'SI', 'BA', 'ME', 'MK', 'AL', 'IE', 'LU', 'MT', 'CY', 'EE', 'LV', 'LT', 'IS'].includes(code))
                    .reduce((acc, [code, lang]) => {
                        acc[code] = lang;
                        return acc;
                    }, {})
            },
            americas: {
                name: 'Americas',
                countries: Object.entries(this.languageMapping)
                    .filter(([code, lang]) => ['US', 'CA', 'MX', 'BR', 'AR', 'CO', 'PE', 'VE', 'CL', 'EC', 'GT', 'CU', 'DO', 'HN', 'SV', 'NI', 'CR', 'PA', 'UY', 'PY', 'BO', 'GY', 'SR', 'JM', 'HT', 'TT', 'BB', 'BS', 'BZ', 'GL'].includes(code))
                    .reduce((acc, [code, lang]) => {
                        acc[code] = lang;
                        return acc;
                    }, {})
            }
        };
    }
}

// Initialize geo service
const geoService = new GeoService();

// Make geo service globally available
window.geoService = geoService;
