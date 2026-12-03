// NP Mobile Detail – services, prices and booking config (single source of truth)
var NP = {
    phone: '+19046647220',
    phoneDisplay: '(904) 664-7220',
    // Every web booking goes to the online calendar (3-hour blocks, 7 AM and 10 AM).
    calendarId: 'Ly31j9j6khxTxEpkyluv',
    calendarBase: 'https://api.npmobile.co/widget/booking/',
    formEmbed: 'https://api.npmobile.co/js/form_embed.js',
    sizeLabels: {
        small: 'Small (Coupe)',
        medium: 'Medium (Sedan / 2-Row SUV)',
        large: 'Large (3-Row SUV / Truck)'
    },
    services: {
        exterior: [
            { id: 'mini-exterior', name: 'Mini Exterior', prices: { small: 99, medium: 109, large: 129 } },
            { id: 'wash-wax', name: 'Wash & Wax', prices: { small: 149, medium: 209, large: 249 } },
            { id: 'paint-enhancement', name: 'Paint Enhancement', subtitle: '1-Step Paint Correction', prices: { small: 349, medium: 409, large: 499 } },
            { id: 'ceramic-coating', name: 'Ceramic Coating', subtitle: '3–5 Years Protection', prices: { small: 499, medium: 699, large: 999 } }
        ],
        interior: [
            { id: 'mini-interior', name: 'Mini Interior', prices: { small: 99, medium: 109, large: 129 } },
            { id: 'full-interior', name: 'Full Interior Detail', prices: { small: 199, medium: 209, large: 249 } }
        ],
        packages: [
            { id: 'full-detail', name: 'Full Detail', subtitle: 'Full Interior + Wash & Wax', prices: { small: 329, medium: 369, large: 449 } },
            { id: 'exterior-focused', name: 'Exterior Focused Detail', subtitle: 'Wash & Wax + Mini Interior', prices: { small: 219, medium: 249, large: 349 } },
            { id: 'interior-focused', name: 'Interior Focused Detail', subtitle: 'Full Interior + Mini Exterior', prices: { small: 219, medium: 339, large: 399 } },
            { id: 'standard-detail', name: 'Standard Detail', subtitle: 'Mini Interior + Mini Exterior', prices: { small: 129, medium: 169, large: 249 } },
            { id: 'paint-enhancement', name: 'Paint Enhancement', subtitle: '1-Step Paint Correction', prices: { small: 349, medium: 409, large: 499 } },
            { id: 'ceramic-coating', name: 'Ceramic Coating', subtitle: '3–5 Years Protection', prices: { small: 499, medium: 699, large: 999 } }
        ]
    },
    details: {
        'mini-interior': [{ title: '🧽 Mini Interior — Includes', items: [
            'Rigorous vacuum of the entire interior (dashboard, carpets, seats, trunk if empty, etc.)',
            'Thorough wipe-down of dust and debris from all surfaces',
            'Interior surface disinfection',
            'Streak-free windows and mirrors'] }],
        'full-interior': [{ title: '🧽 Full Interior Detail — Includes', items: [
            'Everything included in Mini Interior',
            'Steam cleaning and sanitization',
            'Seat shampooing for fabric seats',
            'For leather seats: steam cleaning, disinfection, and leather conditioning',
            'Recommended for vehicles with stains or heavy interior use'] }],
        'mini-exterior': [{ title: '🚿 Mini Exterior — Includes', items: [
            'Foam bath pre-soak',
            'Wheel, tire, fender, and gas cap cleaning',
            'Thorough hand wash including door jambs',
            'Bug removal from front end',
            'Spray wax for shine and short-term protection (lasts a few weeks)',
            'Soft microfiber hand drying and air blowout of cracks',
            'Exterior glass and window cleaning',
            'Tire dressing for shine'] }],
        'wash-wax': [{ title: '🚿 Wash & Wax — Includes', items: [
            'Everything included in Mini Exterior',
            'Paint decontamination using clay bar and iron remover',
            'Paint sealant providing 3–6 months of protection'] }],
        'paint-enhancement': [{ title: '🎨 Paint Enhancement — Includes', items: [
            'Complete Wash & Wax (clay bar + iron remover)',
            '1-Step Paint Enhancement',
            'Removes approximately 80–90% of oxidation, swirls, and paint imperfections',
            'Significant improvement in gloss, depth, and paint clarity'] }],
        'ceramic-coating': [{ title: '💎 Ceramic Coating (3–5 Years) — Includes', items: [
            'Complete Wash',
            'Paint decontamination (clay bar + iron remover)',
            '1-Step Paint Enhancement (paint correction)',
            'Application of Ceramic Coating on all painted surfaces',
            'Advanced UV, chemical, and hydrophobic protection, slick finish, and easier maintenance',
            '3–5 years of long-term protection'] }],
        'full-detail': [
            { title: '🧽 Full Interior Detail', items: [
                'Rigorous vacuum of entire interior', 'Thorough wipe-down of all surfaces', 'Interior surface disinfection',
                'Streak-free windows and mirrors', 'Steam cleaning and sanitization', 'Seat shampooing or leather conditioning'] },
            { title: '🚿 Wash & Wax', items: [
                'Foam bath pre-soak & hand wash', 'Wheel, tire, fender cleaning', 'Bug removal & door jamb cleaning',
                'Paint decontamination (clay bar + iron remover)', 'Paint sealant (3–6 months protection)', 'Hand & air drying, tire dressing'] }],
        'exterior-focused': [
            { title: '🚿 Wash & Wax', items: [
                'Foam bath pre-soak & full hand wash', 'Wheel, tire, fender, door jamb cleaning',
                'Paint decontamination (clay bar + iron remover)', 'Paint sealant (3–6 months protection)', 'Hand & air drying, tire dressing'] },
            { title: '🧽 Mini Interior', items: [
                'Vacuum of entire interior', 'Wipe-down of all surfaces', 'Interior disinfection', 'Windows and mirrors'] }],
        'interior-focused': [
            { title: '🧽 Full Interior Detail', items: [
                'Rigorous vacuum of entire interior', 'Thorough wipe-down of all surfaces', 'Interior disinfection',
                'Steam cleaning and sanitization', 'Seat shampooing or leather conditioning', 'Windows and mirrors'] },
            { title: '🚿 Mini Exterior', items: [
                'Foam bath pre-soak & hand wash', 'Wheel, tire, fender cleaning', 'Spray wax, drying, tire dressing'] }],
        'standard-detail': [
            { title: '🧽 Mini Interior', items: [
                'Vacuum of entire interior', 'Wipe-down of all surfaces', 'Interior disinfection', 'Windows and mirrors'] },
            { title: '🚿 Mini Exterior', items: [
                'Foam bath pre-soak & hand wash', 'Wheel, tire, fender cleaning', 'Spray wax, drying, tire dressing'] }]
    }
};

