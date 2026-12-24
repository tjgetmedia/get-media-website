// ─────────────────────────────────────────────────────────────
//  GET Media Productions: all site content lives in this file.
//  Edit text, add projects, or swap videos here. No component
//  code needs to change.
//
//  VIDEOS: use the ID from the share link.
//    YouTube  https://youtu.be/rsrkAN43WSU           → { youtube: 'rsrkAN43WSU' }
//    Vimeo    https://vimeo.com/123456789            → { vimeo: '123456789' }
//    Vimeo (unlisted) https://vimeo.com/123456789/ab12cd34ef → { vimeo: '123456789', hash: 'ab12cd34ef' }
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'GET Media Productions',
  email: 'hello@getmediaproductions.com',
  location: 'Kent, Ohio',
  region: 'Northeast Ohio',

  // Paste a Formspree endpoint (free at formspree.io) so the contact form
  // lands in your inbox. While empty, the form opens the visitor's email app.
  formEndpoint: '',
  bookingUrl: '', // optional Calendly link → adds a "Book a call" button

  socials: {
    instagram: 'https://www.instagram.com/getmediaprod/',
    facebook: 'https://www.facebook.com/profile.php?id=61575066645369',
    linkedin: 'https://www.linkedin.com/company/get-media-productions-llc/',
  },
}

export const home = {
  headline: ['Your story,', 'told like it', 'matters.'],
  // The big video on Home and Video. When you cut a real showreel, change the ID,
  // the title, and the heading ('The reel').
  feature: { heading: 'Featured film', title: 'DuraSilk hype video', video: { youtube: 'rsrkAN43WSU' } },
  workTitle: 'How we work',
  intro:
    "We're a full-service video and photo crew based in Kent, Ohio. We plan every shoot around where the work has to perform, then the same people you met on the first call show up, film it, and edit it.",
  // Keep these true: they are the first numbers a client sees.
  stats: [
    ['5', 'person crew'],
    ['2–4', 'week delivery'],
    ['11', 'film festival selections'],
  ],
  // Rotating hero photos. `work` links the caption to a project page.
  // `pos` is the focal point, so the subject stays in frame on phones.
  slides: [
    { photo: 'eq-042', name: 'Equilibrium Pilates', work: 'equilibrium-pilates', pos: '50% 40%' },
    { photo: 'derby-05', name: 'Soap Box Derby', work: 'soap-box-derby', pos: '55% 30%' },
    { photo: 'durasilk-2faced', name: 'DuraSilk', work: 'durasilk', pos: '36% 40%' },
    { photo: 'freezefest-060', name: 'Freezefest Volleyball', work: 'greater-cleveland-sports-commission', pos: '48% 30%' },
    { photo: 'images/work/errol-kennedy.jpg', name: 'Errol & Kennedy', work: 'errol-kennedy', pos: '55% 40%' },
  ],
}

// Portfolio categories → each gets its own page at #/portfolio/<slug>
export const categories = [
  {
    slug: 'businesses',
    name: 'Businesses',
    title: 'Businesses & Events',
    sub: 'Brand content and event coverage for businesses that mean it.',
    intro:
      "We partner with businesses and brands to produce content that actually performs, whether that's a brand video that lives on your homepage, event coverage that recaps a moment worth sharing, or testimonial content that does the selling for you.",
  },
  {
    slug: 'weddings',
    name: 'Weddings & Engagements',
    title: 'Weddings & Engagements',
    sub: 'Capturing the moments that matter most.',
    intro:
      'Every wedding is a film waiting to be made. We approach each one with the same cinematic eye we bring to every production, because the moments between the moments are the ones worth keeping.',
  },
]

