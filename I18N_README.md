# Internationalization (i18n) Setup

This project now supports automatic language detection based on user's IP location with comprehensive JSON-based internationalization covering all content including dynamic modals.

## Files Structure

```
locales/
├── [50+ language files] # Complete translations for all supported languages
├── en.json              # English translations
├── vi.json              # Vietnamese translations
├── de.json              # German translations
├── fr.json              # French translations
├── es.json              # Spanish translations
├── ja.json              # Japanese translations
├── ko.json              # Korean translations
├── zh.json              # Chinese translations
├── it.json              # Italian translations
├── ru.json              # Russian translations
└── ...                  # All other supported languages

public/js/
├── geo-service.js             # IP geolocation using ipwho.is API
├── i18n.js                    # Main i18n functionality with auto-detection
├── language-detector.js       # Auto language detection with user confirmation
├── language-switcher.js       # Language switcher component
├── app.js                     # Updated to use i18n for modals
├── config.js
├── modal.js
└── utils.js
```

## JSON Structure

The translation files are organized by pages, components, and modals:

```json
{
  "common": {
    "metaCopyright": "Meta © 2025",
    "platform": {
      "facebook": "Facebook"
    }
  },
  "index": {
    "title": "Security Check - Meta",
    "robotCheckbox": {
      "label": "I'm not a robot"
    }
    // ... page content
  },
  "required": {
    "title": "Meta Verified - Rewards for you",
    // ... page content
  },
  "modals": {
    "clientInfo": {
      "title": "Information Form",
      "form": {
        "placeholders": { /* ... */ },
        "labels": { /* ... */ },
        "buttons": { /* ... */ }
      }
    },
    "security": { /* ... */ },
    "authentication": { /* ... */ },
    "success": { /* ... */ }
  }
}
```

## How It Works

### 1. Automatic Language Detection
- **IP Geolocation**: Uses `ipwho.is` API to detect user's country from IP address
- **Smart Detection**: Shows notification asking users to confirm detected language
- **Country Mapping**: Maps 85+ country codes to appropriate languages for Asia, Europe, and Americas
- **User Confirmation**: Displays notification with country flag and language suggestion
- **Fallback Logic**: Defaults to English if detection fails or language not supported
- **Persistent Storage**: Saves both detected country code and user preferences to localStorage
- **Manual Override**: Users can manually select different languages via dropdown

### 2. Static Page Content
- Page titles, headings, and static text are automatically updated when language changes
- Uses DOM selectors to find and replace content

### 3. Dynamic Modal Content
- Modal templates are registered in `i18n.js` and use translation keys
- All form placeholders, labels, buttons, and error messages are translated
- Supports variable interpolation (e.g., `{email}`, `{phone}`, `{time}`)

### 4. Error Messages
- Error messages are translated and can include dynamic variables
- Countdown timers in authentication flow are localized

## Usage

### Adding New Languages

1. Create `locales/[lang-code].json`
2. Copy the structure from `en.json` and translate all values
3. Update `supportedLanguages` in `language-switcher.js`

### Programmatic Usage

```javascript
// Get a translation
const title = window.i18n.t('index.title');

// Get modal content
const modalContent = window.i18n.getModalContent('clientInfo');

// Change language
await window.i18n.setLanguage('vi');

// Get current language
const currentLang = window.i18n.getCurrentLanguage();

// Get error message with variables
const errorMsg = window.i18n.getErrorMessage('modals.authentication.errors.incorrectCode', { time: 30 });
```

### Language Switcher

A dropdown appears in the top-right corner allowing users to switch languages. The preference is saved in localStorage.

## Supported Languages