// Where did this visitor come from? Saved so GHL knows the source of each booking.
// - Ads: utm_* in the URL (always wins).
// - Google/Bing/etc. organic search: no utm, search-engine referrer -> utm_medium=organic, utm_campaign=seo,
//   utm_content = first page they landed on (e.g. /jacksonville-beach-mobile-detailing).
(function () {
    try {
        var q = new URLSearchParams(window.location.search);
        if (q.get('utm_source') || q.get('utm_medium') || q.get('utm_campaign')) {
            localStorage.setItem('npMobileUTM', JSON.stringify({
                utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '',
                utm_campaign: q.get('utm_campaign') || '', utm_term: q.get('utm_term') || '', utm_content: q.get('utm_content') || ''
            }));
            return;
        }
        if (localStorage.getItem('npMobileUTM')) return;
        var ref = document.referrer ? new URL(document.referrer).hostname : '';
        var engines = { google: /(^|\.)google\./, bing: /(^|\.)bing\.com$/, yahoo: /(^|\.)yahoo\.com$/, duckduckgo: /(^|\.)duckduckgo\.com$/ };
        for (var name in engines) {
            if (engines[name].test(ref)) {
                localStorage.setItem('npMobileUTM', JSON.stringify({
                    utm_source: name, utm_medium: 'organic', utm_campaign: 'seo', utm_term: '',
                    utm_content: window.location.pathname || '/'
                }));
                break;
            }
        }
    } catch (e) {}
})();

function npGetQuiz() {
    try { return JSON.parse(localStorage.getItem('npMobileQuiz') || 'null'); } catch (e) { return null; }
}