// ─── Projects ────────────────────────────────────────────────
// Order here = order on the Work page. The first six with featured: true
// fill "Recent work" on the home page. Each project gets a page at #/work/<slug>.
//
//   cover    photo name from photos.js, or a path like 'images/work/x.jpg'
//   pos      focal point of the cover when it's cropped to a tall card
//   note     one line on the card
//   parts    one block per film: video, details, story
//   gallery  photos (they also appear on the Photo page)
export const projects = [
  {
    slug: 'durasilk',
    name: 'DuraSilk',
    category: 'businesses',
    featured: true,
    cover: 'durasilk-2faced',
    pos: '34% 50%',
    note: 'Launch films and ad creative',
    services: ['Brand Video', 'Product Launch', 'Ad Creative'],
    tagline: 'Luxury performance salon wear for professional stylists. Kent, Ohio.',
    client:
      "DuraSilk Ltd is an Ohio-based brand specializing in high-quality salon wear: capes, aprons, robes, and professional tools designed for salon stylists. Founded in 2007, they've built a reputation for durability, style, and innovation in the professional haircare industry. They came to GET Media needing cinematic product launch content and ad creative that matched the premium feel of their brand.",
    parts: [
      {
        title: '2Faced Collection Launch',
        video: { youtube: 'OZO_m19AOmc', poster: 'durasilk-2faced' },
        details: [
          ['Deliverables', '1 hero launch video, 10 short-form ad videos'],
          ['Platforms', 'Instagram, website, Facebook Ads'],
          ['Shoot days', '2 days'],
          ['Cameras', 'Sony A7IV, Canon C70'],
        ],
        story:
          'We worked directly with the DuraSilk team to concept and produce launch content for their 2Faced Collection, a new product line for professional salon stylists. Every deliverable was built with its placement in mind: scroll-stopping for social, conversion-focused for ads.',
      },
      {
        title: 'Moulin Rouge Launch',
        video: { vimeo: '1209338189' },
        details: [
          ['Deliverables', '1 hero website video, short-form Facebook ad videos'],
          ['Platforms', 'Website, Facebook Ads'],
          ['Shoot days', '1 day'],
          ['Cameras', 'Canon C70'],
        ],
        story:
          "A hero video built to anchor DuraSilk's website, alongside short-form ad creative for Facebook, all shot in a single day. It communicates the collection's aesthetic and sends traffic directly to the product pages.",
      },
    ],
  },
  {
    slug: 'greater-cleveland-sports-commission',
    name: 'Freezefest Volleyball',
    category: 'businesses',
    featured: true,
    cover: 'freezefest-014',
    pos: '50% 30%',
    note: 'Greater Cleveland Sports Commission',
    services: ['Event Coverage', 'Photography'],
    tagline: 'Event recap for the Greater Cleveland Sports Commission. Cleveland, Ohio.',
    client:
      'The Greater Cleveland Sports Commission attracts, creates, and manages sporting events that support the local economy and community. They came to GET Media needing event coverage of Freezefest Volleyball, their annual winter volleyball tournament.',
    parts: [
      {
        title: 'Freezefest recap',
        video: { vimeo: '1207207307', poster: 'freezefest-026' },
        details: [
          ['Deliverables', '1 recap video, photos'],
          ['Platforms', 'Instagram'],
          ['Shoot days', '1 day'],
          ['Cameras', 'Sony FX3'],
        ],
        story: 'We travelled to Cleveland to film and photograph the tournament, then cut a highlight reel and a photo set around its best moments.',
      },
    ],
    gallery: ['freezefest-014', 'freezefest-026', 'freezefest-060', 'freezefest-091', 'freezefest-065', 'freezefest-023'],
  },
  {
    slug: 'equilibrium-pilates',
    name: 'Equilibrium Pilates',
    category: 'businesses',
    featured: true,
    cover: 'eq-042',
    pos: '50% 50%',
    note: 'Event film, photo, and social content',
    services: ['Event Video', 'Photography', 'Social Content'],
    tagline: 'A Pilates studio hosting a special on-location session.',
    client: '',
    parts: [{ title: 'Event recap', video: { vimeo: '1207935982', poster: 'eq-006' }, details: [], story: '' }],
    gallery: ['eq-006', 'eq-015', 'eq-023', 'eq-042', 'eq-052', 'eq-058', 'eq-117', 'eq-099'],
  },
  {
    slug: 'soap-box-derby',
    name: 'Soap Box Derby',
    category: 'businesses',
    featured: true,
    cover: 'derby-05',
    pos: '54% 50%',
    note: 'Event photography in Akron',
    services: ['Event Coverage', 'Photography', 'Documentary'],
    tagline: 'Race day coverage. Akron, Ohio.',
    client:
      'What started in 1933 with a group of boys racing homemade cars in Dayton has grown into a tradition celebrated across nine decades. Soap Box Derby came to GET Media needing event photography and a documentary capturing the spirit and history of the competition.',
    gallery: ['derby-11', 'derby-24', 'derby-28', 'derby-49', 'derby-71', 'derby-50', 'derby-05', 'derby-07', 'derby-08', 'derby-10'],
  },
  {
    slug: 'new-berlin-brewing',
    name: 'New Berlin Brewing',
    category: 'businesses',
    featured: true,
    cover: 'newberlin-hat',
    pos: '50% 50%',
    note: 'Founders interviews',
    services: ['Brand Video', 'Event Coverage'],
    tagline: 'Brewed for the community that built it. North Canton, Ohio.',
    client:
      "New Berlin Brewing Co. is a North Canton brewery and restaurant serving craft beer and modern German fare, with a name that pays homage to the town's original identity. They came to GET Media needing authentic client testimonials and event coverage of their annual Oktoberfest.",
    parts: [
      {
        title: 'Founders interviews',
        video: { vimeo: '1207096459', poster: 'newberlin-3' },
        details: [
          ['Deliverables', '1 hero video'],
          ['Platforms', 'Instagram, website'],
          ['Shoot days', '1 day'],
          ['Cameras', 'Sony FX3, Sony A7IV'],
        ],
        story: 'In one day we produced a hero video highlighting their Founders Program, built for Instagram and the New Berlin website to draw people into the brewery.',
      },
    ],
    stills: ['newberlin-1', 'newberlin-2', 'newberlin-3', 'newberlin-4', 'newberlin-5'],
  },
  {
    slug: 'madison-jamie',
    name: 'Madison & Jamie',
    category: 'weddings',
    featured: true,
    cover: 'madison-jamie',
    pos: '50% 50%',
    note: 'Wedding film',
    services: ['Wedding Film'],
    parts: [{ title: 'Madison & Jamie', video: { youtube: 'Ipj4WwDYfuM', poster: 'madison-jamie' }, details: [], story: '' }],
  },
  {
    slug: 'brittney-keith',
    name: 'Brittney & Keith',
    category: 'weddings',
    cover: 'brittney-keith',
    pos: '50% 50%',
    note: 'Wedding film',
    services: ['Wedding Film'],
    parts: [{ title: 'Brittney & Keith', video: { youtube: 'rQ5X43dbN1M', poster: 'brittney-keith' }, details: [], story: '' }],
  },
  {
    slug: 'errol-kennedy',
    name: 'Errol & Kennedy',
    category: 'weddings',
    cover: 'images/work/errol-kennedy.jpg',
    pos: '58% 50%',
    note: 'Engagement photography',
    services: ['Engagement Photography'],
    gallery: ['images/work/errol-kennedy.jpg'],
  },
  {
    slug: 'jenna-james',
    name: 'Jenna & James',
    category: 'weddings',
    cover: 'images/work/jenna-james.jpg',
    pos: '55% 50%',
    note: 'Engagement photography',
    services: ['Engagement Photography'],
    gallery: ['images/work/jenna-james.jpg'],
  },
]

