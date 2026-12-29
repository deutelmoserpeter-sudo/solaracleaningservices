// More service detail for each city page. Pick services that are not already in
// the city's `services` list in locations.ts, and keep every entry specific to the city.
export type LocationExtras = {
  options: { slug: string; heading: string; text: string }[]
  faq: { question: string; answer: string }
}

export const locationExtras: Record<string, LocationExtras> = {
  'st-petersburg': {
    options: [
      { slug: 'recurring-cleaning', heading: 'Recurring cleaning in St. Petersburg', text: 'Regular visits suit downtown professionals with little free time as well as families on the west side. Choose weekly for 15% off, biweekly for 10% off, or monthly for 5% off. We keep notes on your floors, entry steps, and priorities, so you do not have to explain an older home from scratch each time.' },
      { slug: 'move-in-out-cleaning', heading: 'Move-out cleaning in St. Petersburg', text: 'Leaving an apartment near Gateway or selling a bungalow in Kenwood? Move cleaning covers empty cabinets, closets, and drawers, plus the inside of the oven and refrigerator. If your building books its elevator for moves, schedule the cleaning after your moving slot ends.' },
    ],
    faq: { question: 'How do I get a house cleaning quote in St. Petersburg?', answer: 'Enter your bedrooms, bathrooms, service, and frequency on our booking form to see a price before you schedule. For an office, a renovation, or an unusual layout, ask for a personal quote instead.' },
  },
  'st-pete-beach': {
    options: [
      { slug: 'move-in-out-cleaning', heading: 'Move-in and move-out cleaning in St. Pete Beach', text: 'Buying or selling a beach condo often means a closing date and a building’s moving rules on the same calendar. We clean the empty unit from cabinets to closet floors, including the oven and refrigerator interiors. Leave the air conditioning running so floors dry well and the unit does not turn humid.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in St. Pete Beach', text: 'After a kitchen or bathroom update, fine dust settles in cabinets, window tracks, and vents. Our final clean removes it once your contractor has finished and hauled away debris. In a condo, ask whether the building limits work hours or needs protection on the elevator.' },
    ],
    faq: { question: 'How often should a full-time St. Pete Beach home be cleaned?', answer: 'Biweekly is a good starting point for a home that is lived in all year. Move to weekly if you visit the beach most days or have pets. The weekly discount is 15%, and the biweekly discount is 10%.' },
  },
  'treasure-island': {
    options: [
      { slug: 'deep-cleaning', heading: 'Deep cleaning in Treasure Island', text: 'A deep clean goes past the sandy floors to the places a weekly tidy skips: baseboards, door frames, vents, fan blades, and interior window glass. It is a sensible first appointment for a cottage that has gone months without detailed care, or before you begin a regular schedule.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in Treasure Island', text: 'New floors or cabinets deserve a careful first clean. Tell us which rooms were worked on and which materials were installed. We clean inside cabinets and drawers, wipe trim and fixtures, and vacuum before mopping so dust does not turn into a film.' },
    ],
    faq: { question: 'What is the difference between a one-time and recurring clean?', answer: 'The basic checklist is the same. A one-time clean is a single visit with no schedule to keep. Recurring visits happen weekly, biweekly, or monthly and cost 15%, 10%, or 5% less per clean.' },
  },
  'tierra-verde': {
    options: [
      { slug: 'standard-cleaning', heading: 'Standard cleaning in Tierra Verde', text: 'If your home is already well kept, a single standard clean covers kitchens, bathrooms, dusting, and floors on every level you include. It works well before a holiday weekend or after boating guests leave. Interior windows and fan blades can be added when you book.' },
      { slug: 'move-in-out-cleaning', heading: 'Move-in cleaning in Tierra Verde', text: 'It is much easier to clean a large house before the furniture arrives. We can clean inside empty cabinets, closets, and appliances while every wall and baseboard is within reach. Ask the community how vendors are admitted if your own gate access is not set up yet.' },
    ],
    faq: { question: 'How far ahead should I book in Tierra Verde?', answer: 'Book as soon as you know your date, especially for a large home or a first deep clean, because both need a longer appointment. The booking form shows the times that are open for your ZIP code.' },
  },
  'madeira-beach': {
    options: [
      { slug: 'recurring-cleaning', heading: 'Recurring cleaning in Madeira Beach', text: 'For year-round residents, a set schedule keeps sand and bathroom moisture under control without a weekend of catching up. Biweekly visits are 10% off, and weekly visits are 15% off. Rental turnovers follow guest dates instead, so book those as Airbnb cleaning.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in Madeira Beach', text: 'Owners often renovate between busy seasons and need a unit ready for guests on a firm date. Leave a day or two between the contractor’s last visit and your first arrival. That gap allows time for the final clean and for any dust that settles afterward.' },
    ],
    faq: { question: 'Do you clean homes as well as rentals in Madeira Beach?', answer: 'Yes. Full-time homes can book standard, deep, or recurring cleaning. Hosts can choose Airbnb cleaning and should contact us before the first turnover to agree on timing, linens, and restocking.' },
  },
  clearwater: {
    options: [
      { slug: 'recurring-cleaning', heading: 'Recurring cleaning in Clearwater', text: 'Two-story homes in Countryside and busy apartments along US 19 both benefit from a fixed cleaning day. We handle the bathrooms, kitchen, dusting, and floors, and you save 15% weekly, 10% biweekly, or 5% monthly. Start with the frequency that matches your busiest rooms.' },
      { slug: 'deep-cleaning', heading: 'Deep cleaning in Clearwater', text: 'Choose a deep clean when trim, vents, shower walls, and cabinet fronts need more than a quick wipe. It also covers interior glass, which helps in bright beach condos. Many households book one first and then keep the result with regular visits.' },
    ],
    faq: { question: 'What does a house cleaning cost in Clearwater?', answer: 'Your price depends on bedrooms, bathrooms, service type, frequency, and add-ons. Enter those details on the booking form to see your quote before you schedule.' },
  },
  largo: {
    options: [
      { slug: 'deep-cleaning', heading: 'Deep cleaning in Largo', text: 'When a home has slipped behind, a deep clean gives baseboards, doors, light fixtures, vents, and bathroom buildup the time they need. It is a useful gift for a parent who has kept up with the basics but can no longer reach high or low areas. Oven and refrigerator interiors are add-ons.' },
      { slug: 'office-cleaning', heading: 'Office cleaning in Largo', text: 'We clean small offices, studios, and client-facing spaces on a one-time or recurring basis. Restrooms, breakrooms, floors, trash, and high-touch surfaces are covered. Prices are set for each workplace, so tell us the size, number of restrooms, and best hours.' },
    ],
    faq: { question: 'Which cleaning should I book for my first visit in Largo?', answer: 'Book a standard clean if the home is cleaned regularly. Book a deep clean if you see buildup on trim, shower walls, or fixtures, or if several months have passed since a detailed cleaning.' },
  },
  'pinellas-park': {
    options: [
      { slug: 'recurring-cleaning', heading: 'Recurring cleaning in Pinellas Park', text: 'If both adults work, a repeating appointment removes one decision from the week. We bring the supplies and vacuum, follow the same checklist, and note what matters most to you. You save 15% weekly, 10% biweekly, or 5% monthly, and you can be at work while we clean.' },
      { slug: 'move-in-out-cleaning', heading: 'Move-out cleaning in Pinellas Park', text: 'Renters and landlords can use the same detailed checklist: empty cabinets, closets, appliance interiors, bathrooms, trim, and floors. Compare it with the lease before you book. We can clean to the agreed scope, but no company can promise that a deposit will be returned.' },
    ],
    faq: { question: 'Are supplies included with cleaning in Pinellas Park?', answer: 'Yes. We bring professional tools and cleaning products to every home visit. If you prefer your own product for a certain surface, leave it out with clear instructions.' },
  },
  seminole: {
    options: [
      { slug: 'move-in-out-cleaning', heading: 'Move-in cleaning in Seminole', text: 'Families often move during the summer, before a new school year. Book the cleaning between closing and delivery day so closets, drawers, and the refrigerator are ready before the boxes come in. If the seller is still moving out, allow extra time before we arrive.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in Seminole', text: 'Updating an established house can leave dust in rooms far from the project. List the bedrooms and hallways that need attention along with the remodeled space. We clean reachable surfaces from high to low and finish with vacuumed and mopped floors.' },
    ],
    faq: { question: 'What do weekly and biweekly cleaning include in Seminole?', answer: 'Both cover kitchens, bathrooms, dusting, and floors in the rooms you book. The difference is how much builds up between visits and the discount, which is 15% for weekly and 10% for biweekly.' },
  },
  gulfport: {
    options: [
      { slug: 'move-in-out-cleaning', heading: 'Move-out cleaning in Gulfport', text: 'A small cottage can hide a lot of storage. Before a move clean, empty built-ins, closets, and any shed or porch cabinet you want checked. We clean the empty interiors, kitchen, bathroom, and floors, and we take a gentle approach to older paint and wood.' },
      { slug: 'office-cleaning', heading: 'Office and studio cleaning in Gulfport', text: 'Studios, small offices, and client-facing spaces can book one-time or repeat cleaning. Let us know about displays, artwork, and equipment that must not be moved. A visit before opening or after closing keeps the entry and floors clear for customers.' },
    ],
    faq: { question: 'How much does it cost to clean a Gulfport bungalow?', answer: 'The quote is based on bedrooms, bathrooms, service, frequency, and add-ons, not on the age of the house. If your home has a loft, enclosed porch, or guest space, mention it so the price matches the work.' },
  },
  'kenneth-city': {
    options: [
      { slug: 'recurring-cleaning', heading: 'Recurring cleaning in Kenneth City', text: 'A compact home can look clean one day and crowded the next. Monthly service at 5% off works for one or two tidy people. Biweekly service at 10% off is a better match when several people share a bathroom or cook every night.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in Kenneth City', text: 'Replacing a kitchen or original bathroom in a smaller house puts dust in nearly every room. Seal off bedrooms while work is underway, then book us after the last sanding and painting. We clean cabinets inside and out, trim, fixtures, glass, and floors.' },
    ],
    faq: { question: 'Does Kenneth City cost more than St. Petersburg?', answer: 'Your quote comes from the size of the home, service, frequency, and add-ons. Enter the details and ZIP code on the booking form to see the price and open dates for your address.' },
  },
  belleair: {
    options: [
      { slug: 'standard-cleaning', heading: 'Standard cleaning in Belleair', text: 'For a well-kept home, a standard clean refreshes the kitchen, bathrooms, living areas, and floors without paying for detail work you do not need. List formal rooms you want included. Interior windows, fan blades, and blinds can be added when you book.' },
      { slug: 'move-in-out-cleaning', heading: 'Move-in and move-out cleaning in Belleair', text: 'Large homes take planning when a sale closes. Schedule cleaning after the movers and any repair crews have gone, and leave care notes for stone, wood, and metal finishes. Empty cabinets, wardrobes, and major appliance interiors are part of the service.' },
    ],
    faq: { question: 'What should I expect at the first cleaning of my Belleair home?', answer: 'We confirm your access steps and priorities ahead of time, then work through the checklist you booked. Point out delicate surfaces and closed rooms before we start. We save those notes for future visits.' },
  },
  'belleair-bluffs': {
    options: [
      { slug: 'move-in-out-cleaning', heading: 'Move-out cleaning in Belleair Bluffs', text: 'When you sell or rent out a condo, a clean kitchen and empty closets make the handover simpler. We clean inside cabinets, the oven, the refrigerator, and the freezer. Clear your storage locker separately, since shared building areas are not part of the visit.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in Belleair Bluffs', text: 'New flooring or a shower conversion can leave dust throughout a small unit. Ask your contractor to clear the hallway and remove all debris before our appointment. We then clean fixtures, cabinets, glass, vents, and floors so the finished rooms are ready to use.' },
    ],
    faq: { question: 'How is a Belleair Bluffs condo cleaning priced?', answer: 'Select the number of bedrooms and bathrooms, the type of cleaning, and how often you want it. The form shows a quote before you book. Add-ons such as an oven or refrigerator interior are priced with the visit.' },
  },
  'indian-rocks-beach': {
    options: [
      { slug: 'standard-cleaning', heading: 'Standard cleaning in Indian Rocks Beach', text: 'A one-time standard clean is a good reset after a beach weekend with family. We clean the kitchen, bathrooms, bedrooms, and living areas, then vacuum and mop the floors. Rental hosts with a same-day arrival should choose Airbnb cleaning instead.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in Indian Rocks Beach', text: 'Repairs and upgrades on a raised home often involve several floors and a lot of trips up the stairs. Tell us which levels were affected and when the final trade will finish. We remove fine dust from trim, cabinets, fixtures, windows, and floors.' },
    ],
    faq: { question: 'Can I set up recurring cleaning for a second home?', answer: 'Yes. Monthly service can keep a lightly used beach house fresh, and it is 5% off. Give us a local contact, secure entry details, and the dates when family or guests are staying.' },
  },
  'south-pasadena': {
    options: [
      { slug: 'deep-cleaning', heading: 'Deep cleaning in South Pasadena', text: 'A deep clean takes care of the jobs that call for kneeling, stretching, or a step stool, such as baseboards, vents, fans, and shower detail. It also includes interior glass for brighter bay views. Afterward, monthly or biweekly visits can keep the condo comfortable.' },
      { slug: 'post-construction-cleaning', heading: 'Post-construction cleaning in South Pasadena', text: 'If you have added a walk-in shower or replaced old carpet, wait until the work is complete and book a final clean. Consider staying elsewhere while dust is being removed if you are sensitive to it. Give us the building’s rules for contractors and service elevators.' },
    ],
    faq: { question: 'How do I book if I prefer not to use the online form?', answer: 'You can call us at (727) 594-8636 between 8 AM and 8 PM. Have your address, number of bedrooms and bathrooms, preferred day, and building rules ready.' },
  },
}
