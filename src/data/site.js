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
  // The big video on Home (right under the hero) and at the top of the Video page.
  feature: {
    heading: 'Featured film',
    title: 'Wingman Down',
    note: 'Best Documentary Short, F3 Queen City Film Festival 2026',
    page: 'wingman-down',
    video: { vimeo: '1207254344', poster: 'images/projects/wingman-owl.jpg' },
  },
  // Shown first under "Client work" on the Video page.
  reel: { title: 'GET Media showreel', note: '32-second cut', video: { vimeo: '1207093492' } },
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
    { photo: 'images/projects/clearview-105.jpg', name: 'Clearview Golf Club', work: 'clearview-golf', pos: '63% 30%' },
    { photo: 'images/projects/errol-wedding-1973.jpg', name: 'Errol & Kennedy', work: 'errol-kennedy-wedding', pos: '78% 30%' },
    { photo: 'derby-05', name: 'Soap Box Derby', work: 'soap-box-derby', pos: '55% 30%' },
    { photo: 'durasilk-2faced', name: 'DuraSilk', work: 'durasilk', pos: '36% 40%' },
    { photo: 'images/projects/petit-9.jpg', name: 'Petit Auto Wash', work: 'petit-auto-wash', pos: '48% 40%' },
    { photo: 'eq-042', name: 'Equilibrium Pilates', work: 'equilibrium-pilates', pos: '50% 40%' },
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
  {
    slug: 'films',
    name: 'Films',
    title: 'Films',
    sub: 'Original documentary and narrative work.',
  },
]

