export interface ReticleCallout {
  id: string;
  code: string;
  title: string;
  spec: string;
  x: string;
  y: string;
  variant: 'tl' | 'tr' | 'bl' | 'br';
}

export interface ColorwayOption {
  id: 'crimson' | 'cobalt';
  name: string;
  code: string;
  lensSpec: string;
  vlt: string;
  swatch: string;
  price: number;
  thumbs: string[];
  modelShot: string;
}

export interface KitOption {
  id: 'single' | 'pro';
  label: string;
  sub: string;
  delta: number;
}

export interface FitOption {
  id: 'm' | 'l';
  label: string;
  widthMm: string;
  bridgeNote: string;
}

export interface SpecRow {
  id: string;
  family: string;
  model: string;
  bridge: string;
  temple: string;
  lens: string;
  fit: string;
}

export interface CatalogSku {
  id: string;
  code: string;
  name: string;
  family: 'all' | 'goggle' | 'dualclip' | 'sun' | 'optical';
  categoryLabel: string;
  caliber: string;
  price: number;
  productImg: string;
  modelImg: string;
  alt: string;
}

export interface CartItem {
  id: string;
  code: string;
  title: string;
  variantLabel: string;
  price: number;
  qty: number;
  img: string;
}

export interface DirectionItem {
  id: string;
  index: string;
  vert: string;
  title: string;
  sub: string;
  filterKey: CatalogSku['family'];
  cta: string;
  img: string;
}

export const HERO_FRAME_COUNT = 75;
export const HERO_FRAME_PATH = (idx: number) =>
  `assets/hero-frames/f_${String(Math.min(HERO_FRAME_COUNT - 1, Math.max(0, idx))).padStart(3, '0')}.webp`;

export const CHAPTERS = [
  { id: 'top', num: '01', name: 'Exploded Hero' },
  { id: 'optics', num: '02', name: 'Prizm Architecture' },
  { id: 'collections', num: '03', name: 'Three Directions' },
  { id: 'configure', num: '04', name: 'SPSB01 Configurator' },
  { id: 'archive', num: '05', name: 'Eyewear Archive' },
] as const;

export const RETICLES: ReticleCallout[] = [
  {
    id: 'lens',
    code: '01 / OPTICS',
    title: 'Prizm\u2122 Torch Iridium Lens',
    spec: 'Dual-toric injected polycarbonate \u00b7 17% VLT',
    x: '23%',
    y: '71%',
    variant: 'br',
  },
  {
    id: 'chassis',
    code: '02 / CHASSIS',
    title: 'Aerodynamic Matte Chassis & Micro-Fasteners',
    spec: 'Dual-injected O Matter\u2122 frame \u00b7 6-point lock',
    x: '46%',
    y: '36%',
    variant: 'tl',
  },
  {
    id: 'foam',
    code: '03 / SEAL',
    title: 'Triple-Layer Acoustic/Thermal Face Foam',
    spec: 'Open-cell polar fleece contour \u00b7 zero fog channel',
    x: '58%',
    y: '27%',
    variant: 'tr',
  },
  {
    id: 'strap',
    code: '04 / STRAP',
    title: 'Linea Rossa Jacquard Elastic Strap',
    spec: '50 mm woven silicone-grip band \u00b7 Prada emblem',
    x: '78%',
    y: '63%',
    variant: 'bl',
  },
];

