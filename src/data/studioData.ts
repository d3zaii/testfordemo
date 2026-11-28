import {
  MaterialStudy,
  Project,
  ScopeProfile,
  ServiceDiscipline,
  TeamPrincipal,
} from '../types';

export const STUDIO_INFO = {
  name: 'MADA ATELIER',
  addressLine1: 'Building 7, Suite 402',
  addressLine2: 'Dubai Design District (d3), Dubai, UAE',
  email: 'studio@mada-atelier.ae',
  phone: '+971 4 512 8840',
  hours: 'Sunday – Thursday, 09:00 – 18:00 GST',
  coordinates: '25.1869° N, 55.2987° E',
};

export const HERO_IMAGE = {
  url: '/src/assets/images/hero_dubai_villa_1795846760246.jpg',
  alt: 'Cantilevered travertine and board-formed limestone luxury villa on Palm Jumeirah overlooking the Dubai horizon at golden hour',
};

export const STUDIO_IMAGE = {
  url: '/src/assets/images/studio_dubai_atelier_1795846763101.jpg',
  alt: 'Mada Atelier studio interior in Dubai Design District showing travertine, oak, and bronze material samples on an oak table',
};

export const STUDIO_METRICS = [
  { value: '18 Years', label: 'Practising across the UAE & Gulf' },
  { value: '42', label: 'Built residential & cultural commissions' },
  { value: '140,000+', label: 'Square metres delivered to date' },
  { value: 'RIBA / AIA', label: 'Chartered architectural practice' },
];

