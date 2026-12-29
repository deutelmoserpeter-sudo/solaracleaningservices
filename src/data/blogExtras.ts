export type BlogExtras = {
  quickAnswer: string
  faqs: { question: string; answer: string }[]
  related: string[]
}

export const blogContentUpdated = { date: '2026-12-29', displayDate: 'December 29, 2026' }

export const blogExtras: Record<string, BlogExtras> = {
  'how-to-remove-sticky-grease-from-kitchen-cabinets': {
    quickAnswer: 'If your cabinet finish allows wet cleaning, wipe the grease with a well-wrung microfiber cloth and a small amount of mild dish soap in warm water. Work in small sections, remove the soap with a barely damp cloth, and dry right away. Test a hidden spot first.',
    faqs: [
      { question: 'What if dish soap does not remove the grease?', answer: 'Repeat the same gentle method a few times before changing products, because old grease comes off in layers. If it still will not lift, use a degreaser labeled for your cabinet finish and follow its directions exactly.' },
      { question: 'How often should kitchen cabinets be wiped down?', answer: 'It depends on how much you cook. A monthly wipe is a reasonable starting point for the doors beside the stove and the handles you touch daily. Cabinets farther from the stove can usually wait longer.' },
    ],
    related: ['how-to-deep-clean-your-kitchen-step-by-step', 'how-to-clean-fingerprints-from-stainless-steel-appliances'],
  },
  'how-to-remove-hard-water-spots-from-shower-glass': {
    quickAnswer: 'Clean off soap residue first, then apply a mineral remover labeled safe for your shower glass and its coating. Follow the contact time, rinse well, and dry. Keep acidic cleaners off marble, limestone, and grout, and never mix them with bleach. A squeegee after each shower helps prevent new spots.',
    faqs: [
      { question: 'How can I tell hard water spots from etched glass?', answer: 'Mineral deposits often feel slightly rough and fade with a compatible cleaner. If the glass is clean and dry but the same cloudy patch remains, it may be etched. Etching is damage to the glass itself, so more cleaning will not remove it.' },
      { question: 'Can I use vinegar on shower glass?', answer: 'Only if the door manufacturer allows it. Vinegar is acidic, so it can harm some coatings and nearby natural stone, grout, or metal. Test a small area, protect the surfaces below, and never combine it with bleach.' },
    ],
    related: ['how-to-clean-bathroom-tile-and-grout', 'standard-cleaning-vs-deep-cleaning'],
  },
  'why-baseboards-turn-black-near-air-vents-and-doorways': {
    quickAnswer: 'Black baseboards are often caused by fine dust carried on moving air, which settles along edges near vents and gaps. Near doors, shoe scuffs are common. Soot and moisture are other possibilities. Dust and wipe sound, dry trim gently, and investigate marks that return quickly or feel damp.',
    faqs: [
      { question: 'Are black marks on baseboards always mold?', answer: 'No. Dust, scuffs, and soot can look similar, and color alone cannot identify mold. Dampness, swelling, peeling paint, or a musty smell are stronger reasons to look for a leak and call a qualified professional.' },
      { question: 'Does deep cleaning include baseboards?', answer: 'Yes. Solara’s deep cleaning includes baseboards, doors, door frames, and trim. Tell us about recurring dark marks before the visit, since cleaning removes surface dirt but does not fix airflow or moisture problems.' },
    ],
    related: ['cleaning-tips-for-a-home-with-allergies', 'standard-cleaning-vs-deep-cleaning'],
  },
  'how-to-clean-fingerprints-from-stainless-steel-appliances': {
    quickAnswer: 'Wipe with a clean, lightly damp microfiber cloth and a little mild dish soap, following the grain. Remove the soap with a second damp cloth, then dry immediately to prevent streaks. Check the manual first, because fingerprint-resistant and black stainless finishes can need different care.',
    faqs: [
      { question: 'Why does stainless steel look streaky after cleaning?', answer: 'The usual causes are too much product, a dirty cloth, or water left to air-dry. Go over the surface with a fresh damp cloth, then buff it dry with a clean one in the direction of the grain.' },
      { question: 'Can I use glass cleaner on stainless steel?', answer: 'Not unless the appliance manual says so. Some glass cleaners contain ammonia, which may be unsuitable for coated finishes. Mild soap and water is a safer starting point when the manufacturer allows it.' },
    ],
    related: ['how-to-deep-clean-your-refrigerator-inside-and-out', 'how-to-remove-sticky-grease-from-kitchen-cabinets'],
  },
  'how-to-deep-clean-your-refrigerator-inside-and-out': {
    quickAnswer: 'Move food to a cooler at 40°F or below, remove the shelves and drawers, and wash them with warm water and mild dish soap once cold glass has warmed up. Wipe the interior from top to bottom, clean the door seals, dry everything, and restock.',
    faqs: [
      { question: 'How often should I deep clean my refrigerator?', answer: 'Every three to four months is a practical goal for many households, with spills wiped up as they happen. Clean sooner after a leak, a spoiled item, or a lingering odor.' },
      { question: 'Is the inside of the refrigerator included in a house cleaning?', answer: 'With Solara, it is included in move-in and move-out cleaning. For standard or deep cleaning, request it as an add-on when you book so the right amount of time is reserved.' },
    ],
    related: ['how-to-deep-clean-your-kitchen-step-by-step', 'how-to-clean-fingerprints-from-stainless-steel-appliances'],
  },
  'how-to-clean-hardwood-floors-without-damaging-them': {
    quickAnswer: 'Remove grit with a dry microfiber mop or a hard-floor vacuum setting, then clean with a lightly damp pad and a product approved for your floor’s finish. Avoid standing water, steam, vinegar, and abrasive powders unless the flooring manufacturer specifically permits them.',
    faqs: [
      { question: 'How often should hardwood floors be cleaned?', answer: 'Dust or vacuum busy areas a few times a week, especially if sand or pet hair comes indoors. Damp cleaning can be less frequent. Let visible dirt and your flooring manufacturer’s advice set the schedule.' },
      { question: 'How do I keep beach sand from scratching wood floors?', answer: 'Use a mat outside and inside the main entry, take shoes off at the door, and shake out towels and bags outdoors. Pick up sand with a vacuum or dust mop before any damp cleaning, since dragging grit can scratch.' },
    ],
    related: ['how-to-remove-pet-stains-and-odors-from-carpet', 'how-often-professional-house-cleaning'],
  },
  'how-to-remove-pet-stains-and-odors-from-carpet': {
    quickAnswer: 'Blot fresh accidents with a clean white cloth, working from the outside in, without rubbing. If your carpet allows it, apply an enzyme-based pet cleaner for the full time on the label, then let the area dry completely. Smells that return may come from the padding or subfloor.',
    faqs: [
      { question: 'Why does the pet smell return after I clean the carpet?', answer: 'Liquid may have reached the backing or padding, where a surface treatment cannot reach. Humidity can also make an old odor more noticeable. A carpet specialist can check whether the padding or floor beneath needs work.' },
      { question: 'Does regular house cleaning include carpet stain removal?', answer: 'Solara vacuums carpets and rugs during a visit, but carpet extraction and pet-odor treatment are separate specialist services. Tell us about stains in advance so you know what the appointment will cover.' },
    ],
    related: ['how-to-clean-hardwood-floors-without-damaging-them', 'cleaning-tips-for-a-home-with-allergies'],
  },
  'how-to-clean-bathroom-tile-and-grout': {
    quickAnswer: 'Identify your tile first, then clean it with a compatible product, often a pH-neutral one. Brush grout lines gently with a soft nylon brush, rinse, and dry. Keep vinegar and acidic cleaners away from marble, limestone, and other sensitive stone, and never mix bleach with other cleaners.',
    faqs: [
      { question: 'Why is my grout still dark after cleaning?', answer: 'Check it again once it is fully dry, because damp grout looks darker. If the color remains, the grout may be stained or worn. Those problems call for repair or recoloring instead of harder scrubbing.' },
      { question: 'How often should shower grout be cleaned?', answer: 'A weekly wipe and good ventilation limit residue in a shower used every day. Save detailed brushing for when buildup is visible, since frequent hard scrubbing can wear grout down.' },
    ],
    related: ['how-to-remove-hard-water-spots-from-shower-glass', 'standard-cleaning-vs-deep-cleaning'],
  },
  'how-to-deep-clean-your-kitchen-step-by-step': {
    quickAnswer: 'Work from top to bottom: clear the counters, dust high surfaces, clean cabinet fronts and the backsplash, handle cooled appliances one at a time, then do the counters and sink. Finish with the trash can and floor. Use products approved for each surface.',
    faqs: [
      { question: 'How long does it take to deep clean a kitchen?', answer: 'It depends on the size, the buildup, and whether you include appliance interiors. Set aside a half day if you plan to do the oven, refrigerator, and cabinets, or split those jobs across several shorter sessions.' },
      { question: 'What order should I clean a kitchen in?', answer: 'Go from high to low and dry to wet. Dust and crumbs fall as you work, so leaving the floor until last means you only clean it once.' },
    ],
    related: ['how-to-remove-sticky-grease-from-kitchen-cabinets', 'how-to-deep-clean-your-refrigerator-inside-and-out'],
  },
  'what-do-airbnb-guests-notice-about-cleaning-first': {
    quickAnswer: 'Guests form an impression at the entry, then in the bathroom, bed, and kitchen. Stray hair, odors, stained linens, and crumbs stand out most. Clean those areas first, then walk through the rental as if you were arriving, checking floors and corners in good light.',
    faqs: [
      { question: 'What should beach rental hosts check between guests?', answer: 'Look for sand in the entry, shower, sofa cushions, and beneath beds. Rinse sandy shower floors, check outdoor chairs and towels, and make sure damp items are not left in closets, where they can develop a musty smell.' },
      { question: 'Does Solara clean Airbnb rentals in St. Petersburg?', answer: 'Yes, Airbnb cleaning is one of the services you can choose when booking. Contact us first to confirm your turnover times, linens, and restocking needs, since those details vary by property.' },
    ],
    related: ['how-to-choose-a-cleaning-service-for-your-airbnb-rental', 'how-to-clean-bathroom-tile-and-grout'],
  },
  'who-pays-for-move-out-cleaning-tenant-or-landlord': {
    quickAnswer: 'It depends on the lease and any separate written agreement. Tenants are often expected to leave the home reasonably clean, while the landlord may handle preparation for the next renter. Read the lease, agree on the scope and payer in writing, and keep photos and receipts.',
    faqs: [
      { question: 'Can a landlord take cleaning costs from a deposit in Florida?', answer: 'It depends on the lease, the condition of the home, and whether Florida’s notice rules were followed. Review section 83.49 of the Florida Statutes, linked above, and seek local legal advice about a specific dispute.' },
      { question: 'When should I schedule a move-out cleaning?', answer: 'Schedule it after everything has been moved out and before the inspection or key return. Keep the water and electricity on until the cleaning is finished.' },
    ],
    related: ['house-cleaning-cost-st-petersburg-fl', 'how-to-deep-clean-your-refrigerator-inside-and-out'],
  },
  'cleaning-tips-for-a-home-with-allergies': {
    quickAnswer: 'Damp-dust surfaces, vacuum with a HEPA filter, wash bedding weekly in hot water, and keep indoor humidity around 30–50 percent. These habits can reduce exposure to dust and allergens, but they do not make a home allergen-free or replace medical advice.',
    faqs: [
      { question: 'Should I dust or vacuum first?', answer: 'Dust first, working from high to low, then vacuum. Dusting always sends some particles to the floor, and vacuuming last picks them up.' },
      { question: 'How can I control humidity in a Florida home?', answer: 'Run bathroom and kitchen exhaust fans, fix leaks promptly, and keep your air conditioner maintained. An inexpensive humidity gauge shows whether a room stays above the range. A dehumidifier can help if it does.' },
    ],
    related: ['how-often-professional-house-cleaning', 'why-baseboards-turn-black-near-air-vents-and-doorways'],
  },
  'how-to-choose-a-cleaning-service-for-your-airbnb-rental': {
    quickAnswer: 'Choose a cleaner who can meet your checkout and check-in window, follow a written checklist, and explain how delays and missed items are handled. Agree on laundry, supplies, access, and extra charges in writing, then book a trial clean before relying on them for back-to-back guests.',
    faqs: [
      { question: 'What should an Airbnb turnover checklist include?', answer: 'List each room with its cleaning tasks, bed setup, towel counts, supplies to restock, and trash instructions. Add photos of the finished rooms and a contact for reporting damage or missing items.' },
      { question: 'How is a turnover different from a regular house cleaning?', answer: 'A turnover has a fixed deadline and resets the home for new guests. It may add laundry, staging, restocking, and damage reporting. Do not assume these are part of a regular clean. Confirm each one.' },
    ],
    related: ['what-do-airbnb-guests-notice-about-cleaning-first', 'hiring-house-cleaning-company-st-petersburg'],
  },
  'house-cleaning-cost-st-petersburg-fl': {
    quickAnswer: 'House cleaning in St. Petersburg is priced by the number of bedrooms and bathrooms, the type of clean, its frequency, the home’s condition, and any add-ons. Solara’s online form shows a price for your home. Recurring service is discounted 15% weekly, 10% biweekly, or 5% monthly.',
    faqs: [
      { question: 'Is recurring cleaning cheaper than a one-time clean?', answer: 'With Solara, yes, per visit. Weekly service is 15% off, biweekly is 10% off, and monthly is 5% off. Maintained homes also have less buildup to work through at each appointment.' },
      { question: 'Can the price change after I get a quote?', answer: 'It can if the home’s size, condition, access, or requested work differs materially from what was entered. We aim to discuss significant changes before finishing the work. Accurate details are the best way to avoid surprises.' },
    ],
    related: ['standard-cleaning-vs-deep-cleaning', 'how-often-professional-house-cleaning'],
  },
  'standard-cleaning-vs-deep-cleaning': {
    quickAnswer: 'Choose standard cleaning to maintain a home that is already in good shape. Choose deep cleaning when there is visible buildup or when baseboards, vents, trim, and interior glass need attention. For a first professional visit, a deep clean is often the better starting point.',
    faqs: [
      { question: 'Does deep cleaning take longer than standard cleaning?', answer: 'Yes. It includes the standard tasks plus detail work on trim, fixtures, vents, glass, and buildup. The exact time depends on the size and condition of your home.' },
      { question: 'Are oven and refrigerator interiors part of a deep clean?', answer: 'Not automatically. Solara’s deep cleaning covers appliance exteriors and edges. Request interiors as add-ons, or choose move-in/out cleaning for an empty home, where they are included.' },
    ],
    related: ['house-cleaning-cost-st-petersburg-fl', 'how-often-professional-house-cleaning'],
  },
  'how-often-professional-house-cleaning': {
    quickAnswer: 'Every two weeks suits many households. Weekly cleaning is better for busy homes with children or several pets, while monthly visits can work for low-traffic homes where you handle routine upkeep. Start with your best guess and adjust after two or three visits.',
    faqs: [
      { question: 'Should I start recurring service with a deep clean?', answer: 'Start with a deep clean if there is visible buildup or it has been several months since a thorough cleaning. A well-maintained home can often begin with a standard clean.' },
      { question: 'Can I change my cleaning frequency later?', answer: 'Contact us when your needs change and we will discuss the available options. The recurring discount depends on frequency, so your price per visit can change too.' },
    ],
    related: ['standard-cleaning-vs-deep-cleaning', 'house-cleaning-cost-st-petersburg-fl'],
  },
  'hiring-house-cleaning-company-st-petersburg': {
    quickAnswer: 'Look for consistent recent reviews, proof of insurance, a written checklist, clear pricing, and straightforward cancellation and satisfaction policies. Ask who will enter your home and how problems are handled. Compare what each quote includes before you compare the totals.',
    faqs: [
      { question: 'What questions should I ask a house cleaner before hiring?', answer: 'Ask whether they are insured, how cleaners are vetted, what the checklist covers, who brings supplies, what could change the price, and how to report a missed area.' },
      { question: 'What is Solara’s policy if something is missed?', answer: 'Contact us within 24 hours with the details. When appropriate, our happiness guarantee may include returning to address eligible areas within the booked scope. It does not provide a cash refund.' },
    ],
    related: ['house-cleaning-cost-st-petersburg-fl', 'prepare-home-professional-cleaning'],
  },
  'prepare-home-professional-cleaning': {
    quickAnswer: 'You do not need to clean first. Clear clutter from floors and counters, secure pets, put away valuables, and share entry and parking instructions. Mention priority rooms, delicate surfaces, and add-ons before the appointment so your cleaner can plan the time.',
    faqs: [
      { question: 'Do I need to be home while my house is cleaned?', answer: 'No. Many Solara clients share a door code, lockbox, or other entry instructions. We confirm the details ahead of time and send a message when your space is ready.' },
      { question: 'What if I need to cancel my cleaning?', answer: 'You can cancel free of charge before 12:00 PM the day before your appointment. After that, a 50% cancellation fee applies because the time has been reserved for you.' },
    ],
    related: ['standard-cleaning-vs-deep-cleaning', 'hiring-house-cleaning-company-st-petersburg'],
  },
}
