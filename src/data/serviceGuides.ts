export type ServiceGuide = {
  title: string
  intro: string
  items: { heading: string; text: string }[]
  relatedPosts: string[]
}

// Compared on city pages. Keep in step with the checklists in services.ts.
export const cleaningComparison: { task: string; standard: string; deep: string; move: string }[] = [
  { task: 'Kitchen, bathrooms, dusting, and floors', standard: 'Included', deep: 'Included', move: 'Included' },
  { task: 'Baseboards, doors, and trim', standard: 'Not included', deep: 'Included', move: 'Included' },
  { task: 'Interior window glass', standard: 'Add-on', deep: 'Included', move: 'Included' },
  { task: 'Ceiling fans and fan blades', standard: 'Add-on', deep: 'Included', move: 'Included' },
  { task: 'Inside oven and refrigerator', standard: 'Add-on', deep: 'Add-on', move: 'Included' },
  { task: 'Inside empty cabinets', standard: 'Add-on', deep: 'Add-on', move: 'Included' },
]

export const serviceGuides: Record<string, ServiceGuide> = {
  'standard-cleaning': {
    title: 'Planning a standard house cleaning',
    intro: 'What to know before you book a standard clean for your St. Petersburg or Pinellas County home.',
    items: [
      { heading: 'When a standard clean is enough', text: 'If your home gets regular upkeep and you mainly need help with dust, bathrooms, the kitchen, and floors, a standard clean covers it. If baseboards, vents, or shower corners have months of buildup, start with a deep clean and use standard visits to maintain the result.' },
      { heading: 'What affects your price', text: 'Your quote is based on the number of bedrooms and bathrooms, how often you want us to come, and any add-ons. Recurring visits cost less per clean than one-time visits: weekly service is 15% off, biweekly is 10% off, and monthly is 5% off.' },
      { heading: 'What is not included', text: 'Oven and refrigerator interiors, interior windows, blinds, fan blades, dishes, laundry, and inside empty cabinets are optional add-ons. The microwave interior is already included. Choose add-ons when you book so we can reserve enough time.' },
      { heading: 'Living near the water', text: 'In coastal Pinellas County, sand travels in on shoes, towels, and paws, and humidity helps soap residue linger in bathrooms. Mention sandy entryways, pets, or a busy guest bath when you book, and we can give those areas priority.' },
    ],
    relatedPosts: ['standard-cleaning-vs-deep-cleaning', 'prepare-home-professional-cleaning', 'house-cleaning-cost-st-petersburg-fl'],
  },
  'deep-cleaning': {
    title: 'Planning a deep cleaning',
    intro: 'How to tell whether your home needs a deep clean, and how to get the most from the appointment.',
    items: [
      { heading: 'Signs it is time for a deep clean', text: 'Look at the edges: dusty baseboards, gray vent covers, film on shower walls, sticky cabinet handles, and grime around faucets. When those details need work in several rooms, a routine clean will not leave enough time to catch up.' },
      { heading: 'How often to schedule one', text: 'Many households book a deep clean once or twice a year and use regular visits in between. Homes with pets, children, or frequent guests may want one sooner. It is also a practical first appointment before starting weekly, biweekly, or monthly service.' },
      { heading: 'What to request separately', text: 'Deep cleaning covers appliance exteriors and edges, not oven or refrigerator interiors. Ask for those, or for the insides of cabinets, when you book. Grout repair, re-caulking, sealing, and mold remediation are specialist jobs outside a cleaning visit.' },
      { heading: 'Realistic results', text: 'We remove accessible soap scum, grease, and buildup, but some marks are permanent. Etched shower glass, stained grout, and worn finishes may look better after cleaning without looking new. Tell us about problem areas in advance so we can discuss what is possible.' },
    ],
    relatedPosts: ['standard-cleaning-vs-deep-cleaning', 'how-to-deep-clean-your-kitchen-step-by-step', 'how-to-clean-bathroom-tile-and-grout'],
  },
  'recurring-cleaning': {
    title: 'Choosing a recurring cleaning schedule',
    intro: 'Compare weekly, biweekly, and monthly house cleaning, including the discount for each.',
    items: [
      { heading: 'Weekly: 15% off', text: 'Best for homes that show use quickly, such as larger families, homes with several pets, or households that entertain often. With seven days between visits, crumbs, pet hair, and bathroom residue have little time to build up.' },
      { heading: 'Biweekly: 10% off', text: 'A good middle ground for couples, small families, and one-pet homes. You handle quick counter wipes and spot vacuuming between visits, and we take care of the full kitchen, bathrooms, dusting, and floors every two weeks.' },
      { heading: 'Monthly: 5% off', text: 'Works for lower-traffic homes where you already keep up with routine cleaning. More dust and residue collect over four weeks, so expect to clean toilets, floors, and kitchen surfaces yourself between appointments.' },
      { heading: 'How to start', text: 'If your home has visible buildup, book a deep clean first so recurring visits can focus on maintenance. We keep notes on your priorities and aim to send the same cleaner, although another team member may step in for illness or time away.' },
    ],
    relatedPosts: ['how-often-professional-house-cleaning', 'cleaning-tips-for-a-home-with-allergies', 'hiring-house-cleaning-company-st-petersburg'],
  },
  'move-in-out-cleaning': {
    title: 'Planning a move-in or move-out clean',
    intro: 'Timing, access, and lease details to settle before cleaning day.',
    items: [
      { heading: 'The best time to book', text: 'For a move-out, schedule the clean after your belongings and the movers are gone but before the final walkthrough or key return. For a move-in, book it before furniture arrives, while closets, cabinets, and floors are easy to reach.' },
      { heading: 'Keep the utilities on', text: 'Our team needs running water and electricity. If you are closing accounts, set the shutoff date for after the appointment. Confirm the entry code or key, parking, and any condo or elevator rules ahead of time too.' },
      { heading: 'Check your lease first', text: 'Look for cleaning, carpet care, and inspection requirements, and ask your landlord whether a receipt is needed. We can clean to the agreed scope and provide a cleaner handoff, but no cleaning company can guarantee a deposit refund.' },
      { heading: 'What this service adds', text: 'Unlike a standard clean, move cleaning includes the inside of the oven, refrigerator, freezer, and empty cabinets, drawers, and closets. Wall repairs, junk removal, and carpet shampooing are separate jobs to arrange with the right provider.' },
    ],
    relatedPosts: ['who-pays-for-move-out-cleaning-tenant-or-landlord', 'how-to-deep-clean-your-refrigerator-inside-and-out', 'house-cleaning-cost-st-petersburg-fl'],
  },
  'office-cleaning': {
    title: 'Planning office cleaning',
    intro: 'How to choose a schedule and get an accurate quote for a St. Petersburg workplace.',
    items: [
      { heading: 'How often to clean', text: 'Let traffic decide. Busy restrooms, breakrooms, and reception areas usually need attention at least weekly. A small office with few visitors may do well with biweekly service. One-time cleaning suits an event, an inspection, or a fresh start.' },
      { heading: 'What to include in your request', text: 'Send the approximate square footage, the number of restrooms, the floor types, and how many people use the space. Add your preferred days, building access rules, and any rooms or equipment that should be left alone.' },
      { heading: 'Restroom and breakroom supplies', text: 'We bring the cleaning products and tools. We can also refill the soap and paper products you provide, so tell us where they are stored and who to contact when stock is running low.' },
      { heading: 'Protecting your workspace', text: 'Ask your team to clear confidential papers and personal items from desks before each visit. We dust accessible surfaces and will not need to open files, unplug computers, or move sensitive equipment.' },
    ],
    relatedPosts: ['how-to-clean-fingerprints-from-stainless-steel-appliances', 'why-baseboards-turn-black-near-air-vents-and-doorways', 'hiring-house-cleaning-company-st-petersburg'],
  },
  'post-construction-cleaning': {
    title: 'Planning a post-construction clean',
    intro: 'When to schedule the final clean after a renovation, and what to have ready.',
    items: [
      { heading: 'When to schedule', text: 'Book the final clean after sanding, painting, and installation are finished and contractors have removed their tools and debris. If punch-list work will create more dust, wait until it is done or plan a second visit.' },
      { heading: 'Why the dust keeps coming back', text: 'Fine drywall dust stays in the air and settles again after surfaces are wiped. It also collects in window tracks, cabinets, closets, and vent covers. Working from high to low and vacuuming before mopping keeps it from turning into a film.' },
      { heading: 'What your contractor should handle', text: 'Heavy debris, hazardous materials, and extensive paint, grout, or adhesive removal are outside our scope. Ask your contractor about these before work ends, along with HVAC filter changes and care instructions for new surfaces.' },
      { heading: 'What we need for a quote', text: 'Tell us the type of project, the square footage or rooms affected, the completion date, and whether water and power are on. Photos help. Please mention new stone, wood, or specialty finishes that need particular products.' },
    ],
    relatedPosts: ['how-to-clean-hardwood-floors-without-damaging-them', 'how-to-clean-bathroom-tile-and-grout', 'cleaning-tips-for-a-home-with-allergies'],
  },
}
