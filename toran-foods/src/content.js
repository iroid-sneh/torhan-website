/* ==========================================================================
   TORAN FOODS - single source of content
   --------------------------------------------------------------------------
   Everything the client will replace lives here: copy, contact details,
   outlets, events, openings and photos.

   ⚠ PLACEHOLDERS - agreed with the client (meeting, 14 Dec 2026):
     • Long-form body copy is Lorem Ipsum until real text is supplied.
     • Phone, email, address, hours, owner name, outlet #2 name → TBA.
     • Photos are Unsplash stand-ins until the client shares real ones.
   Search this file for "TBA" and "lorem" to find every gap.
   ========================================================================== */

const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
export const LOREM_LONG =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
export const LOREM_SHORT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

/* ------------------------------------------------------------ logos -- */
/* Enaraa brand kit (files/ - designer: Shivangi Kharwar, 27-12-2025).
   Three colourways, transparent PNG:
     goldOlive   gold + olive bird   → use on maroon / photos
     goldMaroon  gold + maroon bird  → use on ivory / olive
     oliveMaroon olive + maroon bird → use on gold                        */
export const logos = {
  enaraa: {
    goldOlive: "/brand/enaraa-gold-olive.svg",
    goldMaroon: "/brand/enaraa-gold-maroon.svg",
    oliveMaroon: "/brand/enaraa-olive-maroon.svg",
    icon: "/brand/enaraa-icon.svg",
  },
};

/* ---------------------------------------------------------------- brand -- */
export const brand = {
  name: "Toran Foods",
  legal: "Toran Foods LLP",
  tagline: "Restaurants, catering & hospitality",
  phone: "+91 00000 00000", // TBA
  phoneHref: "tel:+910000000000", // TBA
  email: "hello@toranfoods.com", // TBA
  address: "Address to be announced", // TBA
  social: [
    { label: "Instagram", href: "#" }, // TBA
    { label: "Facebook", href: "#" }, // TBA
    { label: "LinkedIn", href: "#" }, // TBA
  ],
};

