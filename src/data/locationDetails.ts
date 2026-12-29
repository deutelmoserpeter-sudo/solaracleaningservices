type TextItem = { heading: string; text: string }

export type LocationDetails = {
  areasTitle: string
  areas: TextItem[]
  routineTitle: string
  routine: TextItem[]
  faqs: { question: string; answer: string }[]
}

export const locationDetails: Record<string, LocationDetails> = {
  'st-petersburg': {
    areasTitle: 'More St. Petersburg neighborhoods',
    areas: [
      { heading: 'Crescent Lake', text: 'Older homes a short walk from downtown often have separate rooms instead of one open space. That means more doors, trim, and corners per square foot, so a first deep clean is worth considering.' },
      { heading: 'Jungle Terrace and Tyrone', text: 'Mid-century houses on the west side often mix original terrazzo or tile with newer flooring. List each floor type in your booking notes so the right cleaner is used in every room.' },
      { heading: 'Gateway and Carillon', text: 'Apartments and townhomes near the office parks suit renters with long workdays. Biweekly service covers the bathroom, kitchen, and floors, and a move-out clean helps when the lease ends.' },
      { heading: 'The southern waterfront', text: 'Homes near Tampa Bay and Boca Ciega Bay can feel damp when windows stay open. Ask us to watch window sills, closet floors, and bathroom corners, and have persistent moisture checked by a professional.' },
    ],
    routineTitle: 'An easy St. Petersburg upkeep plan',
    routine: [
      { heading: 'In the rainy season', text: 'From about June through September, afternoon storms bring in mud and wet shoes. Add a second mat, dry floors promptly, and run bathroom fans longer than usual.' },
      { heading: 'In spring', text: 'Oak pollen settles on porches, sills, and fan blades. Keep windows closed on heavy days, wipe sills with a damp cloth, and check the air filter.' },
      { heading: 'Before winter visitors', text: 'Book a deep clean two to three weeks before guests arrive. A standard clean just before the visit is then enough to freshen bathrooms and floors.' },
    ],
    faqs: [
      { question: 'How long does it take to clean a St. Petersburg home?', answer: 'It depends on size, condition, and service. A maintained one-bedroom condo takes far less time than a first deep clean of a four-bedroom house. We give you an arrival window and confirm the scope before the visit.' },
      { question: 'Can you clean a garage apartment or guest house too?', answer: 'Tell us about it when you request a quote. A separate unit has its own bathroom, floors, and entry, so it needs to be included in the scope and price.' },
    ],
  },
  'st-pete-beach': {
    areasTitle: 'St. Pete Beach areas and what they need',
    areas: [
      { heading: 'Pass-a-Grille', text: 'Cottages and historic homes here sit close to the sand. Entries often open straight into living areas, so floors near the door need vacuuming before anything else.' },
      { heading: 'Vina del Mar', text: 'This residential island has many single-family homes on the water. Include dockside doors and any pool bath in your notes, since those spots collect the most moisture.' },
      { heading: 'Belle Vista', text: 'Bay-side homes here are lived in year-round. A biweekly schedule with one rotating focus room keeps bedrooms, baths, and living areas in balance.' },
      { heading: 'Gulf Boulevard condos', text: 'High-floor units see less sand but more glass. Ask about interior balcony doors and tracks, and send elevator and loading rules in advance.' },
    ],
    routineTitle: 'A beach-home upkeep routine',
    routine: [
      { heading: 'After each beach day', text: 'Rinse feet outside, shake towels, and vacuum the entry. Do not rinse large amounts of sand down an indoor drain, where it can settle and cause clogs.' },
      { heading: 'Each week', text: 'Wipe faucets and door hardware with a soft damp cloth and dry them. Salt left on metal finishes can lead to spotting and wear.' },
      { heading: 'When you lock up', text: 'Clear the refrigerator, dry every towel, set the air conditioning to manage humidity, and ask someone to check for leaks while you are gone.' },
    ],
    faqs: [
      { question: 'What is the best clean for a condo I use a few times a year?', answer: 'Book a deep clean before a long stay and a standard clean when you leave. If friends or family use the condo in between, add a visit after each group.' },
      { question: 'Will cleaning remove the musty smell in my beach condo?', answer: 'Cleaning helps when the source is damp laundry, trash, or soiled surfaces. If the smell comes back, the cause may be a leak, poor ventilation, or the air conditioner, and that needs a qualified technician.' },
    ],
  },
  'treasure-island': {
    areasTitle: 'Treasure Island, area by area',
    areas: [
      { heading: 'Sunset Beach', text: 'The south end has a mix of cottages, small multi-unit buildings, and newer homes. Street parking can be limited, so tell us where a cleaner may park and unload.' },
      { heading: 'Isle of Palms', text: 'Canal homes tend to have large tiled living spaces and sliding doors. We vacuum grit from door edges first so it is not dragged across the floor by a mop.' },
      { heading: 'Isle of Capri', text: 'Houses and condos close to the main island often serve full-time residents. Kitchens and shared bathrooms usually deserve the most time.' },
      { heading: 'Paradise Island', text: 'Bay-side residences here benefit from dusting that starts with ceiling fans and ends at baseboards. Ask for a deep clean if fans run every day and the blades look gray.' },
    ],
    routineTitle: 'Simple habits between visits',
    routine: [
      { heading: 'Two minutes a day', text: 'Sweep the back entry and squeegee the shower. Those two jobs prevent much of the grit and soap film that take longest to remove later.' },
      { heading: 'Once a month', text: 'Wash shower curtains or liners by their care label, wipe trash cans, and vacuum beneath sofa cushions, where sand hides.' },
      { heading: 'Ahead of a storm', text: 'Bring loose outdoor items inside only after rinsing and drying them. Follow official evacuation advice first. Cleaning can always be rescheduled.' },
    ],
    faqs: [
      { question: 'Is tile or carpet easier to keep clean near the beach?', answer: 'Tile is easier because loose sand can be vacuumed or dry-mopped away. Carpet traps grit deep in the pile, so it needs slower and more frequent vacuuming.' },
      { question: 'Can you clean after my remodel in Treasure Island?', answer: 'Yes, once construction is complete and debris has been hauled away. Post-construction work needs a custom quote based on the rooms, dust level, and finishes.' },
    ],
  },
  'tierra-verde': {
    areasTitle: 'Tierra Verde home types',
    areas: [
      { heading: 'Waterfront single-family homes', text: 'Plan by zone: kitchen and family room, primary suite, guest wing, then entries. Zones make it easier to decide what is cleaned every visit and what rotates.' },
      { heading: 'Townhomes', text: 'Stairs collect dust along both edges and take time to vacuum well. Note the number of levels and whether the laundry room or ground-floor den should be included.' },
      { heading: 'Condos by the Bayway', text: 'Compact layouts can be refreshed quickly when access is simple. Reserve guest parking and confirm the building’s contractor hours before choosing a time.' },
      { heading: 'Second homes', text: 'If nobody lives there year-round, arrange a trusted local contact. That person can let us in, check the utilities, and approve any change to the scope.' },
    ],
    routineTitle: 'Keeping a larger home manageable',
    routine: [
      { heading: 'Every visit', text: 'Keep the kitchen, primary bath, powder room, and main floors on the fixed list. These rooms show daily use before anywhere else.' },
      { heading: 'On rotation', text: 'Choose one extra area per visit, such as guest bedrooms, stairs, or the office. After four visits, the whole house has had closer attention.' },
      { heading: 'Twice a year', text: 'Schedule trim, vents, fixtures, and interior glass as a deep clean. Many owners time it for fall and late spring.' },
    ],
    faqs: [
      { question: 'How are large Tierra Verde homes priced?', answer: 'The booking form prices homes by bedrooms, bathrooms, service, frequency, and add-ons. If your home is larger than the options shown or has an unusual layout, request a personal quote or call us.' },
      { question: 'What should I know about hard water on fixtures?', answer: 'Mineral spots are easier to prevent than remove. Dry faucets and glass after use. For stubborn deposits, follow the fixture maker’s advice, because acidic removers can damage stone and some metal finishes.' },
    ],
  },
  'madeira-beach': {
    areasTitle: 'Where Madeira Beach homes differ',
    areas: [
      { heading: 'Gulf-side condos', text: 'Sliding doors and light tile show every footprint. Ask guests to use one entrance, and place a washable runner between it and the nearest bathroom.' },
      { heading: 'Bay-side canal homes', text: 'Fishing and boating bring in salt water, bait smells, and wet clothing. Keep a sealed bin for gear and wash soft items soon after use.' },
      { heading: 'Around John’s Pass', text: 'Homes and rentals near the village see late arrivals and quick departures. Clear lockbox instructions and a labeled supply closet save valuable minutes.' },
      { heading: 'Older low-rise buildings', text: 'Smaller bathrooms with limited airflow are prone to soap film and damp corners. Leave the door open after showers and report any fan that has stopped working.' },
    ],
    routineTitle: 'A calendar for hosts and residents',
    routine: [
      { heading: 'After every stay', text: 'Check beds, drains, refrigerator, and trash before restocking. Take dated photos of damage before anything is moved or thrown away.' },
      { heading: 'Every month', text: 'Wash mattress protectors, inspect towels for wear, and look behind the sofa and beds. Replace the items guests touch most when they begin to look tired.' },
      { heading: 'Between busy periods', text: 'Use a quiet weekday for deep cleaning, small repairs, and an inventory. It is far less stressful than trying to fit all three between guests.' },
    ],
    faqs: [
      { question: 'How much time should I leave between guests?', answer: 'Leave as much as your booking calendar allows, especially with several beds or on-site laundry. A same-day turnover is tight if checkout runs late, so ask us about timing before you publish the window.' },
      { question: 'Can I book a one-time clean before selling my condo?', answer: 'Yes. Choose a deep clean if furniture is staying for photos and showings. Choose a move-out clean once the condo is empty.' },
    ],
  },
  clearwater: {
    areasTitle: 'Clearwater neighborhoods at a glance',
    areas: [
      { heading: 'Countryside', text: 'Two-story houses and larger family layouts call for a plan that covers stairs, playrooms, and more than one full bath. Pick two must-do rooms in case the day runs long.' },
      { heading: 'Harbor Oaks and downtown', text: 'Historic homes near the harbor can have plaster, old glass, and layered paint. We avoid heavy scrubbing on fragile surfaces, so point them out during booking.' },
      { heading: 'Island Estates', text: 'Condos and waterfront houses sit close together here. Send the full building name and unit, because an incomplete address is a common cause of late starts.' },
      { heading: 'Along US 19', text: 'Apartments and condos near this corridor are convenient for commuters. Dust near doors and vents builds up quickly, so include baseboards when you schedule a deeper visit.' },
    ],
    routineTitle: 'Upkeep for busy Clearwater homes',
    routine: [
      { heading: 'Weeknights', text: 'Reset the kitchen sink and counters before bed. It takes a few minutes and keeps food residue from drying overnight.' },
      { heading: 'Weekends', text: 'Wash bedding, vacuum the main traffic path, and empty bathroom bins. Leave detailed scrubbing for your scheduled clean.' },
      { heading: 'Spring break and holidays', text: 'Beach traffic can be heavy, so choose morning appointments and send bridge or parking updates early if your home is on the island side.' },
    ],
    faqs: [
      { question: 'Do you offer move-out cleaning for Clearwater apartments?', answer: 'Yes. It covers the kitchen, bathrooms, floors, empty cabinets and closets, and the inside of the oven and refrigerator. Compare it with your lease checklist, and tell us about anything the landlord has added.' },
      { question: 'Can I combine a house and office cleaning?', answer: 'We can discuss both, but they have different scopes. Get an online quote for the home and send a separate request with the office size, restrooms, and schedule.' },
    ],
  },
  largo: {
    areasTitle: 'Getting to know Largo homes',
    areas: [
      { heading: 'Around Largo Central Park', text: 'Condos, smaller houses, and apartments near the center are often good candidates for a standard clean. Add deep cleaning if the kitchen or bathroom has not had detailed attention in months.' },
      { heading: 'Harbor Bluffs', text: 'Larger properties near the Intracoastal may have formal rooms and several exterior doors. Decide which rooms are active and which only need dusting.' },
      { heading: 'Near the Florida Botanical Gardens', text: 'Leafy streets mean more debris at doors and in garages. Sweep the walkway before cleaning day so leaves are not tracked back across clean floors.' },
      { heading: '55-and-over communities', text: 'Check whether the gate needs a visitor name or company name. Share it with us, along with any limits on work hours and guest parking.' },
    ],
    routineTitle: 'Split the work, not the weekend',
    routine: [
      { heading: 'Ten minutes on weekdays', text: 'Give each day one small job: sinks, mirrors, trash, entry floor, then laundry. Small jobs prevent a long Saturday list.' },
      { heading: 'The day before service', text: 'Put away clothing, wash dishes, and choose one priority. You do not need to dust, scrub, or mop.' },
      { heading: 'Every three months', text: 'Check the dryer vent area, refrigerator seals, and spaces beneath beds. Decide whether your next visit should include an add-on or become a deep clean.' },
    ],
    faqs: [
      { question: 'Do you clean manufactured homes in Largo?', answer: 'Yes. Choose the bedroom and bathroom count that matches your home, then mention floor type, wall panels, and any soft or damaged floor areas we should avoid.' },
      { question: 'What if my Largo address is outside the city limits?', answer: 'That is common and does not prevent you from booking. Availability is based on your ZIP code and address, not the municipal boundary.' },
    ],
  },
  'pinellas-park': {
    areasTitle: 'Homes across Pinellas Park',
    areas: [
      { heading: 'The Mainlands', text: 'Villas and low-maintenance homes in this community are well suited to regular light upkeep. Monthly or biweekly service can handle bathrooms, dusting, and floors.' },
      { heading: 'Near Park Boulevard', text: 'Houses close to busy roads may gather dust faster around front windows and vents. Keep filters fresh and ask for attention to sills and blinds. Detailed blind cleaning is an add-on.' },
      { heading: 'Homes with workshops', text: 'Sawdust and metal particles should stay in the garage. Clean work areas separately, change shoes, and tell us about any chemicals stored near the entry.' },
      { heading: 'Duplexes and rentals', text: 'Label the unit clearly and confirm which side is being cleaned. For a vacant unit, make sure the lights and water work before the appointment.' },
    ],
    routineTitle: 'Make a clean home last longer',
    routine: [
      { heading: 'Monday', text: 'Collect weekend clutter in one basket and put it away. Clear surfaces make every later task faster.' },
      { heading: 'Midweek', text: 'Vacuum the garage entry and kitchen, then wipe the bathroom sink. These spots carry the load in a working household.' },
      { heading: 'Before your next visit', text: 'Look at what still seems clean and what does not. Tell us, and we can shift time to the rooms that need it.' },
    ],
    faqs: [
      { question: 'What is included in a first deep clean?', answer: 'It includes everything in a standard clean, plus baseboards, doors, trim, vents, light fixtures, interior glass, and accessible buildup. Oven, refrigerator, and occupied cabinet interiors are not automatic.' },
      { question: 'Do you clean blinds?', answer: 'Blinds are available as an add-on when selected with your booking. Tell us how many there are and whether any slats are brittle or broken.' },
    ],
  },
  seminole: {
    areasTitle: 'Seminole homes and communities',
    areas: [
      { heading: 'Around Lake Seminole', text: 'Homes near the lake and parks see damp grass, leaves, and paw prints. A boot tray and an old towel at the door can save a lot of mopping.' },
      { heading: 'Bardmoor', text: 'Golf-area houses, villas, and condos vary widely in size. Give exact bedroom and bathroom counts, and mention high ceilings or skylights.' },
      { heading: 'Near Seminole City Center', text: 'If you live close to shops and restaurants, choose an appointment outside the busiest hours so parking and unloading are simple.' },
      { heading: 'Toward the beaches', text: 'Families who spend weekends on the sand should ask for thorough vacuuming in cars-to-kitchen paths, laundry rooms, and children’s bedrooms.' },
    ],
    routineTitle: 'A family routine that works',
    routine: [
      { heading: 'Give everyone one job', text: 'Younger children can sort toys, older ones can wipe sinks, and adults can manage floors and laundry. One repeated job is easier to remember than a changing list.' },
      { heading: 'Use the calendar', text: 'Schedule cleaning for the day after trash pickup or a sports weekend. Put reminders on the evening before for clutter and pet plans.' },
      { heading: 'Back to school', text: 'Late summer is a good time to clear closets, wash backpacks, and deep clean bathrooms before the weekday rush returns.' },
    ],
    faqs: [
      { question: 'Can I change what is cleaned each visit?', answer: 'Yes, within the booked scope. Send changes before the appointment. A swap, such as extra time in a guest bath instead of an office, is easier to arrange than adding work on the day.' },
      { question: 'Is biweekly cleaning enough with children?', answer: 'It is for many families who wipe spills and sweep between visits. If bathrooms and floors feel neglected after a week, compare the weekly price and its 15% discount.' },
    ],
  },
  gulfport: {
    areasTitle: 'Gulfport homes, from waterfront to Stetson',
    areas: [
      { heading: 'Beach Boulevard and the waterfront', text: 'Foot traffic and events make weekday mornings easier for parking. Homes here may also need a little extra care at front windows and entry floors.' },
      { heading: 'Near Stetson Law', text: 'Student and faculty rentals change hands around the academic year. Book move cleaning early in May and August, and confirm who is responsible for appliances.' },
      { heading: 'Bayside condos', text: 'Elevators, long halls, and shared parking can add time to an arrival. A gate code and unit map are more helpful than a street address alone.' },
      { heading: 'Bungalow blocks', text: 'Small rooms and older layouts reward steady dusting. Work from the ceiling fan down, and keep liquids away from bare or worn wood.' },
    ],
    routineTitle: 'Gentle upkeep for older homes',
    routine: [
      { heading: 'Dust before you wipe', text: 'Use a dry microfiber cloth on trim and shelves, then a barely damp one if the finish allows. Wet dust turns into streaks in carved details.' },
      { heading: 'Protect wood floors', text: 'Lift furniture instead of sliding it, blot spills, and replace worn felt pads. If boards cup or darken, look for moisture.' },
      { heading: 'Look after ventilation', text: 'Older bathrooms may not have a fan. Open a window in dry weather, wipe wet tile, and spread towels out so they dry.' },
    ],
    faqs: [
      { question: 'Is it safe to clean old painted surfaces?', answer: 'Intact paint can usually be dusted gently. Homes built before 1978 may contain lead-based paint, so do not scrub, sand, or scrape chipped areas. Tell us about peeling paint so we can avoid it, and consult a certified professional.' },
      { question: 'Do you offer cleaning for part-time Gulfport residents?', answer: 'Yes. You can book a visit before you arrive, after you leave, or both. Provide a local contact and check that the utilities are on.' },
    ],
  },
  'kenneth-city': {
    areasTitle: 'Match the clean to your Kenneth City home',
    areas: [
      { heading: 'Two-bedroom, one-bath homes', text: 'A standard clean is often enough when you keep up with dishes and the shower. Ask us to begin with the bathroom if several people share it.' },
      { heading: 'Homes with a Florida room', text: 'An enclosed porch gathers dust and insects around windows. Tell us whether it is finished living space so it can be included in the quote.' },
      { heading: 'Multi-generation households', text: 'More people means more laundry, trash, and kitchen use. Weekly cleaning may cost less effort than trying to catch up every other weekend.' },
      { heading: 'Vacant rentals', text: 'Clear every cabinet and closet first. The move-out checklist then covers their interiors, along with the oven, refrigerator, and freezer.' },
    ],
    routineTitle: 'Small-home habits with a big effect',
    routine: [
      { heading: 'Keep counters clear', text: 'Store the appliances you use least. An open counter takes seconds to wipe and makes a compact kitchen easier to use.' },
      { heading: 'Vacuum the edges', text: 'Dust collects where floors meet walls. Use a crevice tool every couple of weeks, especially behind doors and beside the bed.' },
      { heading: 'Rotate one closet', text: 'Clear one closet floor each month. You will spot leaks, pests, and forgotten items sooner, and it makes a future move simpler.' },
    ],
    faqs: [
      { question: 'Should I choose standard or deep cleaning for a 1950s home?', answer: 'Base it on condition, not age. A maintained older home may only need a standard clean. If trim, vents, tile edges, and cabinet fronts show buildup, a deep clean is the better start.' },
      { question: 'Can I add the oven to my cleaning?', answer: 'Yes. Oven interior cleaning can be requested as an add-on for standard or deep cleaning. Let it cool fully and remove pans before we arrive.' },
    ],
  },
  belleair: {
    areasTitle: 'Planning by part of the home',
    areas: [
      { heading: 'Homes near the Belleview Inn and golf courses', text: 'Many properties entertain regularly. Ask for the powder room, entry, dining area, and guest route first when a gathering is close.' },
      { heading: 'Houses above the harbor', text: 'Large windows bring in sunlight that reveals dust. Interior glass, sills, and frames are included with deep cleaning. Exterior glass needs a window company.' },
      { heading: 'Libraries and home offices', text: 'Dust shelves around books and equipment, but leave papers in place. Tell us which desk surfaces may be touched and which should be skipped.' },
      { heading: 'Guest suites', text: 'Run the taps, flush the toilet, and check the air vent every week or two when the suite is empty. Then a pre-visit clean can focus on surfaces and floors.' },
    ],
    routineTitle: 'Care for fine finishes',
    routine: [
      { heading: 'Blot, do not rub', text: 'On marble and other stone, lift spills straight away with a soft cloth. Coffee, wine, citrus, and vinegar can stain or etch the surface.' },
      { heading: 'Label your products', text: 'Keep approved cleaners in one caddy and note which surface each is for. That simple step avoids costly mistakes by anyone helping in the home.' },
      { heading: 'Review once a season', text: 'Walk through with your checklist and note wear, loose seals, and changes in use. Update the cleaning plan while the details are fresh.' },
    ],
    faqs: [
      { question: 'Do you clean chandeliers?', answer: 'Reachable light fixtures are dusted during deep cleaning. Taking apart crystal, or reaching a fixture over a stairwell, is specialist work. Send us a photo and the height before booking.' },
      { question: 'Do you serve Belleair Beach and Belleair Shore?', answer: 'They are separate towns on the barrier island with similar names. Call us with your address or enter your ZIP code on the booking form to check availability there.' },
    ],
  },
  'belleair-bluffs': {
    areasTitle: 'Cleaning choices for Belleair Bluffs residents',
    areas: [
      { heading: 'One-bedroom condos', text: 'If you live alone and cook lightly, begin with one standard clean. Judge how long it lasts before choosing monthly or biweekly visits.' },
      { heading: 'Two-bath condos', text: 'The second bath often becomes storage. Clear the tub and counter before cleaning day, or tell us to leave that room out.' },
      { heading: 'Homes near Indian Rocks Road', text: 'Being close to shops means more trips in and out. A mat, a shoe rack, and a quick hallway vacuum keep outdoor grit near the door.' },
      { heading: 'Newly purchased units', text: 'Have locks, plumbing, and appliances checked, then clean before unpacking. Empty closets and drawers are much easier to reach on day one.' },
    ],
    routineTitle: 'A light routine for condo living',
    routine: [
      { heading: 'Daily', text: 'Wipe the cooktop once cool, hang towels to dry, and take food waste out. That is enough to prevent most odors in a small space.' },
      { heading: 'Weekly', text: 'Dust the television, tables, and nightstands, then vacuum. If using a robot vacuum, empty it and clean the corners by hand.' },
      { heading: 'Seasonally', text: 'Check balcony door seals, wash bedding layers, and clean out the pantry. Book appliance interiors as add-ons if you would rather not do them yourself.' },
    ],
    faqs: [
      { question: 'Will you coordinate with my condo association?', answer: 'Please get the building’s rules first and send them to us. We can follow reasonable check-in steps and provide insurance details when requested, but the owner should approve access.' },
      { question: 'How do I prepare a condo for a new tenant?', answer: 'Complete repairs, remove all belongings, and keep the power and water on. Then book move-out cleaning so cabinets, closets, major appliances, bathrooms, and floors are ready for inspection.' },
    ],
  },
  'indian-rocks-beach': {
    areasTitle: 'From the Gulf to the Intracoastal',
    areas: [
      { heading: 'Gulf-front condos', text: 'Tell us which way the unit faces and how often the balcony door is open. Constant sea breeze means more frequent dusting and interior glass care.' },
      { heading: 'Cottages between the shores', text: 'These homes may have one bath serving a full house. Put bathroom cleaning first, and ask guests to keep beach bags off beds and upholstery.' },
      { heading: 'Intracoastal homes', text: 'Dogs, docks, and kayaks bring moisture to the back of the house. Keep a towel station there and mention any floor that becomes slippery when wet.' },
      { heading: 'Townhomes with garages below', text: 'Use the garage for wet gear and laundry when practical. Vacuum the lower stairs often, because every step carries sand to the living level.' },
    ],
    routineTitle: 'Your seasonal beach-house plan',
    routine: [
      { heading: 'Before spring visitors', text: 'Deep clean bathrooms, fans, and baseboards, then count linens. Order replacements early, not in the middle of peak season.' },
      { heading: 'During summer', text: 'Check for damp closets, drying towels, and standing water around door tracks. High humidity makes small leaks smell worse quickly.' },
      { heading: 'In the fall', text: 'Use a quieter week to clean behind beds, review supplies, and repair scuffed walls. Then photograph each room for your property records.' },
    ],
    faqs: [
      { question: 'Can you clean a house with an elevator or many stairs?', answer: 'Yes. Tell us the number of levels, where supplies can be unloaded, and whether the elevator is available for our use. This helps us allow the right amount of time.' },
      { question: 'Should I provide supplies for my rental?', answer: 'We bring cleaning products and tools. Guest items such as toilet paper, soap, coffee, and trash bags are different, so stock them yourself and leave a clear restocking list.' },
    ],
  },
  'south-pasadena': {
    areasTitle: 'South Pasadena living, room by room',
    areas: [
      { heading: 'Bayfront condo buildings', text: 'Long balconies and wide windows are beautiful but draw attention to dust. Ask us to finish the main sitting area last so it looks its best when we leave.' },
      { heading: 'Pasadena Isle', text: 'Waterfront houses may have more entrances and outdoor living space than a condo. List side doors, pool baths, and tiled porches so the scope is clear.' },
      { heading: 'Close to Pasadena Avenue', text: 'Traffic and a busy medical area can affect parking. Choose a wider arrival window if possible, and tell us which entrance is easiest.' },
      { heading: 'Homes used by caregivers', text: 'If aides visit daily, agree on which tasks are theirs and which belong to the cleaning visit. House cleaning does not include personal care or medical waste.' },
    ],
    routineTitle: 'Comfortable, low-effort upkeep',
    routine: [
      { heading: 'Keep tools within reach', text: 'A lightweight vacuum and a cloth on each level or near each bath reduce lifting and carrying. Never store cleaners beside food or medicine.' },
      { heading: 'Clean while seated', text: 'Sort mail, wipe small items, or fold towels from a chair. Leave tubs, high shelves, and heavy floor work for someone who can do it safely.' },
      { heading: 'Set a standing date', text: 'The same day every two or four weeks is easier to remember. Put gate and parking reminders on the calendar too.' },
    ],
    faqs: [
      { question: 'Do you offer senior discounts in South Pasadena?', answer: 'We do not list a senior discount. Recurring visits do cost less: 15% off weekly, 10% off biweekly, and 5% off monthly. Ask us about any current new-client offer before booking.' },
      { question: 'Can you change the bed during a visit?', answer: 'We neatly make beds as part of a standard clean. If you want sheets changed, ask when booking and leave a clean set in the room.' },
    ],
  },
}