export const MEGA_NAV = [
  {
    key: 'collections',
    label: 'Collections',
    storyImg: 'assets/products/spsb01-model-front.avif',
    storyCaption: 'AW26 Linea Rossa \u2014 Alpine Prizm\u2122 Series',
    links: [
      { num: '01', label: 'SPSB01 Alpine Shield', note: 'Flagship snow & high-glare optics', href: '#configure' },
      { num: '02', label: 'Dual-Clip 51\u25a120 Architecture', note: 'Magnetic titanium sun-clip system', href: '#archive' },
      { num: '03', label: 'Sun & Optical Editions', note: 'Acetate & wire editorial silhouettes', href: '#archive' },
    ],
    promo: {
      tag: 'FLAGSHIP DROP',
      title: 'SPSB01 Prizm\u2122 Torch Kit',
      sub: 'Includes secondary Amber Snow visor & ballistic pouch.',
      img: 'assets/products/spsb01-dual-lenses.jpg',
      href: '#configure',
    },
    footNote: 'Engineered in Milan \u00b7 Certified EN 174 Alpine Protection',
  },
  {
    key: 'engineering',
    label: 'Engineering',
    storyImg: 'assets/products/spsb01-exploded-keyframe.jpg',
    storyCaption: 'Teardown Mode \u2014 4-Layer Optical Stack',
    links: [
      { num: '01', label: 'Exploded Assembly', note: 'Scroll-scrubbed CAD sequence', href: '#top' },
      { num: '02', label: 'Dual-Lens Contrast Spec', note: '17% Torch / 42% Amber overcast', href: '#optics' },
      { num: '03', label: 'Caliber & Fit Matrix', note: 'Millimeter bridge & chassis telemetry', href: '#specs' },
    ],
    promo: {
      tag: 'OPTICAL LAB',
      title: '0148 g Ultra-Light Stack',
      sub: 'Balanced pressure across triple-density acoustic foam.',
      img: 'assets/products/spsb01-macro-visor.jpg',
      href: '#optics',
    },
    footNote: 'Anti-fog F3 coating \u00b7 100% UVA/UVB/UVC filtering',
  },
] as const;

export const STATEMENT_TEXT =
  'Engineered for whiteout glare and rapid altitude drops, the SPSB01 stacks injected toric Prizm optics onto a featherweight 0148g chassis with tool-free visor exchange.';

export const BENTO_CARDS = [
  {
    id: 'dual-visor',
    tag: 'DUAL-VISOR SYSTEM',
    title: 'Torch Iridium & Amber Low-Light',
    body: 'Switch between high-altitude bright sun reflection (17% VLT) and overcast flat-light contrast boost (42% VLT) in seconds.',
    img: 'assets/products/spsb01-dual-lenses.jpg',
    alt: 'Prada Linea Rossa SPSB01 paired with amber secondary low-light lens',
  },
  {
    id: 'crimson-coating',
    tag: 'IRIDIUM MACRO',
    title: 'Multi-Layer Crimson Mirror',
    body: 'Laser-etched PRADA crest over hydrophobic Torch coating sheds sleet and peripheral glare without chromatic distortion.',
    img: 'assets/products/spsb01-macro-visor.jpg',
    alt: 'Macro view of Prada Linea Rossa Crimson Torch lens edge',
  },
  {
    id: 'amber-detail',
    tag: 'LASER-ETCHED BEVEL',
    title: 'High-Contrast Amber Visor Edge',
    body: 'CNC-finished 42% VLT overcast lens stamped with vertical PRADA signature along the structural bridge channel.',
    img: 'assets/products/spsb01-nylon-case.avif',
    alt: 'Close-up of Prada engraved amber snow goggle lens bridge detail',
  },
] as const;

export const DIRECTIONS: DirectionItem[] = [
  {
    id: 'dir-alpine',
    index: '01 / FLAGSHIP',
    vert: 'ALPINE',
    title: 'Linea Rossa SPSB01',
    sub: 'Toric Prizm\u2122 snow shield, jacquard strap, triple-layer thermal seal.',
    filterKey: 'goggle',
    cta: 'Configure SPSB01',
    img: 'assets/products/spsb01-model-front.avif',
  },
  {
    id: 'dir-dualclip',
    index: '02 / MODULAR',
    vert: 'DUAL-CLIP',
    title: '51\u25a120 Titanium Clip',
    sub: 'Precision 1.4 mm rose-amber polarized clip locking onto optical wire.',
    filterKey: 'dualclip',
    cta: 'Inspect Dual-Clip',
    img: 'assets/products/dualclip-model.jpg',
  },
  {
    id: 'dir-editorial',
    index: '03 / STUDIO',
    vert: 'EDITORIAL',
    title: 'Sun & Optical Archive',
    sub: 'Architectural Prada acetate ovals, rectangular silhouettes, and optical frames.',
    filterKey: 'sun',
    cta: 'Browse Sun & Optical',
    img: 'assets/products/oval-model.avif',
  },
];

