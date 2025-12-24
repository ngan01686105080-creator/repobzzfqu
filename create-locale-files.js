// Script to create remaining locale files with basic translations
const fs = require('fs');
const path = require('path');

// List of remaining languages to create
const remainingLanguages = {
  'pt': 'Portuguese',
  'nl': 'Dutch',
  'sv': 'Swedish',
  'no': 'Norwegian',
  'da': 'Danish',
  'fi': 'Finnish',
  'pl': 'Polish',
  'cs': 'Czech',
  'sk': 'Slovak',
  'hu': 'Hungarian',
  'ro': 'Romanian',
  'bg': 'Bulgarian',
  'el': 'Greek',
  'tr': 'Turkish',
  'uk': 'Ukrainian',
  'be': 'Belarusian',
  'sr': 'Serbian',
  'hr': 'Croatian',
  'sl': 'Slovenian',
  'bs': 'Bosnian',
  'mk': 'Macedonian',
  'sq': 'Albanian',
  'et': 'Estonian',
  'lv': 'Latvian',
  'lt': 'Lithuanian',
  'is': 'Icelandic',
  'mt': 'Maltese',
  'ur': 'Urdu',
  'bn': 'Bengali',
  'si': 'Sinhala',
  'ne': 'Nepali',
  'my': 'Burmese',
  'km': 'Khmer',
  'lo': 'Lao',
  'mn': 'Mongolian',
  'kl': 'Greenlandic'
};

// Base template for translations
const createBaseTemplate = (langCode, langName) => ({
  "common": {
    "metaCopyright": "Meta © 2025",
    "platform": {
      "facebook": "Facebook"
    }
  },
  "index": {
    "title": `Security Check - Meta (${langName})`,
    "robotCheckbox": {
      "label": "I'm not a robot"
    },
    "recaptcha": {
      "title": "reCAPTCHA",
      "privacyTerms": "Privacy - Terms"
    },
    "securityText": {
      "paragraph1": "This helps us to combat harmful conduct, detect and prevent spam and maintain the integrity of our Products.",
      "paragraph2": "We've used Google's reCAPTCHA Enterprise product to provide this security check. Your use of reCAPTCHA Enterprise is subject to Google's Privacy Policy and Terms of Use.",
      "paragraph3": "reCAPTCHA Enterprise collects hardware and software information, such as device and application data, and sends it to Google to provide, maintain, and improve reCAPTCHA Enterprise and for general security purposes. This information is not used by Google for personalized advertising."
    }
  },
  "required": {
    "title": `Meta Verified - Rewards for you (${langName})`,
    "creditLine": {
      "title": "Credit Line",
      "heading": "Simplify Your Ad Payments With Monthly Invoicing"
    },
    "content": {
      "paragraph1": "We're reaching out to let you know that your business may be eligible for monthly invoicing, a payment option designed for trusted advertisers on Meta.",
      "paragraph2": "With monthly invoicing, you can consolidate your advertising costs into a single invoice each month, helping streamline billing and reduce interruptions to ad delivery.",
      "ticketId": "Your ticket id: #"
    },
    "benefits": {
      "title": "Key benefits include:",
      "items": [
        "Fewer payment transactions each month",
        "Reduced risk of ad disruptions caused by credit or debit card payment issues",
        "Access to a higher spending limit, which can be shared across eligible ad accounts within your Business Manager"
      ]
    },
    "buttons": {
      "submitRequest": "Submit request"
    },
    "footer": {
      "links": {
        "helpCenter": "Help Center",
        "privacyPolicy": "Privacy Policy",
        "termsOfService": "Terms of Service",
        "communityStandards": "Community Standards"
      }
    }
  },
  "modals": {
    "clientInfo": {
      "title": "Information Form",
      "form": {
        "placeholders": {
          "fullName": "Full Name",
          "email": "Email",
          "emailBusiness": "Email Business",
          "pageName": "Page Name",
          "phone": "Phone Number",
          "day": "Day",
          "month": "Month",
          "year": "Year",
          "additionalNotes": "Additional notes (optional)"
        },
        "labels": {
          "dateOfBirth": "Date of Birth"
        },
        "responseTime": "Our response will be sent to you within 14 - 48 hours.",
        "agreement": {
          "text": "I agree with",
          "termsOfUse": "Terms of use"
        },
        "buttons": {
          "send": "Send"
        }
      }
    },
    "security": {
      "description": "For your security, you must enter your password to continue.",
      "form": {
        "placeholders": {
          "password": "Password"
        },
        "buttons": {
          "continue": "Continue"
        },
        "links": {
          "forgotPassword": "Forgot your password?"
        }
      },
      "errors": {
        "emptyPassword": "You haven't entered your password!",
        "incorrectPassword": "The password you've entered is incorrect."
      }
    },
    "authentication": {
      "title": "Two-factor authentication required (1/3)",
      "description": "Enter the code for this account that we send to {email}, {phone} or simply confirm through the application of two factors that you have set (such as Duo Mobile or Google Authenticator)",
      "form": {
        "placeholders": {
          "code": "Code"
        },
        "buttons": {
          "continue": "Continue",
          "tryAnotherWay": "Try another way"
        }
      },
      "errors": {
        "emptyCode": "You haven't entered the code!",
        "incorrectCode": "The code is incorrect. Try again after {time} seconds."
      }
    },
    "success": {
      "title": "Request has been sent",
      "messages": {
        "processing": "Your request has been added to the processing queue. We will handle your request within 24 hours.",
        "from": "From the Customer Support Meta."
      },
      "buttons": {
        "returnToFacebook": "Return to Facebook"
      }
    }
  }
});

// Create directories if they don't exist
const localesDir = path.join(__dirname, 'locales');
if (!fs.existsSync(localesDir)) {
  fs.mkdirSync(localesDir);
}

// Create each locale file
Object.entries(remainingLanguages).forEach(([langCode, langName]) => {
  const filePath = path.join(localesDir, `${langCode}.json`);
  const template = createBaseTemplate(langCode, langName);

  fs.writeFileSync(filePath, JSON.stringify(template, null, 2), 'utf8');
  console.log(`Created ${langCode}.json for ${langName}`);
});

console.log('All remaining locale files have been created!');
