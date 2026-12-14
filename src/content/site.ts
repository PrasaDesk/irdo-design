/**
 * All copy lives here (and in gallery.json / videos.json), never inside
 * components. Strings in [square brackets] are placeholders from the design that
 * still need real values from IRDO.
 */

export const site = {
  name: "IRDO",
  fullName: "Infinite Research and Development Organisation",
  title: "IRDO | Replace kerosene lamps with solar light",
  description:
    "IRDO brings clean solar light to homes the grid forgot and trains tribal and visually impaired communities to assemble Bhaskar solar lanterns themselves.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://prasadesk.github.io/irdo-design",
  locale: "en_IN",
  email: "irdolantern@gmail.com",
  phones: ["098810 00392", "083290 27887"],
  address: ["D5/1, Nirmal Township, Sasane Nagar,", "Kale Padal Road, Hadapsar, Pune 411 028"],
  // Optional: set NEXT_PUBLIC_FORM_ENDPOINT (e.g. a Formspree URL) to POST the
  // contact form. Without it the form opens the visitor's email app.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
} as const;

export const nav = [
  { href: "#story", label: "Story" },
  { href: "#work", label: "Work" },
  { href: "#gallery", label: "Gallery" },
  { href: "#videos", label: "Videos" },
  { href: "#news", label: "News" },
  { href: "#lanterns", label: "Lanterns" },
  { href: "#get-involved", label: "Get involved" },
  { href: "#contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "Neglected to be elected",
  title: "Replace kerosene lamps with solar light.",
  lead: "We bring clean light to homes the grid forgot, and teach people to build it themselves, so they can do more good with it.",
  mission: "Our mission: reaching each dark place with a solar lantern.",
  image: "homes-01",
  imageAlt: "A student writes by the light of a solar lantern at night",
  caption: "Studying by solar light, where kerosene used to be the only choice.",
};

export const impact = {
  stats: [
    { value: "40,000+", label: "homes reached across India and disaster sites abroad" },
    { value: "100+", label: "training workshops in tribal villages" },
    { value: "11", label: "lantern models developed" },
    { value: "12", label: "NDRF battalions supplied" },
  ],
  note: "Figures from IRDO's profile. To be confirmed and dated before launch.",
};

export const vision = {
  eyebrow: "Our vision",
  title: "Neglected to be elected.",
  marathi: "दुर्लक्षिले ते लक्षियले",
  paragraphs: [
    "Technology can reach the moon, yet many homes still go without basic power. We make a multipurpose solar lantern that needy families can assemble, maintain and repair themselves after a few training sessions.",
    "When people who were overlooked are trained and trusted, they can do more good with that light: for their children, their village and their livelihood.",
  ],
};

export const founder = {
  eyebrow: "How it began",
  title: "Light, built by the people who need it.",
  image: "training-01",
  imageAlt: "Women assembling solar lanterns together",
  paragraphs: [
    "Sachin Dhande, a mechanical engineer, began with eight fellow volunteers from Jnana Prabodhini, making low-cost solar lamps for drought-hit homes in Maharashtra. Then they taught people how to assemble, repair and use them.",
    "Today tribal communities and visually impaired people assemble the Bhaskar lantern, so every lantern spreads light and a livelihood.",
  ],
};

export const steps = [
  { n: "01", title: "Reach", text: "We go to tribal villages, remote schools and disaster-hit areas where the grid does not reach." },
  { n: "02", title: "Train", text: "Workshops teach local people to assemble, repair and maintain the lanterns, whatever their schooling or sight." },
  { n: "03", title: "Light", text: "Families use the lanterns at home, in markets, on farms and on night journeys. Children study after sunset." },
];

export const uses = ["Study", "Cooking", "Home lighting", "Street stalls", "Farm work", "Apple orchards", "Night travel", "Fishing", "Mobile charging"];

export const switchOn = {
  title: "One switch changes an evening.",
  offCaption: "This is an evening in a village with no light. Flip the switch to see what a lantern changes.",
  onCaption: "Same village, same night. Children can study, chores get finished, and families stay together after dark.",
  offLabel: "Switch on the lanterns",
  onLabel: "Switch the lanterns off",
};

export const work = {
  eyebrow: "Our work",
  title: "Where the lanterns are working",
  items: [
    {
      image: "homes-04",
      alt: "A woman holds a solar panel and lantern inside her home",
      tag: "Tribal and remote homes",
      title: "Homes beyond the grid",
      text: "In hamlets that are hours from a road, families who burned wood at noon just to see indoors now have a Bhaskar lantern.",
      href: "https://youtu.be/q7JNpeWC2ac",
    },
    {
      image: "schools-03",
      alt: "Children holding glowing solar lanterns",
      tag: "Schools and students",
      title: "Learning after dark",
      text: "Children study after sunset, and students in classes 8 and 9 in Jharkhand have assembled the lanterns themselves.",
      href: "https://youtu.be/pltiMj627-0",
    },
    {
      image: "relief-01",
      alt: "Visually impaired assemblers preparing lanterns for NDRF battalions",
      tag: "NDRF and disaster relief",
      title: "Light when the power fails",
      text: "4,800 Bhaskar lanterns, assembled by visually impaired people, went to 12 NDRF battalions, and another 4,800 in March 2026.",
      href: "https://youtu.be/bNheTcZILbU",
    },
  ],
};

export const featured = {
  eyebrow: "Featured story",
  quote: "For the family of Padma Shri Rahibai Popere, the Seed Mother, a Bhaskar lantern lights the home.",
  text: "At Kombhalne near Akole, her family shares what the lantern changed. Her granddaughter has also learned to assemble and install home lights and Solar ATM systems.",
  href: "https://youtu.be/RWJgnbv2Duk",
  cta: "Watch their story",
};

export const gallery = {
  eyebrow: "Gallery",
  title: "See the work, group by group",
  lead: "Choose a group, then tap any photo to look closer.",
  categories: [
    { id: "all", label: "All" },
    { id: "homes", label: "Homes" },
    { id: "training", label: "Training" },
    { id: "schools", label: "Schools" },
    { id: "relief", label: "NDRF and relief" },
    { id: "jk", label: "J&K" },
    { id: "livelihoods", label: "Livelihoods" },
    { id: "supporters", label: "Supporters" },
  ],
};

export const videos = {
  eyebrow: "Video library",
  title: "Hear it from the people we serve",
  lead: "Stories, training, relief work, Jammu and Kashmir, and first-hand voices. Each video opens in a new tab.",
  initialCount: 6,
  categories: [
    { id: "all", label: "All" },
    { id: "about", label: "About" },
    { id: "jk", label: "J&K" },
    { id: "stories", label: "Stories" },
    { id: "training", label: "Training" },
    { id: "relief", label: "Relief" },
    { id: "voices", label: "Voices" },
  ],
};

export const lanterns = {
  eyebrow: "The lanterns",
  title: "Light weight, rust free, easy to repair",
  lead: "Four models, all made in India. Buying one lantern lights two homes.",
  models: [
    { name: "Arun 2", image: "lantern-arun-2", alt: "Arun 2 solar lantern", text: "Compact stand lamp. On / off." },
    { name: "Ravi 1", image: "lantern-ravi-1", alt: "Ravi 1 solar lantern in green", text: "Classic lantern shape. On / off and bright / dim." },
    { name: "Ravi 2", image: "lantern-ravi-2", alt: "Ravi 2 solar lantern in red", text: "Glass-style lantern. On / off." },
    {
      name: "Bhaskar 2",
      image: "lantern-bhaskar-2",
      alt: "Bhaskar 2 lantern with its solar panel",
      text: "Assembled by tribal and visually impaired people. Adjustable brightness.",
      badge: "Most loved",
    },
  ],
  priceInr: "[₹ price]",
  priceUsd: "[US$ price]",
  specsTitle: "Specifications",
  specs: [
    ["Power and light", "2 W · 8 LEDs · 80–100 lumens"],
    ["Back-up time", "Bright over 4 hr · dim over 12 hr [confirm]"],
    ["Solar panel", "3 W (12 cell) or 2.5 W (10 cell)"],
    ["Battery", "3.7 V Li-ion, 2200 or 2600 mAh, protected"],
    ["Charging", "6–8 hr by solar · 3–4 hr by mobile charger"],
    ["LED life", "50,000 hr"],
    ["Extras", "Mobile charging optional · red charging indicator"],
  ] as const,
  specsNote: "Specifications may change as the design improves.",
  kit: {
    image: "lantern-assembly-kit",
    alt: "An assembly kit: one solar panel with many lamps laid out",
    title: "Assembly kits",
    text: "A panel and many lamps in one kit, for training workshops, schools and bulk orders.",
    cta: "Ask for a kit quote",
  },
};

export const getInvolved = {
  eyebrow: "Get involved",
  title: "Take one step ahead",
  items: [
    { n: "01", title: "Buy one, light two homes", text: "Buying one solar lantern lights two homes. Choose a model for your own use, for a school, or in bulk.", cta: "Shop lanterns", href: "#lanterns" },
    { n: "02", title: "Donate a lantern", text: "Celebrate a festival by gifting light to a home that has none.", extra: "दीप दान = श्रेष्ठ दान", cta: "Donate now", href: "#contact" },
    { n: "03", title: "Join the mission", text: "Support employment generation. CSR teams, NGOs and clubs can sponsor a village or host a training workshop.", cta: "Talk to us", href: "#contact" },
  ],
};

export const partners = {
  // Logo: add assets-src/images/partner-<slug>.png and run `npm run assets:images`
  // (or set `logo` to an existing image name). Until then a monogram is shown.
  supportedBy: [
    { slug: "vivekanand-kendra", name: "Vivekanand Kendra", mark: "VK" },
    { slug: "jnana-prabodhini", name: "Jnana Prabodhini", mark: "JP" },
    { slug: "shardashram-foundation", name: "Shardashram Foundation", mark: "SF", logo: "brand-shardashram" },
  ],
  // Logos: drop assets-src/images/partner-<slug>.png (or .jpg/.webp, ideally on a
  // transparent or white background) and run `npm run assets:images`. Until a logo
  // exists the tile shows a monogram.
  workedWith: [
    { slug: "indian-army", name: "Indian Army", note: "56 Rashtriya Rifles", mark: "IA" },
    { slug: "ndrf", name: "NDRF", note: "Battalions", mark: "ND" },
    { slug: "bsf", name: "Border Security Force", mark: "BSF" },
    { slug: "ramakrishna-mission", name: "Ramakrishna Mission", mark: "RM" },
    { slug: "baif", name: "BAIF", mark: "BA" },
    { slug: "rotary-bombay-north", name: "Rotary Club of Bombay North", mark: "RC" },
    { slug: "samajbandh", name: "Samajbandh", mark: "SB" },
    { slug: "sarthee-foundation", name: "Sarthee Foundation", mark: "SF" },
    { slug: "dassault-systemes", name: "Dassault Systèmes", mark: "DS" },
  ],
  trustTitle: "Open books, open doors",
  trust: [
    { label: "Company", value: "Infinite Research and Development Organisation Pvt Ltd, 2019" },
    { label: "Recognition", value: "DIPP-recognised startup · MSME registered" },
    {
      label: "Award",
      value: "Social Innovation, Pune International Centre, 2021",
      href: "https://si.puneinternationalcentre.org/innovators/mr-sachin-dhande/",
      suffix: " · Appreciated by Padma Shri Girish Prabhune",
    },
    {
      label: "In the press",
      prefix: "Greater Kashmir · The Better India · Times of India · Divya Marathi · Sakal · ",
      value: "All coverage",
      href: "#news",
    },
  ],
};

export const contact = {
  title: "Let us light a place together.",
  lead: "Tell us who you are and what you have in mind. We reply within [X] working days, from anywhere in the world.",
  interests: ["Buying a lantern", "Donating a lantern", "Partnering as a CSR team or NGO", "Hosting a training workshop", "A media or press enquiry"],
};

export const footer = {
  copyright: "© IRDO · Shardashram Foundation · Pune, India",
  languages: "English · हिन्दी · मराठी",
};

export const kashmir = {
  image: "kashmir-01",
  imageAlt: "An Indian Army officer presents a cap to members of the IRDO team at a snowy war memorial in Machhal",
  caption: "Major Atul Anjaney, second-in-command of 56 Rashtriya Rifles, honours the IRDO team at Maratha Ground, Machhal.",
  eyebrow: "From the field · Jammu and Kashmir",
  title: "500 lights for the border villages of Machhal",
  paragraphs: [
    "Winters in Machhal Valley, Kupwara, are long and the power is unreliable. In November 2026 the Indian Army and the Rotary Club of Bombay North gave 500 solar lights to families here. IRDO trained local students to assemble the lanterns and helped hand them out.",
    "Further south, apple growers at Nagdandi in Anantnag use the Bhaskar lantern to cut losses at harvest time.",
  ],
  stats: [
    { value: "500", label: "solar lights" },
    { value: "5", label: "border villages" },
  ],
  villages: "Machhal · Dabpal · Katwar · Pushwari · Misri Bhaik",
  links: [
    { label: "Watch the Army's film", href: "https://youtu.be/5BzBqmBrQLs", external: true },
    { label: "Apple orchards in Anantnag", href: "https://youtube.com/shorts/hRYx48g3J_M", external: true },
    { label: "Read the coverage", href: "#news", external: false },
  ],
};

export const lesson = {
  eyebrow: "How one lesson travels",
  title: "From a 73-year-old trainer in Pune to a hut in Bhamragad, in five days.",
  lead: "In Bhamragad, Gadchiroli, women spend their periods in a kurmaghar, a small hut outside the village with no facilities and often no light. With Samajbandh, which teaches these women to make cloth pads, we passed one skill from hand to hand until it reached them.",
  steps: [
    { when: "6 Oct 2023 · morning", text: "Madhav Dhande, 73, teaches Sayali to assemble the Bhaskar lantern at Hadapsar, Pune." },
    { when: "6 Oct 2023 · afternoon", text: "The same day, Sayali teaches Prathamesh at Samajbandh in Ghorpadi, Pune." },
    { when: "10 Oct 2023 · morning", text: "Prathamesh trains tribal volunteers as trainers, near a kurmaghar in Bhamragad." },
    { when: "10 Oct 2023 · night", text: "A lantern the women built themselves lights the inside of a kurmaghar for the first time." },
  ],
  plan: "The plan that followed: 100 lanterns, assembled by the women, for 100 kurmaghars, caring for at least 500 women.",
  links: [
    { label: "Watch the short film", href: "https://youtube.com/shorts/2JJZxNq1H5M" },
    { label: "Our vision and mission", href: "https://youtu.be/L8D4f26RvzU" },
  ],
};

export const news = {
  eyebrow: "News and media",
  title: "In the news",
  lead: "What newspapers, TV channels and others have said about the work. Each item opens in a new tab.",
  categories: [
    { id: "all", label: "All" },
    { id: "jk", label: "Jammu and Kashmir" },
    { id: "features", label: "Features" },
    { id: "awards", label: "Awards" },
  ],
  media: { title: "Press enquiries", text: "Photos, interviews and field visits. Write to us and we will send what you need." },
};

export const why = {
  eyebrow: "Why an IRDO lantern",
  title: "Built to be fixed, not thrown away",
  lead: "A lantern that lasts, that local people can repair, and that keeps paying back to the community that uses it.",
  items: [
    { title: "One lantern, many jobs", text: "Study, cooking, home light, farm work, street stalls and night travel, all with the same lantern." },
    { title: "Made in India", text: "Designed in Pune and assembled by local hands, including tribal and visually impaired people." },
    { title: "Easy to repair", text: "Simple parts that anyone can learn to open, fix and maintain, so the lantern keeps working for years." },
    { title: "A skill that earns", text: "After training, local people can assemble, sell and repair home lights, street lights and basic solar products." },
    { title: "More for less", text: "A 3 W panel, a 2200 mAh lithium-ion battery, warranty and service, for less than comparable lamps on the market." },
    { title: "Your purchase does good", text: "Every lantern you buy supports a small startup and a small NGO bringing light to dark places." },
  ],
};