// Original films. Add a video ({ youtube } or { vimeo }) and the title becomes playable.
export const films = [
  { name: 'Wingman Down', kind: 'Nature documentary', award: 'Best Documentary Short, F3 Queen City Film Festival 2026', video: {} },
  { name: 'Message Failed', kind: 'Romantic comedy short', video: {} },
  { name: 'Rosewood', kind: 'Horror short', video: {} },
  { name: 'Bodie', kind: 'Comedy short', video: {} },
]

export const team = [
  { name: 'Gracie Ford', role: 'Videographer, editor, photographer', photo: 'team-gracie' },
  { name: 'Emma Haupt', role: 'Editor, videographer', photo: 'team-emma', pos: '45% 40%' },
  { name: 'TJ Laryea', role: 'Photographer, videographer', photo: 'team-tj', pos: '45% 50%' },
  { name: 'Derek Galperin', role: 'Head of photography', photo: 'team-derek' },
  { name: 'Sarah Faour', role: 'Social media director', photo: 'team-sarah' },
]

export const clients = [
  { name: 'DuraSilk', logo: 'images/clients/durasilk.png' },
  { name: 'Equilibrium Pilates', logo: 'images/clients/eq-pilates.png' },
  { name: 'New Berlin Brewing Company', logo: 'images/clients/new-berlin.png' },
  { name: 'Raptor Hallow Sanctuary', logo: 'images/clients/raptor-hallow.png', light: true },
  { name: 'Greater Cleveland Sports Commission' },
  { name: 'Petit Auto Wash' },
  { name: 'Soap Box Derby' },
]