export const PROJECTS: Project[] = [
  {
    id: 'palm-frond-pavilion',
    title: 'Frond M Waterfront Villa',
    category: 'Residential',
    location: 'Palm Jumeirah, Dubai',
    year: '2026',
    areaSqm: '1,640 sqm',
    scope: 'Architecture & Full Interior Design',
    imageUrl: '/src/assets/images/hero_dubai_villa_1795846760246.jpg',
    imageAlt: 'Cantilevered travertine luxury villa with infinity reflection pool on Palm Jumeirah',
    summary:
      'Cantilevered Roman travertine volumes anchored over a calm seawater horizon, calibrated for passive solar shading.',
    narrative:
      'Set along the outer crescent of Palm Jumeirah, Frond M Waterfront Villa arranges three interlocking limestone and travertine volumes around a sheltered thermal court. Deep 4.2-metre cantilevers shield full-height low-iron glazing from harsh afternoon glare while framing uninterrupted views across the Gulf.',
    materials: ['Honed Roman Travertine', 'Board-Formed Limestone', 'Charcoal Bronze', 'Smoked European Oak'],
    clientQuote: {
      quote:
        'The house feels remarkably cool and quiet even in August. Every transition between limestone terrace and shaded salon feels effortless.',
      attribution: 'Tariq Al-Mansoori, Private Commissioner',
    },
    featured: true,
  },
  {
    id: 'difc-sky-residence',
    title: 'Index Tower Sky Penthouse',
    category: 'Interiors',
    location: 'DIFC, Dubai',
    year: '2025',
    areaSqm: '780 sqm',
    scope: 'Interior Architecture & Custom Joinery',
    imageUrl: '/src/assets/images/project_difc_penthouse_1795846760640.jpg',
    imageAlt: 'Double-height DIFC penthouse living room with travertine hearth and bespoke warm beige seating',
    summary:
      'A double-height sanctuary above the financial district anchored by a monolithic travertine hearth and smoked oak millwork.',
    narrative:
      'Carved from a raw concrete shell high above DIFC, this duplex residence tempers panoramic city light with tactile restraint. A six-metre fluted travertine chimney anchors the main salon, balanced by low-slung Belgian boucle seating, concealed acoustic plaster ceilings, and blackened steel window reveals.',
    materials: ['Vein-Cut Travertine', 'Smoked Oak Millwork', 'Belgian Boucle', 'Blackened Steel'],
    clientQuote: {
      quote:
        'They stripped away every unnecessary ornament and left us with pure light, proportion, and calm above the city.',
      attribution: 'Nadia & Karim Haddad, Homeowners',
    },
    featured: true,
  },
  {
    id: 'alserkal-earth-gallery',
    title: 'Warehouse 44 Cultural Foundation',
    category: 'Cultural',
    location: 'Alserkal Avenue, Dubai',
    year: '2025',
    areaSqm: '2,150 sqm',
    scope: 'Adaptive Reuse & Exhibition Architecture',
    imageUrl: '/src/assets/images/project_alserkal_gallery_1795846761369.jpg',
    imageAlt: 'Minimalist Alserkal Avenue art gallery with rammed earth wall and geometric skylight shadows',
    summary:
      'Industrial warehouse transformed into a serene exhibition hall using compacted desert earth walls and north-facing clerestory light.',
    narrative:
      'Converting a former industrial shed in Al Quoz, Warehouse 44 introduces monumental compacted earth partitions engineered from Ras Al Khaimah quarry aggregates. Precision ceiling louvers diffuse intense desert sunlight into gentle north-facing daylight ideal for large-scale sculpture and monochrome works.',
    materials: ['Compacted Desert Earth', 'Honed Sandstone', 'Trowelled Micro-Cement', 'Anodized Aluminium'],
    featured: true,
  },
  {
    id: 'jumeirah-courtyard-house',
    title: 'Al Wasl Courtyard House',
    category: 'Residential',
    location: 'Jumeirah 2, Dubai',
    year: '2024',
    areaSqm: '1,120 sqm',
    scope: 'Architecture, Interiors & Landscape',
    imageUrl: '/src/assets/images/project_jumeirah_courtyard_1795846762049.jpg',
    imageAlt: 'Sunlit limestone colonnade courtyard house in Jumeirah with mature olive tree and reflection basin',
    summary:
      'An inward-looking sanctuary inspired by traditional Gulf courtyard typologies, cloistered behind limestone arcades.',
    narrative:
      'Surrounded by a quiet residential street in Jumeirah 2, this family residence turns completely inward toward a shaded garden cloister. Carved beige limestone arches moderate breeze and privacy, while sheer unbleached linen and a central water basin create natural evaporative cooling.',
    materials: ['Hand-Dressed Limestone', 'Lime Mineral Plaster', 'Unbleached Belgian Linen', 'Teak Louvers'],
    featured: true,
  },
  {
    id: 'creek-harbour-house',
    title: 'The Harbour Boutique Hotel',
    category: 'Hospitality',
    location: 'Dubai Creek Harbour',
    year: '2026',
    areaSqm: '4,800 sqm',
    scope: 'Interior Architecture & Lighting Direction',
    imageUrl: '/src/assets/images/project_creek_hospitality_1795846762401.jpg',
    imageAlt: 'Luxury boutique hotel lobby at Dubai Creek Harbour with carved travertine desk and charcoal fluted walls',
    summary:
      'Intimate 36-key waterfront hotel pairing charcoal fluted timber partitions with a hand-split travertine arrival monolith.',
    narrative:
      'Designed as an antidote to grand resort lobbies, The Harbour welcomes guests through a compressed charcoal timber gallery that opens onto views of the Dubai Creek skyline. Warm concealed architectural cove lighting grazes textured stone surfaces to create an atmosphere of residential quietude.',
    materials: ['Split-Face Travertine', 'Charred Fluted Ash', 'Honed Basalt Terrazzo', 'Brushed Brass'],
    featured: false,
  },
  {
    id: 'd3-material-atelier',
    title: 'd3 Material Archive & Studio',
    category: 'Interiors',
    location: 'Dubai Design District',
    year: '2024',
    areaSqm: '490 sqm',
    scope: 'Studio Workplace & Material Library',
    imageUrl: '/src/assets/images/studio_dubai_atelier_1795846763101.jpg',
    imageAlt: 'Mada Atelier Dubai studio and architectural material library overlooking Downtown Dubai',
    summary:
      'Our own sunlit architectural studio and client material gallery overlooking Downtown Dubai, built from raw lime wash and solid oak.',
    narrative:
      'Conceived as a working laboratory of light and stone, our Building 7 studio houses over 600 catalogued natural stone slabs, woven textiles, and patinated metals. Clients gather around a six-metre white oak bench to review scale models under natural northern sun.',
    materials: ['Lime Mineral Wash', 'Solid European Oak', 'Cast Architectural Concrete', 'Raw Brass'],
    featured: false,
  },
];

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    number: '01.',
    title: 'Architectural Design & Masterplanning',
    shortDesc:
      'Site-responsive private residences, cultural pavilions, and boutique developments engineered for Gulf light and climate.',
    fullDesc:
      'From initial plot feasibility and Dubai Municipality authority approvals through structural coordination, our architectural team shapes buildings grounded in mass, shadow, and thermal comfort.',
    deliverables: [
      'Site solar & wind orientation studies',
      'Concept design & physical architectural models',
      'Authority submissions (DM, Trakhees, DDA)',
      'Detailed tender & construction documentation',
    ],
  },
  {
    number: '02.',
    title: 'Interior Architecture & Spatial Planning',
    shortDesc:
      'Calm, proportioned interior environments guided by natural stone, acoustic comfort, and seamless indoor-outdoor thresholds.',
    fullDesc:
      'We treat interior spaces as sculpted architecture rather than applied decoration—reconfiguring structural volumes, ceiling geometries, and daylight apertures before selecting a single surface.',
    deliverables: [
      'Spatial reconfiguration & circulation plans',
      'Architectural lighting & cove detailing',
      'Natural stone, plaster & joinery schedules',
      'Acoustic & concealed MEP integration',
    ],
  },
  {
    number: '03.',
    title: 'Bespoke Joinery & FF&E Curation',
    shortDesc:
      'Custom architectural millwork, carved stone basins, and museum-grade European and regional furniture procurement.',
    fullDesc:
      'Every kitchen monolith, wardrobe system, and bronze hardware profile is drawn in-house and fabricated with trusted ateliers in Italy, Spain, and the UAE.',
    deliverables: [
      'Custom kitchen & wardrobe fabrication drawings',
      'Direct quarry block selection & slab bookmatching',
      'Curated furniture, lighting & textile sourcing',
      'Art advisory & sculptural placement',
    ],
  },
  {
    number: '04.',
    title: 'Turnkey Supervision & Handover',
    shortDesc:
      'Dedicated site architects overseeing contractors, mock-ups, and white-glove installation across the Emirates.',
    fullDesc:
      'Design integrity is won on site. Our resident architects conduct weekly inspections, approve full-scale stone and joinery mock-ups, and manage procurement logistics through final handover.',
    deliverables: [
      'Contractor tendering & technical evaluation',
      'Weekly site quality & detail supervision',
      'Factory & workshop mock-up inspections',
      'Snagging, styling & final architectural handover',
    ],
  },
];

