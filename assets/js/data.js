/*
 * Base de données des Sprites — Saison 3 : 25 Sprites / 117 cases ;
 * Saison 4 : 27 Sprites / 162 cases publiées (Sprite × variante).
 *
 * `id` sert de clé de stockage : ne jamais le renommer une fois publié.
 * `variants` liste les variantes disponibles en jeu pour ce Sprite.
 * `unreleased` liste les variantes déjà présentes dans les fichiers du jeu mais
 *   pas encore sorties : masquées par défaut et exclues du total publié.
 * `noArt` — sur un Sprite ou sur une variante — signale qu'aucune illustration
 *   n'est encore hébergée : le dessin SVG est utilisé directement, sans aller
 *   chercher un fichier absent. Aucun n'en porte actuellement.
 * `ability.verified` = true quand l'effet est documenté publiquement.
 */

const VARIANTS_S3 = [
  { id: 'normal', accent: '#8ab4ff' },
  { id: 'gold', accent: '#f5c542' },
  { id: 'gummy', accent: '#ff7ab8' },
  { id: 'galaxy', accent: '#a97bff' },
  { id: 'gem', accent: '#3fd6c4' },
  { id: 'holofoil', accent: '#e4a6ff' },
  { id: 'cube', accent: '#c05cff' },
  { id: 'quack', accent: '#ffb24d' },
];

export const RARITIES = [
  { id: 'rare', color: '#3aa0ff' },
  { id: 'epic', color: '#b45cff' },
  { id: 'legendary', color: '#ff9f2e' },
  { id: 'mythic', color: '#ffd23f' },
];