// ─── Projects ────────────────────────────────────────────────
// Projects sort themselves newest first by `date`, everywhere on the site.
// The newest six with featured: true fill "Recent work" on the home page.
// Each project gets a page at #/work/<slug>.
//
//   date     when it was shot or released, YYYY-MM-DD (not shown to visitors)
//   cover    photo name from photos.js, or a path like 'images/work/x.jpg'
//   pos      focal point of the cover when it's cropped to a tall card
//   note     one line on the card
//   parts    one block per film: video, details, story
//   gallery  photos (they also appear on the Photo page)
//   photosHeading  optional heading above the photos
//   credits  optional list of [role, name]
export const projects = [
  {
    slug: 'durasilk',
    date: '2026-07-12',
    featured: true,
    name: 'DuraSilk',
    category: 'businesses',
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
        title: 'Brand hype video',
        video: { youtube: 'rsrkAN43WSU' },
        details: [],
        story: '',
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
    slug: 'petit-auto-wash',
    date: '2026-04-23',
    featured: true,
    name: 'Petit Auto Wash',
    category: 'businesses',
    cover: 'images/projects/petit-9.jpg',
    pos: '48% 50%',
    note: 'Commercial photography',
    services: ['Commercial', 'Photography'],
    tagline: 'The XT wash bay, photographed mid-wash.',
    client: '',
    gallery: ['images/projects/petit-9.jpg', 'images/projects/petit-17.jpg', 'images/projects/petit-22.jpg', 'images/projects/petit-30.jpg', 'images/projects/petit-13.jpg', 'images/projects/petit-34.jpg', 'images/projects/petit-1.jpg', 'images/projects/petit-39.jpg'],
  },
  {
    slug: 'greater-cleveland-sports-commission',
    date: '2025-12-07',
    name: 'Freezefest Volleyball',
    category: 'businesses',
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
    date: '2025-07-20',
    name: 'Equilibrium Pilates',
    category: 'businesses',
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
    date: '2026-07-18',
    featured: true,
    name: 'Soap Box Derby',
    category: 'businesses',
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
    date: '2025-09-27',
    name: 'New Berlin Brewing',
    category: 'businesses',
    cover: 'images/projects/oktoberfest-1049.jpg',
    pos: '42% 50%',
    note: 'Founders interviews and Oktoberfest',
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
      {
        title: 'Oktoberfest 2025',
        video: { vimeo: '1207205670', poster: 'images/projects/oktoberfest-1241.jpg' },
        details: [],
        story: '',
      },
    ],
    gallery: ['images/projects/oktoberfest-1049.jpg', 'images/projects/oktoberfest-1021.jpg', 'images/projects/oktoberfest-1138.jpg', 'images/projects/oktoberfest-1087.jpg', 'images/projects/oktoberfest-1241.jpg', 'images/projects/oktoberfest-1203.jpg', 'images/projects/oktoberfest-1172.jpg'],
    photosHeading: 'Oktoberfest photos',
  },
  {
    slug: 'clearview-golf',
    date: '2026-09-11',
    featured: true,
    name: 'Clearview Golf Club',
    category: 'businesses',
    cover: 'images/projects/clearview-177.jpg',
    pos: '50% 50%',
    note: 'Event films and photography',
    services: ['Event Film', 'Event Coverage', 'Photography'],
    tagline: "The Clearview Women's Leadership Academy. East Canton, Ohio.",
    client:
      "World War II veteran William Powell opened Clearview in 1946, and the course still runs a free golf program for women veterans. We covered its Women's Leadership Academy in September 2026, from the first speech to the last putt.",
    parts: [
      { title: 'Event recap', video: { vimeo: '1257721704', poster: 'images/projects/clearview-134.jpg' }, details: [], story: '' },
      { title: 'Sizzle reel', video: { vimeo: '1257721705', poster: 'https://i.vimeocdn.com/video/2241416857-fa116d668d315c1923b579e07af8f110634f08135c88ef633ac50891e6cea805-d_1920x1080' }, details: [], story: '' },
    ],
    gallery: ['images/projects/clearview-105.jpg', 'images/projects/clearview-177.jpg', 'images/projects/clearview-51.jpg', 'images/projects/clearview-187.jpg', 'images/projects/clearview-72.jpg', 'images/projects/clearview-134.jpg', 'images/projects/clearview-83.jpg', 'images/projects/clearview-210.jpg', 'images/projects/clearview-62.jpg', 'images/projects/clearview-156.jpg', 'images/projects/clearview-115.jpg'],
  },
  {
    slug: 'wizards-in-the-woods',
    date: '2025-10-18',
    name: 'Wizards in the Woods',
    category: 'businesses',
    cover: 'images/projects/wizards-15.jpg',
    pos: '62% 50%',
    note: 'Raptor Hallow Sanctuary',
    services: ['Event Coverage', 'Photography'],
    tagline: "Raptor Hallow Sanctuary's October 2025 event, with a hawk, an owl, and one very photogenic macaw.",
    client: '',
    parts: [{ title: 'Event recap', video: { vimeo: '1218064764', poster: 'images/projects/wizards-35.jpg' }, details: [], story: '' }],
    gallery: ['images/projects/wizards-35.jpg', 'images/projects/wizards-15.jpg', 'images/projects/wizards-20.jpg', 'images/projects/wizards-30.jpg', 'images/projects/wizards-45.jpg', 'images/projects/wizards-5.jpg', 'images/projects/wizards-1.jpg'],
  },
  {
    slug: 'madison-jamie',
    date: '2025-04-02',
    name: 'Madison & Jamie',
    category: 'weddings',
    cover: 'madison-jamie',
    pos: '50% 50%',
    note: 'Wedding film',
    services: ['Wedding Film'],
    parts: [{ title: 'Madison & Jamie', video: { youtube: 'Ipj4WwDYfuM', poster: 'madison-jamie' }, details: [], story: '' }],
  },
  {
    slug: 'brittney-keith',
    date: '2025-04-01',
    name: 'Brittney & Keith',
    category: 'weddings',
    cover: 'brittney-keith',
    pos: '50% 50%',
    note: 'Wedding film',
    services: ['Wedding Film'],
    parts: [{ title: 'Brittney & Keith', video: { youtube: 'rQ5X43dbN1M', poster: 'brittney-keith' }, details: [], story: '' }],
  },
  {
    slug: 'delaney-nathan',
    date: '2026-10-02',
    featured: true,
    name: 'Delaney & Nathan',
    category: 'weddings',
    cover: 'https://i.vimeocdn.com/video/2211631476-5ce9c8c7d9cb402f70ed7c71607add97ad4425586990a9e4c592a9bcc9277e4c-d_1920x1080',
    pos: '50% 50%',
    note: 'Wedding film',
    services: ['Wedding Film'],
    parts: [{ title: 'Delaney & Nathan', video: { vimeo: '1242258872', poster: 'https://i.vimeocdn.com/video/2211631476-5ce9c8c7d9cb402f70ed7c71607add97ad4425586990a9e4c592a9bcc9277e4c-d_1920x1080' }, details: [], story: '' }],
  },
  {
    slug: 'errol-kennedy-wedding',
    date: '2026-08-01',
    featured: true,
    name: 'Errol & Kennedy, married',
    category: 'weddings',
    cover: 'images/projects/errol-wedding-2017.jpg',
    pos: '45% 50%',
    note: 'Wedding photography',
    services: ['Wedding Photography'],
    gallery: ['images/projects/errol-wedding-2017.jpg', 'images/projects/errol-wedding-1803.jpg', 'images/projects/errol-wedding-1973.jpg', 'images/projects/errol-wedding-1833.jpg', 'images/projects/errol-wedding-1756.jpg', 'images/projects/errol-wedding-2036.jpg', 'images/projects/errol-wedding-1781.jpg', 'images/projects/errol-wedding-2159.jpg', 'images/projects/errol-wedding-2112.jpg', 'images/projects/errol-wedding-2190.jpg'],
  },
  {
    slug: 'andy-raia',
    date: '2026-02-22',
    name: 'Andy & Raia',
    category: 'weddings',
    cover: 'images/projects/andy-raia-7432.jpg',
    pos: '50% 50%',
    note: 'Engagement and wedding photography',
    services: ['Wedding Photography', 'Engagement Photography'],
    gallery: ['images/projects/andy-raia-7369.jpg', 'images/projects/andy-raia-7432.jpg', 'images/projects/andy-raia-7329.jpg', 'images/projects/andy-raia-7344.jpg', 'images/projects/andy-raia-7306.jpg', 'images/projects/andy-raia-7505.jpg', 'images/projects/andy-raia-7257.jpg', 'images/projects/andy-raia-7499.jpg', 'images/projects/andy-raia-engagement-1.jpg', 'images/projects/andy-raia-engagement-11.jpg', 'images/projects/andy-raia-engagement-17.jpg', 'images/projects/andy-raia-engagement-6.jpg', 'images/projects/andy-raia-engagement-22.jpg', 'images/projects/andy-raia-engagement-33.jpg'],
  },
  {
    slug: 'errol-kennedy',
    date: '2025-10-20',
    name: 'Errol & Kennedy, engaged',
    category: 'weddings',
    cover: 'images/work/errol-kennedy.jpg',
    pos: '58% 50%',
    note: 'Engagement photography',
    services: ['Engagement Photography'],
    gallery: ['images/work/errol-kennedy.jpg'],
  },
  {
    slug: 'jenna-james',
    date: '2025-10-15',
    name: 'Jenna & James',
    category: 'weddings',
    cover: 'images/work/jenna-james.jpg',
    pos: '55% 50%',
    note: 'Engagement photography',
    services: ['Engagement Photography'],
    gallery: ['images/projects/jenna-james-11.jpg', 'images/projects/jenna-james-17.jpg', 'images/projects/jenna-james-1.jpg', 'images/projects/jenna-james-27.jpg', 'images/projects/jenna-james-6.jpg', 'images/projects/jenna-james-38.jpg', 'images/projects/jenna-james-22.jpg', 'images/projects/jenna-james-43.jpg', 'images/projects/jenna-james-33.jpg', 'images/projects/jenna-james-49.jpg'],
  },
  {
    slug: 'wingman-down',
    date: '2026-05-01',
    name: 'Wingman Down',
    category: 'films',
    cover: 'images/projects/wingman-poster.jpg',
    pos: '50% 50%',
    note: 'Nature documentary',
    services: ['Documentary'],
    tagline: 'A documentary short made with Raptor Hallow Sanctuary. Best Documentary Short, F3 Queen City Film Festival 2026.',
    credits: [
      ['Directed and edited by', 'Emma Haupt'],
      ['Produced by', 'Taylor Eyink and Emma Haupt'],
      ['Written by', 'Reilly Hall'],
      ['Cinematography', 'TJ Laryea'],
    ],
    parts: [{ title: 'Wingman Down', video: { vimeo: '1207254344', poster: 'images/projects/wingman-owl.jpg' }, details: [], story: '' }],
    stills: ['images/projects/wingman-poster.jpg', 'images/projects/wingman-1.jpg', 'images/projects/wingman-2.jpg', 'images/projects/wingman-3.jpg', 'images/projects/wingman-4.jpg'],
  },
  {
    slug: 'message-failed',
    date: '2026-06-01',
    name: 'Message Failed',
    category: 'films',
    cover: 'https://i.ytimg.com/vi/3WF_1J8wlzg/maxresdefault.jpg',
    pos: '50% 50%',
    note: 'Romantic comedy short',
    services: ['Short Film'],
    tagline: 'A romantic comedy short starring Dani Shevlin, Alexia Lynn, and Garrett Ford.',
    credits: [
      ['Written, directed, and edited by', 'Gracie Ford'],
      ['Produced by', 'Emma Haupt'],
      ['Cinematography', 'TJ Laryea'],
    ],
    parts: [
      { title: 'Message Failed', video: { youtube: '3WF_1J8wlzg' }, details: [], story: '' },
      { title: 'Trailer', video: { vimeo: '1207254356' }, details: [], story: '' },
    ],
  },
  {
    slug: 'rosewood',
    date: '2025-10-04',
    name: 'Rosewood',
    category: 'films',
    cover: 'https://i.ytimg.com/vi/_K_ZkvD8BUM/maxresdefault.jpg',
    pos: '42% 50%',
    note: 'Horror short',
    services: ['Short Film'],
    tagline: 'A horror short made for the 48 Hour Film Festival.',
    parts: [{ title: 'Rosewood', video: { youtube: '_K_ZkvD8BUM' }, details: [], story: '' }],
  },
].sort((a, b) => b.date.localeCompare(a.date))

// Original films. Add a video ({ youtube } or { vimeo }) and the title becomes playable.
export const films = [
  { name: 'Wingman Down', kind: 'Nature documentary', award: 'Best Documentary Short, F3 Queen City Film Festival 2026', page: 'wingman-down', video: { vimeo: '1207254344' } },
  { name: 'Message Failed', kind: 'Romantic comedy short', page: 'message-failed', video: { youtube: '3WF_1J8wlzg' } },
  { name: 'Rosewood', kind: 'Horror short', page: 'rosewood', video: { youtube: '_K_ZkvD8BUM' } },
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
  { name: 'Greater Cleveland Sports Commission', logo: 'images/clients/gcsc.png' },
  { name: 'Petit Auto Wash', logo: 'images/clients/PetitLogo.png' },
  { name: 'Soap Box Derby' },
  { name: 'Clearview Golf Club' },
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
