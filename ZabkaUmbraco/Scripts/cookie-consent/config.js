/* =====================================================================
   COOKIE CONSENT KIT: nastavenia projektu
   ---------------------------------------------------------------------
   Pri novom projekte upravíš LEN sekciu "1) TVOJE NASTAVENIA" nižšie.
   Zvyšok súboru nechaj tak.
   Knižnica: vanilla-cookieconsent v3 (MIT), hostovaná lokálne.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1) TVOJE NASTAVENIA
   --------------------------------------------------------------------- */
const COOKIE_SETTINGS = {
    // Google Tag Manager ID (začína "GTM-"). Ak analytiku spravuješ cez GTM, vyplň toto.
    // Ak GTM nepoužívaš, nechaj prázdne: ''
    gtmId: '',

    // Priame Google Analytics 4 Measurement ID (začína "G-").
    // Použi len ak NEPOUŽÍVAŠ GTM (inak by sa analytika načítala dvakrát). Inak nechaj ''.
    gaId: 'G-7NGQZ2S87C',

    // Adresa dokumentu so zásadami cookies.
    // Ak ju šablóna webu nastaví do window.COOKIE_POLICY_URL, použije sa tá. Inak záložná adresa.
    policyUrl: window.COOKIE_POLICY_URL || '/images/files/Z%C3%A1sady_OOU.pdf',

    // Jazyk lišty: 'sk' alebo 'en'
    language: 'sk',

    // Ako dlho si lišta pamätá výber (v dňoch). 182 = približne 6 mesiacov.
    rememberDays: 182,

    // Zvýš číslo (1 -> 2 -> 3...), keď zmeníš cookies alebo zásady.
    // Lišta sa potom znova opýta všetkých návštevníkov.
    revision: 1
};

/* ---------------------------------------------------------------------
   2) GOOGLE CONSENT MODE v2: východzí stav je "zamietnuté"
   Musí bežať skôr ako akýkoľvek Google skript.
   --------------------------------------------------------------------- */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
});

/* ---------------------------------------------------------------------
   3) NAČÍTANIE GOOGLE ANALYTICS (až po súhlase)
   --------------------------------------------------------------------- */
let analyticsLoaded = false;

function gtmEnabled() {
    return /^GTM-[A-Z0-9]+$/.test(COOKIE_SETTINGS.gtmId || '');
}

function gaEnabled() {
    const id = COOKIE_SETTINGS.gaId || '';
    return /^G-[A-Z0-9]+$/.test(id) && !/^G-X+$/.test(id);
}

function enableAnalytics() {
    if (!gtmEnabled() && !gaEnabled()) return;

    // najprv povieme Googlu, že analytika je povolená
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (analyticsLoaded) return;
    analyticsLoaded = true;

    const s = document.createElement('script');
    s.async = true;

    if (gtmEnabled()) {
        // Google Tag Manager (GA4 a ďalšie značky sú nastavené v GTM)
        window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
        s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(COOKIE_SETTINGS.gtmId);
        document.head.appendChild(s);
    } else {
        // priame Google Analytics 4
        window['ga-disable-' + COOKIE_SETTINGS.gaId] = false;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(COOKIE_SETTINGS.gaId);
        document.head.appendChild(s);
        gtag('js', new Date());
        gtag('config', COOKIE_SETTINGS.gaId, { anonymize_ip: true });
    }
}

function disableAnalytics() {
    if (gaEnabled()) window['ga-disable-' + COOKIE_SETTINGS.gaId] = true;
    gtag('consent', 'update', { analytics_storage: 'denied' });
}

/* ---------------------------------------------------------------------
   4) TEXTY LIŠTY
   Texty si môžeš upraviť. Nezabudni, že musia zodpovedať realite.
   --------------------------------------------------------------------- */