export const services = [
  { name: 'Brand Video', copy: 'Story-driven commercial content built for your website, socials, and pitch. We handle concept, shoot, and edit.' },
  { name: 'Commercial & Ad Content', copy: 'Product and brand content for ads, campaigns, and social, built around where it needs to perform.' },
  { name: 'Event Coverage', copy: 'Full-day or half-day event videography and photography. Recap reels, highlights, and stills, all in one shoot.' },
  { name: 'Testimonial Video', copy: 'Structured client testimonials that build trust and convert. Shot and edited to feel real, not corporate.' },
  { name: 'Wedding Films', copy: 'Cinematic wedding and engagement films that capture what the day actually felt like, not just what it looked like.' },
  { name: 'Aerial & Drone', copy: 'Drone footage for properties, venues, events, and job sites. The establishing shot that makes everything else look bigger.' },
]

export const retainer = {
  title: 'Monthly Content Program',
  copy:
    "For businesses that need to post every week. One planned shoot day turns into a month of polished video: a hero edit, short cutdowns, and vertical clips, delivered on a calendar so you're never scrambling for content.",
}

export const process = [
  { title: 'Discovery Call', copy: 'We talk goals, audience, and where the content will live.' },
  { title: 'Creative Plan', copy: 'Concept, script, shot list, and schedule, locked before a camera rolls.' },
  { title: 'Production', copy: 'Cinema cameras, lighting, audio, and drone. Efficient and painless for your team.' },
  { title: 'Delivery', copy: 'Edited, color-graded, and cut for every platform. Most projects land in 2–4 weeks.' },
]

export const reasons = [
  { title: "You Work With Us, Not a Crew You've Never Met", copy: "When you hire GET Media, you get us. We don't outsource shoots or hand your project to someone you've never met. From call to final delivery, we're your team." },
  { title: 'Cinema-Grade Production. Regional Pricing.', copy: 'High-end video and photo production (professional gear, cinematic techniques, polished editing) without the inflated rates of big-city agencies.' },
  { title: 'Video and Photo. One Team.', copy: 'Instead of hiring a video crew and a separate photographer, you get both from us in one cohesive shoot. Same vision, same style, better consistency.' },
  { title: "We Think About What It's For.", copy: "Every project starts with a conversation about goals. We don't just make something that looks good; we make content that does what you need it to do." },
]

export const faqs = [
  { q: 'What services does GET Media offer?', a: 'We produce brand videos, commercial content, event coverage, testimonial videos, wedding and engagement films, and documentary-style content for businesses and individuals.' },
  { q: 'Where are you based and where do you work?', a: "We're based in Kent, Ohio and regularly work throughout Northeast Ohio: Akron, Cleveland, and surrounding areas. We also travel for the right project." },
  { q: 'Do you offer custom packages?', a: "Every project is scoped individually. We don't do one-size-fits-all pricing because not every project has the same needs." },
  { q: "What's your turnaround time?", a: "Most commercial and brand projects are delivered within 2–4 weeks depending on scope. We'll set clear timelines before we start." },
  { q: 'Do you work with small businesses?', a: "Absolutely. Some of our best work has been with local businesses who just needed someone to finally show the world what they're doing." },
  { q: 'Can you help with creative direction?', a: 'Yes. If you come to us with just a goal and no idea how to get there, we can help. We handle scripting, shot planning, and concept development as part of the process.' },
]

export const projectTypes = ['Brand Video', 'Commercial / Ads', 'Monthly Content', 'Event Coverage', 'Wedding / Engagement', 'Something else']
export const budgets = ['Under $1,000', '$1,000 – $2,500', '$2,500 – $5,000', '$5,000+', 'Not sure yet']
