import type { Project } from "@/types/project";

/**
 * Static project catalogue for the site. Every project is rendered via
 * generateStaticParams + SSG — nothing here is read from a database at
 * request time. To add a new project, append another entry to this array
 * and redeploy; there is no admin UI for editing project content.
 *
 * SOURCING NOTE (read before go-live):
 * The factual figures below (areas, price bands, unit/tower counts, possession
 * window) were compiled from a one-time web/Apify-style extraction across
 * public third-party listing aggregators (99acres, homznspace, addressofchoice,
 * ghar.tv) on 2026-07-26, since no first-party brochure or builder data sheet
 * was available at the time this file was written. Aggregator figures can be
 * stale or wrong. Every field tagged "VERIFY" below must be confirmed against
 * Signature Dwellings' current brochure/price list before this goes live.
 * All descriptive copy (tagline, description, location narrative) is written
 * fresh for this site — only the underlying facts were reused.
 */

export const projects: Project[] = [
  {
    slug: "signature-regal-electronic-city-chandapura",
    name: "Signature Regal",
    builder: "Signature Dwellings",
    status: "upcoming",
    featured: true,

    tagline: "Room to grow, minutes from Electronic City",
    description:
      "Signature Regal is a low-density apartment community taking shape on 8.5 acres just off Chandapura, a short drive from Electronic City's tech park cluster. Five towers with 590 units are planned around a generous landscaped core, with 80% of the land kept open rather than built on — so the towers face gardens and walking paths instead of each other. Home sizes are pitched at growing families and upgraders who have outgrown a starter flat: the plans run from a comfortable 2 BHK up to a full 3.5 BHK, all with usable, regularly-shaped rooms rather than odd corners. The location trades a bit of distance to the very center of Electronic City for a quieter, less congested stretch of Hosur Road, with the upcoming Satellite Town Ring Road expected to shorten that commute further once it opens. For buyers priced out of the immediate Electronic City core, it's positioned as a way to stay close to that job cluster without paying its premium.",

    // Karnataka RERA project registration number, supplied by the site owner
    // on 2026-10-06. (An older aggregator listing had reported a different
    // number, PRM/KA/RERA/1251/310/AG/170824/000174 — superseded by this one.)
    reraStatus: "registered",
    reraId: "PRM/KA/RERA/1251/308/PR/040926/008911",
    reraAckId: "ACK/KA/RERA/1251/308/PR/220726/010442",
    reraUrl: "https://rera.karnataka.gov.in/",

    configurations: [
      {
        label: "2 BHK",
        carpetAreaSqftMin: 1280,
        carpetAreaSqftMax: 1285,
        // VERIFY: only a "starting from" price was published (₹1 Cr onwards);
        // no upper band was available, so min/max are both set to that figure.
        priceMinInr: 10000000,
        priceMaxInr: 10200000,
      },
      {
        label: "2.5 BHK",
        carpetAreaSqftMin: 1607,
        carpetAreaSqftMax: 1661,
        // VERIFY: reported band ₹1.28–1.33 Cr
        priceMinInr: 12800000,
        priceMaxInr: 13300000,
      },
      {
        label: "3 BHK",
        carpetAreaSqftMin: 1703,
        carpetAreaSqftMax: 1954,
        // VERIFY: reported band ₹1.36–1.56 Cr
        priceMinInr: 13600000,
        priceMaxInr: 15600000,
      },
      {
        label: "3.5 BHK",
        carpetAreaSqftMin: 2058,
        carpetAreaSqftMax: 2069,
        // VERIFY: only a "starting from" price was published (₹1.65 Cr onwards)
        priceMinInr: 16500000,
        priceMaxInr: 16500000,
      },
    ],

    totalAreaAcres: 8.5,
    // Provided directly (2026-08-11): 5 towers, 590 units, 80% open space,
    // 100+ lifestyle amenities, 30,000 sq. ft. clubhouse.
    totalUnits: 590,
    totalTowers: 5,
    openSpacePercent: 80,
    clubhouseAreaSqft: 30000,
    amenitiesCount: 100,

    // Possession year supplied by the site owner on 2026-10-06.
    possessionDate: "2030",
    possessionConfirmed: true,

    // Grouping into categories is an editorial choice for presentation, not
    // a builder claim; the full 100+ item brochure list is not yet
    // enumerated here — only representative highlights are.
    amenities: [
      {
        category: "Lifestyle & Community",
        items: [
          "Grand entrance lobby and 30,000 sq. ft. clubhouse",
          "Landscaped gardens across 80% open space",
        ],
      },
      {
        category: "Sports & Recreation",
        items: ["Multiple outdoor sports courts", "Jogging and cycling track"],
      },
      {
        category: "Wellness",
        items: [
          "Swimming pool with a separate children's pool",
          "Fully equipped gymnasium",
          "Yoga and wellness deck",
        ],
      },
      {
        category: "Kids",
        items: ["Dedicated children's play area"],
      },
      {
        category: "Safety & Convenience",
        items: ["900+ car parking spaces", "24/7 security with CCTV coverage"],
      },
    ],

    images: {
      // Gallery paths below are still placeholders — replace with the
      // builder's official photography/renders before launch.
      hero: "/images/projects/signature-regal/hero.jpg",
      gallery: [
        "/images/projects/signature-regal/gallery/exterior-placeholder.jpg",
        "/images/projects/signature-regal/gallery/clubhouse-placeholder.jpg",
        "/images/projects/signature-regal/gallery/pool-placeholder.jpg",
        "/images/projects/signature-regal/gallery/garden-placeholder.jpg",
      ],
    },

    // Each configuration lists every layout variant the builder has published
    // for it — most configurations only have one today, but the model
    // supports more (e.g. a "2 BHK" with distinct corner-unit and
    // mid-block layouts) as Signature Dwellings publishes them.
    floorPlans: [
      {
        label: "2 BHK",
        images: ["/images/projects/signature-regal/floor-plans/2bhk-placeholder.jpg"],
      },
      {
        label: "2.5 BHK",
        images: ["/images/projects/signature-regal/floor-plans/2-5bhk-placeholder.jpg"],
      },
      {
        label: "3 BHK",
        images: ["/images/projects/signature-regal/floor-plans/3bhk-placeholder.jpg"],
      },
      {
        label: "3.5 BHK",
        images: ["/images/projects/signature-regal/floor-plans/3-5bhk-placeholder.jpg"],
      },
    ],

    location: {
      // VERIFY: address provided directly (2026-08-02) as a Google Plus Code
      // ("QP7P+X4, Madivala, Marasur Agrahara, Karnataka 562166"). No precise
      // geocode lookup was available here, so lat/lng below remain the
      // general Chandapura/Hosur Road corridor centroid used previously —
      // the homznspace listing for this same project independently describes
      // it as "in Chandapura, Bangalore," so this is the right corridor, just
      // not a pinpoint plot location yet. Decode the exact Plus Code
      // coordinates before launch so the embedded map pin lands precisely.
      // Displayed as "Chandapura, Electronic City" — the corridor name the
      // homznspace listing (cited above) independently uses for this
      // project, rather than the raw Plus Code locality "Marasur Agrahara".
      address: "QP7P+X4, Madivala, Marasur Agrahara, Karnataka 562166",
      locality: "Chandapura",
      city: "Electronic City",
      pincode: "562166",
      lat: 12.8021,
      lng: 77.7152,
    },

    // VERIFY: sourced 2026-08-02 from the homznspace listing for this project
    // (same aggregator already cited above) plus independent confirmation
    // that Bengaluru Metro's Yellow Line — which runs via Hosur Road through
    // Electronic City — opened 11 Aug 2025 and is now fully operational.
    // Distances are approximate corridor distances, not fabricated
    // drive-time minutes; confirm precisely once the exact plot is geocoded.
    nearbyLandmarks: [
      { category: "IT Park", name: "Electronic City", distance: "~6 km via Hosur Road" },
      { category: "Metro", name: "Bommasandra Metro Station (Yellow Line)", distance: "Via Hosur Road" },
      { category: "Railway", name: "Heelalige Railway Station", distance: "~2.5 km" },
      { category: "Hospital", name: "Narayana Health City", distance: "Nearby via Hosur Road" },
      { category: "Hospital", name: "Athreya Hospital", distance: "Nearby via Hosur Road" },
      { category: "School", name: "Swamy Vivekananda School", distance: "Nearby" },
      { category: "Road", name: "Hosur Road (NH48 / NH44)", distance: "Direct access" },
      { category: "Upcoming", name: "Satellite Town Ring Road (STRR)", distance: "Under development" },
      { category: "Upcoming", name: "SWIFT City (1,000-acre development)", distance: "Nearby, under development" },
    ],

    // Categories the site should eventually show once Signature Dwellings
    // confirms the actual spec sheet — left empty rather than guessed at.
    specifications: [
      { category: "Flooring", items: [] },
      { category: "Kitchen", items: [] },
      { category: "Bathrooms", items: [] },
      { category: "Doors & Windows", items: [] },
      { category: "Electrical", items: [] },
      { category: "Security", items: [] },
      { category: "Elevators", items: [] },
    ],

    faqs: [
      {
        question: "Is Signature Regal a new launch near Electronic City?",
        answer:
          "Yes — Signature Regal is a newly launched, pre-launch project on 8.5 acres just off Chandapura, roughly 6 km from Electronic City's IT park cluster via Hosur Road. It's one of the more recent new launches along that corridor.",
      },
      {
        question: "Is Signature Regal a good flat for investment?",
        answer:
          "It's positioned as an option for both investment and self-use buyers: low-density layout, 80% open space, proximity to Electronic City's job cluster, and direct access to the now-operational Yellow Line metro are the concrete factors behind that case — see the \"Why Invest\" section above for the full picture. As with any property, rental yields and price appreciation depend on market conditions and aren't guaranteed.",
      },
      {
        question: "Is Signature Regal RERA registered?",
        answer:
          "Yes. Signature Regal is registered with Karnataka RERA — registration number PRM/KA/RERA/1251/308/PR/040926/008911 (acknowledgement number ACK/KA/RERA/1251/308/PR/220726/010442). You can verify it on the Karnataka RERA portal at rera.karnataka.gov.in.",
      },
      {
        question: "What configurations are available?",
        answer:
          "2 BHK, 2.5 BHK, 3 BHK, and 3.5 BHK homes, ranging from roughly 1,280 to 2,069 sq.ft of carpet area.",
      },
      {
        question: "When is possession expected?",
        answer:
          "Possession is expected in 2030.",
      },
      {
        question: "How do I book a site visit?",
        answer:
          "Use the \"Book Site Visit\" button on this page, or call or WhatsApp our team directly — we'll coordinate a visit with the sales office.",
      },
      {
        question: "How can I get the latest price list or cost sheet?",
        answer:
          "Use the \"Request Cost Sheet\" button near the pricing table and our team will share the current price list directly.",
      },
      {
        question: "Is brokerage charged for booking through this site?",
        answer: "No — enquiries through this site go directly to our team, with no added brokerage.",
      },
    ],

    // VERIFY: sourced directly from Signature Dwellings' official site
    // (signaturedwellings.in, fetched 2026-08-02) — these are the builder's
    // own stated figures. Note: "Signature Regal" does not appear by name
    // among the completed/ongoing/upcoming projects listed on their site as
    // of this fetch — confirm this project's builder attribution directly
    // with Signature Dwellings before launch.
    builderInfo: {
      overview:
        "Signature Dwellings is a Bengaluru-based developer with over a decade of experience in residential construction, positioning its projects around a \"Redefined Affordable Luxury\" approach — blending contemporary design and quality amenities with everyday affordability.",
      yearsInBusiness: 10,
      completedProjects: 6,
      ongoingProjects: 2,
    },

    // Page copy that used to be hard-coded in the shared components, moved
    // here unchanged when the second project was added.
    parking: "900+ spaces",
    security: "24/7 CCTV",
    overviewTitle: "Built around open ground, not around itself",
    amenitiesIntro:
      "100+ lifestyle amenities, all shared across all 5 towers — laid out around the landscaped core, not squeezed into leftover space.",
    seoDescription:
      "Signature Regal is a new launch near Electronic City in Chandapura, Bangalore — 2 BHK–3.5 BHK flats by Signature Dwellings, a flat for investment or self-use on the Hosur Road corridor.",
    whyInvest: [
      {
        title: "On Bengaluru's operational Yellow Line corridor",
        body: "The Yellow Line metro (RV Road–Bommasandra) opened in August 2025 and runs the length of Hosur Road through Electronic City — one of the few IT-corridor stretches in Bengaluru with a fully operational metro link today, not just a promised one.",
      },
      {
        title: "Minutes from Electronic City's job cluster",
        body: "Direct access via Hosur Road (NH48/NH44) keeps South Bengaluru's largest IT hub within a short drive, without the price premium of living inside the core.",
      },
      {
        title: "More road capacity on the way",
        body: "The upcoming Satellite Town Ring Road is expected to further shorten commutes along this stretch once it opens.",
      },
      {
        title: "A large upcoming development nearby",
        body: "The corridor is close to the planned 1,000-acre SWIFT City development — the kind of large-scale infrastructure that tends to bring more jobs and demand to the surrounding belt over time.",
      },
      {
        title: "A growing corridor",
        body: "As Electronic City's tech cluster keeps expanding, demand along the wider Hosur Road belt has been growing — though, as with any property investment, rental yields and price appreciation depend on market conditions and aren't guaranteed.",
      },
    ],
  },
  {
    // ---------------------------------------------------------------------
    // SOURCING (2026-12-10): facts below come from the Signature Premier
    // e-brochure supplied by the site owner (areas, unit count, floors,
    // amenities, specifications, distances, RERA number, architects). Items
    // tagged VERIFY come from public listing aggregators (housing.com,
    // roofandfloor, nobroker, housiey, gharpe — fetched 2026-12-10), because
    // the brochure doesn't state them. Confirm them with Signature Dwellings.
    // Prices are deliberately left out: listings disagree (₹1.26–1.45 Cr), so
    // the site shows "Price on request" until a current price list arrives.
    // ---------------------------------------------------------------------
    slug: "signature-premier-gunjur",
    name: "Signature Premier",
    builder: "Signature Dwellings",
    // VERIFY: every listing describes the project as under construction.
    status: "ongoing",
    featured: true,

    tagline: "Only 109 homes, every one a 3 BHK, in a single tower at Gunjur",
    description:
      "Signature Premier is a boutique, single-tower residence on 2 acres in Gunjur, East Bengaluru, from Signature Dwellings — the developer's \"Luxury Redefined\" address. Just 109 homes rise over 14 floors, and every one of them is a 3 BHK of 1,600 to 1,690 sq.ft (saleable), across seven east- and west-facing plans. With one tower on the plot, most of the ground goes to landscape: an infinity-edge main pool, a kids' pool and a bio pool, a sunken multipurpose lawn, an amphitheatre and a direct entry to the adjoining linear park. Club Jeux, the clubhouse, adds an indoor gym, a yoga area, a recreation room with billiards and table tennis, and an association hall. The location sits between Varthur and Sarjapur Road: NPS Varthur is about 1.5 km away, Deens Academy about 3 km, the upcoming Sarjapur and Dommasandra metro stations about 6 km, and the Sarjapur Road tech parks about 10 km. The architecture is by Kumar Group Total Designers.",

    reraStatus: "registered",
    reraId: "PRM/KA/RERA/1251/308/PR/050425/007652",
    reraUrl: "https://rera.karnataka.gov.in/",

    // Carpet areas are the brochure's RERA carpet figures per plan type
    // (B 1,025 · C 1,022 · D 1,077 · E 1,049 · F&G 1,052 · H 1,090 sq.ft).
    // Saleable areas are 1,600–1,690 sq.ft. No prices: see the note above.
    configurations: [
      {
        label: "3 BHK",
        carpetAreaSqftMin: 1022,
        carpetAreaSqftMax: 1090,
      },
    ],

    totalAreaAcres: 2,
    totalUnits: 109,
    totalTowers: 1,
    amenitiesCount: 40,
    floors: "14",
    parking: "1 covered car park per home",
    security: "Security cabin & entrance portal",
    powerBackup: "100% (common areas) · 3 kVA per home",

    // VERIFY: the brochure gives no date. Listings quote the RERA
    // possession date as March 2028 (builder target October 2027).
    possessionDate: "March 2028",
    possessionConfirmed: false,

    overviewTitle: "One tower, 109 homes, every one a 3 BHK",
    amenitiesIntro:
      "40+ amenities across the landscaped grounds and the Club Jeux clubhouse — all shared by just 109 homes.",

    // Grouping into categories is an editorial choice; every item is from
    // the brochure's numbered amenity list.
    amenities: [
      {
        category: "Pools & Water",
        items: [
          "Main pool with infinity edges",
          "Pool decks with wooden and stone flooring",
          "Kids' pool",
          "Bio pool",
          "Water fountain and drop-off water feature",
        ],
      },
      {
        category: "Club Jeux Clubhouse",
        items: [
          "Indoor gym",
          "Yoga area",
          "Recreation room with billiards and table tennis",
          "Association hall",
          "Party space",
        ],
      },
      {
        category: "Wellness & Outdoors",
        items: [
          "Raised yoga deck",
          "Outdoor gym",
          "Sunken multipurpose lawn",
          "Amphitheatre with stepped seating",
          "Senior seating and conversation court",
          "Tree court, flower garden and resting zone",
          "Lounge deck with wooden flooring",
        ],
      },
      {
        category: "Kids",
        items: [
          "Kids' play area with EPDM flooring and tower play",
          "Sand play",
          "Embankment wall for kids' play",
          "Multiplay court",
        ],
      },
      {
        category: "Landscape",
        items: [
          "Entry to the adjoining linear park",
          "Planters with giant tropical trees",
          "Tropical and buffer planting",
          "Feature walls with tropical mural art",
        ],
      },
      {
        category: "Access & Safety",
        items: [
          "Entrance portal and security cabin",
          "Visitors' parking and scooter parking",
          "Wheelchair entry",
          "8 m wide fire driveway around the tower",
        ],
      },
    ],

    // Builder renders taken from the brochure (artist's impressions).
    images: {
      hero: "/images/projects/signature-premier/hero.jpg",
      gallery: [
        "/images/projects/signature-premier/gallery/aerial-night.jpg",
        "/images/projects/signature-premier/gallery/infinity-pool.jpg",
        "/images/projects/signature-premier/gallery/fountain-court.jpg",
        "/images/projects/signature-premier/gallery/kids-play.jpg",
        "/images/projects/signature-premier/gallery/landscape.jpg",
        "/images/projects/signature-premier/gallery/entrance-driveway.jpg",
        "/images/projects/signature-premier/gallery/lobby-reception.jpg",
        "/images/projects/signature-premier/gallery/lobby-lounge.jpg",
        "/images/projects/signature-premier/gallery/club-jeux-billiards.jpg",
        "/images/projects/signature-premier/gallery/recreation-room.jpg",
        "/images/projects/signature-premier/gallery/yoga-deck.jpg",
        "/images/projects/signature-premier/gallery/gym.jpg",
        "/images/projects/signature-premier/gallery/association-hall.jpg",
        "/images/projects/signature-premier/gallery/master-plan.jpg",
      ],
      galleryLabels: [
        "Aerial view",
        "Infinity pool",
        "Fountain court",
        "Kids' play area",
        "Landscaped grounds",
        "Entrance & driveway",
        "Lobby reception",
        "Lobby lounge",
        "Club Jeux · Billiards",
        "Recreation room",
        "Yoga deck",
        "Gym",
        "Association hall",
        "Master plan",
      ],
    },

    // One configuration, seven plans (F & G share a layout).
    floorPlans: [
      {
        label: "3 BHK",
        images: [
          "/images/projects/signature-premier/floor-plans/3bhk-type-b.jpg",
          "/images/projects/signature-premier/floor-plans/3bhk-type-c.jpg",
          "/images/projects/signature-premier/floor-plans/3bhk-type-d.jpg",
          "/images/projects/signature-premier/floor-plans/3bhk-type-e.jpg",
          "/images/projects/signature-premier/floor-plans/3bhk-type-f-g.jpg",
          "/images/projects/signature-premier/floor-plans/3bhk-type-h.jpg",
        ],
      },
    ],

    location: {
      // VERIFY: survey numbers and road from housing.com / roofandfloor; the
      // brochure only says "Gunjur, Bengaluru". lat/lng is the Gonighattapura
      // (PIN 562125) locality centroid, not the plot — replace it with the
      // site's exact Google Maps pin so the embedded map lands on the tower.
      address:
        "Sy. No. 64/3, 64/4 & 64/5, Gonighattapura Village, off Gunjur–Mugalur Road, Sarjapura Hobli, Anekal Taluk, Bengaluru 562125",
      locality: "Gunjur",
      city: "East Bengaluru",
      pincode: "562125",
      lat: 12.9097,
      lng: 77.7861,
    },

    // Distances exactly as the brochure states them (approximate; the
    // brochure marks the metro stations as upcoming).
    nearbyLandmarks: [
      { category: "IT Park", name: "RGA Tech Park", distance: "10 km" },
      { category: "IT Park", name: "Wipro University", distance: "10 km" },
      { category: "IT Park", name: "RMZ Ecospace", distance: "13 km" },
      { category: "IT Park", name: "ITPL, Whitefield", distance: "15 km" },
      { category: "Railway", name: "Carmelaram Railway Station", distance: "10 km" },
      { category: "Hospital", name: "Sakra World Hospital", distance: "13 km" },
      { category: "Hospital", name: "Manipal Hospital, Whitefield", distance: "15 km" },
      { category: "School", name: "NPS Varthur", distance: "1.5 km" },
      { category: "School", name: "Deens Academy", distance: "3 km" },
      { category: "School", name: "The Foundation School", distance: "3.5 km" },
      { category: "School", name: "Basil Woods International School", distance: "4 km" },
      { category: "School", name: "TISB", distance: "7 km" },
      { category: "School", name: "Inventure Academy", distance: "8 km" },
      { category: "School", name: "Greenwood High", distance: "8 km" },
      { category: "School", name: "New Horizon College of Engineering", distance: "12 km" },
      { category: "Shopping", name: "DMart", distance: "8 km" },
      { category: "Shopping", name: "Forum Value Mall", distance: "9 km" },
      { category: "Shopping", name: "Decathlon", distance: "10 km" },
      { category: "Upcoming", name: "Sarjapur Metro Station", distance: "6 km" },
      { category: "Upcoming", name: "Dommasandra Metro Station", distance: "6 km" },
    ],

    // From the brochure's "Building Specifications" pages ("or equivalent"
    // makes are the builder's wording).
    specifications: [
      { category: "Structure", items: ["RCC framed structure"] },
      {
        category: "Flooring",
        items: [
          "800 × 800 mm vitrified tiles in living, dining and bedrooms (Varmora / Kajaria / Orient Bell or equivalent)",
          "600 × 600 mm anti-skid ceramic tiles in bathrooms",
          "300 × 300 mm tiles in balconies and utility",
        ],
      },
      {
        category: "Kitchen",
        items: ["Electrical and plumbing points, including for washing machine, water purifier and chimney"],
      },
      {
        category: "Bathrooms",
        items: [
          "Glazed ceramic tile dado up to 7 ft (Varmora / Kajaria / Orient Bell or equivalent)",
          "White commodes and basins, CP fittings and faucets (American Standard / Kohler / Roca / Jaquar or equivalent)",
          "Hot and cold diverter with overhead shower",
          "Provision for geyser and exhaust fan in all bathrooms",
          "Pressure-checked plumbing and drainage lines",
        ],
      },
      {
        category: "Doors",
        items: [
          "Main door: pre-hung 2300 × 1066 mm, African teak frame with PU polish, 40 mm teak-veneer flush shutter, Godrej digital lock",
          "Bedroom doors: pre-hung 2100 × 900 mm, laminate-wrapped LVL frame, 35 mm laminated flush shutter, Godrej / Europa lock",
          "Toilet doors: pre-hung 2100 × 750 mm, laminate-wrapped WPC frame, 32 mm laminated flush shutter, Godrej / Europa lock",
        ],
      },
      {
        category: "Windows",
        items: [
          "UPVC windows with Saint-Gobain glass",
          "UPVC French windows at balconies",
          "Glass-louvre ventilators with exhaust-fan provision in all bathrooms",
        ],
      },
      {
        category: "Electrical",
        items: [
          "Fire-resistant copper wiring (Anchor / RR / Salzer / Orbit or equivalent)",
          "Modular switches (Anchor / Legrand / L&T or equivalent)",
          "ELCB for each apartment",
          "TV points in living and master bedroom; A/C point in master bedroom",
          "5 kW BESCOM power supply per home",
          "100% DG backup for common areas and 3 kVA per apartment",
        ],
      },
      {
        category: "Paint",
        items: [
          "Weatherproof acrylic exterior emulsion",
          "Acrylic emulsion on interior walls and ceilings",
          "Enamel paint for MS works",
        ],
      },
      { category: "Elevators", items: ["Otis / Kone / Mitsubishi or equivalent"] },
      { category: "Car Parking", items: ["One covered car park per home"] },
    ],

    whyInvest: [
      {
        title: "Low density by design",
        body: "Just 109 homes on 2 acres in one 14-floor tower, all of them 3 BHK — so the pools, clubhouse and grounds are shared by a small community rather than hundreds of units.",
      },
      {
        title: "Schools within a few minutes",
        body: "NPS Varthur is about 1.5 km away, with Deens Academy (3 km), The Foundation School (3.5 km) and Basil Woods International School (4 km) close by.",
      },
      {
        title: "Metro on the way",
        body: "The upcoming Sarjapur and Dommasandra metro stations are each about 6 km away. Timelines depend on the metro project, so treat this as future upside, not today's commute.",
      },
      {
        title: "Within reach of two job clusters",
        body: "RGA Tech Park on Sarjapur Road is about 10 km away, RMZ Ecospace about 13 km and ITPL Whitefield about 15 km. As with any property, rental yields and price appreciation depend on market conditions and aren't guaranteed.",
      },
      {
        title: "Brand-name specifications",
        body: "Saint-Gobain glazing, American Standard / Kohler / Roca / Jaquar sanitaryware, Otis / Kone / Mitsubishi lifts and a Godrej digital lock on the main door (\"or equivalent\", per the brochure).",
      },
    ],

    faqs: [
      {
        question: "Where is Signature Premier?",
        answer:
          "In Gunjur, East Bengaluru, off Gunjur–Mugalur Road between Varthur and Sarjapur Road. NPS Varthur is about 1.5 km away and the Sarjapur Road tech parks about 10 km.",
      },
      {
        question: "What configurations are available?",
        answer:
          "Only 3 BHK homes, from 1,600 to 1,690 sq.ft saleable (1,022 to 1,090 sq.ft RERA carpet), across seven east- and west-facing plans.",
      },
      {
        question: "How many homes and floors are there?",
        answer: "109 homes in a single 14-floor tower on 2 acres.",
      },
      {
        question: "Is Signature Premier RERA registered?",
        answer:
          "Yes. Its Karnataka RERA registration number is PRM/KA/RERA/1251/308/PR/050425/007652 — you can verify it at rera.karnataka.gov.in.",
      },
      {
        question: "What does it cost?",
        answer:
          "Ask us for the current price list — use \"Request Cost Sheet\" on this page or call us, and we'll also share any special offers running at the time.",
      },
      {
        question: "When is possession expected?",
        answer:
          "The project is under construction, with possession listed for March 2028. We'll confirm the current schedule with the builder when you enquire.",
      },
      {
        question: "What amenities does it have?",
        answer:
          "40+ amenities, including an infinity-edge pool, kids' and bio pools, the Club Jeux clubhouse (indoor gym, yoga area, billiards, table tennis, association hall), an amphitheatre, a sunken lawn, kids' play areas and an entry to the adjoining linear park.",
      },
      {
        question: "How do I book a site visit?",
        answer:
          "Use the \"Book Site Visit\" button on this page, call +91 63613 02887 or +91 79075 89241, or DM us on Instagram @MyGriha.in — we'll coordinate the visit with the sales office.",
      },
    ],

    builderInfo: {
      overview:
        "Signature Dwellings is a Bengaluru-based developer with over a decade of experience in residential construction, positioning its projects around a \"Redefined Affordable Luxury\" approach — blending contemporary design and quality amenities with everyday affordability. Signature Premier is designed by Kumar Group Total Designers (Principal Architect Ar. S Gopakumar, Chief Architect Ar. Anuj Gopakumar).",
      yearsInBusiness: 10,
      completedProjects: 6,
      ongoingProjects: 2,
    },

    seoTitle: "Under-Construction 3 BHK Flats in Gunjur | Signature Premier",
    seoDescription:
      "Signature Premier by Signature Dwellings: 109 premium 3 BHK flats (1,600–1,690 sq.ft) in a single tower on 2 acres in Gunjur, East Bengaluru, near Varthur and Sarjapur Road — 40+ amenities, RERA registered.",
  },
];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByStatus(status: Project["status"]): Project[] {
  return projects.filter((p) => p.status === status);
}

/**
 * The project the homepage showcases directly: the first featured one
 * (Signature Regal while it stays first in the array).
 */
export function getPrimaryProject(): Project {
  return projects.find((p) => p.featured) ?? projects[0];
}