const COOKIE_TEXTS = {
    sk: {
        consentModal: {
            title: 'Používame cookies',
            description:
                'Nevyhnutné cookies zabezpečujú fungovanie stránky. Ak súhlasíš, použijeme aj analytické ' +
                'cookies (Google Analytics), ktoré nám ukážu, ako sa stránka používa. Výber môžeš kedykoľvek zmeniť.',
            acceptAllBtn: 'Prijať všetko',
            acceptNecessaryBtn: 'Odmietnuť všetko',
            showPreferencesBtn: 'Nastavenia',
            footer: '<a href="' + COOKIE_SETTINGS.policyUrl + '" target="_blank" rel="noopener noreferrer">Zásady cookies</a>'
        },
        preferencesModal: {
            title: 'Nastavenia cookies',
            acceptAllBtn: 'Prijať všetko',
            acceptNecessaryBtn: 'Odmietnuť všetko',
            savePreferencesBtn: 'Uložiť výber',
            closeIconLabel: 'Zavrieť',
            sections: [
                {
                    title: 'Nevyhnutné cookies',
                    description: 'Potrebné na fungovanie stránky a na zapamätanie tvojho výberu. Nedajú sa vypnúť.',
                    linkedCategory: 'necessary',
                    cookieTable: {
                        headers: { name: 'Názov', description: 'Účel', duration: 'Platnosť' },
                        body: [
                            { name: 'cc_cookie', description: 'Uchováva tvoj výber cookies', duration: '6 mesiacov' },
                            { name: 'yourAuthCookie', description: 'Prihlásenie člena (len po prihlásení)', duration: 'krátka doba, kým si prihlásený' },
                            { name: '__RequestVerificationToken', description: 'Ochrana formulárov pred zneužitím', duration: 'do zatvorenia prehliadača' }
                        ]
                    }
                },
                {
                    title: 'Analytické cookies',
                    description:
                        'Pomáhajú nám pochopiť, ako návštevníci stránku používajú (Google Analytics). ' +
                        'Zapnú sa len ak ich povolíš.',
                    linkedCategory: 'analytics',
                    cookieTable: {
                        headers: { name: 'Názov', description: 'Účel', duration: 'Platnosť' },
                        body: [
                            { name: '_ga', description: 'Rozlíšenie návštevníkov', duration: '2 roky' },
                            { name: '_ga_*', description: 'Uchovanie stavu relácie', duration: '2 roky' }
                        ]
                    }
                },
                {
                    title: 'Viac informácií',
                    description: 'Podrobnosti nájdeš v <a href="' + COOKIE_SETTINGS.policyUrl + '">zásadách cookies</a>.'
                }
            ]
        }
    },

    en: {
        consentModal: {
            title: 'We use cookies',
            description:
                'Necessary cookies keep the site working. With your consent we also use analytics cookies ' +
                '(Google Analytics) to understand how the site is used. You can change your choice at any time.',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject all',
            showPreferencesBtn: 'Settings',
            footer: '<a href="' + COOKIE_SETTINGS.policyUrl + '" target="_blank" rel="noopener noreferrer">Cookie policy</a>'
        },
        preferencesModal: {
            title: 'Cookie settings',
            acceptAllBtn: 'Accept all',
            acceptNecessaryBtn: 'Reject all',
            savePreferencesBtn: 'Save choices',
            closeIconLabel: 'Close',
            sections: [
                {
                    title: 'Necessary cookies',
                    description: 'Required for the site to work and to remember your choice. They cannot be turned off.',
                    linkedCategory: 'necessary',
                    cookieTable: {
                        headers: { name: 'Name', description: 'Purpose', duration: 'Duration' },
                        body: [
                            { name: 'cc_cookie', description: 'Stores your cookie choice', duration: '6 months' },
                            { name: 'yourAuthCookie', description: 'Member login (only after logging in)', duration: 'short, while logged in' },
                            { name: '__RequestVerificationToken', description: 'Protects forms against misuse', duration: 'until the browser is closed' }
                        ]
                    }
                },
                {
                    title: 'Analytics cookies',
                    description: 'Help us understand how visitors use the site (Google Analytics). Only enabled if you allow them.',
                    linkedCategory: 'analytics',
                    cookieTable: {
                        headers: { name: 'Name', description: 'Purpose', duration: 'Duration' },
                        body: [
                            { name: '_ga', description: 'Distinguishes visitors', duration: '2 years' },
                            { name: '_ga_*', description: 'Keeps session state', duration: '2 years' }
                        ]
                    }
                },
                {
                    title: 'More information',
                    description: 'See our <a href="' + COOKIE_SETTINGS.policyUrl + '">cookie policy</a> for details.'
                }
            ]
        }
    }
};

/* ---------------------------------------------------------------------
   5) SPUSTENIE LIŠTY: tu nič nemeň
   --------------------------------------------------------------------- */
CookieConsent.run({
    mode: 'opt-in',                       // bez súhlasu sa nič nespustí
    revision: COOKIE_SETTINGS.revision,

    cookie: {
        name: 'cc_cookie',
        expiresAfterDays: COOKIE_SETTINGS.rememberDays,
        sameSite: 'Lax'
    },

    guiOptions: {
        consentModal: {
            layout: 'box',
            position: 'bottom center',
            equalWeightButtons: true,         // "Odmietnuť" a "Prijať" vyzerajú rovnako
            flipButtons: false
        },
        preferencesModal: {
            layout: 'box',
            equalWeightButtons: true
        }
    },

    categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: {
            // po odmietnutí alebo odvolaní súhlasu sa zmažú cookies Google Analytics
            autoClear: { cookies: [{ name: /^_ga/ }, { name: '_gid' }] }
        }
    },

    // Beží pri každom načítaní stránky, ak už návštevník vybral
    onConsent: function () {
        if (CookieConsent.acceptedCategory('analytics')) enableAnalytics();
        else disableAnalytics();
    },

    // Beží, keď návštevník neskôr zmení výber
    onChange: function ({ changedCategories }) {
        if (changedCategories.includes('analytics')) {
            if (CookieConsent.acceptedCategory('analytics')) enableAnalytics();
            else disableAnalytics();
        }
    },

    language: {
        default: COOKIE_SETTINGS.language,
        translations: COOKIE_TEXTS
    }
});