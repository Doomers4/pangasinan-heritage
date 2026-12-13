/**
 * CONTENT LAYER
 * All heritage-site content lives here, separate from the components (decoupled).
 * To add a site: add one object below and an image in assets/originals/, then run
 * `npm run images`. A new detail page is generated automatically at build time.
 *
 * Later this file can be swapped for a headless CMS (e.g. Sanity, Contentful, Strapi)
 * without changing any component: only the functions at the bottom need to change.
 */
export const HERITAGE_SITES = [
  {
    slug: 'hundred-islands',
    name: 'Hundred Islands National Park',
    town: 'Alaminos City',
    category: 'Islands',
    summary:
      'A cluster of more than a hundred limestone islets in the Lingayen Gulf, famous for island hopping, snorkelling and quiet white-sand coves.',
    description: [
      'The Hundred Islands National Park is a protected area of 124 islands and islets (at high tide) scattered across the Lingayen Gulf off Alaminos City. Many of the islets are ancient coral reefs that were lifted above the sea and shaped by waves into mushroom-like forms.',
      'Only a few islands are developed for visitors, such as Governor’s Island, Quezon Island and Children’s Island, which keeps most of the park natural and calm. Visitors hop between islands by outrigger boat, swim and snorkel over the reefs, kayak, and climb viewing decks for a panorama of the gulf.',
    ],
    highlights: ['Island hopping by boat', 'Snorkelling and kayaking', 'Viewing deck on Governor’s Island'],
    gettingThere: 'Boats leave from Lucap Wharf in Alaminos City. Register at the tourism office at the wharf first.',
    bestTime: 'Dry season, roughly November to May, when the sea is calmer.',
    image: { name: 'hundred-islands', alt: 'Forested limestone islands scattered across a turquoise sea, seen from a hilltop' },
  },
  {
    slug: 'bolinao-lighthouse',
    name: 'Cape Bolinao Lighthouse',
    town: 'Bolinao',
    category: 'Heritage',
    summary:
      'An early-1900s lighthouse on Punta Piedra Point that has guided ships along the western coast of Luzon for over a century.',
    description: [
      'Cape Bolinao Lighthouse stands on a hill at Punta Piedra Point in Bolinao, at the north-western tip of Pangasinan. It was built during the American colonial period and first lit in 1905, and it is still an active aid to navigation for ships passing the South China Sea coast of Luzon.',
      'The tall white tower and its keepers’ buildings are a reminder of the province’s maritime history. The hilltop also gives wide views of the coastline and is a popular stop on a Bolinao day tour.',
    ],
    highlights: ['Century-old working lighthouse', 'Panoramic coastal views', 'Easy to combine with Patar Beach'],
    gettingThere: 'About 15 to 20 minutes by tricycle or private vehicle from Bolinao town proper.',
    bestTime: 'Late afternoon for softer light and sunset views over the sea.',
    image: { name: 'bolinao-lighthouse', alt: 'Aerial view of a tall white lighthouse among green trees, with the sea and coastline behind it' },
  },
  {
    slug: 'balungao-hot-spring',
    name: 'Balungao Hot Spring',
    town: 'Balungao',
    category: 'Wellness',
    summary:
      'Warm natural spring pools at the foot of Mount Balungao in eastern Pangasinan, a relaxing escape for families.',
    description: [
      'In the town of Balungao, at the foot of Mount Balungao, natural hot springs feed a set of public pools. The warm, mineral-rich water has made the area a favourite place for families from across the province to relax.',
      'Next to the pools are cottages and picnic areas, and the surrounding hills offer short nature walks. It is one of the main tourism draws of eastern Pangasinan, away from the coast.',
    ],
    highlights: ['Warm natural spring pools', 'Family picnic cottages', 'Hilly countryside setting'],
    gettingThere: 'Reachable by bus or van to Balungao from Urdaneta or Rosales, then a short tricycle ride.',
    bestTime: 'All year; weekdays are less crowded.',
    image: { name: 'balungao-hot-spring', alt: 'Blue spring-fed pools and cottages surrounded by trees' },
  },
  {
    slug: 'manaoag-basilica',
    name: 'Minor Basilica of Our Lady of Manaoag',
    town: 'Manaoag',
    category: 'Faith',
    summary:
      'One of the most visited Marian pilgrimage churches in the Philippines, home to the centuries-old image of Our Lady of Manaoag.',
    description: [
      'The Minor Basilica of Our Lady of the Rosary of Manaoag is one of the country’s best-known pilgrimage sites. Devotees travel from all over Luzon to pray before the centuries-old image of Our Lady of Manaoag, especially during Holy Week and on feast days.',
      'The church and its grounds, including a museum and candle gallery, reflect the long religious and cultural history of Pangasinan. Visitors are asked to dress modestly and to keep quiet during Mass.',
    ],
    highlights: ['Historic pilgrimage church', 'Church museum', 'Feast-day celebrations'],
    gettingThere: 'About 20 to 30 minutes from Urdaneta or Dagupan by jeepney, van or private car.',
    bestTime: 'Weekday mornings are quieter; expect large crowds on weekends and holidays.',
    image: { name: 'manaoag-basilica', alt: 'The cream-coloured facade and bell tower of Manaoag Basilica lit up at night, with visitors at the entrance' },
  },
  {
    slug: 'enchanted-cave',
    name: 'Enchanted Cave',
    town: 'Bolinao',
    category: 'Nature',
    summary:
      'A limestone cave with a clear, spring-fed pool where you can swim surrounded by fossilised coral walls.',
    description: [
      'Enchanted Cave in Bolinao hides a pool of clear, cool spring water inside a limestone cave. Steps lead down into the cavern, where soft lighting shows the blue water and the fossilised shells and corals in the rock walls.',
      'Above ground there is a garden and a small pool area, making it an easy and family-friendly stop on a Bolinao itinerary.',
    ],
    highlights: ['Swimming in a cave pool', 'Fossilised coral walls', 'Family friendly'],
    gettingThere: 'Located in Barangay Concordia, a short ride from Bolinao town proper.',
    bestTime: 'All year; mornings are less crowded.',
    image: { name: 'enchanted-cave', alt: 'A clear turquoise pool inside a rocky limestone cave' },
  },
  {
    slug: 'bolinao-falls',
    name: 'Bolinao Falls',
    town: 'Bolinao',
    category: 'Nature',
    summary:
      'A series of waterfalls with deep turquoise pools surrounded by forest, best visited during the rainy season.',
    description: [
      'Bolinao Falls is a set of waterfalls in the inland barangays of Bolinao. Water drops over rock ledges into wide turquoise pools, which are popular for swimming and cliff jumping.',
      'The falls are strongest during and just after the rainy season. Local guides and simple cottages are available near the main falls.',
    ],
    highlights: ['Turquoise swimming pools', 'Several falls to visit', 'Forest surroundings'],
    gettingThere: 'Best reached by tricycle or private vehicle from Bolinao town proper; roads can be rough.',
    bestTime: 'July to November, when the water flow is strongest.',
    image: { name: 'bolinao-falls', alt: 'Two white waterfalls pouring into a turquoise pool surrounded by forest' },
  },
];

/** All sites, in display order. */
export function getAllSites() {
  return HERITAGE_SITES;
}

/** One site by its URL slug, or undefined. */
export function getSiteBySlug(slug) {
  return HERITAGE_SITES.find((site) => site.slug === slug);
}