/* ------------------------------------------------------------- navigation -- */
export const nav = [
  { to: "/about", label: "About" },
  { to: "/restaurants", label: "Restaurants" },
  { to: "/restaurants/enaraa", label: "Enaraa" },
  { to: "/catering", label: "Catering" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

/* ----------------------------------------------------------------- photos -- */
export const img = {
  interior: u("1517248135467-4c7edcad34c4", 2000),
  interior2: u("1555396273-367ea4eb4db5"),
  interior3: u("1559339352-11d035aa65de"),
  bar: u("1514933651103-005eec06c04b"),
  dining: u("1414235077428-338989a2e8c0"),
  spread: u("1504674900247-0877df9cc836"),
  curry: u("1585937421612-70a008356fbe"),
  curry2: u("1546833999-b9f581a1996d"),
  plate: u("1540189549336-e6e99c3679fe"),
  plate2: u("1567620905732-2d1ec7ab7445"),
  guests: u("1528605248644-14dd04022da1"),
  chef: u("1577219491135-ce391730fb2c"),
  kitchen: u("1466978913421-dad2ebd01d17"),
  coffee: u("1495474472287-4d71bcdd2085"),
  coffee2: u("1509042239860-f550ce710b93"),
  coffee3: u("1511920170033-f8396924c348"),
  coffee4: u("1501339847302-ac426a4a7cbb"),
  party: u("1470337458703-46ad1756a187"),
  crowd: u("1492684223066-81342ee5ff30"),
  catering: u("1555244162-803834f70033"),
  catering2: u("1530062845289-9109b2c9c868"),
  owner: u("1507679799987-c73779587ccf", 1200),
  table: u("1424847651672-bf20a4b0982b"),
};

/* --------------------------------------------------------------- verticals -- */
/* The three tiles inside "Restaurant Chains" (per the meeting notes). */
export const verticals = [
  {
    key: "enaraa",
    name: "Enaraa",
    logo: "/brand/enaraa-gold-olive.svg",
    kind: "Restaurant",
    status: "Now open",
    live: true,
    to: "/restaurants/enaraa",
    cta: "Visit Enaraa",
    image: img.interior2,
    blurb: LOREM_SHORT,
  },
  {
    key: "outlet-2",
    name: "Outlet No. 02", // TBA - the client will share the name
    kind: "Restaurant",
    status: "Coming soon",
    live: false,
    to: "/restaurants",
    cta: "Coming soon",
    image: img.interior3,
    blurb: LOREM_SHORT,
  },
  {
    key: "catering",
    name: "Catering",
    kind: "By Toran Foods",
    status: "Coming soon",
    live: false,
    to: "/catering",
    cta: "Enquire now",
    image: img.catering,
    blurb: LOREM_SHORT,
  },
];

/* -------------------------------------------------------------------- enaraa -- */
export const enaraa = {
  name: "Enaraa",
  kind: "Restaurant by Toran Foods",
  intro: LOREM_LONG,
  hours: "Hours to be announced", // TBA
  address: "Address to be announced", // TBA
  phone: brand.phone,
  phoneHref: brand.phoneHref,
  mapHref: "https://www.google.com/maps/search/?api=1&query=Enaraa+Restaurant", // TBA exact pin
  orderHref: null, // future: link to the food-ordering app / portal
  gallery: [img.interior2, img.plate, img.bar, img.curry, img.guests, img.plate2],
  upcoming: [
    // TBA - replace with the real calendar
    { date: "TBA", day: "-", title: "Upcoming event", meta: "Live music", ticketHref: "#" },
    { date: "TBA", day: "-", title: "Upcoming event", meta: "Chef's table", ticketHref: "#" },
    { date: "TBA", day: "-", title: "Upcoming event", meta: "Weekend special", ticketHref: "#" },
  ],
  glimpses: [
    {
      title: "Coffee Rave",
      when: "Past event",
      text: LOREM_SHORT,
      photos: [img.coffee3, img.crowd, img.coffee, img.party, img.coffee2, img.coffee4],
    },
  ],
};

/* ----------------------------------------------------------------- owner -- */
export const owner = {
  name: "Owner Name", // TBA
  role: "Managing Director, Toran Foods LLP",
  photo: img.owner,
  quote: LOREM,
  bio: [LOREM_LONG, LOREM_LONG],
};

/* --------------------------------------------------------------- values -- */
export const values = [
  { title: "Hospitality first", meta: "Welcome", text: LOREM_SHORT },
  { title: "Honest ingredients", meta: "Quality", text: LOREM_SHORT },
  { title: "Rooted in community", meta: "People", text: LOREM_SHORT },
  { title: "Built to grow", meta: "Vision", text: LOREM_SHORT },
];

/* -------------------------------------------------------------- catering -- */
export const cateringServices = [
  { title: "Weddings & celebrations", meta: "Private", text: LOREM_SHORT },
  { title: "Corporate events", meta: "Business", text: LOREM_SHORT },
  { title: "House parties", meta: "Intimate", text: LOREM_SHORT },
  { title: "Festive menus", meta: "Seasonal", text: LOREM_SHORT },
];

/* ---------------------------------------------------------------- careers -- */
export const openings = [
  // TBA - placeholder roles until the client shares real requirements
  { title: "Kitchen team", meta: "Enaraa", type: "Full-time" },
  { title: "Service staff", meta: "Enaraa", type: "Full-time" },
  { title: "Catering operations", meta: "Toran Foods", type: "Full-time" },
  { title: "Open application", meta: "Any outlet", type: "Any" },
];

export const marqueeWords = [
  "Enaraa Restaurant",
  "Reserve a Table",
  "Catering",
  "Live Events",
  "Coming Soon",
  "Coffee Rave",
];
