import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'p01',
    title: 'The Quiet House',
    slug: 'the-quiet-house',
    category: 'Residential',
    location: 'Vasant Vihar, Delhi',
    area: '4,200 sq.ft.',
    year: 2024,
    featured: true,
    client: 'A family of four',
    summary:
      'A serene four-bedroom home built on a palette of lime plaster, oak, and soft light.',
    description:
      'The Quiet House was conceived as a retreat from the noise of the city — a calm, light-filled home where a young family could slow down. We stripped back the original ornate finishes in favour of honest materials: lime-washed walls, wide-plank oak floors, and unlacquered brass. Every room was planned around natural light, with sightlines that carry the eye through to greenery beyond.',
    goals: [
      'A calm, clutter-free family home',
      'Generous, concealed storage throughout',
      'A neutral palette that ages gracefully',
      'Distinct zones for togetherness and retreat',
    ],
    challenge:
      'The existing apartment was dark and chopped into small, disconnected rooms with heavy 2000s finishes. Light barely reached the core of the plan, and storage was an afterthought scattered across mismatched units.',
    solution:
      'We opened the public spaces into a single flowing volume, relocated the kitchen to capture the southern light, and wrapped the home in a continuous language of full-height oak joinery that hides storage in plain sight. A restrained, warm-neutral palette lets the changing daylight become the home’s true ornament.',
    materials: [
      'Lime plaster walls',
      'European oak flooring',
      'Unlacquered brass fittings',
      'Honed Kota stone',
      'Handwoven jute & wool rugs',
      'Linen upholstery',
    ],
    coverImage: 'photo-1618221195710-dd6b41faaea6',
    galleryImages: [
      { src: 'photo-1618221195710-dd6b41faaea6', alt: 'Light-filled living room with oak joinery', caption: 'Living room — morning light' },
      { src: 'photo-1616486338812-3dadae4b4ace', alt: 'Open-plan living and dining', caption: 'Open-plan living & dining' },
      { src: 'photo-1616594039964-ae9021a400a0', alt: 'Calm neutral primary bedroom', caption: 'Primary bedroom' },
      { src: 'photo-1631679706909-1844bbd07221', alt: 'Minimal kitchen in oak and stone', caption: 'Kitchen in oak & Kota' },
      { src: 'photo-1600566753086-00f18fb6b3ea', alt: 'Reading nook with linen seating', caption: 'Reading nook' },
    ],
    beforeAfter: [
      { before: 'photo-1503174971373-b1f69850bded', after: 'photo-1618221195710-dd6b41faaea6', label: 'Living room' },
    ],
    testimonial: {
      quote:
        'Aditi understood our home before we could even describe it. It feels warm, calm, and entirely ours.',
      author: 'Rhea & Karan Malhotra',
      relation: 'Homeowners',
    },
  },
  {
    id: 'p02',
    title: 'Aravalli Villa',
    slug: 'aravalli-villa',
    category: 'Luxury Villas',
    location: 'Jaipur, Rajasthan',
    area: '8,600 sq.ft.',
    year: 2023,
    featured: true,
    client: 'The Agarwal family',
    summary:
      'A contemporary villa that frames the Aravalli hills through stone, jaali, and shade.',
    description:
      'Set against the Aravalli foothills, this villa marries contemporary lines with the material soul of Rajasthan. We used local sandstone, carved jaali screens, and deep verandahs to create a home that is luxurious yet rooted in place — cool in summer, warm in winter, and luminous year-round.',
    goals: [
      'A modern villa rooted in Rajasthani craft',
      'Seamless indoor–outdoor living',
      'Passive cooling against the desert heat',
      'Grand yet intimate entertaining spaces',
    ],
    challenge:
      'The brief called for grandeur without ostentation, and modern comfort in a harsh desert climate — all while honouring regional craft traditions that risked feeling pastiche if handled poorly.',
    solution:
      'We anchored the design in locally quarried Dholpur sandstone and commissioned artisan jaali screens that filter the harsh light into patterned shade. Deep verandahs, a central courtyard, and cross-ventilation passively cool the home, while a restrained interior palette lets the craftsmanship and the landscape take centre stage.',
    materials: [
      'Dholpur sandstone',
      'Hand-carved marble jaali',
      'Teak doors & windows',
      'Terrazzo flooring',
      'Brass & cane detailing',
      'Block-printed textiles',
    ],
    coverImage: 'photo-1600210492486-724fe5c67fb0',
    galleryImages: [
      { src: 'photo-1600210492486-724fe5c67fb0', alt: 'Grand villa living space', caption: 'Double-height living hall' },
      { src: 'photo-1600585154340-be6161a56a0c', alt: 'Villa bedroom with stone walls', caption: 'Primary suite' },
      { src: 'photo-1600607687939-ce8a6c25118c', alt: 'Courtyard with jaali screens', caption: 'Central courtyard' },
      { src: 'photo-1567767292278-a4f21aa2d36e', alt: 'Dining hall with chandelier', caption: 'Formal dining' },
      { src: 'photo-1615875605825-5eb9bb5d52ac', alt: 'Verandah seating overlooking hills', caption: 'Shaded verandah' },
    ],
    testimonial: {
      quote:
        'Transparent budgets, weekly updates, and a finish quality we hadn’t seen before. Truly turnkey.',
      author: 'Meera Agarwal',
      relation: 'Homeowner',
    },
  },
  {
    id: 'p03',
    title: 'Northbridge HQ',
    slug: 'northbridge-hq',
    category: 'Office Spaces',
    location: 'Cyber City, Gurgaon',
    area: '11,000 sq.ft.',
    year: 2024,
    featured: true,
    client: 'Northbridge Capital',
    summary:
      'A boutique investment firm’s headquarters balancing gravitas with warmth.',
    description:
      'Northbridge wanted a headquarters that signalled trust and permanence to clients while feeling genuinely good to work in. We composed a material palette of fluted oak, warm stone, and deep green to create a workplace with the calm authority of a private members’ club.',
    goals: [
      'Project trust, permanence, and discretion',
      'Balance focus work with collaboration',
      'A premium client-facing experience',
      'Acoustic comfort across open and closed zones',
    ],
    challenge:
      'A standard glass-and-carpet fit-out would have felt generic for a firm built on relationships and longevity. The floor plate was also deep, leaving the core starved of daylight.',
    solution:
      'We pulled enclosed offices to the core and kept workstations along the glazed perimeter so daylight reaches everyone. Fluted oak, bronze mesh, and a layered lighting scheme give the space the warmth of a residence, while careful acoustic detailing keeps it productive.',
    materials: [
      'Fluted oak panelling',
      'Verde green marble',
      'Bronze mesh partitions',
      'Wool broadloom & felt acoustics',
      'Leather & boucle upholstery',
      'Architectural linear lighting',
    ],
    coverImage: 'photo-1497366754035-f200968a6e72',
    galleryImages: [
      { src: 'photo-1497366754035-f200968a6e72', alt: 'Warm modern office reception', caption: 'Reception & lounge' },
      { src: 'photo-1497366811353-6870744d04b2', alt: 'Collaborative meeting area', caption: 'Boardroom' },
      { src: 'photo-1604014237800-1c9102c219da', alt: 'Open workstations by the window', caption: 'Open workspace' },
      { src: 'photo-1524758631624-e2822e304c36', alt: 'Breakout lounge with greenery', caption: 'Client lounge' },
      { src: 'photo-1567016432779-094069958ea5', alt: 'Private cabin with oak panelling', caption: 'Partner’s cabin' },
    ],
    testimonial: {
      quote:
        'The studio transformed our office into a space our team is genuinely proud of. It simply feels good to walk in.',
      author: 'Vikram Sethi',
      relation: 'Founder, Northbridge Capital',
    },
  },
  {
    id: 'p04',
    title: 'Sea Breeze Duplex',
    slug: 'sea-breeze-duplex',
    category: 'Apartments',
    location: 'Worli, Mumbai',
    area: '3,400 sq.ft.',
    year: 2023,
    featured: true,
    client: 'Harsh & Tanvi Gupta',
    summary:
      'A breezy sea-facing duplex layered in ivory, cane, and pale teak.',
    description:
      'High above the Mumbai coastline, this duplex was designed to feel like a permanent holiday. A coastal-modern palette of ivory, cane, and bleached teak keeps the interiors light and airy, while a sculptural staircase ties the two levels into one elegant whole.',
    goals: [
      'Maximise the sea views from every level',
      'A relaxed, resort-like atmosphere',
      'A sculptural connection between floors',
      'Durable finishes for the coastal climate',
    ],
    challenge:
      'The two floors felt disconnected, and the existing dark finishes fought against the spectacular light and sea views the apartment was built to enjoy.',
    solution:
      'We replaced the boxed-in staircase with a sculptural open stair that draws light between levels, and lifted the entire palette to ivory and pale teak so the sea becomes the hero. Cane, rattan, and washable performance fabrics keep the home relaxed and resilient against salt air.',
    materials: [
      'Bleached teak',
      'Natural cane & rattan',
      'Ivory micro-cement',
      'Performance linen blends',
      'Travertine accents',
      'Antique brass hardware',
    ],
    coverImage: 'photo-1600585152220-90363fe7e115',
    galleryImages: [
      { src: 'photo-1600585152220-90363fe7e115', alt: 'Bright coastal living room', caption: 'Sea-facing living' },
      { src: 'photo-1616137466211-f939a420be84', alt: 'Sculptural staircase', caption: 'Sculptural stair' },
      { src: 'photo-1505691938895-1758d7feb511', alt: 'Airy bedroom with sea view', caption: 'Upper-level bedroom' },
      { src: 'photo-1556228453-efd6c1ff04f6', alt: 'Cane dining setting', caption: 'Dining in cane & teak' },
      { src: 'photo-1565183997392-2f6f122e5912', alt: 'Balcony lounge', caption: 'Balcony lounge' },
    ],
    testimonial: {
      quote:
        'From the first mood board to the final styling, the experience was seamless and genuinely enjoyable.',
      author: 'Harsh & Tanvi Gupta',
      relation: 'Homeowners',
    },
  },
  {
    id: 'p05',
    title: 'Atelier Saanjh',
    slug: 'atelier-saanjh',
    category: 'Commercial',
    location: 'Hauz Khas, Delhi',
    area: '2,200 sq.ft.',
    year: 2024,
    featured: true,
    client: 'Saanjh — slow fashion label',
    summary:
      'A flagship store and studio for a slow-fashion label, in plaster and reclaimed wood.',
    description:
      'For the slow-fashion label Saanjh, we created a flagship that feels more like an artist’s atelier than a shop. Rough lime plaster, reclaimed wood, and soft, diffused lighting put the focus squarely on the handcrafted garments, inviting customers to slow down and linger.',
    goals: [
      'A retail space that feels like a studio',
      'Flexible display for evolving collections',
      'A material story aligned with slow fashion',
      'An inviting, unhurried customer journey',
    ],
    challenge:
      'The brand needed a space that felt artisanal and unhurried — the opposite of bright, fast retail — while still functioning as an efficient, flexible shop floor.',
    solution:
      'We left walls in raw lime plaster and built modular display systems from reclaimed wood that can be reconfigured each season. A warm, low-lux lighting scheme and a central styling table turn shopping into an experience, slowing the customer’s pace to match the brand.',
    materials: [
      'Raw lime plaster',
      'Reclaimed sal wood',
      'Hand-finished iron rails',
      'Terracotta flooring',
      'Khadi cotton drapery',
      'Warm diffused lighting',
    ],
    coverImage: 'photo-1567016432779-094069958ea5',
    galleryImages: [
      { src: 'photo-1567016432779-094069958ea5', alt: 'Artisanal retail interior', caption: 'Shop floor' },
      { src: 'photo-1604709177225-055f99402ea3', alt: 'Reclaimed wood display', caption: 'Modular displays' },
      { src: 'photo-1540574163026-643ea20ade25', alt: 'Styling table in plaster room', caption: 'Central styling table' },
      { src: 'photo-1556909212-d5b604d0c90d', alt: 'Fitting area with drapery', caption: 'Fitting nook' },
      { src: 'photo-1522708323590-d24dbb6b0267', alt: 'Window display', caption: 'Street-facing window' },
    ],
  },
  {
    id: 'p06',
    title: 'Banyan Court',
    slug: 'banyan-court',
    category: 'Luxury Villas',
    location: 'Alibaug, Maharashtra',
    area: '6,800 sq.ft.',
    year: 2022,
    featured: true,
    client: 'A weekend retreat for two families',
    summary:
      'A tropical-modern weekend villa organised around a 90-year-old banyan tree.',
    description:
      'Banyan Court is a weekend retreat designed around an ancient banyan tree that anchors the site. The architecture steps back to give the tree room to breathe, and the interiors borrow its mood — earthy, shaded, and deeply restful — through IPS floors, lime walls, and locally crafted furniture.',
    goals: [
      'Preserve and celebrate the heritage banyan',
      'An off-grid-friendly weekend retreat',
      'Indoor–outdoor living for two families',
      'Low-maintenance, climate-honest materials',
    ],
    challenge:
      'Building around a protected 90-year-old tree constrained the footprint, and the coastal Alibaug climate demanded finishes that could withstand heavy monsoon humidity with minimal upkeep.',
    solution:
      'We wrapped the home in an L-shaped plan that embraces the banyan, with deep overhangs and louvred screens managing the monsoon. Robust IPS flooring, lime-plaster walls, and solid local hardwood furniture shrug off the humidity, while a shaded courtyard keeps the tree at the heart of daily life.',
    materials: [
      'IPS (oxide) flooring',
      'Lime plaster walls',
      'Local hardwood furniture',
      'Athangudi tile accents',
      'Cane & jute textiles',
      'Louvred teak screens',
    ],
    coverImage: 'photo-1583847268964-b28dc8f51f92',
    galleryImages: [
      { src: 'photo-1583847268964-b28dc8f51f92', alt: 'Tropical modern living space', caption: 'Open living pavilion' },
      { src: 'photo-1586023492125-27b2c045efd7', alt: 'Earthy bedroom with courtyard view', caption: 'Garden bedroom' },
      { src: 'photo-1502672260266-1c1ef2d93688', alt: 'Courtyard with banyan tree', caption: 'Banyan courtyard' },
      { src: 'photo-1493809842364-78817add7ffb', alt: 'Veranda lounge seating', caption: 'Monsoon verandah' },
      { src: 'photo-1616627561839-074385245ff6', alt: 'Earthy dining space', caption: 'Family dining' },
    ],
  },
  {
    id: 'p07',
    title: 'The Glass Office',
    slug: 'the-glass-office',
    category: 'Office Spaces',
    location: 'BKC, Mumbai',
    area: '7,500 sq.ft.',
    year: 2023,
    featured: false,
    client: 'A growing tech company',
    summary:
      'A bright, agile tech workplace built for fast growth and easy reconfiguration.',
    description:
      'For a fast-scaling tech company, we designed a workplace that could flex as the team doubled. Demountable partitions, height-adjustable desks, and a generous town-hall stair create an agile, energetic environment grounded by warm wood and plants to keep it human.',
    goals: [
      'A workplace that scales with the team',
      'Spaces for focus, collaboration, and events',
      'An energetic yet warm atmosphere',
      'Fast, low-waste reconfiguration',
    ],
    challenge:
      'The company expected to double headcount within two years, so a fixed, bespoke fit-out risked becoming obsolete almost immediately.',
    solution:
      'We built the workplace on a kit-of-parts: demountable glass partitions, modular furniture, and a flexible power-floor that lets the layout change in a weekend. A central town-hall stair doubles as event seating, while warm oak and abundant planting soften the tech-forward shell.',
    materials: [
      'Demountable glass partitions',
      'Oak veneer millwork',
      'Acoustic felt baffles',
      'Polished concrete floors',
      'Modular soft seating',
      'Live planting',
    ],
    coverImage: 'photo-1604014237800-1c9102c219da',
    galleryImages: [
      { src: 'photo-1604014237800-1c9102c219da', alt: 'Bright open-plan tech office', caption: 'Open workspace' },
      { src: 'photo-1497366216548-37526070297c', alt: 'Glass meeting rooms', caption: 'Glass meeting pods' },
      { src: 'photo-1524758631624-e2822e304c36', alt: 'Town hall stair seating', caption: 'Town-hall stair' },
      { src: 'photo-1505691938895-1758d7feb511', alt: 'Breakout cafe area', caption: 'Café & breakout' },
      { src: 'photo-1497366811353-6870744d04b2', alt: 'Focus booths', caption: 'Focus booths' },
    ],
  },
  {
    id: 'p08',
    title: 'Marigold Apartment',
    slug: 'marigold-apartment',
    category: 'Apartments',
    location: 'Koregaon Park, Pune',
    area: '1,950 sq.ft.',
    year: 2024,
    featured: false,
    client: 'A young couple',
    summary:
      'A compact apartment made to feel generous through clever planning and warm colour.',
    description:
      'This compact three-bedroom apartment proves that small can feel generous. Through careful space planning, multifunctional joinery, and a confident palette of marigold, terracotta, and walnut, we created a vibrant, characterful home that lives much larger than its footprint.',
    goals: [
      'Make a compact flat feel spacious',
      'Build in flexibility and storage',
      'Inject warmth, colour, and personality',
      'A work-from-home corner that disappears',
    ],
    challenge:
      'At under 2,000 sq.ft. with three bedrooms, every square foot mattered — and the couple wanted both a home office and space to entertain, with no room to spare.',
    solution:
      'We merged the dining and living zones, tucked a fold-away home office into a walnut joinery wall, and used a single continuous flooring to visually stretch the space. A warm marigold-and-terracotta palette gives the small home a big, joyful personality.',
    materials: [
      'Walnut veneer joinery',
      'Microtopping floors',
      'Marigold & terracotta paint',
      'Rattan cabinet fronts',
      'Brass inlay detailing',
      'Printed cotton textiles',
    ],
    coverImage: 'photo-1556228453-efd6c1ff04f6',
    galleryImages: [
      { src: 'photo-1556228453-efd6c1ff04f6', alt: 'Warm compact living room', caption: 'Living & dining' },
      { src: 'photo-1631679706909-1844bbd07221', alt: 'Efficient galley kitchen', caption: 'Galley kitchen' },
      { src: 'photo-1505693416388-ac5ce068fe85', alt: 'Cosy bedroom in warm tones', caption: 'Primary bedroom' },
      { src: 'photo-1540574163026-643ea20ade25', alt: 'Hidden home office', caption: 'Fold-away office' },
      { src: 'photo-1567016432779-094069958ea5', alt: 'Reading corner', caption: 'Reading corner' },
    ],
  },
  {
    id: 'p09',
    title: 'Heritage Revival',
    slug: 'heritage-revival',
    category: 'Residential',
    location: 'Udaipur, Rajasthan',
    area: '5,100 sq.ft.',
    year: 2022,
    featured: false,
    client: 'Colonel R. S. Rathore (Retd.)',
    summary:
      'A sensitive renovation of a 1970s haveli-style home, honouring its bones.',
    description:
      'This renovation revived a 1970s haveli-style residence that had aged poorly, restoring its grand proportions while quietly introducing modern comfort. We preserved original stone arches and jharokhas, repaired traditional flooring, and layered in contemporary services with a light touch.',
    goals: [
      'Restore the home’s original character',
      'Introduce modern comfort discreetly',
      'Repair rather than replace where possible',
      'Respect a meaningful family legacy',
    ],
    challenge:
      'Decades of ad-hoc additions had buried the home’s beautiful bones under dropped ceilings and dated finishes, while services like wiring and plumbing were failing.',
    solution:
      'We carefully removed later additions to reveal original stone arches and carved jharokhas, restored the traditional flooring, and threaded modern electrical, plumbing, and cooling discreetly behind repaired surfaces. New interventions are clearly contemporary yet deferential, letting the heritage fabric lead.',
    materials: [
      'Restored stone arches',
      'Reclaimed Jaisalmer stone',
      'Lime-based plasters',
      'Carved teak jharokhas',
      'Handmade tiles',
      'Brass & copper fixtures',
    ],
    coverImage: 'photo-1600121848594-d8644e57abab',
    galleryImages: [
      { src: 'photo-1600121848594-d8644e57abab', alt: 'Restored heritage living room', caption: 'Restored baithak' },
      { src: 'photo-1600210492493-0946911123ea', alt: 'Heritage bedroom with arches', caption: 'Arched bedroom' },
      { src: 'photo-1600489000022-c2086d79f9fa', alt: 'Courtyard with stone detailing', caption: 'Inner courtyard' },
      { src: 'photo-1567767292278-a4f21aa2d36e', alt: 'Formal dining under chandelier', caption: 'Formal dining' },
      { src: 'photo-1583847268964-b28dc8f51f92', alt: 'Verandah with jharokha', caption: 'Jharokha verandah' },
    ],
    beforeAfter: [
      { before: 'photo-1502672260266-1c1ef2d93688', after: 'photo-1600121848594-d8644e57abab', label: 'Main living hall' },
    ],
    testimonial: {
      quote:
        'The respect they showed for our budget and our memories was remarkable.',
      author: 'Colonel R. S. Rathore (Retd.)',
      relation: 'Homeowner',
    },
  },
  {
    id: 'p10',
    title: 'Lumen Penthouse',
    slug: 'lumen-penthouse',
    category: 'Luxury Villas',
    location: 'Golf Course Extension, Gurgaon',
    area: '5,800 sq.ft.',
    year: 2024,
    featured: false,
    client: 'A collector couple',
    summary:
      'A gallery-like penthouse designed around a private art collection.',
    description:
      'For a couple who collect contemporary art, we designed a penthouse that doubles as a private gallery. A disciplined backdrop of pale stone and museum-grade lighting lets the artworks speak, while deep, comfortable furnishings ensure the home never feels precious.',
    goals: [
      'Showcase a growing art collection',
      'Museum-quality lighting and walls',
      'A liveable, comfortable gallery',
      'Flexible hanging for rotating works',
    ],
    challenge:
      'Art-first interiors risk feeling cold and uninhabitable. The couple wanted gallery-grade display without sacrificing the warmth and comfort of a real home.',
    solution:
      'We created continuous, shadow-gap walls with concealed picture rails and tunable museum lighting, then warmed the envelope with travertine, oak, and deep boucle seating. The result is a home where the art is the hero, yet every room invites you to sink in and stay.',
    materials: [
      'Travertine flooring',
      'Microcement gallery walls',
      'Tunable museum lighting',
      'Oak & bronze joinery',
      'Boucle & mohair upholstery',
      'Smoked-glass partitions',
    ],
    coverImage: 'photo-1615875605825-5eb9bb5d52ac',
    galleryImages: [
      { src: 'photo-1615875605825-5eb9bb5d52ac', alt: 'Gallery-like living room', caption: 'Gallery living' },
      { src: 'photo-1600607687939-ce8a6c25118c', alt: 'Art-lined hallway', caption: 'Art corridor' },
      { src: 'photo-1600585154340-be6161a56a0c', alt: 'Serene primary suite', caption: 'Primary suite' },
      { src: 'photo-1567767292278-a4f21aa2d36e', alt: 'Sculptural dining room', caption: 'Dining & sculpture' },
      { src: 'photo-1556909212-d5b604d0c90d', alt: 'Reading lounge with art', caption: 'Collector’s lounge' },
    ],
  },
  {
    id: 'p11',
    title: 'Terracotta Cafe',
    slug: 'terracotta-cafe',
    category: 'Commercial',
    location: 'Bandra, Mumbai',
    area: '1,600 sq.ft.',
    year: 2023,
    featured: false,
    client: 'An all-day neighbourhood café',
    summary:
      'A warm, earthy all-day café designed for lingering from breakfast to dusk.',
    description:
      'Terracotta Café was designed to feel like a warm embrace from morning coffee to evening wine. An earthy palette of terracotta, lime, and timber, paired with layered lighting, creates an atmosphere that shifts gently through the day and invites guests to linger.',
    goals: [
      'A warm, all-day neighbourhood feel',
      'Flexible seating for solo to group dining',
      'An Instagram-worthy yet timeless look',
      'Durable finishes for high footfall',
    ],
    challenge:
      'The café needed to feel intimate at breakfast and lively at dinner, work for laptop-workers and large groups alike, and survive heavy daily wear — all within a compact footprint.',
    solution:
      'We zoned the floor into a sunny window counter, cosy banquettes, and a communal table, each with its own lighting mood. Hard-wearing terracotta, lime plaster, and sealed timber take the daily punishment, while warm pendant lighting and planting make the small space feel generous and alive.',
    materials: [
      'Terracotta tile flooring',
      'Lime-plaster walls',
      'Sealed timber tops',
      'Rattan & metal chairs',
      'Handmade ceramic lighting',
      'Brass counter detailing',
    ],
    coverImage: 'photo-1559925393-8be0ec4767c8',
    galleryImages: [
      { src: 'photo-1559925393-8be0ec4767c8', alt: 'Warm earthy cafe interior', caption: 'Main café floor' },
      { src: 'photo-1554118811-1e0d58224f24', alt: 'Window counter seating', caption: 'Window counter' },
      { src: 'photo-1521017432531-fbd92d768814', alt: 'Cosy banquette seating', caption: 'Banquette corner' },
      { src: 'photo-1567016432779-094069958ea5', alt: 'Communal table', caption: 'Communal table' },
      { src: 'photo-1540574163026-643ea20ade25', alt: 'Coffee bar detail', caption: 'Coffee bar' },
    ],
    testimonial: {
      quote:
        'Kaarkhanaa gave our café a soul. Guests stay for hours — that warmth is by design.',
      author: 'Aniket Deshmukh',
      relation: 'Owner',
    },
  },
  {
    id: 'p12',
    title: 'The Linden Home',
    slug: 'the-linden-home',
    category: 'Residential',
    location: 'Chhatarpur, Delhi',
    area: '6,200 sq.ft.',
    year: 2023,
    featured: false,
    client: 'Dr. Naina Kapoor',
    summary:
      'A timeless farmhouse where classic proportion meets relaxed, natural materials.',
    description:
      'The Linden Home is a farmhouse retreat balancing classic architecture with a relaxed, natural sensibility. Tall French windows, panelled walls, and a soft sage-and-cream palette create rooms that feel both formal and entirely at ease — timeless spaces made for slow weekends and big gatherings alike.',
    goals: [
      'A timeless, never-trendy interior',
      'Formal rooms that still feel relaxed',
      'A strong connection to the garden',
      'Comfortable spaces for entertaining',
    ],
    challenge:
      'The owner wanted classic elegance without stuffiness — a home that could host a formal dinner or a barefoot Sunday with equal grace, and that would still feel right in twenty years.',
    solution:
      'We grounded the home in timeless architecture — panelled walls, tall French windows, and honest oak floors — then dressed it in a soft, restrained palette of sage and cream. Natural linen, antique-finish brass, and garden views keep the formality relaxed and the whole home quietly enduring.',
    materials: [
      'Panelled & moulded walls',
      'Oak herringbone flooring',
      'Sage & cream paintwork',
      'Marble fireplaces',
      'Antique-finish brass',
      'Linen & wool textiles',
    ],
    coverImage: 'photo-1505691938895-1758d7feb511',
    galleryImages: [
      { src: 'photo-1505691938895-1758d7feb511', alt: 'Classic relaxed living room', caption: 'Formal living' },
      { src: 'photo-1616594039964-ae9021a400a0', alt: 'Serene panelled bedroom', caption: 'Primary bedroom' },
      { src: 'photo-1631679706909-1844bbd07221', alt: 'Classic shaker kitchen', caption: 'Shaker kitchen' },
      { src: 'photo-1567767292278-a4f21aa2d36e', alt: 'Garden-facing dining', caption: 'Garden dining' },
      { src: 'photo-1600566753086-00f18fb6b3ea', alt: 'Sunroom reading area', caption: 'Garden sunroom' },
    ],
    testimonial: {
      quote:
        'Aditi has a rare gift for restraint. The result is a home that feels timeless rather than trendy.',
      author: 'Dr. Naina Kapoor',
      relation: 'Homeowner',
    },
  },
]

export const projectCategories = [
  'All',
  'Residential',
  'Commercial',
  'Luxury Villas',
  'Apartments',
  'Office Spaces',
] as const

export type ProjectFilter = (typeof projectCategories)[number]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(limit = 6): Project[] {
  return projects.filter((p) => p.featured).slice(0, limit)
}

export function getRelatedProjects(current: Project, limit = 3): Project[] {
  const sameCategory = projects.filter(
    (p) => p.id !== current.id && p.category === current.category,
  )
  const others = projects.filter(
    (p) => p.id !== current.id && p.category !== current.category,
  )
  return [...sameCategory, ...others].slice(0, limit)
}