/** Ordre d'affichage par défaut : rareté croissante. */
const SPRITES_S3 = [
  {
    id: 'water',
    rarity: 'rare',
    dropRate: 8.73,
    shape: 'drop',
    palette: ['#2ec5ff', '#0a6cd8'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil', 'quack', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'earth',
    rarity: 'rare',
    dropRate: 8.73,
    shape: 'leaf',
    palette: ['#7bd66a', '#1d7a3c'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'cube', 'quack', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'fire',
    rarity: 'rare',
    dropRate: 8.73,
    shape: 'flame',
    palette: ['#ffb03a', '#e33a1f'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'quack'],
    ability: { verified: true },
  },
  {
    id: 'fishy',
    rarity: 'rare',
    dropRate: 13.79,
    shape: 'fish',
    palette: ['#5fe0d0', '#1a7f9c'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'cube'],
    ability: { verified: true },
  },
  {
    id: 'air',
    rarity: 'rare',
    dropRate: 8.7,
    dropUnverified: true, // aucun taux publié
    shape: 'swirl',
    palette: ['#d8ecff', '#7aa8d8'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil'],
    ability: { verified: true },
  },
  {
    id: 'duck',
    rarity: 'epic',
    dropRate: 6.48,
    shape: 'duck',
    palette: ['#ffd94d', '#e08a12'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'ghost',
    rarity: 'epic',
    dropRate: 5.25,
    shape: 'ghost',
    palette: ['#e8f0ff', '#8f9dc4'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil'],
    ability: { verified: true },
  },
  {
    id: 'demon',
    rarity: 'epic',
    dropRate: 6.48,
    shape: 'demon',
    palette: ['#ff5a6e', '#8c0f2e'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'king',
    rarity: 'epic',
    dropRate: 5.25,
    shape: 'crown',
    palette: ['#ffe07a', '#c48a11'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil'],
    ability: { verified: true },
  },
  {
    id: 'aura',
    rarity: 'epic',
    dropRate: 6.48,
    shape: 'orb',
    palette: ['#b58cff', '#5a2fb8'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'striker',
    rarity: 'epic',
    dropRate: 5.25,
    shape: 'ball',
    palette: ['#ffffff', '#3c4657'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil'],
    ability: { verified: true },
  },
  {
    id: 'dream',
    rarity: 'legendary',
    dropRate: 4.45,
    shape: 'moon',
    palette: ['#a6c8ff', '#4b3fb0'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'cube'],
    ability: { verified: true },
  },
  {
    id: 'punk',
    rarity: 'legendary',
    dropRate: 4.45,
    shape: 'bolt',
    palette: ['#ff5fa8', '#7a1050'],
    // Pas de Gemme : apparue le 30 juillet 2026 puis retirée, et absente de la
    // vague du 6 août. Sa position reste réservée dans SLOT_ORDER pour ne pas
    // décaler les bits suivants ; `migrateSlot` la renvoie à null, donc elle ne
    // s'affiche plus et ne compte plus nulle part.
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'cube'],
    ability: { verified: true },
  },
  {
    id: 'boss',
    rarity: 'legendary',
    dropRate: 4.45,
    shape: 'shield',
    palette: ['#ff8a3d', '#8c2f0a'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'cube'],
    ability: { verified: true },
  },
  {
    id: 'seven',
    rarity: 'legendary',
    dropRate: 3.63,
    shape: 'seven',
    palette: ['#7ad9ff', '#123a66'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil'],
    ability: { verified: true },
  },
  {
    id: 'llama',
    rarity: 'legendary',
    dropRate: 4.45,
    shape: 'llama',
    palette: ['#7ad0ff', '#c05cff'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'peely',
    rarity: 'legendary',
    dropRate: 4.62,
    shape: 'banana',
    palette: ['#ffe14d', '#c78a08'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil'],
    ability: { verified: true },
  },
  {
    id: 'reaper',
    rarity: 'mythic',
    dropRate: 0.15,
    shape: 'scythe',
    palette: ['#9d8cff', '#1c1030'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'zeropoint',
    rarity: 'mythic',
    dropRate: 0.00034,
    shape: 'zero',
    palette: ['#ffd86b', '#ff6a2e'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube', 'quack', 'gem'],
    ability: { verified: true },
  },
  {
    id: 'batman',
    rarity: 'mythic',
    dropRate: 1.44,
    shape: 'bat',
    palette: ['#8fa4c8', '#141a26'],
    variants: ['normal', 'gold', 'gummy', 'galaxy', 'holofoil', 'cube'],
    ability: { verified: true },
  },
  {
    id: 'peanut',
    rarity: 'mythic',
    dropRate: 2.14,
    shape: 'peanut',
    palette: ['#d99a5c', '#5c3316'],
    variants: ['normal'],
    ability: { verified: true },
  },
  {
    id: 'vinijr',
    rarity: 'mythic',
    dropRate: 2.14,
    shape: 'ball',
    palette: ['#ffe98a', '#1f6f3f'],
    variants: ['normal'],
    ability: { verified: true },
  },
  {
    id: 'pollo',
    rarity: 'mythic',
    dropRate: 2.14,
    shape: 'chicken',
    palette: ['#fff0c2', '#e0562a'],
    variants: ['normal'],
    ability: { verified: true },
  },
  {
    id: 'johnwick',
    rarity: 'mythic',
    dropRate: 2.8,
    dropUnverified: true, // aucun taux publié
    shape: 'suit',
    palette: ['#6f7b93', '#0e1220'],
    variants: ['normal'],
    ability: { verified: true },
  },
  // Sortie le 4 août 2026, après avoir été activée par erreur le 30 juillet
  // puis retirée le jour même. Une seule finition, comme les autres Mythiques
  // de collaboration (Pollo, Vini Jr., John Wick).
  {
    id: 'ironmouse',
    rarity: 'mythic',
    dropRate: 2.14,
    shape: 'demon',
    palette: ['#ff8ad4', '#5b1f6e'],
    variants: ['normal'],
    ability: { verified: true },
  },
];

/**
 * Date de dernière vérification des données, affichée dans la page.
 * À changer en même temps que le contenu de SPRITES.
 */
const DATA_DATE_S3 = '2026-08-06';

/**
 * Date du relevé des taux d'apparition, distincte de DATA_DATE.
 *
 * Les taux changent à chaque patch, quand de nouveaux Sprites entrent dans le
 * butin. Trois relevés publics consultés donnaient trois jeux de chiffres
 * différents pour les mêmes Sprites : celui retenu est le plus récent et le
 * seul rattaché explicitement à une version du jeu. Un Sprite sans taux publié
 * porte `dropUnverified` et affiche « non confirmé » plutôt qu'un chiffre
 * inventé.
 */
const DROP_DATE_S3 = '2026-08-07';

/**
 * Anciens identifiants → nouveaux.
 *
 * Renommer un `id` sans cela ferait disparaître les cases correspondantes de la
 * collection : elles sont stockées sous la forme `<id>:<variante>`. Toute
 * entrée ajoutée ici est migrée automatiquement au chargement, et peut y rester
 * indéfiniment — le coût est nul.
 */
const RENAMES_S3 = {
  // ancien: 'nouveau'
  knight: 'batman',
  striker11: 'vinijr',
  agent: 'johnwick',
  soccer: 'striker',
  drifter: 'aura',
  grimreaper: 'reaper',
  fossilmeal: 'batman',
  theburntpeanut: 'peanut',
  cokeparmesan: 'vinijr',
  companystargazer: 'pollo',
  fillergrunt: 'johnwick',
};

/** Variantes renommées, même principe. */
const VARIANT_RENAMES_S3 = {
  basic: 'normal',
  candy: 'gummy',
  holo: 'holofoil',
};

/**
 * Ramène une case au vocabulaire courant pour une saison donnée.
 * @param {object} saison entrée de SAISONS
 * @param {string} slot au format `<sprite>:<variante>`
 * @returns {string|null} null si le Sprite ou la variante n'existe plus
 */
export function migrateSlotFor(saison, slot) {
  const [sprite, variante] = String(slot).split(':');
  if (!sprite || !variante) return null;

  const s = (saison.renames && saison.renames[sprite]) || sprite;
  const v = (saison.variantRenames && saison.variantRenames[variante]) || variante;

  const entree = saison.sprites.find((x) => x.id === s);
  if (!entree) return null;
  if (!entree.variants.includes(v) && !(entree.unreleased || []).includes(v)) return null;
  return `${s}:${v}`;
}

/**
 * Ramène une case au vocabulaire courant de la saison active.
 * @param {string} slot au format `<sprite>:<variante>`
 * @returns {string|null} null si le Sprite ou la variante n'existe plus
 */
export function migrateSlot(slot) {
  return migrateSlotFor(SAISON, slot);
}


/**
 * Ordre historique des bits des codes de partage de la Saison 3. **Figé.**
 * Ne jamais réordonner ni retirer une ligne : une case retirée du jeu garde sa
 * place et est simplement ignorée au décodage.
 */
const SLOT_ORDER_S3 = [
  'water:normal', 'water:gold', 'water:gummy', 'water:galaxy',
  'water:holofoil', 'water:quack', 'earth:normal', 'earth:gold',
  'earth:gummy', 'earth:galaxy', 'earth:cube', 'earth:quack',
  'fire:normal', 'fire:gold', 'fire:gummy', 'fire:galaxy',
  'fire:holofoil', 'fire:cube', 'fire:quack', 'fishy:normal',
  'fishy:gold', 'fishy:gummy', 'fishy:galaxy', 'fishy:cube',
  'air:normal', 'air:gold', 'air:gummy', 'air:galaxy',
  'air:holofoil', 'duck:normal', 'duck:gold', 'duck:gummy',
  'duck:galaxy', 'ghost:normal', 'ghost:gold', 'ghost:gummy',
  'ghost:galaxy', 'ghost:holofoil', 'demon:normal', 'demon:gold',
  'demon:gummy', 'demon:galaxy', 'king:normal', 'king:gold',
  'king:gummy', 'king:galaxy', 'king:holofoil', 'aura:normal',
  'aura:gold', 'aura:gummy', 'aura:galaxy', 'striker:normal',
  'striker:gold', 'striker:gummy', 'striker:galaxy', 'striker:holofoil',
  'dream:normal', 'dream:gold', 'dream:gummy', 'dream:galaxy',
  'dream:cube', 'punk:normal', 'punk:gold', 'punk:gummy',
  'punk:galaxy', 'punk:cube', 'boss:normal', 'boss:gold',
  'boss:gummy', 'boss:galaxy', 'boss:cube', 'seven:normal',
  'seven:gold', 'seven:gummy', 'seven:galaxy', 'seven:holofoil',
  'llama:normal', 'llama:gold', 'llama:gummy', 'llama:galaxy',
  'llama:gem', 'peely:normal', 'peely:gold', 'peely:gummy',
  'peely:galaxy', 'peely:holofoil', 'reaper:normal', 'reaper:gold',
  'reaper:gummy', 'reaper:galaxy', 'reaper:holofoil', 'reaper:cube',
  'zeropoint:normal', 'zeropoint:gold', 'zeropoint:gummy', 'zeropoint:galaxy',
  'zeropoint:holofoil', 'zeropoint:cube', 'zeropoint:quack', 'batman:normal',
  'batman:gold', 'batman:gummy', 'batman:galaxy', 'batman:holofoil',
  'batman:cube', 'peanut:normal', 'vinijr:normal', 'pollo:normal',
  'johnwick:normal', 'water:gem', 'earth:gem', 'duck:gem',
  'demon:gem', 'aura:gem', 'punk:gem', 'reaper:gem',
  'zeropoint:gem', 'ironmouse:normal',
];

/* ==================================================================== */
/*  Saison 4 — « Override », sortie le 20 août 2026                     */
/* ==================================================================== */

/**
 * Variantes de la Saison 4. « Cheat Master » est inédite ; Gélifié, Galaxie,
 * Gemme, Iridescent et Cube n'existent pas dans cette saison.
 */
const VARIANTS_S4 = [
  { id: 'normal', accent: '#8ab4ff' },
  { id: 'gold', accent: '#f5c542' },
  { id: 'cheatmaster', accent: '#4ade80' },
  // Apparue dans le jeu le 3 septembre 2026, hors butin jusqu'au 10 septembre.
  // Sortie confirmée à cette date sur les quinze Sprites qui la reçoivent —
  // Mega Man, collaboration à finition unique, en reste écarté.
  { id: 'loothacker', accent: '#38bdf8' },
  // Ajoutée aux fichiers du jeu le 17 septembre 2026, sortie le 24 sur tous
  // les Sprites qui la reçoivent — publiée dès l'ajout aux fichiers sur la
  // Couronne. Ne monte en niveau que par élimination ; chance de trouver un
  // Sprite en éliminant un adversaire.
  { id: 'bountyhunter', accent: '#ef4444' },
  // Ajoutée aux fichiers le 1er octobre ; désormais disponible sur tous
  // les Sprites concernés dans les catalogues SCM et Fortnite.GG.
  { id: 'trickortreat', accent: '#ff7a1a' },
  { id: 'quack', accent: '#ffb24d' },
];

/**
 * Douze Sprites au lancement, trois finitions chacun — trente-six cases ;
 * quatre de plus le 3 septembre (v42.10) ; la quatrième finition, Loot
 * Hacker, sortie le 10 septembre sur quinze des seize Sprites ; trois Sprites
 * de plus le 17 septembre (v42.20), avec la cinquième finition, Bounty
 * Hunter, publiée d'abord sur la seule Couronne puis, le 24 septembre, sur
 * tous les Sprites qui la reçoivent ; Anniversaire et Morgana sortis le
 * 26 septembre ; quatre Sprites de plus le 1er octobre avec Fortnitemares,
 * puis la finition Trick or Treat généralisée. Relevé du 17 octobre :
 * Miel, One Wish Willow et cinq variantes Canardesques supplémentaires,
 * soit vingt-sept Sprites et cent soixante-deux cases publiées au total.
 *
 * Shadow et Storm Scout, un temps douteux, sont confirmés par la planche
 * officielle du 20 août : douze Sprites au lancement.
 * Le concours « Design-A-Sprite » avait retenu cinq propositions
 * communautaires : Bullet, Dumpster Dive, Honey, Pond et X-Ray. Epic a
 * finalement remplacé Bullet par Onigiri, du même auteur. X-Ray et Onigiri
 * sont sortis le 3 septembre, Pond (« Étang ») le 17, Dumpster Dive
 * (« Fouille-Poubelles ») le 1er octobre ; Honey est désormais disponible.
 *
 * Aucun taux d'apparition n'est publié à ce stade : tous portent
 * `dropUnverified`. `dropRate` ne sert alors qu'au tri, par rareté décroissante.
 */
const SPRITES_S4 = [
  {
    id: 'bush',
    rarity: 'rare',
    dropRate: 9,
    dropUnverified: true,
    shape: 'bush',
    palette: ['#8fd66a', '#2f6b2a'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat', 'quack'],
    ability: { verified: true },
  },
  {
    id: 'eightbit',
    rarity: 'rare',
    dropRate: 8.9,
    dropUnverified: true,
    shape: 'pixel',
    palette: ['#7ad9ff', '#3b2a8c'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'adventure',
    rarity: 'rare',
    dropRate: 8.8,
    dropUnverified: true,
    shape: 'shield',
    palette: ['#ffc978', '#a2571c'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat', 'quack'],
    ability: { verified: true },
  },
  {
    id: 'jonesy',
    rarity: 'rare',
    dropRate: 8.7,
    dropUnverified: true,
    shape: 'suit',
    palette: ['#9fd0ff', '#2a4f86'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat', 'quack'],
    ability: { verified: true },
  },
  {
    id: 'stormscout',
    rarity: 'rare',
    dropRate: 8.6,
    dropUnverified: true,
    shape: 'swirl',
    palette: ['#8f7bff', '#2a1a6b'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'sonic',
    rarity: 'epic',
    dropRate: 6.5,
    dropUnverified: true,
    shape: 'spike',
    palette: ['#3aa0ff', '#123a86'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'tails',
    rarity: 'epic',
    dropRate: 6.4,
    dropUnverified: true,
    shape: 'tail',
    palette: ['#ffce5c', '#c07a12'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'killswitch',
    rarity: 'legendary',
    dropRate: 6.3,
    dropUnverified: true,
    shape: 'bolt',
    palette: ['#ff6b6b', '#2a1020'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'shadow',
    rarity: 'epic',
    dropRate: 6.2,
    dropUnverified: true,
    shape: 'spike',
    palette: ['#6b6f7d', '#1a1020'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'jackrabbit',
    rarity: 'legendary',
    dropRate: 4.4,
    dropUnverified: true,
    shape: 'rabbit',
    palette: ['#7de88a', '#1d6b3c'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'crown',
    rarity: 'mythic',
    dropRate: 2.2,
    dropUnverified: true,
    shape: 'crown',
    palette: ['#ffe07a', '#c48a11'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'klombo',
    rarity: 'mythic',
    dropRate: 2.1,
    dropUnverified: true,
    shape: 'dino',
    palette: ['#9db8ff', '#3b3a8c'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat', 'quack'],
    ability: { verified: true },
  },

  /* ---- Sortis le 3 septembre 2026 avec la v42.10 ------------------------ */

  // Lauréat du concours « Design-A-Sprite » (Avila215, d'après un dessin de
  // Brady, huit ans). Deuxième Légendaire de la saison.
  {
    id: 'xray',
    rarity: 'legendary',
    dropRate: 4.3,
    dropUnverified: true,
    shape: 'glasses',
    palette: ['#8ef0ff', '#0e4f7a'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  // Second lauréat du concours (Enorull). Epic a substitué ce Sprite à la
  // proposition Bullet du même auteur, qui ne sortira donc pas.
  {
    id: 'onigiri',
    rarity: 'rare',
    dropRate: 8.5,
    dropUnverified: true,
    shape: 'onigiri',
    palette: ['#fff6e0', '#3a4152'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'overshield',
    rarity: 'rare',
    dropRate: 8.4,
    dropUnverified: true,
    shape: 'shield',
    palette: ['#a5f3ff', '#1d6fa8'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  // Collaboration : une seule finition, et la seule du jeu à ne pas recevoir
  // la variante Loot Hacker.
  {
    id: 'megaman',
    rarity: 'rare',
    dropRate: 8.3,
    dropUnverified: true,
    shape: 'helmet',
    palette: ['#8fd4ff', '#0b3a8c'],
    variants: ['normal'],
    ability: { verified: true },
  },

  /* ---- Sortis le 17 septembre 2026 avec la v42.20 ----------------------- */

  // Collaboration Pac-Man.
  {
    id: 'blinky',
    rarity: 'legendary',
    dropRate: 4.2,
    dropUnverified: true,
    shape: 'ghost',
    palette: ['#ff5a5a', '#7a1010'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  // Collaboration Crash Bandicoot.
  {
    id: 'crash',
    rarity: 'legendary',
    dropRate: 4.1,
    dropUnverified: true,
    shape: 'bandicoot',
    palette: ['#ff9d4d', '#8a4a12'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  // Troisième lauréat du concours « Design-A-Sprite » sorti (Pine & Kiri).
  {
    id: 'pond',
    rarity: 'epic',
    dropRate: 6.1,
    dropUnverified: true,
    shape: 'frog',
    palette: ['#8fe6b0', '#1f6b45'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },

  /* ---- Sortis le 26 septembre et le 1er octobre 2026 --------------------- */

  // Annoncé pour le 26 septembre, sorti à cette date.
  {
    id: 'birthday',
    rarity: 'rare',
    dropRate: 8.2,
    dropUnverified: true,
    shape: 'cake',
    palette: ['#ff9ec4', '#c23f8b'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  // Collaboration Persona, repérée dans les fichiers du jeu sans date, sortie
  // avant le 3 octobre.
  {
    id: 'morgana',
    rarity: 'epic',
    dropRate: 6.0,
    dropUnverified: true,
    shape: 'cat',
    palette: ['#8f9bb3', '#3c4657'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },

  /* Fortnitemares 2026, ajoutés le 1er octobre avec le thème Halloween. */

  // Quatrième lauréat du concours « Design-A-Sprite » sorti (StinkyPrincessGoose).
  {
    id: 'dumpsterdive',
    rarity: 'epic',
    dropRate: 5.9,
    dropUnverified: true,
    shape: 'raccoon',
    palette: ['#9aa5b1', '#4a5363'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'deer',
    rarity: 'legendary',
    dropRate: 4.0,
    dropUnverified: true,
    shape: 'deer',
    palette: ['#d99a5c', '#7a4a1e'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'vampire',
    rarity: 'legendary',
    dropRate: 3.9,
    dropUnverified: true,
    shape: 'fangs',
    palette: ['#8c1030', '#2a0510'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'spookydash',
    rarity: 'mythic',
    dropRate: 2.0,
    dropUnverified: true,
    shape: 'pumpkin',
    palette: ['#ff8a3d', '#7a2f0a'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat', 'quack'],
    ability: { verified: true },
  },
  // Catalogue SCM recoupé avec Fortnite.GG le 17 octobre 2026.
  {
    id: 'honey',
    rarity: 'epic',
    dropRate: 5.8,
    dropUnverified: true,
    shape: 'orb',
    palette: ['#ffc857', '#9a5c16'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
  {
    id: 'onewishwillow',
    rarity: 'mythic',
    dropRate: 1.9,
    dropUnverified: true,
    shape: 'ghost',
    palette: ['#b9a3ff', '#4a2378'],
    variants: ['normal', 'gold', 'cheatmaster', 'loothacker', 'bountyhunter', 'trickortreat'],
    ability: { verified: true },
  },
];

const DATA_DATE_S4 = '2026-10-23';
const DROP_DATE_S4 = ''; // aucun relevé publié le jour du lancement

const RENAMES_S4 = {};
const VARIANT_RENAMES_S4 = {};

/** Ordre historique des bits, figé dès le premier jour. Voir SLOT_ORDER_S3. */
const SLOT_ORDER_S4 = [
  'bush:normal', 'bush:gold', 'bush:cheatmaster',
  'eightbit:normal', 'eightbit:gold', 'eightbit:cheatmaster',
  'adventure:normal', 'adventure:gold', 'adventure:cheatmaster',
  'jonesy:normal', 'jonesy:gold', 'jonesy:cheatmaster',
  'sonic:normal', 'sonic:gold', 'sonic:cheatmaster',
  'tails:normal', 'tails:gold', 'tails:cheatmaster',
  'killswitch:normal', 'killswitch:gold', 'killswitch:cheatmaster',
  'jackrabbit:normal', 'jackrabbit:gold', 'jackrabbit:cheatmaster',
  'crown:normal', 'crown:gold', 'crown:cheatmaster',
  'klombo:normal', 'klombo:gold', 'klombo:cheatmaster',
  // Confirmés le 20 août 2026 : ajoutés en fin, les positions ci-dessus ne bougent pas.
  'stormscout:normal', 'stormscout:gold', 'stormscout:cheatmaster',
  'shadow:normal', 'shadow:gold', 'shadow:cheatmaster',
  // Sortis le 3 septembre 2026 (v42.10) : mêmes précautions, ajout en fin.
  'xray:normal', 'xray:gold', 'xray:cheatmaster',
  'onigiri:normal', 'onigiri:gold', 'onigiri:cheatmaster',
  'overshield:normal', 'overshield:gold', 'overshield:cheatmaster',
  'megaman:normal',
  // Finition Loot Hacker, encore hors butin : sa place est figée dès
  // maintenant pour que les liens émis d'ici sa sortie restent lisibles.
  'bush:loothacker', 'eightbit:loothacker', 'adventure:loothacker', 'jonesy:loothacker',
  'stormscout:loothacker', 'sonic:loothacker', 'tails:loothacker', 'killswitch:loothacker',
  'shadow:loothacker', 'jackrabbit:loothacker', 'crown:loothacker', 'klombo:loothacker',
  'xray:loothacker', 'onigiri:loothacker', 'overshield:loothacker',
  // Bounty Hunter, déjà attribuable sur la Couronne à l'ajout aux fichiers.
  'crown:bountyhunter',
  // Sortis le 17 septembre 2026 (v42.20) : ajout en fin, comme d'habitude.
  'blinky:normal', 'blinky:gold', 'blinky:cheatmaster', 'blinky:loothacker',
  'crash:normal', 'crash:gold', 'crash:cheatmaster', 'crash:loothacker',
  'pond:normal', 'pond:gold', 'pond:cheatmaster', 'pond:loothacker',
  // Bounty Hunter, sorti le 24 septembre 2026 partout où il était annoncé.
  'bush:bountyhunter', 'eightbit:bountyhunter', 'adventure:bountyhunter', 'jonesy:bountyhunter',
  'stormscout:bountyhunter', 'sonic:bountyhunter', 'tails:bountyhunter', 'killswitch:bountyhunter',
  'shadow:bountyhunter', 'jackrabbit:bountyhunter', 'klombo:bountyhunter', 'xray:bountyhunter',
  'onigiri:bountyhunter', 'overshield:bountyhunter', 'blinky:bountyhunter', 'crash:bountyhunter',
  'pond:bountyhunter',
  // Trick or Treat, déjà attribuable sur la Couronne à l'ajout aux fichiers.
  'crown:trickortreat',
  // Sortis les 26 septembre et 1er octobre 2026 : ajout en fin, comme d'habitude.
  'birthday:normal', 'birthday:gold', 'birthday:cheatmaster', 'birthday:loothacker', 'birthday:bountyhunter',
  'morgana:normal', 'morgana:gold', 'morgana:cheatmaster', 'morgana:loothacker', 'morgana:bountyhunter',
  'dumpsterdive:normal', 'dumpsterdive:gold', 'dumpsterdive:cheatmaster', 'dumpsterdive:loothacker', 'dumpsterdive:bountyhunter',
  'deer:normal', 'deer:gold', 'deer:cheatmaster', 'deer:loothacker', 'deer:bountyhunter',
  'vampire:normal', 'vampire:gold', 'vampire:cheatmaster', 'vampire:loothacker', 'vampire:bountyhunter',
  'spookydash:normal', 'spookydash:gold', 'spookydash:cheatmaster', 'spookydash:loothacker', 'spookydash:bountyhunter',
  // Trick or Treat, encore hors butin ailleurs que sur la Couronne : même
  // précaution que pour les finitions précédentes, sa place est figée avant
  // sa sortie annoncée pour le 8 octobre.
  'bush:trickortreat', 'eightbit:trickortreat', 'adventure:trickortreat', 'jonesy:trickortreat',
  'stormscout:trickortreat', 'sonic:trickortreat', 'tails:trickortreat', 'killswitch:trickortreat',
  'shadow:trickortreat', 'jackrabbit:trickortreat', 'klombo:trickortreat', 'xray:trickortreat',
  'onigiri:trickortreat', 'overshield:trickortreat', 'blinky:trickortreat', 'crash:trickortreat',
  'pond:trickortreat', 'birthday:trickortreat', 'morgana:trickortreat', 'dumpsterdive:trickortreat',
  'deer:trickortreat', 'vampire:trickortreat', 'spookydash:trickortreat',
  // Ajouts du 17 octobre : positions précédentes intégralement conservées.
  'bush:quack',
  'adventure:quack',
  'jonesy:quack',
  'klombo:quack',
  'spookydash:quack',
  'honey:normal',
  'honey:gold',
  'honey:cheatmaster',
  'honey:loothacker',
  'honey:bountyhunter',
  'honey:trickortreat',
  'onewishwillow:normal',
  'onewishwillow:gold',
  'onewishwillow:cheatmaster',
  'onewishwillow:loothacker',
  'onewishwillow:bountyhunter',
  'onewishwillow:trickortreat',
];

/**
 * Codes du panneau admin, à saisir dans le lobby — un usage par compte.
 *
 * `id` sert de clé de stockage : ne jamais le renommer une fois publié. `code`
 * est la graphie affichée et copiée. `region` signale les codes diffusés par
 * pays, qui n'apparaissent pas dans les relevés anglophones.
 *
 * La liste s'allonge au fil de la saison : ajouter en fin ne touche à rien.
 */
const CODES_S4 = [
  // Les dix-huit premiers suivent l'ordre du panneau admin en jeu, pour
  // pouvoir descendre les deux listes en parallèle.
  { id: 'letsblockandroll', code: 'LetsBlockAndRoll' },
  { id: 'dontblockme', code: 'DontBlockMe' },
  { id: 'perlimpinpin', code: 'Perlimpinpin', region: 'France' },
  { id: 'magilume', code: 'Magilume' },
  { id: 'chispambo', code: 'Chispambo', region: 'Espagne' },
  { id: 'overridexp', code: 'OverrideXP' },
  { id: 'bemorealien', code: 'BeMoreAlien' },
  { id: 'reachyourimpossible', code: 'ReachYourImpossible' },
  { id: 'born2play', code: 'Born2Play' },
  { id: 'eightbitblast', code: '8BitBlast' },
  { id: 'iwannaflyhigh', code: 'IWannaFlyHigh' },
  { id: 'gottagofast', code: 'GottaGoFast' },
  { id: 'o2override', code: 'O2Override' },
  { id: 'takeyourheart', code: 'TakeYourHeart' },
  { id: 'perfectorder', code: 'PerfectOrder' },
  { id: 'survivethenight', code: 'SurviveTheNight' },
  { id: 'finditchat', code: 'FindItChat' },
  { id: 'abgestaubt', code: 'Abgestaubt', region: 'Allemagne' },
  // Relevés le 20 août 2026 sur un suivi communautaire francophone : ils ne
  // figuraient pas encore dans le panneau au moment de la capture.
  { id: 'play4all', code: 'Play4All' },
  { id: 'gatherandcraft', code: 'GatherAndCraft' },
  { id: 'jonesyisgolden', code: 'JonesyIsGolden' },
  { id: 'ultimatelifeform', code: 'UltimateLifeform' },
  { id: 'berryglitch', code: 'BerryGlitch' },
  { id: 'glidedrabbit', code: 'GlidedRabbit' },
  { id: 'craftandbuild', code: 'CraftandBuild' },
  { id: 'h0p0nvc', code: 'H0p0nVC' },
  { id: 'looper1', code: 'Looper1', rewardUnknown: true },
  { id: 'fishstick1', code: 'fishstick1', rewardUnknown: true },
  // Activés avec la v42.10, le 3 septembre 2026.
  { id: 'insertcointocontinue', code: 'InsertCoinToContinue' },
  { id: 'brb', code: 'BRB' },
  { id: 'yourthoughtsaremine', code: 'YourThoughtsAreMine' },
];

/** La Saison 3 n'avait pas de panneau admin. */
const CODES_S3 = [];

/* ==================================================================== */
/*  Registre des saisons                                                */
/* ==================================================================== */

/**
 * Une saison = un jeu de Sprites, sa propre collection, son propre stockage.
 *
 * `cle` ne doit JAMAIS changer : c'est sous ce nom que la collection est
 * enregistrée dans le navigateur. Celle de la Saison 3 conserve le nom
 * historique du projet, sans quoi les collections existantes deviendraient
 * invisibles du jour au lendemain.
 *
 * `codeVersion` est l'octet de tête des codes de partage : il diffère par
 * saison, donc un lien d'une saison ne peut pas être relu comme une autre.
 */
/*
 * Saison One Piece — relevé du 28 novembre 2026 (17 esprits / 59 cases).
 * Toutes les cases sont disponibles ; les taux « none » du site source restent non confirmés.
 */
const VARIANTS_ONEPIECE = [
  { id: 'normal', accent: '#8ab4ff' },
  { id: 'lucky', accent: '#f5c542' },
  { id: 'cursed', accent: '#b45cff' },
  { id: 'gold', accent: '#f3c146' },
];

const SPRITES_ONEPIECE = [
  { id: 'frecinette', rarity: 'rare', shape: 'banana', palette: ['#ffe14d', '#c78a08'] },
  { id: 'pierroquet', rarity: 'rare', shape: 'duck', palette: ['#72d590', '#236d47'] },
  { id: 'barryopoisson', rarity: 'rare', shape: 'fish', palette: ['#67d7e0', '#1a7f9c'] },
  { id: 'nordbere', rarity: 'rare', shape: 'orb', palette: ['#d8ecff', '#7aa8d8'] },
  { id: 'orlando', rarity: 'rare', shape: 'orb', palette: ['#ffb875', '#9b541c'] },
  { id: 'carpediem', rarity: 'epic', shape: 'fish', palette: ['#71dfc2', '#267a70'] },
  { id: 'marqueswell', rarity: 'epic', shape: 'orb', palette: ['#b58cff', '#5a2fb8'] },
  { id: 'minicrapoulpe', rarity: 'epic', shape: 'orb', palette: ['#ff8ad4', '#6e265d'] },
  { id: 'lilflacko', rarity: 'legendary', shape: 'orb', palette: ['#ff9d4d', '#8a4a12'] },
  { id: 'liluzivertjr', rarity: 'legendary', shape: 'orb', palette: ['#b58cff', '#5a2fb8'] },
  { id: 'tadore', rarity: 'mythic', shape: 'orb', palette: ['#ffc857', '#9a5c16'] },
  { id: 'escargophone', rarity: 'legendary', shape: 'orb', palette: ['#8fd66a', '#2f6b2a'] },
  { id: 'songessereins', rarity: 'mythic', shape: 'moon', palette: ['#a6c8ff', '#4b3fb0'] },
  { id: 'minihatsune', rarity: 'mythic', shape: 'orb', palette: ['#7fdfdc', '#347b85'] },
  { id: 'zee', rarity: 'mythic', shape: 'orb', palette: ['#a6c8ff', '#4b3fb0'] },
  { id: 'siroscar', rarity: 'legendary', shape: 'orb', palette: ['#ffb875', '#9b541c'] },
  { id: 'calamordu', rarity: 'epic', shape: 'orb', palette: ['#b58cff', '#5a2fb8'] },
].map((sprite) => {
  const normalSeulement = ['escargophone', 'songessereins', 'zee'].includes(sprite.id);
  return {
    ...sprite,
    dropRate: 0,
    dropUnverified: true,
    variants: normalSeulement ? ['normal'] : ['normal', 'cursed', 'lucky', 'gold'],
    unreleased: [],
    ability: { verified: true },
  };
});

// Figé dès publication : nouveaux couples uniquement en fin de cette liste.
const SLOT_ORDER_ONEPIECE = [
  'frecinette:normal', 'frecinette:cursed', 'frecinette:lucky',
  'pierroquet:normal', 'pierroquet:cursed', 'pierroquet:lucky',
  'barryopoisson:normal', 'barryopoisson:cursed', 'barryopoisson:lucky',
  'nordbere:normal', 'nordbere:cursed', 'nordbere:lucky',
  'orlando:normal', 'orlando:cursed', 'orlando:lucky',
  'carpediem:normal', 'carpediem:cursed', 'carpediem:lucky',
  'marqueswell:normal', 'marqueswell:cursed', 'marqueswell:lucky',
  'minicrapoulpe:normal', 'minicrapoulpe:cursed', 'minicrapoulpe:lucky',
  'lilflacko:normal', 'lilflacko:cursed', 'lilflacko:lucky',
  'liluzivertjr:normal', 'liluzivertjr:cursed', 'liluzivertjr:lucky',
  'tadore:normal', 'tadore:cursed', 'tadore:lucky',
  'escargophone:normal', 'songessereins:normal',
  'minihatsune:normal', 'minihatsune:lucky', 'minihatsune:cursed', 'minihatsune:gold',
  'zee:normal', 'siroscar:normal', 'calamordu:normal',
  'siroscar:lucky', 'siroscar:cursed', 'siroscar:gold',
  'calamordu:lucky', 'calamordu:cursed', 'calamordu:gold',
  'frecinette:gold', 'pierroquet:gold', 'barryopoisson:gold', 'nordbere:gold',
  'orlando:gold', 'carpediem:gold', 'marqueswell:gold', 'minicrapoulpe:gold',
  'lilflacko:gold', 'liluzivertjr:gold', 'tadore:gold',
];

/*
 * Fortnite Infinité — Saison 1 (Chapitre 8 Saison 1), relevé Neko-V du 6 décembre 2026.
 * 10 familles d'esprits / 21 cases (Normal + Infinité pour chacune, plus Requiem pour Nox).
 * Les taux « none » du site source restent non confirmés.
 */
const VARIANTS_INFINITE = [
  { id: 'normal', accent: '#8ab4ff' },
  { id: 'infinite', accent: '#f45bff' },
  { id: 'requiem', accent: '#8f6bff' },
  { id: 'frozen', accent: '#86ddff' },
];

const SPRITES_INFINITE = [
  { id: 'fixem', rarity: 'rare', shape: 'orb', palette: ['#ffad5a', '#a14e12'] },
  { id: 'specks', rarity: 'rare', shape: 'glasses', palette: ['#7be0ff', '#2b6cb0'] },
  { id: 'stitchup', rarity: 'rare', shape: 'orb', palette: ['#86efac', '#1f7a4c'] },
  { id: 'burdie', rarity: 'epic', shape: 'duck', palette: ['#93c5fd', '#2563eb'] },
  { id: 'durrry', rarity: 'epic', shape: 'orb', palette: ['#facc15', '#b45309'] },
  { id: 'maddival', rarity: 'epic', shape: 'shield', palette: ['#c4b5fd', '#5b21b6'] },
  { id: 'cammo', rarity: 'legendary', shape: 'helmet', palette: ['#86c77c', '#2d5730'] },
  { id: 'dirk', rarity: 'legendary', shape: 'ghost', palette: ['#60a5fa', '#1e3a8a'] },
  { id: 'nox', rarity: 'legendary', shape: 'moon', palette: ['#60a5fa', '#1d4ed8'] },
  { id: 'fin', rarity: 'mythic', shape: 'bolt', palette: ['#63e6ff', '#d946ef'] },
  { id: 'pepp', rarity: 'rare', shape: 'orb', palette: ['#ff914b', '#a33218'] },
  { id: 'chiri', rarity: 'legendary', shape: 'orb', palette: ['#f5a6c5', '#a84671'] },
  { id: 'snowbud', rarity: 'legendary', shape: 'orb', palette: ['#dff6ff', '#69a5cf'] },
  { id: 'glitch', rarity: 'mythic', shape: 'orb', palette: ['#b2a1ff', '#5a3f9f'] },
].map((sprite) => ({
  ...sprite,
  dropRate: 0,
  dropUnverified: true,
  variants: sprite.id === 'nox' ? ['normal', 'requiem', 'frozen'] :
    sprite.id === 'fin' ? ['normal'] : ['normal', 'infinite'],
  unreleased: sprite.id === 'nox' ? ['infinite'] :
    sprite.id === 'fin' ? ['infinite', 'frozen'] : ['frozen'],
  ability: { verified: true },
}));

// Figé dès publication : nouveaux couples uniquement en fin de cette liste.
const SLOT_ORDER_INFINITE = [
  'fixem:normal', 'fixem:infinite',
  'specks:normal', 'specks:infinite',
  'stitchup:normal', 'stitchup:infinite',
  'burdie:normal', 'burdie:infinite',
  'durrry:normal', 'durrry:infinite',
  'maddival:normal', 'maddival:infinite',
  'cammo:normal', 'cammo:infinite',
  'dirk:normal', 'dirk:infinite',
  'nox:normal', 'nox:infinite', 'nox:requiem',
  'fin:normal', 'fin:infinite',
  'pepp:normal', 'pepp:infinite',
  'chiri:normal', 'chiri:infinite',
  'snowbud:normal', 'snowbud:infinite',
  'glitch:normal', 'glitch:infinite',
  'fixem:frozen', 'specks:frozen', 'stitchup:frozen', 'burdie:frozen',
  'durrry:frozen', 'maddival:frozen', 'cammo:frozen', 'dirk:frozen',
  'nox:frozen', 'fin:frozen', 'pepp:frozen', 'chiri:frozen',
  'snowbud:frozen', 'glitch:frozen',
];

export const SAISONS = [
  {
    id: 'infinite',
    nom: 'Infinité S1',
    sousTitre: 'Chapitre 8',
    cle: 'spiritdex:infinite',
    codeVersion: 6, // version de partage unique, pas un numéro de saison officiel
    encours: true,
    sprites: SPRITES_INFINITE,
    variants: VARIANTS_INFINITE,
    renames: {},
    variantRenames: {},
    slotOrder: SLOT_ORDER_INFINITE,
    dataDate: '2026-12-21',
    dropDate: '',
    codes: [],
    cleCodes: 'spiritdex:codes:infinite',
    // Anciens esprits réintroduits pendant la saison — leur progression reste
    // liée à leur saison d'origine (`saison`), et `depuis` (AAAA-MM-JJ, heure
    // locale) déclenche automatiquement l'activation à la date prévue.
    ressorties: [
      { saison: 's3', id: 'water', depuis: '2026-12-05' },
      { saison: 's3', id: 'ghost', depuis: '2026-12-05' },
      { saison: 's3', id: 'peely', depuis: '2026-12-05' },
      { saison: 's3', id: 'air', depuis: '2026-12-12' },
      { saison: 's3', id: 'seven', depuis: '2026-12-12' },
      { saison: 's3', id: 'aura', depuis: '2026-12-12' },
      { saison: 's3', id: 'zeropoint', depuis: '2026-12-12' },
    ],
  },
  {
    id: 'onepiece',
    nom: 'Saison One Piece',
    sousTitre: 'Sprites',
    cle: 'spiritdex:onepiece',
    codeVersion: 5, // version de partage unique, pas un numéro de saison officiel
    encours: false,
    sprites: SPRITES_ONEPIECE,
    variants: VARIANTS_ONEPIECE,
    renames: {},
    variantRenames: {},
    slotOrder: SLOT_ORDER_ONEPIECE,
    dataDate: '2026-11-28',
    dropDate: '',
    codes: [],
    cleCodes: 'spiritdex:codes:onepiece',
  },
  {
    id: 's4',
    nom: 'Saison 4',
    sousTitre: 'Override',
    cle: 'spiritdex:s4',
    codeVersion: 4,
    encours: false,
    sprites: SPRITES_S4,
    variants: VARIANTS_S4,
    renames: RENAMES_S4,
    variantRenames: VARIANT_RENAMES_S4,
    slotOrder: SLOT_ORDER_S4,
    dataDate: DATA_DATE_S4,
    dropDate: DROP_DATE_S4,
    codes: CODES_S4,
    cleCodes: 'spiritdex:codes:s4',
  },
  {
    id: 's3',
    nom: 'Saison 3',
    sousTitre: 'Sprites',
    cle: 'sprite-tracker:v3', // historique : ne jamais renommer
    codeVersion: 3,
    encours: false,
    sprites: SPRITES_S3,
    variants: VARIANTS_S3,
    renames: RENAMES_S3,
    variantRenames: VARIANT_RENAMES_S3,
    slotOrder: SLOT_ORDER_S3,
    dataDate: DATA_DATE_S3,
    dropDate: DROP_DATE_S3,
    codes: CODES_S3,
    cleCodes: 'spiritdex:codes:s3',
  },
];

export const SAISON_DEFAUT = 'infinite';
export const getSaison = (id) => SAISONS.find((s) => s.id === id) || SAISONS[0];

/** Date du jour au format ISO local `AAAA-MM-JJ` (évite les décalages UTC à minuit). */
export function localDateIso(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Résout les ressorties configurées sur une saison pour une date locale donnée.
 * Les entrées dont `depuis <= dateIso` sont actives ; les suivantes restent
 * programmées jusqu'à cette date.
 */
export function ressortiesPour(saison = SAISON, dateIso = localDateIso()) {
  const toutes = [];
  for (const r of saison.ressorties || []) {
    const origine = SAISONS.find((s) => s.id === r.saison);
    const sprite = origine?.sprites.find((sp) => sp.id === r.id);
    if (!origine || !sprite) continue;
    const actif = !r.depuis || r.depuis <= dateIso;
    toutes.push({ origine, sprite, depuis: r.depuis || '', actif });
  }
  return {
    toutes,
    actives: toutes.filter((x) => x.actif),
    aVenir: toutes.filter((x) => !x.actif),
  };
}

/*
 * Ces liaisons sont volontairement `let` : les modules ES les exposent de façon
 * vive, si bien que changer de saison ici met à jour tous les fichiers qui les
 * importent, sans qu'aucun n'ait à être modifié.
 */
export let SAISON = SAISONS[0];
export let SPRITES = [];
export let VARIANTS = [];
export let RENAMES = {};
export let VARIANT_RENAMES = {};
export let DATA_DATE = '';
export let DROP_DATE = '';
export let SPRITE_INDEX = {};
export let VARIANT_INDEX = {};
export let TOTAL_SLOTS = 0;
export let ALL_SLOTS = [];
export let BIT_SLOTS = [];
export let SLOT_ORDER = [];
export let CODES = [];

export const RARITY_INDEX = Object.fromEntries(RARITIES.map((r, i) => [r.id, { ...r, order: i }]));

/** Variantes non publiées d'un Sprite (tableau vide par défaut). */
export const unreleasedOf = (sprite) => sprite.unreleased || [];

/** Bascule sur une saison et recalcule tout ce qui en dépend. */
export function setSaison(id) {
  SAISON = getSaison(id);

  SPRITES = SAISON.sprites;
  VARIANTS = SAISON.variants;
  RENAMES = SAISON.renames;
  VARIANT_RENAMES = SAISON.variantRenames;
  DATA_DATE = SAISON.dataDate;
  DROP_DATE = SAISON.dropDate;
  SLOT_ORDER = SAISON.slotOrder;
  CODES = SAISON.codes;

  SPRITE_INDEX = Object.fromEntries(SPRITES.map((s) => [s.id, s]));
  VARIANT_INDEX = Object.fromEntries(VARIANTS.map((v, i) => [v.id, { ...v, order: i }]));
  TOTAL_SLOTS = SPRITES.reduce((n, s) => n + s.variants.length, 0);

  // Ordre figé d'abord, puis les cases apparues depuis — voir SLOT_ORDER_S3.
  const courantes = [
    ...SPRITES.flatMap((s) => s.variants.map((v) => `${s.id}:${v}`)),
    ...SPRITES.flatMap((s) => unreleasedOf(s).map((v) => `${s.id}:${v}`)),
  ];
  ALL_SLOTS = [
    ...SLOT_ORDER,
    ...courantes.filter((slot) => !SLOT_ORDER.includes(slot) && !SLOT_ORDER.some((o) => migrateSlot(o) === slot)),
  ];
  BIT_SLOTS = ALL_SLOTS.map(migrateSlot);

  return SAISON;
}

setSaison(SAISON_DEFAUT);