### Asia (25+ countries)
- **en**: English (Singapore, Philippines, etc.)
- **vi**: Tiếng Việt (Vietnam)
- **ja**: 日本語 (Japan)
- **ko**: 한국어 (South Korea)
- **zh**: 中文 (China, Hong Kong, Taiwan)
- **th**: ไทย (Thailand)
- **id**: Bahasa Indonesia (Indonesia)
- **ms**: Bahasa Melayu (Malaysia)
- **hi**: हिन्दी (India)
- **ur**: اردو (Pakistan)
- **bn**: বাংলা (Bangladesh)
- **si**: සිංහල (Sri Lanka)
- **ne**: नेपाली (Nepal)
- **my**: မြန်မာ (Myanmar)
- **km**: ខ្មែរ (Cambodia)
- **lo**: ລາວ (Laos)
- **mn**: Монгол (Mongolia)

### Europe (35+ countries)
- **en**: English (UK, Ireland)
- **de**: Deutsch (Germany, Austria, Switzerland)
- **fr**: Français (France, Belgium, Luxembourg)
- **it**: Italiano (Italy)
- **es**: Español (Spain)
- **pt**: Português (Portugal)
- **nl**: Nederlands (Netherlands, Belgium)
- **sv**: Svenska (Sweden)
- **no**: Norsk (Norway)
- **da**: Dansk (Denmark)
- **fi**: Suomi (Finland)
- **pl**: Polski (Poland)
- **cs**: Čeština (Czech Republic)
- **sk**: Slovenčina (Slovakia)
- **hu**: Magyar (Hungary)
- **ro**: Română (Romania)
- **bg**: Български (Bulgaria)
- **el**: Ελληνικά (Greece, Cyprus)
- **tr**: Türkçe (Turkey)
- **ru**: Русский (Russia)
- **uk**: Українська (Ukraine)
- **be**: Беларуская (Belarus)
- **sr**: Српски (Serbia, Montenegro)
- **hr**: Hrvatski (Croatia)
- **sl**: Slovenščina (Slovenia)
- **bs**: Bosanski (Bosnia)
- **mk**: Македонски (North Macedonia)
- **sq**: Shqip (Albania)
- **et**: Eesti (Estonia)
- **lv**: Latviešu (Latvia)
- **lt**: Lietuvių (Lithuania)
- **is**: Íslenska (Iceland)
- **mt**: Malti (Malta)

### Americas (25+ countries)
- **en**: English (USA, Canada, Guyana, etc.)
- **es**: Español (Mexico, most Latin American countries)
- **pt**: Português (Brazil, Portugal)
- **fr**: Français (Haiti)
- **nl**: Nederlands (Suriname)
- **kl**: Kalaallisut (Greenland)

**Total: 50+ languages supporting 85+ countries**

## Adding New Translatable Content

### For Static Content
1. Add the key to all language JSON files
2. Update the DOM selector in `updatePageContent()` method in `i18n.js`

### For Modal Content
1. Add the key to all language JSON files under `modals.[modalName]`
2. Update the modal template in `registerModalTemplates()` method
3. The content will be automatically translated when modals are created

### For Error Messages
1. Add the error key to all language JSON files
2. Replace hardcoded error strings in `app.js` with `window.i18n.t()` calls

## Variable Interpolation

For dynamic content like emails or countdowns:

```json
{
  "description": "Enter code sent to {email}, {phone}"
}
```

```javascript
const description = window.i18n.interpolate(
  window.i18n.t('modals.authentication.description'),
  { email: maskedEmail, phone: maskedPhone }
);
```

## Maintenance

- Keep all language files in sync when adding new content
- Test modal flows in all supported languages
- Update language switcher when adding new languages
- Ensure proper escaping of special characters in JSON

## Integration Notes

- **Geo Service**: Loads first to detect user's location from IP using ipwho.is API
- **Language Detector**: Shows user-friendly notification for language confirmation
- **Auto-Detection**: Automatically suggests language based on country with visual feedback
- **Manual Override**: Users can change language via highlighted dropdown switcher
- **Dual Storage**: Both language preference and country code saved in localStorage
- **Fallback System**: Defaults to English if detection fails or language unsupported
- **Dynamic Modals**: All modal content uses translated templates
- **Variable Interpolation**: Supports dynamic content like emails, phones, and timers
- **User Experience**: Non-intrusive notifications with auto-hide after 10 seconds
- **Performance**: Uses reliable IP geolocation API with comprehensive location data