export const SCOPE_PROFILES: ScopeProfile[] = [
  {
    id: 'villa',
    label: 'Private Residence / Villa',
    typicalArea: '900 – 2,800 sqm',
    duration: '18 – 26 Months',
    stages: 'RIBA Stages 0 – 7',
    summary:
      'Complete ground-up architecture, interior architecture, landscape courtyard integration, and site supervision for coastal or desert plots.',
    keyDeliverables: [
      'Masterplan & massing model',
      'Passive cooling & shading facade strategy',
      'Full interior & custom millwork package',
      'Pool, pavilion & desert landscape coordination',
    ],
  },
  {
    id: 'penthouse',
    label: 'Sky Penthouse / Apartment',
    typicalArea: '350 – 1,100 sqm',
    duration: '7 – 12 Months',
    stages: 'Concept to White-Glove Handover',
    summary:
      'Comprehensive shell-and-core transformation or high-rise interior re-architecture with bespoke stone, acoustic ceilings, and furniture curation.',
    keyDeliverables: [
      'Developer NOC & structural fit-out drawings',
      'Concealed smart lighting & climate integration',
      'Monolithic stone kitchens & spa bathrooms',
      'Turnkey FF&E procurement & styling',
    ],
  },
  {
    id: 'hospitality',
    label: 'Hospitality & Cultural',
    typicalArea: '1,200 – 6,500 sqm',
    duration: '12 – 22 Months',
    stages: 'Concept, Technical & Brand Alignment',
    summary:
      'Distinctive boutique hotels, private members clubs, galleries, and signature dining rooms designed for longevity and spatial atmosphere.',
    keyDeliverables: [
      'Guest journey & operational flow planning',
      'Custom furniture & lighting prototypes',
      'High-durability natural material specifications',
      'Brand-aligned architectural supervision',
    ],
  },
];

