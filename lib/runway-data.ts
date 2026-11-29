export interface ProductVariant {
  id: number;
  a: boolean;
  o: string[];
}

export interface ProductDef {
  id: string;
  name: string;
  vendorLine: string;
  type: string;
  price: number;
  priceFormatted: string;
  image: string;
  panelWidth: number;
  panelHeight: number;
  sheetWidth: number;
  sheetHeight: number;
  optionLegend: string;
  sizes: string[];
  variants: ProductVariant[];
  url: string;
}

export interface LookPieceRef {
  productId: string;
  pinX: number;
  pinY: number;
  tag?: string;
}

export interface LookDef {
  index: number;
  num: string;
  key: string;
  name: string;
  description: string;
  image640: string;
  image1080: string;
  piecesLabel: string;
  pieces: LookPieceRef[];
}

const ASSET_BASE = 'https://reel-ref-try-the-look.vercel.app/assets';

export const PRODUCTS: Record<string, ProductDef> = {
  'tatum-5-orbit-copy': {
    id: 'tatum-5-orbit-copy',
    name: 'Air Jordan 12 Retro',
    vendorLine: 'Nikey | Password: 1',
    type: 'From the original lookbook',
    price: 149.0,
    priceFormatted: '$149.00',
    image: `${ASSET_BASE}/source-tatum-5-orbit-copy.webp`,
    panelWidth: 400,
    panelHeight: 400,
    sheetWidth: 160,
    sheetHeight: 160,
    optionLegend: 'Shoe size',
    sizes: ['40', '41', '42', '43', '44', '45', '46'],
    variants: [
      { id: 57015167025457, a: true, o: ['40'] },
      { id: 57015167058225, a: true, o: ['41'] },
      { id: 57015167090993, a: true, o: ['42'] },
      { id: 57015167123761, a: true, o: ['43'] },
      { id: 57015167156529, a: true, o: ['44'] },
      { id: 57015167189297, a: true, o: ['45'] },
      { id: 57015167222065, a: true, o: ['46'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy',
  },
  tshirt: {
    id: 'tshirt',
    name: 'Tshirt',
    vendorLine: 'Nike',
    type: 'From the original lookbook',
    price: 199.0,
    priceFormatted: '$199.00',
    image: `${ASSET_BASE}/source-tshirt.webp`,
    panelWidth: 400,
    panelHeight: 563,
    sheetWidth: 160,
    sheetHeight: 225,
    optionLegend: 'Size',
    sizes: ['S', 'L', 'M', 'XL'],
    variants: [
      { id: 56835911582001, a: true, o: ['S'] },
      { id: 56835911614769, a: true, o: ['L'] },
      { id: 56835911647537, a: true, o: ['M'] },
      { id: 56835911680305, a: true, o: ['XL'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
  },
  sweatshirt: {
    id: 'sweatshirt',
    name: 'Sweatshirt',
    vendorLine: 'Nike',
    type: 'From the original lookbook',
    price: 199.0,
    priceFormatted: '$199.00',
    image: `${ASSET_BASE}/source-sweatshirt.webp`,
    panelWidth: 400,
    panelHeight: 581,
    sheetWidth: 160,
    sheetHeight: 232,
    optionLegend: 'Size',
    sizes: ['S', 'L', 'M', 'XL'],
    variants: [
      { id: 56835806396721, a: true, o: ['S'] },
      { id: 56835806429489, a: true, o: ['L'] },
      { id: 56835806462257, a: true, o: ['M'] },
      { id: 56835806495025, a: true, o: ['XL'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt',
  },
  'tatum-5-orbit': {
    id: 'tatum-5-orbit',
    name: 'Tatum 5 Orbit',
    vendorLine: 'Nikey | Password: 1',
    type: 'From the original lookbook',
    price: 149.0,
    priceFormatted: '$149.00',
    image: `${ASSET_BASE}/source-tatum-5-orbit.webp`,
    panelWidth: 400,
    panelHeight: 400,
    sheetWidth: 160,
    sheetHeight: 160,
    optionLegend: 'Shoe size',
    sizes: ['40', '41', '42', '43', '44', '45', '46'],
    variants: [
      { id: 57015166730545, a: true, o: ['40'] },
      { id: 57015166763313, a: true, o: ['41'] },
      { id: 57015166796081, a: true, o: ['42'] },
      { id: 57015166828849, a: true, o: ['43'] },
      { id: 57015166861617, a: true, o: ['44'] },
      { id: 57015166894385, a: true, o: ['45'] },
      { id: 57015166927153, a: true, o: ['46'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit',
  },
  'hoodie-black': {
    id: 'hoodie-black',
    name: 'Hoodie Black',
    vendorLine: 'Nike',
    type: 'From the original lookbook',
    price: 199.0,
    priceFormatted: '$199.00',
    image: `${ASSET_BASE}/source-hoodie-black.webp`,
    panelWidth: 400,
    panelHeight: 536,
    sheetWidth: 160,
    sheetHeight: 214,
    optionLegend: 'Size',
    sizes: ['S', 'L', 'M', 'XL'],
    variants: [
      { id: 56836251681073, a: true, o: ['S'] },
      { id: 56836251713841, a: true, o: ['L'] },
      { id: 56836251746609, a: true, o: ['M'] },
      { id: 56836251779377, a: true, o: ['XL'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black',
  },
  'sweatshirt-plus': {
    id: 'sweatshirt-plus',
    name: 'Sweatshirt Plus',
    vendorLine: 'Nike',
    type: 'From the original lookbook',
    price: 199.0,
    priceFormatted: '$199.00',
    image: `${ASSET_BASE}/source-sweatshirt-plus.webp`,
    panelWidth: 400,
    panelHeight: 610,
    sheetWidth: 160,
    sheetHeight: 244,
    optionLegend: 'Size',
    sizes: ['S', 'L', 'M', 'XL'],
    variants: [
      { id: 56836143743281, a: true, o: ['S'] },
      { id: 56836143776049, a: true, o: ['L'] },
      { id: 56836143808817, a: true, o: ['M'] },
      { id: 56836143841585, a: true, o: ['XL'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt-plus',
  },
  hoodie: {
    id: 'hoodie',
    name: 'Hoodie',
    vendorLine: 'Nike',
    type: 'From the original lookbook',
    price: 199.0,
    priceFormatted: '$199.00',
    image: `${ASSET_BASE}/source-hoodie.webp`,
    panelWidth: 400,
    panelHeight: 555,
    sheetWidth: 160,
    sheetHeight: 222,
    optionLegend: 'Size',
    sizes: ['S', 'L', 'M', 'XL'],
    variants: [
      { id: 56836002185521, a: true, o: ['S'] },
      { id: 56836002218289, a: true, o: ['L'] },
      { id: 56836002251057, a: true, o: ['M'] },
      { id: 56836002283825, a: true, o: ['XL'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/hoodie',
  },
  'air-jordan-12-retro-copy': {
    id: 'air-jordan-12-retro-copy',
    name: 'Luka 5',
    vendorLine: 'Nikey | Password: 1',
    type: 'From the original lookbook',
    price: 149.0,
    priceFormatted: '$149.00',
    image: `${ASSET_BASE}/source-air-jordan-12-retro-copy.webp`,
    panelWidth: 400,
    panelHeight: 400,
    sheetWidth: 160,
    sheetHeight: 160,
    optionLegend: 'Shoe size',
    sizes: ['40', '41', '42', '43', '44', '45', '46'],
    variants: [
      { id: 57015176364337, a: true, o: ['40'] },
      { id: 57015176397105, a: true, o: ['41'] },
      { id: 57015176429873, a: true, o: ['42'] },
      { id: 57015176462641, a: true, o: ['43'] },
      { id: 57015176495409, a: true, o: ['44'] },
      { id: 57015176528177, a: true, o: ['45'] },
      { id: 57015176560945, a: true, o: ['46'] },
    ],
    url: 'https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy',
  },
};

export const LOOKS: LookDef[] = [
  {
    index: 0,
    num: '01',
    key: 'bndthK',
    name: 'The City Edit',
    description: 'A charcoal knit and easy denim.',
    image640: `${ASSET_BASE}/model-1-640.webp`,
    image1080: `${ASSET_BASE}/original-look-1.webp`,
    piecesLabel: '3 pieces',
    pieces: [
      { productId: 'tatum-5-orbit-copy', pinX: 47, pinY: 27 },
      { productId: 'tshirt', pinX: 48, pinY: 58 },
      { productId: 'sweatshirt', pinX: 45, pinY: 96 },
    ],
  },
  {
    index: 1,
    num: '02',
    key: 'XckgG6',
    name: 'Gallery Opening',
    description: 'A clean white tee and relaxed denim.',
    image640: `${ASSET_BASE}/model-5-640.webp`,
    image1080: `${ASSET_BASE}/original-look-5.webp`,
    piecesLabel: '3 pieces',
    pieces: [
      { productId: 'tatum-5-orbit', pinX: 50, pinY: 28 },
      { productId: 'hoodie-black', pinX: 48, pinY: 58, tag: 'New' },
      { productId: 'tshirt', pinX: 45, pinY: 88 },
    ],
  },
  {
    index: 2,
    num: '03',
    key: 'rLfAhC',
    name: 'Gallery Opening',
    description: 'Olive knitwear. A grounded palette.',
    image640: `${ASSET_BASE}/model-4-640.webp`,
    image1080: `${ASSET_BASE}/original-look-4.webp`,
    piecesLabel: '3 pieces',
    pieces: [
      { productId: 'sweatshirt-plus', pinX: 50, pinY: 28 },
      { productId: 'tatum-5-orbit', pinX: 48, pinY: 58, tag: 'New' },
      { productId: 'tshirt', pinX: 45, pinY: 88 },
    ],
  },
  {
    index: 3,
    num: '04',
    key: 'FKg67q',
    name: 'Studio Day',
    description: 'Black, white and laid-back denim.',
    image640: `${ASSET_BASE}/model-6-640.webp`,
    image1080: `${ASSET_BASE}/original-look-6.webp`,
    piecesLabel: '3 pieces',
    pieces: [
      { productId: 'hoodie-black', pinX: 50, pinY: 28 },
      { productId: 'tatum-5-orbit-copy', pinX: 48, pinY: 58 },
      { productId: 'tshirt', pinX: 45, pinY: 88 },
    ],
  },
  {
    index: 4,
    num: '05',
    key: '8KREEE',
    name: 'Studio Day',
    description: 'Burgundy layers. A tailored perspective.',
    image640: `${ASSET_BASE}/model-3-640.webp`,
    image1080: `${ASSET_BASE}/original-look-3.webp`,
    piecesLabel: '3 pieces',
    pieces: [
      { productId: 'sweatshirt', pinX: 50, pinY: 28 },
      { productId: 'tatum-5-orbit', pinX: 48, pinY: 58 },
      { productId: 'tshirt', pinX: 45, pinY: 88 },
    ],
  },
  {
    index: 5,
    num: '06',
    key: 'N3bfm9',
    name: 'Studio Day',
    description: 'A grey crew and your favourite denim.',
    image640: `${ASSET_BASE}/model-2-640.webp`,
    image1080: `${ASSET_BASE}/original-look-2.webp`,
    piecesLabel: '3 pieces',
    pieces: [
      { productId: 'hoodie', pinX: 50, pinY: 28 },
      { productId: 'air-jordan-12-retro-copy', pinX: 48, pinY: 58 },
      { productId: 'tshirt', pinX: 45, pinY: 88 },
    ],
  },
];

export const PRODUCT_ORDER = [
  'tatum-5-orbit-copy',
  'tshirt',
  'sweatshirt',
  'tatum-5-orbit',
  'hoodie-black',
  'sweatshirt-plus',
  'hoodie',
  'air-jordan-12-retro-copy',
];
