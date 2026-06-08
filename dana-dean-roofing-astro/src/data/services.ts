export interface ServiceData {
  slug: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  intro: string;
  problems: Array<{ title: string; description: string }>;
  process: Array<{ step: number; title: string; description: string }>;
  benefits: Array<{ title: string; description: string }>;
  faqs: Array<{ question: string; answer: string }>;
  internalLinks: Array<{ text: string; href: string }>;
  icon: string;
}

export const SERVICES: ServiceData[] = [
  {
    slug: 'roof-replacement',
    name: 'Roof Replacement',
    shortDescription:
      'Full roof replacement in Raleigh with hand-nailed installation, premium materials, and a 10-year transferable warranty.',
    seoTitle: 'Roof Replacement in Raleigh, NC | Dana Dean Roofing',
    seoDescription:
      'Raleigh roof replacement with hand-nailed installation, GAF & Owens Corning shingles, 10-year transferable warranty, and free inspection. No payment until satisfied.',
    heroHeadline: 'Roof Replacement in Raleigh, NC',
    heroSubheadline:
      'Hand-nailed systems. 10-year transferable warranty. No payment until satisfied.',
    intro: `A full roof replacement is the right call when your roof's shingles have surpassed their useful life, when storm or hail damage is extensive, or when chronic leaks have compromised the underlying deck. For most Raleigh homes, that inflection point comes somewhere between 20 and 30 years, though NC's heat, humidity, and severe storm seasons can accelerate aging significantly. A replacement done right protects your home for another generation — one done cheaply creates problems in three years.

Dana Dean Roofing has replaced roofs across the Triangle since 1990. Every installation is hand-nailed — not stapled — because hand nailing produces measurably better shingle adhesion and wind resistance in the high-wind events that move through the Raleigh area each season. We install GAF and Owens Corning architectural shingles, both rated for NC's climate and available in colors that match every neighborhood from North Hills to Fuquay-Varina.

Our 10-year transferable craftsmanship warranty covers our installation labor in addition to the manufacturer's material warranty. If you sell your home, the warranty transfers to the new owner — a tangible benefit at closing. We do not collect payment until the job is complete and you are satisfied with the result. No exceptions.`,
    problems: [
      {
        title: 'End-of-life shingles (20+ years)',
        description:
          'Asphalt shingles have a finite lifespan. Once granule loss, cracking, and curling become widespread, isolated repairs stop making financial sense.',
      },
      {
        title: 'Storm or hail damage beyond repair',
        description:
          'When a hail event or high-wind storm damages a significant percentage of your shingles, full replacement is often more cost-effective than patching — and may be required by your insurer.',
      },
      {
        title: 'Chronic leak problems',
        description:
          'Recurring interior leaks that return despite multiple repairs usually indicate systemic failure — compromised underlayment, rotted decking, or shingles past their effective seal life.',
      },
      {
        title: 'Selling your home',
        description:
          "Buyers' inspectors flag aging or damaged roofs immediately. A replacement before listing removes a major negotiation point and can return more than its cost at closing.",
      },
      {
        title: 'Insurance claim total loss',
        description:
          'When your insurer determines that storm damage constitutes a total loss, a full replacement is authorized. We document everything and work directly with your adjuster.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Free Inspection & Material Consultation',
        description:
          'We inspect your roof, assess deck condition, and walk you through shingle options — colors, grades, and warranties — at no charge and with no sales pressure.',
      },
      {
        step: 2,
        title: 'Written Estimate — No Surprises',
        description:
          'You receive a detailed written estimate covering tear-off, materials, installation, and cleanup. The number you approve is the number you pay.',
      },
      {
        step: 3,
        title: 'Roof Tear-Off & Deck Inspection',
        description:
          'We remove all existing roofing material and inspect the decking for soft spots, rot, or structural issues. Any deck repairs are documented and addressed before installation begins.',
      },
      {
        step: 4,
        title: 'Hand-Nailed Installation',
        description:
          'Ice-and-water shield at all vulnerable points, synthetic underlayment across the full deck, then hand-nailed architectural shingles installed to manufacturer specs. Every penetration is flashed and sealed.',
      },
      {
        step: 5,
        title: 'Final Walkthrough & Warranty Documentation',
        description:
          'We walk the property with you, confirm cleanup is complete, and provide written warranty documentation. No payment is collected until you are satisfied.',
      },
    ],
    benefits: [
      {
        title: 'Hand-Nailed vs. Stapled',
        description:
          'Hand nailing produces stronger shingle adhesion and superior wind resistance compared to stapled installations — critical in a storm-active market like Raleigh.',
      },
      {
        title: '10-Year Transferable Warranty',
        description:
          'Our craftsmanship warranty transfers to the next homeowner at closing, adding documented value and demonstrating confidence in our work.',
      },
      {
        title: 'Premium Shingle Brands',
        description:
          'We install GAF and Owens Corning architectural shingles — the two most trusted names in roofing, both rated for NC heat, humidity, and wind.',
      },
      {
        title: 'No Payment Until Satisfied',
        description:
          'We do not collect payment until the job is complete, cleanup is done, and you have approved the result. That is our policy — no exceptions.',
      },
    ],
    faqs: [
      {
        question: 'How long does a roof replacement take in Raleigh?',
        answer:
          'Typically 1–2 days for a standard residential roof. We coordinate all material delivery and cleanup so you are minimally disrupted.',
      },
      {
        question: 'What roofing materials do you use?',
        answer:
          "We primarily install GAF and Owens Corning asphalt shingles — the most trusted brands for NC's heat, humidity, and storm exposure. We'll walk you through options at your free inspection.",
      },
      {
        question: 'Does my homeowner\'s insurance cover roof replacement?',
        answer:
          'Insurance covers replacement when damage is caused by a covered event like hail or wind, not normal wear. We document damage, provide a detailed report, and can meet with your adjuster on your behalf.',
      },
      {
        question: 'What is a transferable roofing warranty and why does it matter?',
        answer:
          'Our 10-year craftsmanship warranty transfers to the next homeowner if you sell. This adds real resale value and demonstrates confidence in our work.',
      },
      {
        question: 'How do I know if I need full replacement vs. a repair?',
        answer:
          "Our free inspection tells you exactly what is needed. We'll show you photos and be honest — we do not upsell replacements when a repair will do the job.",
      },
    ],
    internalLinks: [
      { text: 'Roof Repair', href: '/services/roof-repair' },
      { text: 'Free Roof Inspection', href: '/services/roof-inspection' },
      { text: 'Raleigh Service Area', href: '/service-area/raleigh' },
      { text: 'Cary Service Area', href: '/service-area/cary' },
    ],
    icon: '🏠',
  },

  {
    slug: 'roof-repair',
    name: 'Roof Repair',
    shortDescription:
      'Fast, honest roof repair for leaks, storm damage, and worn shingles anywhere in the Raleigh Triangle area.',
    seoTitle: 'Roof Repair in Raleigh, NC | Dana Dean Roofing',
    seoDescription:
      'Honest roof repair in Raleigh, NC. Free diagnosis with photos, written estimate before work starts, emergency response available. Call (919) 986-7686.',
    heroHeadline: 'Roof Repair in Raleigh, NC',
    heroSubheadline:
      'Fast response. Honest diagnosis. No repair work until you approve the estimate.',
    intro: `Raleigh homeowners face a unique combination of roof stressors: intense summer heat that accelerates shingle aging, high humidity that fosters moss and algae growth, and a storm season that delivers hail, high winds, and occasional tornadoes. The result is that roof damage here is rarely hypothetical — it happens, and when it does, the difference between a $400 repair and a $12,000 replacement is often how quickly the problem gets addressed.

Dana Dean Roofing approaches every repair call with a single commitment: tell you exactly what you are dealing with and charge you a fair price to fix it. We inspect, photograph the damage, and provide a written estimate before any work begins. We do not perform work you have not approved, and we do not manufacture problems to inflate the scope. If repair is the right answer — even on a roof we could argue deserves full replacement — we recommend repair.

Our repair crew handles everything from individual shingle replacement and flashing repair to deck patching, soffit work, and emergency tarping after storm events. We carry liability insurance and NC contractor licensing, and we stand behind every repair with a written warranty on our labor.`,
    problems: [
      {
        title: 'Missing or damaged shingles',
        description:
          'Wind events routinely lift or displace individual shingles. Exposed decking deteriorates quickly in NC rain and humidity — prompt replacement prevents escalating damage.',
      },
      {
        title: 'Active roof leaks and water damage',
        description:
          'Interior water stains, ceiling damage, or attic moisture are symptoms of a roof breach. The longer the leak runs, the more decking, insulation, and interior finishes are at risk.',
      },
      {
        title: 'Flashing failures around chimneys, vents, and skylights',
        description:
          'Flashing is the most common source of roof leaks. Metal corrodes, sealant fails, and improper original installation creates gaps that worsen over time.',
      },
      {
        title: 'Storm and hail damage',
        description:
          "Hail leaves impact craters and granule loss that aren't visible from the ground but accelerate shingle failure. Professional inspection after any significant storm is the only reliable way to assess the damage.",
      },
      {
        title: 'Soft spots or deck damage',
        description:
          'Rotted or delaminated decking beneath shingles creates structural weakness and allows moisture infiltration. Deck repairs caught early cost a fraction of what full replacement decking requires.',
      },
      {
        title: 'Granule loss on aging shingles',
        description:
          "Granule loss is the most visible sign of shingle aging. It accelerates UV deterioration and shortens the roof's remaining useful life. Targeted replacement of affected sections can extend the overall system.",
      },
    ],
    process: [
      {
        step: 1,
        title: 'Call or Book Inspection Online',
        description:
          'Reach us at (919) 986-7686 or schedule online. For active leaks, we prioritize response within 24–48 hours.',
      },
      {
        step: 2,
        title: 'Diagnosis With Photos Provided to You',
        description:
          'We inspect the roof, identify the source and extent of damage, and provide you with photographs of everything we find — no guessing, no vague descriptions.',
      },
      {
        step: 3,
        title: 'Written Estimate — Work Only After Your Approval',
        description:
          'You receive a written estimate before we touch anything. We do not begin repair until you have reviewed and approved the scope and price.',
      },
      {
        step: 4,
        title: 'Professional Repair Completed',
        description:
          'Repairs are made with matching materials and proper technique. Flashing is sealed, shingles are hand-nailed, and deck repairs use structural-grade plywood.',
      },
      {
        step: 5,
        title: 'Final Inspection & Cleanup',
        description:
          'We inspect the completed repair, confirm no loose nails or debris remain on the property, and provide written documentation of the work performed.',
      },
    ],
    benefits: [
      {
        title: 'Honest Assessment With Photos',
        description:
          'You see exactly what we see. We photograph all damage and share it with you before any work begins.',
      },
      {
        title: 'Written Estimate Before Work Starts',
        description:
          'No surprises. The price you approve is the price you pay — documented in writing.',
      },
      {
        title: 'Emergency Response Available',
        description:
          'Active leaks cannot wait. We prioritize emergency repair calls and respond within 24–48 hours for urgent situations.',
      },
      {
        title: "Raleigh's NC Climate Expertise",
        description:
          "35+ years repairing roofs in Raleigh means we know exactly how NC's heat, humidity, and storms damage specific shingle systems and flashings.",
      },
    ],
    faqs: [
      {
        question: 'How do I know if my roof needs repair or replacement?',
        answer:
          'We assess the overall condition, age, and damage extent during your free inspection. If repair addresses the problem for a reasonable cost, we recommend repair. We do not push replacements when they are not warranted.',
      },
      {
        question: 'How fast can you respond to an emergency roof leak in Raleigh?',
        answer:
          'We prioritize emergency calls and aim to inspect active leaks within 24–48 hours. Call us at (919) 986-7686 for urgent situations.',
      },
      {
        question: 'Will my insurance cover roof repair from storm damage?',
        answer:
          'If the damage is from a covered storm event, yes. We provide detailed photo documentation and can assist with your claim.',
      },
      {
        question: 'What does a roof repair cost in Raleigh, NC?',
        answer:
          'Repair costs vary widely based on extent of damage, access, and materials. Most minor repairs range from $300–$1,500. You get a written estimate before any work begins.',
      },
      {
        question: 'How long do roof repairs last?',
        answer:
          'Properly done repairs by licensed roofers can last the remaining life of the surrounding roof system. Patch repairs on otherwise sound roofs typically hold for 5–10+ years.',
      },
    ],
    internalLinks: [
      { text: 'Roof Replacement', href: '/services/roof-replacement' },
      { text: 'Storm Damage Help', href: '/services/storm-damage' },
      { text: 'Free Roof Inspection', href: '/services/roof-inspection' },
      { text: 'Raleigh Service Area', href: '/service-area/raleigh' },
    ],
    icon: '🔨',
  },

  {
    slug: 'roof-inspection',
    name: 'Roof Inspection',
    shortDescription:
      'Free, no-pressure roof inspections by experienced roofers — not salespeople. Know the true condition of your roof.',
    seoTitle: 'Free Roof Inspection in Raleigh, NC | Dana Dean Roofing',
    seoDescription:
      'Free roof inspection in Raleigh, NC. Photo documentation, same-day written report, storm damage documentation for insurance. No pressure, no obligation.',
    heroHeadline: 'Free Roof Inspection in Raleigh, NC',
    heroSubheadline:
      'We identify problems before they become expensive. Free inspection for all Raleigh homeowners.',
    intro: `North Carolina's weather makes professional roof inspections more than a routine checkbox. Hail storms leave damage that is invisible from the ground but causes progressive shingle failure over the following years. High-wind events lift shingles just enough to break their factory seal without visibly displacing them. Humidity accelerates granule loss and feeds moss growth on north-facing slopes. The only way to know your roof's true condition is to get eyes on it from the ridge.

Dana Dean Roofing offers free, no-obligation inspections for all Raleigh-area homeowners. Our inspections are performed by experienced roofers — people who install and repair roofs every day — not salespeople working a commission. We assess every component of your roofing system: shingles, ridge, eaves, flashings, gutters, and attic when accessible. We photograph everything we find and deliver a written report on the same day.

If we find problems, we tell you what they are, what causes them, and what they will cost to fix. If your roof is sound, we tell you that too. The inspection is genuinely free, there is no pressure to buy anything, and you decide on your own timeline what, if anything, to do next.`,
    problems: [
      {
        title: 'Unknown storm damage',
        description:
          'Hail and wind damage is frequently invisible from the ground. A professional inspection after any significant storm is the only reliable way to assess what your roof actually sustained.',
      },
      {
        title: 'Pre-sale home inspection concerns',
        description:
          "Buyers' inspectors flag roof issues. Knowing your roof's condition in advance lets you make informed decisions — repair, disclose, or price accordingly.",
      },
      {
        title: 'Routine aging check on 15+ year shingles',
        description:
          'Shingles approaching or past the 15-year mark in NC benefit from professional assessment. Early identification of wear patterns lets you plan rather than react.',
      },
      {
        title: 'After a major hail or wind event',
        description:
          'Following any significant storm, a professional inspection documents damage while it is fresh — critical for insurance claims and for catching problems before they worsen.',
      },
      {
        title: 'Unexplained water stains inside the home',
        description:
          'Interior moisture can trace to a dozen different sources. A roof inspection rules out or confirms a roofing cause quickly, helping you direct resources to the actual problem.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Full Exterior Scan',
        description:
          'We assess every shingle field, the ridgeline, eave edges, and all hip and valley areas. We look for granule loss, cracking, curling, impact damage, and wind lift.',
      },
      {
        step: 2,
        title: 'Penetration Check',
        description:
          'Chimney flashings, pipe boots, vent collars, and skylights are inspected for sealant failure, corrosion, and improper installation — the most common sources of roof leaks.',
      },
      {
        step: 3,
        title: 'Gutter & Drainage Assessment',
        description:
          'We check gutter condition, attachment, and granule accumulation (a reliable indicator of shingle wear rate), and confirm downspouts are directing water away from the foundation.',
      },
      {
        step: 4,
        title: 'Attic Inspection',
        description:
          'Where accessible, we check attic ventilation, insulation condition, and the underside of the decking for moisture infiltration and structural concerns.',
      },
      {
        step: 5,
        title: 'Written Report With Photos — Same Day',
        description:
          'Before we leave the property, you receive a written inspection report with photographs of every finding. If anything requires attention, we provide a written estimate.',
      },
    ],
    benefits: [
      {
        title: 'Truly Free — No Obligation',
        description:
          'No strings attached. We inspect, report what we find, and you decide what to do next — on your timeline, with no pressure.',
      },
      {
        title: 'Photo Documentation Provided',
        description:
          "You receive photographs of every finding. You're not taking our word for it — you see exactly what the inspector sees.",
      },
      {
        title: 'Storm Damage Report for Insurance Claims',
        description:
          'Our inspection reports are formatted to support insurance claims. We can also attend your adjuster meeting to ensure all damage is properly documented.',
      },
      {
        title: 'Performed by Experienced Roofers',
        description:
          'Our inspectors install and repair roofs every day. They know what storm damage looks like, what manufacturer defects look like, and what is simply normal wear.',
      },
    ],
    faqs: [
      {
        question: 'Is the roof inspection really free?',
        answer:
          'Yes. No strings attached. We inspect, report what we find, and you decide what to do next. There is no pressure and no obligation.',
      },
      {
        question: 'How long does a roof inspection take?',
        answer:
          'Most residential inspections take 30–60 minutes. We will walk through our findings with you before we leave.',
      },
      {
        question: 'What happens after the inspection?',
        answer:
          'You receive a written report with photos. If repairs or replacement are recommended, we provide a written estimate. You choose how to proceed — on your timeline.',
      },
      {
        question: 'Do I need a roof inspection before selling my home?',
        answer:
          "It is strongly recommended. Buyers' inspectors will flag roof issues. Knowing the condition in advance lets you make informed decisions — repair, disclose, or price accordingly.",
      },
      {
        question: 'Can you help me file an insurance claim after storm damage?',
        answer:
          'Yes. We provide detailed storm damage documentation, and we can meet with your insurance adjuster on-site to ensure all damage is properly assessed.',
      },
    ],
    internalLinks: [
      { text: 'Storm Damage Help', href: '/services/storm-damage' },
      { text: 'Roof Replacement', href: '/services/roof-replacement' },
      { text: 'Raleigh Service Area', href: '/service-area/raleigh' },
    ],
    icon: '🔍',
  },

  {
    slug: 'storm-damage',
    name: 'Storm Damage Help',
    shortDescription:
      'Storm damage and insurance claim assistance. We document damage, work with your adjuster, and maximize your claim.',
    seoTitle: 'Storm Damage Roof Repair in Raleigh, NC | Dana Dean Roofing',
    seoDescription:
      'Storm damage roof repair and insurance claim help in Raleigh, NC. We document hail & wind damage, meet with your adjuster, and restore your roof. Free inspection.',
    heroHeadline: 'Storm Damage Roof Repair & Insurance Claim Help in Raleigh, NC',
    heroSubheadline:
      'We document the damage, work with your adjuster, and restore your roof — right.',
    intro: `North Carolina sits at one of the most storm-active intersections in the eastern United States. The Triangle area sees an average of multiple hail events per year, regular high-wind storms, and is within range of hurricane remnants that still carry destructive wind speeds by the time they reach Raleigh. Add the occasional tornado and you have a roofing environment where storm damage is not a question of if — it is when.

The critical problem with storm damage is that the most consequential damage is usually invisible from the ground. Hail impact craters compress asphalt granules and fracture the glass-mat substrate beneath them without visually displacing shingles. Wind events lift shingles past their peel-stop adhesive without moving them from their position. Untreated, this invisible damage becomes active leaks 12 to 36 months later — often after the insurance claim window has closed.

Dana Dean Roofing has extensive experience with NC storm damage and homeowner insurance claims. We inspect, photograph every damage point, and produce a written report that meets insurance documentation standards. We attend adjuster meetings on your behalf, explain what we found and why it constitutes a covered loss, and advocate for a complete and accurate claim. If your insurer approves repair or replacement, we complete the work to the same standard as every other Dana Dean project.`,
    problems: [
      {
        title: 'Hail damage',
        description:
          'Hail impact bruises the asphalt mat beneath shingles, causes granule loss, and cracks aged shingles outright. Most hail damage requires professional inspection to identify — it is not visible from the ground.',
      },
      {
        title: 'Wind damage',
        description:
          'High winds lift shingles past their adhesive seal, crack shingles at fastener points, and occasionally remove shingles entirely. Even partially lifted shingles allow water infiltration.',
      },
      {
        title: 'Fallen tree or debris damage',
        description:
          'Tree impacts cause immediate visible damage — broken shingles, cracked decking, punctured underlayment — and require prompt inspection to assess full structural scope.',
      },
      {
        title: 'Hidden damage found only by professional inspection',
        description:
          "The majority of hail and wind damage isn't visible from the ground or from a casual glance at the roof. Professional inspection is the only reliable assessment method.",
      },
      {
        title: 'Insurance claim denials from incomplete documentation',
        description:
          'Undocumented or poorly documented claims are frequently denied or underpaid. Detailed, professionally produced damage reports dramatically improve claim outcomes.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Post-Storm Inspection',
        description:
          'Call us after any significant hail or wind event. We prioritize post-storm inspections and can typically schedule within 48–72 hours.',
      },
      {
        step: 2,
        title: 'Professional Damage Documentation',
        description:
          'We photograph every impact point, measure hail strike density, assess penetration and flashing damage, and check gutters and downspouts for collateral evidence.',
      },
      {
        step: 3,
        title: 'Written Damage Report for Insurance',
        description:
          'You receive a detailed written report formatted to support your insurance claim. It documents the storm date, damage type, affected areas, and recommended scope of repair or replacement.',
      },
      {
        step: 4,
        title: 'Adjuster Meeting Support',
        description:
          'We attend your adjuster inspection on your behalf, walk the roof with them, and explain what we found and why it constitutes a covered loss. We advocate for a complete and accurate assessment.',
      },
      {
        step: 5,
        title: 'Insurance-Approved Repair or Replacement',
        description:
          'Once your claim is approved, we complete the work — repair or full replacement — to the same standard as every Dana Dean project.',
      },
      {
        step: 6,
        title: 'Final Inspection and Closeout',
        description:
          'We confirm the completed work meets all insurance scope requirements, provide you with documentation, and close the project. No payment until you are satisfied.',
      },
    ],
    benefits: [
      {
        title: 'Expert Storm Damage Documentation',
        description:
          'Our reports meet insurance documentation standards. We photograph impact density, granule loss, and structural damage in a format adjusters recognize.',
      },
      {
        title: 'Adjuster Meeting Participation',
        description:
          'We attend your adjuster meeting, walk the roof alongside them, and advocate for a complete and accurate assessment of all covered damage.',
      },
      {
        title: 'Experience With NC Insurance Claims',
        description:
          'We have worked with all major NC homeowner insurers — State Farm, Allstate, NC Farm Bureau, USAA, and others — across hundreds of storm damage claims.',
      },
      {
        title: 'No Payment Until Satisfied',
        description:
          'We do not collect payment until the work is complete, cleanup is done, and you approve the result — regardless of whether the project is insurance-funded or out of pocket.',
      },
    ],
    faqs: [
      {
        question: 'How do I know if my roof has hail damage?',
        answer:
          'Hail damage is often invisible from the ground. Signs include dented gutters, granule loss in downspouts, and soft spots in shingles. Our inspection reveals the true extent. Call us after any significant hail event.',
      },
      {
        question: 'Should I file an insurance claim for storm damage?',
        answer:
          'If damage is significant — typically over your deductible — a claim is worth filing. We help you document everything properly so your claim is complete and accurate.',
      },
      {
        question: 'Will my insurance rates go up if I file a claim?',
        answer:
          'Rate impact depends on your insurer and policy. Storm damage from a weather event is a covered peril, not negligence — many insurers treat it differently from at-fault claims. Ask your agent directly.',
      },
      {
        question: 'How long do I have to file a storm damage claim?',
        answer:
          'Most NC homeowner policies require claims within 1 year of the event. Do not wait — damage often worsens and documentation becomes harder to gather as time passes.',
      },
      {
        question: 'Do you work with all insurance companies?',
        answer:
          'Yes. We have experience working with all major NC homeowner insurers including State Farm, Allstate, NC Farm Bureau, USAA, and others.',
      },
    ],
    internalLinks: [
      { text: 'Free Roof Inspection', href: '/services/roof-inspection' },
      { text: 'Roof Repair', href: '/services/roof-repair' },
      { text: 'Roof Replacement', href: '/services/roof-replacement' },
      { text: 'Raleigh Service Area', href: '/service-area/raleigh' },
    ],
    icon: '⛈️',
  },

  {
    slug: 'commercial-roofing',
    name: 'Commercial Roofing',
    shortDescription:
      'Commercial roofing installation and repair for flat and low-slope systems across the Raleigh metro area.',
    seoTitle: 'Commercial Roofing in Raleigh, NC | Dana Dean Roofing',
    seoDescription:
      'Commercial roofing in Raleigh, NC. Flat roof systems, TPO, EPDM, and asphalt shingle commercial buildings. Minimal disruption scheduling. Free site inspection.',
    heroHeadline: 'Commercial Roofing in Raleigh, NC',
    heroSubheadline:
      'Flat roof systems, asphalt shingle commercial buildings, and low-slope solutions for Raleigh businesses.',
    intro: `Commercial roofing in the Raleigh metro area spans an enormous range of building types — from single-story retail strips in Cary to multi-unit apartment complexes in Wake Forest, from office buildings near the Beltline to warehouses and light industrial facilities throughout the Research Triangle. Each building type brings different roofing systems, different failure modes, and different constraints on how and when installation work can be performed.

Dana Dean Roofing works across all of these commercial categories. On pitched commercial roofs — multi-family buildings, churches, retail properties — we install the same hand-nailed architectural shingle systems we use on residential projects, with the same quality standards and warranty documentation. For flat and low-slope roofs, we work with TPO, EPDM, and modified bitumen systems, selecting the appropriate membrane based on building profile, climate exposure, and budget.

The primary concern for most commercial clients is business continuity. We schedule around your operating hours, communicate daily with building managers and facilities teams, and maintain job-site cleanliness throughout the project. Every commercial project includes a written work schedule before we begin, daily cleanup, and a final walkthrough with building management or ownership before we close.`,
    problems: [
      {
        title: 'Aging flat roof systems with chronic leaks',
        description:
          'Flat and low-slope roofs age differently than pitched systems. Membrane failure, seam separation, and drain blockage create recurring leaks that worsen progressively.',
      },
      {
        title: 'Failed TPO or EPDM membranes',
        description:
          'UV degradation, improper installation, and punctures from foot traffic or HVAC equipment cause membrane failure that requires professional assessment and targeted repair or replacement.',
      },
      {
        title: 'Multi-unit or apartment building roof replacement',
        description:
          'Apartment and multi-family roofs cover occupied units. We coordinate scheduling to minimize tenant disruption while meeting HOA, property manager, and owner requirements.',
      },
      {
        title: 'Storm damage on commercial buildings',
        description:
          'Commercial roofs sustain the same hail and wind exposure as residential roofs. We provide storm damage documentation and insurance claim support for commercial properties.',
      },
      {
        title: 'Proactive maintenance to prevent emergency repairs',
        description:
          "Emergency roof failures on commercial buildings are expensive in direct repair costs and in business disruption. Preventive maintenance catches problems while they're still inexpensive.",
      },
    ],
    process: [
      {
        step: 1,
        title: 'Commercial Site Inspection & Scope Review',
        description:
          'We assess the building, existing roof system, drainage, penetrations, and access requirements. We review any available building plans or prior repair history.',
      },
      {
        step: 2,
        title: 'Written Proposal With System Options',
        description:
          'You receive a detailed written proposal with system specifications, material options, warranty terms, and a project timeline — before any commitment is required.',
      },
      {
        step: 3,
        title: 'Material Specification & Scheduling',
        description:
          'Materials are specified to match the building application and climate requirements. Work is scheduled around your business hours and any tenant or operational constraints.',
      },
      {
        step: 4,
        title: 'Professional Installation With Daily Cleanup',
        description:
          'Installation is managed to minimize disruption. Daily cleanup keeps the site safe and professional. Progress is communicated to your facilities team or property manager throughout.',
      },
      {
        step: 5,
        title: 'Final Walkthrough & Warranty Documentation',
        description:
          'Building management or ownership reviews the completed work with us. Warranty documentation is provided in a format suitable for your records and insurance requirements.',
      },
    ],
    benefits: [
      {
        title: 'Flat, Low-Slope & Pitched Commercial Roofs',
        description:
          'We work across all commercial roof types — TPO, EPDM, modified bitumen flat systems, and hand-nailed shingle systems on commercial pitched roofs.',
      },
      {
        title: 'Minimal Business Disruption Scheduling',
        description:
          'We schedule around your operating hours, communicate with your facilities team throughout, and maintain a clean, safe job site every day.',
      },
      {
        title: 'Commercial-Grade Materials & Warranties',
        description:
          'Commercial projects receive commercial-grade materials and warranty documentation that meets property management, insurance, and lender requirements.',
      },
      {
        title: 'Insurance Claim Documentation',
        description:
          'Storm damage on commercial properties is documented to the same professional standard as residential claims, with full adjuster support available.',
      },
    ],
    faqs: [
      {
        question: 'What types of commercial roofing systems do you install?',
        answer:
          'We install asphalt shingle systems on commercial buildings with pitched roofs, and we work with TPO, EPDM, and modified bitumen systems on flat and low-slope roofs.',
      },
      {
        question: 'How long does a commercial roof replacement take?',
        answer:
          'Timeline varies by building size and system type. We provide a detailed schedule during the proposal phase and work to minimize disruption to your business operations.',
      },
      {
        question: 'Do you offer commercial roof maintenance contracts?',
        answer:
          'Yes. Preventive maintenance is the most cost-effective way to extend commercial roof life. Ask about our maintenance inspection programs during your site visit.',
      },
      {
        question: 'Can you work with our property manager or facilities team?',
        answer:
          'Absolutely. We coordinate with property managers, facilities teams, and building owners to align on scheduling, access, and documentation requirements.',
      },
    ],
    internalLinks: [
      { text: 'Roof Maintenance', href: '/services/roof-maintenance' },
      { text: 'Storm Damage Help', href: '/services/storm-damage' },
      { text: 'Free Roof Inspection', href: '/services/roof-inspection' },
      { text: 'Raleigh Service Area', href: '/service-area/raleigh' },
    ],
    icon: '🏢',
  },

  {
    slug: 'roof-maintenance',
    name: 'Roof Maintenance',
    shortDescription:
      'Preventive roof maintenance programs to extend the life of your roof and prevent costly repairs.',
    seoTitle: 'Roof Maintenance in Raleigh, NC | Dana Dean Roofing',
    seoDescription:
      'Preventive roof maintenance in Raleigh, NC. Annual inspections, gutter cleaning, moss treatment, and minor repairs that extend shingle life 5–10+ years.',
    heroHeadline: 'Roof Maintenance in Raleigh, NC',
    heroSubheadline:
      'Protect your roof investment. Preventive maintenance extends roof life and prevents costly repairs.',
    intro: `The Triangle's climate is particularly hard on roofing systems. Summer heat regularly reaches the mid-90s, UV index peaks that accelerate asphalt oxidation, and humidity levels that support moss and algae growth on north-facing slopes and in shaded areas. Fall brings leaf debris that accumulates in valleys and gutters, holding moisture against shingles and flashing through winter. Then spring delivers storm season all over again.

Homeowners who maintain their roofs proactively — annual inspections, gutter cleaning, minor flashing repairs, moss treatment when needed — consistently get 5 to 10 additional years from their shingle systems compared to roofs left entirely unattended. On a roof that cost $12,000 to install, even a conservative 5-year extension represents real economic value. More important, proactive maintenance catches the $200 flashing repair before it becomes a $2,000 leak repair or a $15,000 early replacement.

Dana Dean Roofing's maintenance visits are performed by the same experienced roofers who do our installation and repair work. You receive a written condition report after every visit documenting what was inspected, what was found, and what was done. If we identify anything that warrants a separate repair estimate, we tell you specifically what it is and what it will cost — no vague warnings, no pressure.`,
    problems: [
      {
        title: 'Moss and algae growth',
        description:
          "NC's humidity makes moss and algae growth common, especially on north-facing and shaded roof slopes. Left untreated, moss retains moisture that accelerates shingle and flashing deterioration.",
      },
      {
        title: 'Clogged gutters causing backup damage',
        description:
          'Gutters clogged with leaves and debris cause water to back up under eave shingles and against fascia boards — a primary source of soffit and interior moisture damage in Raleigh homes.',
      },
      {
        title: 'Minor flashing issues before they become leaks',
        description:
          'Sealant around pipe boots, chimney flashings, and vent collars degrades over time. Catching sealant failure early costs $50–$150. Waiting until it leaks costs $500–$2,000+.',
      },
      {
        title: 'Debris accumulation in roof valleys',
        description:
          'Valleys channel all the water from adjacent roof planes. Debris accumulation there holds moisture, blocks water flow, and dramatically accelerates valley shingle wear.',
      },
      {
        title: 'Manufacturer warranty compliance',
        description:
          'Many shingle manufacturer warranties require periodic professional inspection to remain in force. Documented maintenance visits protect your warranty coverage.',
      },
    ],
    process: [
      {
        step: 1,
        title: 'Annual or Bi-Annual Inspection',
        description:
          'We perform a comprehensive inspection of the full roofing system — shingles, ridgeline, flashings, eaves, penetrations, and gutters — and photograph any findings.',
      },
      {
        step: 2,
        title: 'Gutter Cleaning & Downspout Check',
        description:
          'We clear gutters of debris, flush downspouts, and confirm water is draining away from the foundation. We check gutter attachment and pitch while we are there.',
      },
      {
        step: 3,
        title: 'Minor Repair & Sealant Work',
        description:
          'Exposed nail heads are sealed, minor flashing gaps are addressed, and any isolated damaged shingles are replaced as part of the maintenance visit when within scope.',
      },
      {
        step: 4,
        title: 'Moss & Algae Treatment',
        description:
          'When moss or algae growth is present, we apply appropriate treatment and can install zinc or copper ridge strips that inhibit future growth naturally.',
      },
      {
        step: 5,
        title: 'Written Maintenance Log',
        description:
          'You receive a written record of what was inspected, what was found, what was done, and the date of service — useful for warranty compliance and future planning.',
      },
    ],
    benefits: [
      {
        title: 'Extends Shingle Life 5–10+ Years',
        description:
          'Documented maintenance consistently extends the effective lifespan of asphalt shingle systems, deferring expensive replacement costs.',
      },
      {
        title: 'Catches Problems Before They Are Expensive',
        description:
          'A $200 maintenance visit that identifies a $150 flashing repair prevents a $1,500 leak repair. The math is straightforward.',
      },
      {
        title: 'Maintains Manufacturer Warranty Compliance',
        description:
          'Written maintenance records support manufacturer warranty claims by demonstrating the roof has been properly maintained throughout its life.',
      },
      {
        title: "Know Your Roof's Condition",
        description:
          "After every maintenance visit you know exactly what condition your roof is in — no guessing, no surprises when the next storm arrives.",
      },
    ],
    faqs: [
      {
        question: 'How often should I have my roof maintained?',
        answer:
          'We recommend annual inspections for roofs over 10 years old and bi-annual for newer roofs in storm-prone areas. After any significant storm, an additional inspection is advisable.',
      },
      {
        question: 'Does roof maintenance void my shingle warranty?',
        answer:
          'No — proper maintenance actually supports most manufacturer warranty requirements. Neglect or improper repairs are what can void warranties.',
      },
      {
        question: 'What does a roof maintenance visit include?',
        answer:
          'A full visual inspection, gutter check, minor sealant and flashing touch-ups, debris removal from valleys and penetrations, and a written condition report.',
      },
      {
        question: 'Is roof maintenance worth the cost?',
        answer:
          'Yes. Catching a $200 flashing issue before it becomes a $2,000 leak repair — or a $15,000 deck replacement — is the clearest ROI in home maintenance.',
      },
    ],
    internalLinks: [
      { text: 'Roof Inspection', href: '/services/roof-inspection' },
      { text: 'Roof Repair', href: '/services/roof-repair' },
      { text: 'Roof Replacement', href: '/services/roof-replacement' },
      { text: 'Raleigh Service Area', href: '/service-area/raleigh' },
    ],
    icon: '🛡️',
  },
];