export const COLORWAYS: ColorwayOption[] = [
  {
    id: 'crimson',
    name: 'Matte Black / Prizm\u2122 Crimson Torch',
    code: 'SPSB01_E1AB_F05S0',
    lensSpec: 'Prizm\u2122 Torch Iridium \u00b7 17% VLT',
    vlt: '17% VLT \u00b7 Cat. 3',
    swatch: 'linear-gradient(135deg, #b8121b 0%, #ef5a28 100%)',
    price: 540,
    thumbs: [
      'assets/products/spsb01-crimson-front.jpg',
      'assets/products/spsb01-crimson-3q.avif',
      'assets/products/spsb01-crimson-side.avif',
      'assets/products/spsb01-dual-lenses.jpg',
      'assets/products/spsb01-model-side.avif',
    ],
    modelShot: 'assets/products/spsb01-model-front.avif',
  },
  {
    id: 'cobalt',
    name: 'Matte Black / Prizm\u2122 Cobalt Ice',
    code: 'SPSB01_E1AB_F08C0',
    lensSpec: 'Prizm\u2122 Sapphire Iridium \u00b7 13% VLT',
    vlt: '13% VLT \u00b7 Cat. 3',
    swatch: 'linear-gradient(135deg, #0b4db3 0%, #3bb3eb 100%)',
    price: 540,
    thumbs: [
      'assets/products/spsb01-cobalt-front.avif',
      'assets/products/spsb01-cobalt-3q.avif',
      'assets/products/spsb01-cobalt-side.avif',
      'assets/products/spsb01-dual-lenses.jpg',
      'assets/products/spsb01-model-front.avif',
    ],
    modelShot: 'assets/products/spsb01-model-front.avif',
  },
];

export const KITS: KitOption[] = [
  {
    id: 'single',
    label: 'Single Visor Edition',
    sub: 'Primary Prizm\u2122 lens + microfiber sleeve',
    delta: 0,
  },
  {
    id: 'pro',
    label: 'Pro Alpine Kit (+ Amber Lens & Case)',
    sub: 'Includes secondary 42% VLT visor & rigid nylon shell',
    delta: 110,
  },
];

export const FITS: FitOption[] = [
  {
    id: 'm',
    label: 'Regular M (138 mm)',
    widthMm: '138 mm',
    bridgeNote: 'Standard European contour bridge',
  },
  {
    id: 'l',
    label: 'Wide L (146 mm)',
    widthMm: '146 mm',
    bridgeNote: 'Helmet-compatible outrigger flex',
  },
];

export const SPEC_ROWS: SpecRow[] = [
  {
    id: 'spsb01-crimson-m',
    family: 'Linea Rossa Snow',
    model: 'SPSB01 / Crimson Torch (M)',
    bridge: '24 mm contoured',
    temple: '50 mm strap',
    lens: '138 mm toric',
    fit: '17% VLT \u00b7 Cat. 3',
  },
  {
    id: 'spsb01-crimson-l',
    family: 'Linea Rossa Snow',
    model: 'SPSB01 / Crimson Torch (L)',
    bridge: '26 mm low-bridge',
    temple: '50 mm strap',
    lens: '146 mm toric',
    fit: '17% VLT \u00b7 Helmet Fit',
  },
  {
    id: 'spsb01-cobalt-m',
    family: 'Linea Rossa Snow',
    model: 'SPSB01 / Cobalt Ice (M)',
    bridge: '24 mm contoured',
    temple: '50 mm strap',
    lens: '138 mm toric',
    fit: '13% VLT \u00b7 Glacier',
  },
  {
    id: 'spsb01-cobalt-l',
    family: 'Linea Rossa Snow',
    model: 'SPSB01 / Cobalt Ice (L)',
    bridge: '26 mm low-bridge',
    temple: '50 mm strap',
    lens: '146 mm toric',
    fit: '13% VLT \u00b7 Helmet Fit',
  },
  {
    id: 'dualclip-51',
    family: 'Modular Titanium',
    model: 'PR A56S / Dual-Clip 51\u25a120',
    bridge: '20 mm titanium',
    temple: '145 mm',
    lens: '51 mm',
    fit: 'Clip-On \u00b7 18 g',
  },
];

