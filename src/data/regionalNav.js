export const REGIONAL_NAV_GROUPS = [
    {
        id: 'kerngebiet',
        label: 'Frankfurt & Kerngebiet',
        pages: [
            { slug: 'lackexperte-frankfurt', city: 'Frankfurt am Main', shortCity: 'Frankfurt' },
            { slug: 'lackexperte-bad-homburg', city: 'Bad Homburg', shortCity: 'Bad Homburg' },
            { slug: 'lackexperte-oberursel', city: 'Oberursel', shortCity: 'Oberursel' },
            { slug: 'lackexperte-eschborn', city: 'Eschborn', shortCity: 'Eschborn' },
            { slug: 'beulendoktor-bad-vilbel', city: 'Bad Vilbel', shortCity: 'Bad Vilbel' },
            { slug: 'beulendoktor-offenbach', city: 'Offenbach', shortCity: 'Offenbach' },
            { slug: 'smart-repair-rhein-main', city: 'Rhein-Main', shortCity: 'Rhein-Main' },
        ],
    },
    {
        id: 'westen',
        label: 'Taunus & Main-Taunus-Kreis',
        pages: [
            { slug: 'beulendoktor-steinbach', city: 'Steinbach (Taunus)', shortCity: 'Steinbach' },
            { slug: 'lackexperte-kronberg', city: 'Kronberg im Taunus', shortCity: 'Kronberg' },
            { slug: 'beulendoktor-koenigstein', city: 'Königstein im Taunus', shortCity: 'Königstein' },
            { slug: 'smart-repair-schwalbach', city: 'Schwalbach am Taunus', shortCity: 'Schwalbach' },
            { slug: 'lackexperte-bad-soden', city: 'Bad Soden am Taunus', shortCity: 'Bad Soden' },
            { slug: 'beulendoktor-kelkheim', city: 'Kelkheim (Taunus)', shortCity: 'Kelkheim' },
            { slug: 'beulendoktor-hofheim', city: 'Hofheim am Taunus', shortCity: 'Hofheim' },
            { slug: 'smart-repair-hattersheim', city: 'Hattersheim am Main', shortCity: 'Hattersheim' },
            { slug: 'beulendoktor-main-taunus-kreis', city: 'Main-Taunus-Kreis', shortCity: 'Main-Taunus-Kreis' },
        ],
    },
    {
        id: 'sueden',
        label: 'Süden, Airport & Kreis Offenbach',
        pages: [
            { slug: 'lackexperte-neu-isenburg', city: 'Neu-Isenburg', shortCity: 'Neu-Isenburg' },
            { slug: 'beulendoktor-dreieich', city: 'Dreieich', shortCity: 'Dreieich' },
            { slug: 'smart-repair-langen', city: 'Langen (Hessen)', shortCity: 'Langen' },
            { slug: 'beulendoktor-kelsterbach', city: 'Kelsterbach', shortCity: 'Kelsterbach' },
            { slug: 'beulendoktor-dietzenbach', city: 'Dietzenbach', shortCity: 'Dietzenbach' },
            { slug: 'smart-repair-moerfelden-walldorf', city: 'Mörfelden-Walldorf', shortCity: 'Mörfelden-Walldorf' },
            { slug: 'beulendoktor-raunheim', city: 'Raunheim', shortCity: 'Raunheim' },
            { slug: 'lackexperte-ruesselsheim', city: 'Rüsselsheim am Main', shortCity: 'Rüsselsheim' },
        ],
    },
    {
        id: 'osten',
        label: 'Osten & Main-Kinzig',
        pages: [
            { slug: 'beulendoktor-niederdorfelden', city: 'Niederdorfelden', shortCity: 'Niederdorfelden' },
            { slug: 'beulendoktor-schoeneck', city: 'Schöneck', shortCity: 'Schöneck' },
            { slug: 'lackexperte-maintal', city: 'Maintal', shortCity: 'Maintal' },
            { slug: 'beulendoktor-muehlheim', city: 'Mühlheim am Main', shortCity: 'Mühlheim' },
            { slug: 'lackexperte-nidderau', city: 'Nidderau', shortCity: 'Nidderau' },
            { slug: 'lackexperte-bruchkoebel', city: 'Bruchköbel', shortCity: 'Bruchköbel' },
            { slug: 'lackexperte-hanau', city: 'Hanau', shortCity: 'Hanau' },
        ],
    },
];

export const CORE_HUB_NAV = REGIONAL_NAV_GROUPS[0].pages;

export const REGIONAL_SLUGS = REGIONAL_NAV_GROUPS.flatMap((group) => group.pages.map((p) => p.slug));