export const TEAM_PRINCIPALS: TeamPrincipal[] = [
  {
    name: 'Layla Al-Qasimi',
    role: 'Founding Partner & Principal Architect',
    credentials: 'RIBA Chartered · M.Arch Architectural Association London',
    tenure: '18 Years Practice',
    bio: 'Leads architectural vision and climate-responsive residential commissions across Palm Jumeirah, Jumeirah Bay, and Saadiyat Island.',
    initials: 'LQ',
  },
  {
    name: 'Henrik Lindqvist',
    role: 'Partner & Director of Interior Architecture',
    credentials: 'MSA · Royal Danish Academy Copenhagen',
    tenure: '15 Years Practice',
    bio: 'Directs spatial proportions, bespoke joinery detailing, and quarry stone curation for penthouses and boutique hospitality spaces.',
    initials: 'HL',
  },
  {
    name: 'Omar Darwish',
    role: 'Partner & Head of Technical Delivery',
    credentials: 'AIA · B.Sc Architecture American University of Sharjah',
    tenure: '14 Years Practice',
    bio: 'Oversees structural engineering coordination, authority approvals across Dubai, and resident site supervision from excavation to handover.',
    initials: 'OD',
  },
];

export const MATERIAL_STUDIES: MaterialStudy[] = [
  {
    name: 'Vein-Cut Roman Travertine',
    origin: 'Tivoli Quarries, Italy',
    finish: 'Unfilled honed matte',
    application: 'Monolithic facades, fireplace hearths & plinths',
    swatchTone: 'bg-[#DDD3C3]',
  },
  {
    name: 'Honed Sinai Limestone',
    origin: 'Eastern Mediterranean',
    finish: 'Bush-hammered & sandblasted',
    application: 'Shaded colonnades, courtyard paving & exterior walls',
    swatchTone: 'bg-[#E9E2D4]',
  },
  {
    name: 'Smoked European Oak',
    origin: 'FSC Certified Timber',
    finish: 'Brushed natural oil',
    application: 'Architectural wall panelling, bespoke wardrobes & doors',
    swatchTone: 'bg-[#5B4E42]',
  },
];

export const PROCESS_STAGES = [
  {
    step: 'Stage 01',
    title: 'Feasibility & Spatial Thesis',
    timing: 'Weeks 1 – 4',
    detail:
      'Site survey, sun-path analysis, brief alignment, and initial massing sketches establishing the project’s architectural direction.',
  },
  {
    step: 'Stage 02',
    title: 'Concept & Material Curation',
    timing: 'Weeks 5 – 12',
    detail:
      'Full spatial planning, 3D daylight studies, physical material boards in our d3 library, and preliminary cost calibration.',
  },
  {
    step: 'Stage 03',
    title: 'Technical & Authority Packages',
    timing: 'Weeks 13 – 24',
    detail:
      'Detailed construction drawings, MEP coordination, custom millwork elevations, and statutory authority approvals.',
  },
  {
    step: 'Stage 04',
    title: 'Site Supervision & Handover',
    timing: 'Construction Phase',
    detail:
      'Contractor tendering, full-scale stone mock-ups, weekly site inspections, bespoke FF&E installation, and final key handover.',
  },
];