export const CATALOG_SKUS: CatalogSku[] = [
  {
    id: 'sku-spsb01-crimson',
    code: 'SPSB01 / TORCH',
    name: 'Linea Rossa Alpine Goggles — Crimson',
    family: 'goggle',
    categoryLabel: 'Snow Shield',
    caliber: '138\u2013146 mm · 17% VLT',
    price: 540,
    productImg: 'assets/products/spsb01-crimson-front.jpg',
    modelImg: 'assets/products/spsb01-model-front.avif',
    alt: 'Prada Linea Rossa SPSB01 ski goggles in Matte Black Crimson Torch',
  },
  {
    id: 'sku-spsb01-cobalt',
    code: 'SPSB01 / COBALT',
    name: 'Linea Rossa Alpine Goggles — Sapphire',
    family: 'goggle',
    categoryLabel: 'Snow Shield',
    caliber: '138\u2013146 mm · 13% VLT',
    price: 540,
    productImg: 'assets/products/spsb01-cobalt-front.avif',
    modelImg: 'assets/products/spsb01-model-side.avif',
    alt: 'Prada Linea Rossa SPSB01 ski goggles in Matte Black Cobalt Ice',
  },
  {
    id: 'sku-dualclip-amber',
    code: 'PR A56S / CLIP',
    name: 'Dual-Clip Rose-Amber Titanium Edition',
    family: 'dualclip',
    categoryLabel: 'Dual-Clip',
    caliber: '51\u25a120\u2013145 mm · Magnetic Clip',
    price: 490,
    productImg: 'assets/products/dualclip-front.jpg',
    modelImg: 'assets/products/dualclip-model.jpg',
    alt: 'Prada PR A56S rose-amber Dual-Clip sunglasses',
  },
  {
    id: 'sku-oval-violet',
    code: 'PR 19WS / OVAL',
    name: 'Symbole Low Oval — Amethyst Acetate',
    family: 'sun',
    categoryLabel: 'Sun Editorial',
    caliber: '52\u25a119\u2013140 mm · Organic Poly',
    price: 420,
    productImg: 'assets/products/oval-violet.avif',
    modelImg: 'assets/products/oval-model.avif',
    alt: 'Prada low oval amethyst sunglasses',
  },
  {
    id: 'sku-rect-smoke',
    code: 'PR 14YS / RECT',
    name: 'Runway Rectangular — Slate Smoke',
    family: 'sun',
    categoryLabel: 'Sun Editorial',
    caliber: '53\u25a118\u2013145 mm · Slate Tint',
    price: 395,
    productImg: 'assets/products/rectsun-front.avif',
    modelImg: 'assets/products/rectsun-model.avif',
    alt: 'Prada sleek rectangular slate smoke sunglasses',
  },
  {
    id: 'sku-optical-wire',
    code: 'PR A02V / OPTIC',
    name: 'Architectural Optical Frame — Carbon Black',
    family: 'optical',
    categoryLabel: 'Optical',
    caliber: '52\u25a117\u2013145 mm · Blue-Filter Ready',
    price: 360,
    productImg: 'assets/products/optical-front.avif',
    modelImg: 'assets/products/optical-model.avif',
    alt: 'Prada matte black optical eyeglasses',
  },
];

export const FREE_SHIP_THRESHOLD = 600;
