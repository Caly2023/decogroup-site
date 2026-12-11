// ============================================
// GLOBAL DATA
// ============================================
const products = [
  // ── MODE (A) ──────────────────────────────
  {
    id: '1',
    name: 'Ceinture en pneu recyclé',
    category: 'mode',
    price: 25000,
    image: 'images/products/1A.webp',
    materials: ['Pneu recyclé'],
    sizes: ['S', 'M', 'L'],
    colors: ['Noir', 'Bleu foncé'],
    tag: 'Upcycled',
  },
  {
    id: '2',
    name: 'Éventail en tissu recyclé',
    category: 'mode',
    price: 10000,
    image: 'images/products/2A.webp',
    materials: ['Chutes de tissus', 'Bois'],
    sizes: ['S', 'M', 'L'],
    colors: ['Noir', 'Bleu', 'Blanc', 'Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '4',
    name: 'Chapeau en jean recyclé',
    category: 'mode',
    price: 30000,
    image: 'images/products/4A.webp',
    materials: ['Chutes de jean'],
    sizes: ['S', 'M', 'L'],
    colors: ['Noir', 'Blanc', 'Bleu foncé'],
    tag: 'Upcycled',
  },
  {
    id: '5',
    name: 'Chapeau en jean recyclé XL',
    category: 'mode',
    price: 40000,
    image: 'images/products/5A.webp',
    materials: ['Chutes de jean'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Noir', 'Blanc', 'Bleu foncé'],
    tag: 'Upcycled',
  },
  {
    id: '15',
    name: 'Boucles d\'oreilles en wax et cauris',
    category: 'mode',
    price: 22000,
    image: 'images/products/15A.webp',
    materials: ['Wax récupéré', 'Cauris'],
    sizes: ['Unique'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '16',
    name: 'Parure plastron en wax vert',
    category: 'mode',
    price: 18000,
    image: 'images/products/16A.webp',
    materials: ['Wax récupéré'],
    sizes: ['Unique'],
    colors: ['Vert', 'Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '17',
    name: 'Parure plastron en wax orange',
    category: 'mode',
    price: 28000,
    image: 'images/products/17A.webp',
    materials: ['Wax récupéré'],
    sizes: ['Unique'],
    colors: ['Orange', 'Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '19',
    name: 'Collier multirang en wax',
    category: 'mode',
    price: 15000,
    image: 'images/products/19A.webp',
    materials: ['Wax récupéré'],
    sizes: ['Unique'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '30',
    name: 'Pantalon cargo imprimé',
    category: 'mode',
    price: 35000,
    image: 'images/products/30A.webp',
    materials: ['Tissu imprimé récupéré'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '32',
    name: 'Trousse enroulable en jean',
    category: 'mode',
    price: 45000,
    image: 'images/products/32A.webp',
    materials: ['Chutes de jean'],
    sizes: ['Unique'],
    colors: ['Bleu'],
    tag: 'Upcycled',
  },
  {
    id: '41',
    name: 'Sac à dos et sac banane en wax et bogolan',
    category: 'mode',
    price: 20000,
    image: 'images/products/41A.webp',
    materials: ['Wax récupéré', 'Bogolan'],
    sizes: ['Unique'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '42',
    name: 'Sac à dos et sac banane en kente',
    category: 'mode',
    price: 55000,
    image: 'images/products/42A.webp',
    materials: ['Kente récupéré'],
    sizes: ['Unique'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '43',
    name: 'Tote bag en jute motif Afrique',
    category: 'mode',
    price: 50000,
    image: 'images/products/43A.webp',
    materials: ['Toile de jute', 'Wax récupéré'],
    sizes: ['Unique'],
    colors: ['Naturel', 'Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '44',
    name: 'Tote bag en jute et patchwork wax',
    category: 'mode',
    price: 8000,
    image: 'images/products/44A.webp',
    materials: ['Toile de jute', 'Wax récupéré'],
    sizes: ['Unique'],
    colors: ['Naturel', 'Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '45',
    name: 'Éventail et sac rond en wax',
    category: 'mode',
    price: 20000,
    image: 'images/products/45A.webp',
    materials: ['Wax récupéré', 'Bois'],
    sizes: ['Unique'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '50',
    name: 'Sandales en wax',
    category: 'mode',
    price: 12000,
    image: 'images/products/50A.webp',
    materials: ['Wax récupéré', 'Semelles recyclées'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '51',
    name: 'Sandales en bogolan noir et blanc',
    category: 'mode',
    price: 5000,
    image: 'images/products/51A.webp',
    materials: ['Bogolan', 'Semelles recyclées'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Noir', 'Blanc'],
    tag: 'Fait main',
  },
  {
    id: '52',
    name: 'Tongs en kente',
    category: 'mode',
    price: 65000,
    image: 'images/products/52A.webp',
    materials: ['Kente récupéré', 'Semelles recyclées'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '53',
    name: 'Sandales en cuir et wax',
    category: 'mode',
    price: 18000,
    image: 'images/products/53A.webp',
    materials: ['Cuir récupéré', 'Wax récupéré'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Marron', 'Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '54',
    name: 'Sandales en wax à nœud',
    category: 'mode',
    price: 7000,
    image: 'images/products/54A.webp',
    materials: ['Wax récupéré', 'Semelles recyclées'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '55',
    name: 'Blouson bomber en patchwork wax',
    category: 'mode',
    price: 25000,
    image: 'images/products/55A.webp',
    materials: ['Wax récupéré'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '56',
    name: 'Sweat à capuche imprimé',
    category: 'mode',
    price: 28000,
    image: 'images/products/56A.webp',
    materials: ['Coton récupéré'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '63',
    name: 'Veste en patchwork de jean',
    category: 'mode',
    price: 15000,
    image: 'images/products/63A.webp',
    materials: ['Chutes de jean'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Bleu'],
    tag: 'Upcycled',
  },
  {
    id: '64',
    name: 'Sac banane en wax',
    category: 'mode',
    price: 22000,
    image: 'images/products/64A.webp',
    materials: ['Wax récupéré'],
    sizes: ['Unique'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '68',
    name: 'Pull en patchwork de jean',
    category: 'mode',
    price: 75000,
    image: 'images/products/68A.webp',
    materials: ['Chutes de jean'],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Bleu'],
    tag: 'Upcycled',
  },
  {
    id: '71',
    name: 'Tote bag en jean',
    category: 'mode',
    price: 30000,
    image: 'images/products/71A.webp',
    materials: ['Chutes de jean'],
    sizes: ['Unique'],
    colors: ['Bleu'],
    tag: 'Upcycled',
  },

  // ── MOBILIER (B) ─────────────────────────
  {
    id: '3',
    name: 'Chaise en pneu recyclé',
    category: 'mobilier',
    price: 85000,
    image: 'images/products/3B.webp',
    materials: ['Pneu recyclé', 'Bois'],
    colors: ['Noir', 'Bleu', 'Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '6',
    name: 'Chaise en capsules recyclées',
    category: 'mobilier',
    price: 65000,
    image: 'images/products/6B.webp',
    materials: ['Fer recyclé', 'Capsules recyclées'],
    colors: ['Noir', 'Rouge', 'Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '8',
    name: 'Table en capsules recyclées',
    category: 'mobilier',
    price: 80000,
    image: 'images/products/8B.webp',
    materials: ['Capsules recyclées', 'Fer'],
    colors: ['Noir', 'Rouge', 'Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '9',
    name: 'Fauteuil en capsules recyclées',
    category: 'mobilier',
    price: 60000,
    image: 'images/products/9B.webp',
    materials: ['Capsules recyclées', 'Fer recyclé'],
    colors: ['Noir', 'Bleu', 'Rouge', 'Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '11',
    name: 'Salon d\'angle en palettes avec table basse',
    category: 'mobilier',
    price: 75000,
    image: 'images/products/11B.webp',
    materials: ['Palettes récupérées', 'Coussins en tissu'],
    colors: ['Naturel', 'Noir'],
    tag: 'Upcycled',
  },
  {
    id: '12',
    name: 'Canapé d\'angle en palettes',
    category: 'mobilier',
    price: 90000,
    image: 'images/products/12B.webp',
    materials: ['Palettes récupérées', 'Coussins en tissu'],
    colors: ['Naturel', 'Noir'],
    tag: 'Upcycled',
  },
  {
    id: '13',
    name: 'Salon d\'angle en palettes brutes avec table basse',
    category: 'mobilier',
    price: 95000,
    image: 'images/products/13B.webp',
    materials: ['Palettes récupérées'],
    colors: ['Naturel'],
    tag: 'Upcycled',
  },
  {
    id: '20',
    name: 'Salon en fûts recyclés pied-de-poule',
    category: 'mobilier',
    price: 45000,
    image: 'images/products/20B.webp',
    materials: ['Fûts métalliques recyclés', 'Tissu'],
    colors: ['Noir', 'Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '21',
    name: 'Salon en fûts recyclés rouge',
    category: 'mobilier',
    price: 110000,
    image: 'images/products/21B.webp',
    materials: ['Fûts métalliques recyclés', 'Tissu'],
    colors: ['Rouge'],
    tag: 'Upcycled',
  },
  {
    id: '22',
    name: 'Fauteuils en fûts recyclés bleus',
    category: 'mobilier',
    price: 55000,
    image: 'images/products/22B.webp',
    materials: ['Fûts métalliques recyclés', 'Coussins en tissu'],
    colors: ['Bleu', 'Multicolore'],
    tag: 'Upcycled',
  },
  {
    id: '23',
    name: 'Table et deux chaises en bois',
    category: 'mobilier',
    price: 50000,
    image: 'images/products/23B.webp',
    materials: ['Bois récupéré'],
    colors: ['Naturel'],
    tag: 'Upcycled',
  },
  {
    id: '24',
    name: 'Salon en palettes blanches avec table basse',
    category: 'mobilier',
    price: 70000,
    image: 'images/products/24B.webp',
    materials: ['Palettes récupérées', 'Coussins en tissu'],
    colors: ['Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '25',
    name: 'Lit en palettes blanches',
    category: 'mobilier',
    price: 130000,
    image: 'images/products/25B.webp',
    materials: ['Palettes récupérées'],
    colors: ['Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '26',
    name: 'Armoires blanches (lot de deux)',
    category: 'mobilier',
    price: 120000,
    image: 'images/products/26B.webp',
    materials: ['Bois récupéré'],
    colors: ['Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '33',
    name: 'Salon en pneus habillés de tissu',
    category: 'mobilier',
    price: 180000,
    image: 'images/products/33B.webp',
    materials: ['Pneus recyclés', 'Tissu'],
    colors: ['Multicolore'],
    tag: 'Upcycled',
  },
  {
    id: '34',
    name: 'Pouf capitonné en pneu',
    category: 'mobilier',
    price: 100000,
    image: 'images/products/34B.webp',
    materials: ['Pneu recyclé', 'Tissu'],
    colors: ['Multicolore'],
    tag: 'Upcycled',
  },
  {
    id: '35',
    name: 'Fauteuil capitonné violet',
    category: 'mobilier',
    price: 200000,
    image: 'images/products/35B.webp',
    materials: ['Pneus recyclés', 'Tissu'],
    colors: ['Violet'],
    tag: 'Upcycled',
  },
  {
    id: '36',
    name: 'Deux fauteuils en pneus dorés et table basse',
    category: 'mobilier',
    price: 140000,
    image: 'images/products/36B.webp',
    materials: ['Pneus recyclés', 'Tissu'],
    colors: ['Doré'],
    tag: 'Upcycled',
  },
  {
    id: '37',
    name: 'Fauteuil en pneu rouge',
    category: 'mobilier',
    price: 220000,
    image: 'images/products/37B.webp',
    materials: ['Pneu recyclé', 'Tissu'],
    colors: ['Rouge'],
    tag: 'Upcycled',
  },
  {
    id: '38',
    name: 'Chaise sculptée en bois massif',
    category: 'mobilier',
    price: 35000,
    image: 'images/products/38B.webp',
    materials: ['Bois massif récupéré'],
    colors: ['Naturel'],
    tag: 'Fait main',
  },
  {
    id: '39',
    name: 'Dressing en bois avec éclairage LED',
    category: 'mobilier',
    price: 160000,
    image: 'images/products/39B.webp',
    materials: ['Bois récupéré', 'Éclairage LED'],
    colors: ['Naturel'],
    tag: 'Upcycled',
  },
  {
    id: '40',
    name: 'Banc en bois massif et rondins',
    category: 'mobilier',
    price: 60000,
    image: 'images/products/40B.webp',
    materials: ['Bois massif récupéré'],
    colors: ['Naturel'],
    tag: 'Fait main',
  },
  {
    id: '46',
    name: 'Armoire-bureau en bois sur roulettes',
    category: 'mobilier',
    price: 40000,
    image: 'images/products/46B.webp',
    materials: ['Bois récupéré', 'Roulettes'],
    colors: ['Naturel'],
    tag: 'Upcycled',
  },
  {
    id: '73',
    name: 'Salon de jardin en métal (deux chaises et guéridon)',
    category: 'mobilier',
    price: 95000,
    image: 'images/products/73B.webp',
    materials: ['Fer recyclé'],
    colors: ['Noir'],
    tag: 'Upcycled',
  },
  {
    id: '74',
    name: 'Fauteuils design en anneaux métalliques',
    category: 'mobilier',
    price: 70000,
    image: 'images/products/74B.webp',
    materials: ['Anneaux métalliques recyclés', 'Fer'],
    colors: ['Noir', 'Blanc'],
    tag: 'Upcycled',
  },

  // ── DÉCOR (C) ─────────────────────────────
  {
    id: '7',
    name: 'Corbeille en capsules sur pied en fer',
    category: 'decor',
    price: 30000,
    image: 'images/products/7C.webp',
    materials: ['Capsules recyclées', 'Fer recyclé'],
    colors: ['Noir', 'Rouge', 'Blanc'],
    tag: 'Upcycled',
  },
  {
    id: '10',
    name: 'Moto en canettes recyclées',
    category: 'decor',
    price: 30000,
    image: 'images/products/10C.webp',
    materials: ['Canettes recyclées', 'Fer'],
    colors: ['Noir', 'Bleu', 'Vert'],
    tag: 'Upcycled',
  },
  {
    id: '14',
    name: 'Pots à crayons en capsules',
    category: 'decor',
    price: 45000,
    image: 'images/products/14C.webp',
    materials: ['Capsules recyclées'],
    colors: ['Multicolore'],
    tag: 'Upcycled',
  },
  {
    id: '18',
    name: 'Cadre portrait en briques de jus recyclées',
    category: 'decor',
    price: 55000,
    image: 'images/products/18C.webp',
    materials: ['Briques de jus recyclées'],
    colors: ['Multicolore'],
    tag: 'Upcycled',
  },
  {
    id: '27',
    name: 'Sculpture de personnage en métal',
    category: 'decor',
    price: 60000,
    image: 'images/products/27C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '28',
    name: 'Sculpture de femme portant un panier',
    category: 'decor',
    price: 25000,
    image: 'images/products/28C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '29',
    name: 'Bateau en métal recyclé',
    category: 'decor',
    price: 40000,
    image: 'images/products/29C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '31',
    name: 'Personnage au bâton en ferraille',
    category: 'decor',
    price: 20000,
    image: 'images/products/31C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '47',
    name: 'Pots de rangement en wax',
    category: 'decor',
    price: 50000,
    image: 'images/products/47C.webp',
    materials: ['Wax récupéré'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '48',
    name: 'Boîte à mouchoirs en wax',
    category: 'decor',
    price: 55000,
    image: 'images/products/48C.webp',
    materials: ['Wax récupéré'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '49',
    name: 'Boîte de rangement en tissu à compartiments',
    category: 'decor',
    price: 120000,
    image: 'images/products/49C.webp',
    materials: ['Tissu récupéré', 'Carton'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '57',
    name: 'Bouquet de fleurs en écrous',
    category: 'decor',
    price: 15000,
    image: 'images/products/57C.webp',
    materials: ['Écrous recyclés', 'Fer'],
    colors: ['Argenté'],
    tag: 'Œuvre unique',
  },
  {
    id: '58',
    name: 'Sculpture de personnage portant des clous',
    category: 'decor',
    price: 35000,
    image: 'images/products/58C.webp',
    materials: ['Ferraille recyclée', 'Clous'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '59',
    name: 'Main en clés plates',
    category: 'decor',
    price: 45000,
    image: 'images/products/59C.webp',
    materials: ['Clés plates recyclées'],
    colors: ['Argenté'],
    tag: 'Œuvre unique',
  },
  {
    id: '60',
    name: 'Main articulée en métal',
    category: 'decor',
    price: 20000,
    image: 'images/products/60C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '61',
    name: 'Bougeoir mural main et chaînes en métal',
    category: 'decor',
    price: 18000,
    image: 'images/products/61C.webp',
    materials: ['Ferraille recyclée', 'Chaînes'],
    colors: ['Noir', 'Rouille'],
    tag: 'Upcycled',
  },
  {
    id: '62',
    name: 'Boîte ronde en tissu',
    category: 'decor',
    price: 22000,
    image: 'images/products/62C.webp',
    materials: ['Tissu récupéré', 'Carton'],
    colors: ['Multicolore'],
    tag: 'Fait main',
  },
  {
    id: '65',
    name: 'Sculpture de personnage portant une pierre',
    category: 'decor',
    price: 28000,
    image: 'images/products/65C.webp',
    materials: ['Ferraille recyclée', 'Pierre'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '66',
    name: 'Bougeoir personnage en métal',
    category: 'decor',
    price: 12000,
    image: 'images/products/66C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Upcycled',
  },
  {
    id: '67',
    name: 'Rose en fer forgé sur fer à cheval',
    category: 'decor',
    price: 65000,
    image: 'images/products/67C.webp',
    materials: ['Fer forgé recyclé', 'Fer à cheval'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '69',
    name: 'Sculpture de créature en métal',
    category: 'decor',
    price: 70000,
    image: 'images/products/69C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '70',
    name: 'Figurine de boxeur en métal',
    category: 'decor',
    price: 30000,
    image: 'images/products/70C.webp',
    materials: ['Ferraille recyclée'],
    colors: ['Noir', 'Rouille'],
    tag: 'Œuvre unique',
  },
  {
    id: '72',
    name: 'Araignée en métal (roulement et clous)',
    category: 'decor',
    price: 80000,
    image: 'images/products/72C.webp',
    materials: ['Roulement à billes recyclé', 'Clous'],
    colors: ['Argenté', 'Noir'],
    tag: 'Œuvre unique',
  },
];

// ============================================
// THEME TOGGLE
// ============================================
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const sunIcon = document.querySelector('.theme-icon-sun');
  const moonIcon = document.querySelector('.theme-icon-moon');
  
  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
    updateIcons(true);
  } else {
    updateIcons(false);
  }
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        updateIcons(false);
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        updateIcons(true);
      }
    });
  }
  
  function updateIcons(isDark) {
    if (sunIcon && moonIcon) {
      if (isDark) {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
      } else {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
      }
    }
  }
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeBtn = document.querySelector('.mobile-menu-close');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);
  
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

// ============================================
// HERO CAROUSEL
// ============================================
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.querySelector('.hero-nav-prev');
  const nextBtn = document.querySelector('.hero-nav-next');
  
  if (slides.length === 0) return;

  let currentSlide = 0;
  let autoSlideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentSlide = index;
  }

  function nextSlide() {
    const next = (currentSlide + 1) % slides.length;
    showSlide(next);
  }

  function prevSlide() {
    const prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev);
  }

  function goToSlide(index) {
    showSlide(index);
    resetAutoSlide();
  }

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 6000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => goToSlide(index));
  });

  startAutoSlide();
}

// ============================================
// ANIMATED COUNTERS
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '-100px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        animateCounter(entry.target);
        entry.target.dataset.animated = 'true';
      }
    });
  }, observerOptions);

  counters.forEach(counter => {
    observer.observe(counter);
  });
}

function animateCounter(element) {
  const target = parseInt(element.dataset.target) || 0;
  const suffix = element.dataset.suffix || '';
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = Math.floor(easeOutQuart * target);
    
    element.textContent = current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ============================================
// PRODUCTS FILTER
// ============================================
function initProductsFilter() {
  const filters = document.querySelectorAll('.category-filter, .boutique-category');
  const grid = document.getElementById('productsGrid');
  
  if (!grid || filters.length === 0) return;

  // Get category from URL
  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get('category') || 'all';

  // Update active filter button state
  if (activeCategory !== 'all') {
    filters.forEach(f => {
      if (f.dataset.category === activeCategory) {
        f.classList.add('active');
      } else {
        f.classList.remove('active');
      }
    });
  }

  function renderProducts(category) {
    const filtered = category === 'all' 
      ? products 
      : products.filter(p => p.category === category);

    grid.innerHTML = filtered.map((product, index) => `
      <div class="product-card" style="animation-delay: ${index * 0.05}s">
        <a href="#" onclick="openProductDrawer(event, '${product.id}')">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          </div>
          <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-materials">${product.materials.join(', ')}</p>
            <div class="product-footer">
              <span class="product-price">${product.price.toLocaleString()} FCFA</span>
              <div class="product-add-btn" aria-label="Acheter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>
    `).join('');

    // Add fade-in animation
    const cards = grid.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
      setTimeout(() => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 10);
      }, i * 50);
    });
  }

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');
      activeCategory = filter.dataset.category;
      renderProducts(activeCategory);
    });
  });

  // Initial render
  renderProducts(activeCategory);
}

// ============================================
// HOMEPAGE PRODUCTS
// ============================================
function initHomepageProducts() {
  const container = document.getElementById('homepageProductsContainer');
  if (!container) return;

  const categories = [
    { id: 'mode', title: 'Mode', filterPath: 'mode' },
    { id: 'mobilier', title: 'Mobilier', filterPath: 'mobilier' },
    { id: 'decor', title: 'Art & Décor', filterPath: 'decor' }
  ];

  let html = '';

  categories.forEach(cat => {
    const catProducts = products.filter(p => p.category === cat.id).slice(0, 4);
    if(catProducts.length === 0) return;

    const cardsHtml = catProducts.map((product, index) => `
      <div class="product-card" style="animation-delay: ${index * 0.05}s">
        <a href="#" onclick="openProductDrawer(event, '${product.id}')">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}">
            ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}
          </div>
          <div class="product-content">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-materials">${product.materials.join(', ')}</p>
            <div class="product-footer">
              <span class="product-price">${product.price.toLocaleString()} FCFA</span>
              <div class="product-add-btn" aria-label="Acheter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>
    `).join('');

    html += `
      <div class="homepage-category-section">
        <div class="homepage-category-header">
          <h3 class="homepage-category-title">${cat.title}</h3>
          <a href="boutique.html?category=${cat.filterPath}" class="btn-view-more">Voir plus &rarr;</a>
        </div>
        <div class="homepage-products-row">
          ${cardsHtml}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

// ============================================
// TESTIMONIALS CAROUSEL
// ============================================
function initTestimonialsCarousel() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  
  if (slides.length === 0) return;

  let currentIndex = 0;

  function showTestimonial(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
    currentIndex = index;
  }

  function next() {
    const next = (currentIndex + 1) % slides.length;
    showTestimonial(next);
  }

  function prev() {
    const prev = (currentIndex - 1 + slides.length) % slides.length;
    showTestimonial(prev);
  }

  if (nextBtn) nextBtn.addEventListener('click', next);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showTestimonial(index));
  });

  // Auto-advance
  setInterval(next, 5000);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('founder-section')) {
          entry.target.classList.add('active');
        } else {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      }
    });
  }, observerOptions);

  // Observe elements that should animate on scroll
  const animateElements = document.querySelectorAll('.stat-card, .process-card, .b2b-content, .b2b-card, .blog-card, .founder-section');
  
  animateElements.forEach(el => {
    if (!el.classList.contains('founder-section')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
    }
    observer.observe(el);
  });
}

// ============================================
// NEWSLETTER FORM
// ============================================
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    const email = input.value;
    
    // Simulate API call
    console.log('Newsletter subscription:', email);
    alert('Merci pour votre abonnement !');
    input.value = '';
  });
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Simulate API call
    console.log('Form submission:', data);
    
    // Show success message
    const successMsg = document.createElement('div');
    successMsg.className = 'form-success';
    successMsg.innerHTML = `
      <div style="text-align: center; padding: 2rem; background: white; border-radius: 1rem; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">✓</div>
        <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--deco-charcoal); margin-bottom: 0.5rem;">Message envoyé !</h3>
        <p style="color: rgba(44,44,44,0.7);">Nous vous répondrons dans les plus brefs délais.</p>
      </div>
    `;
    
    form.parentNode.replaceChild(successMsg, form);
    
    setTimeout(() => {
      location.reload();
    }, 3000);
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
// ============================================
// WHATSAPP INTEGRATION
// ============================================
const WHATSAPP_PHONE = '221778110990';

function getWhatsAppLink(message) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;
}

function openWhatsAppProduct(event, productName) {
  event.preventDefault();
  const message = `Bonjour, je suis intéressé par le produit "${productName}" vu sur votre site web.`;
  window.open(getWhatsAppLink(message), '_blank');
}

// Product Drawer Logic
function openProductDrawer(event, productId) {
  event.preventDefault();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const drawer = document.getElementById('productDrawer');
  const overlay = document.getElementById('productDrawerOverlay');
  
  if (!drawer || !overlay) return;

  // Fill content
  document.getElementById('drawerImage').src = product.image;
  document.getElementById('drawerTitle').textContent = product.name;
  document.getElementById('drawerPrice').textContent = `${product.price.toLocaleString()} FCFA`;
  document.getElementById('drawerMaterials').textContent = product.materials.join(', ');
  
  const colorsWrapper = document.getElementById('drawerColorsWrapper');
  const colorsContainer = document.getElementById('drawerColors');
  if (product.colors && product.colors.length) {
    colorsWrapper.style.display = 'block';
    colorsContainer.innerHTML = product.colors.map(c => `<span class="drawer-chip">${c}</span>`).join('');
  } else {
    colorsWrapper.style.display = 'none';
  }

  const sizesWrapper = document.getElementById('drawerSizesWrapper');
  const sizesContainer = document.getElementById('drawerSizes');
  if (product.sizes && product.sizes.length) {
    sizesWrapper.style.display = 'block';
    sizesContainer.innerHTML = product.sizes.map(s => `<span class="drawer-chip">${s}</span>`).join('');
  } else {
    sizesWrapper.style.display = 'none';
  }

  // Set WhatsApp button action
  const whatsappBtn = document.getElementById('drawerWhatsAppBtn');
  whatsappBtn.onclick = () => {
    const message = `Bonjour, je souhaite commander ce produit :\n\n📦 Produit : ${product.name}\n💰 Prix : ${product.price.toLocaleString()} FCFA\n\nPouvez-vous me donner plus d'informations ?`;
    window.open(getWhatsAppLink(message), '_blank');
  };

  // Show Drawer
  document.body.style.overflow = 'hidden';
  overlay.classList.add('active');
  drawer.classList.add('active');
}

function initProductDrawer() {
  const drawer = document.getElementById('productDrawer');
  const overlay = document.getElementById('productDrawerOverlay');
  
  if (!drawer || !overlay) return;

  const closeBtn = drawer.querySelector('.drawer-close');
  
  function closeDrawer() {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
}

function initWhatsAppButtons() {
  // Collect buttons
  const collectButtons = document.querySelectorAll('a[href="contact.html?type=collecte"]');
  collectButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const message = "Bonjour, je souhaite proposer des produits à recycler.";
      window.open(getWhatsAppLink(message), '_blank');
    });
  });

  // B2B Quote buttons
  const quoteButtons = document.querySelectorAll('a[href="contact.html?type=devis"]');
  quoteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const message = "Bonjour, je souhaite obtenir un devis pour des matières premières (B2B).";
      window.open(getWhatsAppLink(message), '_blank');
    });
  });
}

function setCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// ============================================
// FOUNDER TABS
// ============================================
function initFounderTabs() {
  const tabBtns = document.querySelectorAll('.founder-tab-btn');
  const tabContents = document.querySelectorAll('.founder-tab-content');

  if (tabBtns.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;

      // Update buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update contents
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === tabId) {
          content.classList.add('active');
        }
      });
    });
  });
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeaderScroll();
  initMobileMenu();
  initHeroCarousel();
  initCounters();
  initProductsFilter();
  initHomepageProducts();
  initTestimonialsCarousel();
  initScrollAnimations();
  initNewsletterForm();
  initContactForm();
  initWhatsAppButtons();
  initProductDrawer();
  initFounderTabs();
  setCurrentYear();
});

