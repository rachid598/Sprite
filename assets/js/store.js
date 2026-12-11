/*
 * Persistance locale + encodage du code de partage.
 *
 * Le code de partage est un champ de bits sur ALL_SLOTS (ordre stable défini
 * dans data.js), préfixé d'un octet de version, encodé en base64url. Ajouter un
 * Sprite en fin de liste reste compatible avec les anciens codes ; réordonner
 * ALL_SLOTS ne l'est pas — d'où l'octet de version.
 */

import { BIT_SLOTS, SAISON, migrateSlotFor } from './data.js?v=275a4ad';

/*
 * Chaque saison a sa propre collection, donc sa propre clé — définie dans
 * data.js et jamais renommée. Celle de la Saison 3 garde l'ancien nom du
 * projet : la renommer rendrait invisibles les collections déjà enregistrées,
 * sans le moindre message d'erreur. Un nom affiché change ; une clé, jamais.
 */
const ANCIENNE_CLE = 'sprite-tracker:v2'; // v2 de la Saison 3 uniquement
/*
 * Octet de tête des codes de partage. Il vaut le numéro de la saison, si bien
 * qu'un lien émis dans une saison ne peut pas être relu dans une autre : le
 * décodage échoue proprement au lieu de produire une collection absurde.
 */
const codeVersion = () => SAISON.codeVersion;

/**
 * Charge la collection d'une saison quelconque sans basculer la saison active.
 * @returns {{owned:Set<string>, mastered:Set<string>, updatedAt:number, migrated:boolean}}
 */
export function loadSeason(saison = SAISON) {
  const vide = { owned: new Set(), mastered: new Set(), updatedAt: 0, migrated: false };
  try {
    const raw =
      localStorage.getItem(saison.cle) ||
      (saison.id === 's3' ? localStorage.getItem(ANCIENNE_CLE) : null);
    if (!raw) return vide;
    const parsed = JSON.parse(raw);

    // Les cases sont migrées à la lecture : un Sprite renommé dans data.js ne
    // doit jamais faire disparaître la progression correspondante.
    let migrated = false;
    const migrer = (liste) => {
      const sortie = new Set();
      for (const brut of Array.isArray(liste) ? liste : []) {
        const propre = migrateSlotFor(saison, brut);
        if (propre !== brut) migrated = true; // renommée, ou disparue du jeu
        if (propre) sortie.add(propre);
      }
      return sortie;
    };

    const owned = migrer(parsed.owned);
    // Les sauvegardes v2 ne connaissent pas la maîtrise : tout reste « possédé ».
    const mastered = new Set([...migrer(parsed.mastered)].filter((s) => owned.has(s)));
    return { owned, mastered, updatedAt: Number(parsed.updatedAt) || 0, migrated };
  } catch {
    return vide;
  }
}

/**
 * @returns {{owned:Set<string>, mastered:Set<string>, updatedAt:number, migrated:boolean}}
 * `mastered` est toujours un sous-ensemble de `owned`.
 * `migrated` vaut true si au moins une case portait un ancien nom : l'appelant
 * peut alors réécrire le stockage pour qu'il reparte du vocabulaire courant.
 */
export function load() {
  return loadSeason(SAISON);
}

/** Enregistre la collection d'une saison quelconque dans son propre stockage. */
export function saveSeason(saison, owned, mastered = new Set(), updatedAt = Date.now()) {
  const payload = {
    owned: [...owned],
    mastered: [...mastered].filter((s) => owned.has(s)),
    updatedAt,
  };
  try {
    localStorage.setItem(saison.cle, JSON.stringify(payload));
  } catch {
    /* mode privé ou quota plein : la session reste utilisable en mémoire */
  }
  return payload.updatedAt;
}

/**
 * @param {number} [updatedAt] horodatage à conserver. Sert aux réécritures
 *   techniques (migration) : les inventer plus récents ferait croire à la
 *   synchro que cet appareil est en avance, et il écraserait le serveur.
 */
export function save(owned, mastered = new Set(), updatedAt = Date.now()) {
  return saveSeason(SAISON, owned, mastered, updatedAt);
}

/* ------------------------------------------------------ codes du lobby */

/**
 * Codes déjà saisis, par saison. Stockés à part de la collection : ils n'ont
 * ni variante ni niveau, et un code retiré de la liste ne doit pas faire
 * disparaître le reste.
 *
 * Un identifiant inconnu est écarté à la lecture — même principe que
 * `migrateSlot` : la liste peut s'allonger ou perdre une entrée sans casser
 * ce qui est enregistré.
 */
export function loadCodesFor(saison = SAISON) {
  try {
    const brut = JSON.parse(localStorage.getItem(saison.cleCodes) || '{}');
    const connus = new Set((saison.codes || []).map((c) => c.id));
    return new Set((Array.isArray(brut.used) ? brut.used : []).filter((id) => connus.has(id)));
  } catch {
    return new Set();
  }
}

export function loadCodes() {
  return loadCodesFor(SAISON);
}

export function saveCodes(used) {
  try {
    localStorage.setItem(SAISON.cleCodes, JSON.stringify({ used: [...used] }));
  } catch {
    /* stockage indisponible : la session reste utilisable en mémoire */
  }
}

const PREF_KEY = 'sprite-tracker:prefs';

/** Préférences d'affichage, indépendantes de la collection. */
export function loadPref(name, fallback) {
  try {
    const prefs = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    return name in prefs ? prefs[name] : fallback;
  } catch {
    return fallback;
  }
}

export function savePref(name, value) {
  try {
    const prefs = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    prefs[name] = value;
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  } catch {
    /* stockage indisponible : la préférence vaut pour la session seulement */
  }
}

function bytesToBase64Url(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str) {
  const pad = str.length % 4 ? '='.repeat(4 - (str.length % 4)) : '';
  const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

/*
 * Longueur d'un champ de bits, recalculée à chaque appel : les saisons n'ont pas
 * le même nombre de cases, et une valeur figée au chargement produirait des
 * codes tronqués après un changement de saison.
 */
const octets = () => Math.max(1, Math.ceil(BIT_SLOTS.length / 8));

/**
 * Un octet de version, puis le champ « possédé », puis le champ « maîtrisé ».
 * Les positions viennent de BIT_SLOTS, figé : un code émis aujourd'hui reste
 * lisible après l'ajout de Sprites ou de variantes.
 */
export function encode(owned, mastered = new Set()) {
  const n = octets();
  const bits = new Uint8Array(1 + n * 2);
  bits[0] = codeVersion();
  BIT_SLOTS.forEach((slot, i) => {
    if (!slot) return; // case retirée du jeu : le bit reste à zéro
    if (owned.has(slot)) bits[1 + (i >> 3)] |= 1 << (i & 7);
    if (mastered.has(slot)) bits[1 + n + (i >> 3)] |= 1 << (i & 7);
  });
  return bytesToBase64Url(bits);
}

/**
 * @returns {{owned:Set<string>, mastered:Set<string>}|null}
 *          null si le code est illisible ou d'une autre version.
 */
export function decode(code) {
  try {
    const bytes = base64UrlToBytes(code);
    if (!bytes.length || bytes[0] !== codeVersion()) return null;

    /*
     * Longueur des champs telle qu'elle était À L'ÉMISSION du code, et non
     * telle qu'elle est aujourd'hui : les deux champs sont collés l'un derrière
     * l'autre, donc utiliser la longueur courante décalerait le champ
     * « maîtrisé » dès que l'ajout de cases fait franchir un octet. Un ancien
     * lien se relisait alors de travers, en inventant des cases possédées.
     * Le format est toujours 1 octet de version + deux champs égaux.
     */
    const octetsLus = (bytes.length - 1) / 2;
    if (!Number.isInteger(octetsLus) || octetsLus < 1) return null;

    const owned = new Set();
    const mastered = new Set();
    BIT_SLOTS.forEach((slot, i) => {
      if (!slot) return; // case disparue depuis l'émission du code
      if (i >> 3 >= octetsLus) return; // case apparue après l'émission du code
      const o = bytes[1 + (i >> 3)];
      const m = bytes[1 + octetsLus + (i >> 3)];
      if (o !== undefined && o & (1 << (i & 7))) owned.add(slot);
      if (m !== undefined && m & (1 << (i & 7))) mastered.add(slot);
    });
    // La maîtrise n'a de sens que sur une case possédée.
    for (const s of [...mastered]) if (!owned.has(s)) mastered.delete(s);
    return { owned, mastered };
  } catch {
    return null;
  }
}

/* ---------------------------------------------------- sauvegarde fichier */

const BACKUP_FORMAT = 'sprite-tracker-backup';

/**
 * Objet de sauvegarde, lisible et ré-importable.
 * `sync` contient l'adresse, le salon et le profil : sans eux, la collection
 * stockée sur le serveur serait irrécupérable en cas de perte de l'appareil.
 */
export function buildBackup(owned, mastered = new Set(), sync = null) {
  return {
    format: BACKUP_FORMAT,
    version: codeVersion(),
    saison: SAISON.id,
    exportedAt: new Date().toISOString(),
    count: owned.size,
    masteredCount: mastered.size,
    code: encode(owned, mastered),
    owned: [...owned].sort(),
    mastered: [...mastered].sort(),
    sync: sync ? { url: sync.url, room: sync.room, profile: sync.profile } : null,
  };
}

/**
 * Relit une sauvegarde.
 * @returns {{owned:Set<string>, exportedAt:string}|null} null si le fichier
 *          n'est pas une sauvegarde exploitable.
 */
export function readBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (!data || data.format !== BACKUP_FORMAT) return null;
  // Refus explicite plutôt qu'un import qui viderait la collection : toutes les
  // cases d'une autre saison seraient inconnues, donc écartées une à une.
  if (data.saison && data.saison !== SAISON.id) return { autreSaison: data.saison };

  const valide = (s) => typeof s === 'string' && s.includes(':');
  const lireSync = (d) =>
    d.sync && typeof d.sync === 'object' && d.sync.url && d.sync.room
      ? { url: String(d.sync.url), room: String(d.sync.room), profile: String(d.sync.profile || '') }
      : null;

  // La liste explicite prime ; le code sert de secours s'il manque.
  if (Array.isArray(data.owned)) {
    const owned = new Set(data.owned.filter(valide).map(migrateSlot).filter(Boolean));
    const mastered = new Set(
      (Array.isArray(data.mastered) ? data.mastered : [])
        .filter(valide)
        .map(migrateSlot)
        .filter((s) => s && owned.has(s))
    );
    return { owned, mastered, sync: lireSync(data), exportedAt: data.exportedAt || '' };
  }
  if (typeof data.code === 'string') {
    const lu = decode(data.code);
    if (lu) return { ...lu, sync: lireSync(data), exportedAt: data.exportedAt || '' };
  }
  return null;
}

export function shareUrl(owned, mastered = new Set()) {
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.set('c', encode(owned, mastered));
  return url.toString();
}

/** Lit le code présent dans l'URL, sans le retirer. */
export function readUrlCode() {
  return new URL(window.location.href).searchParams.get('c');
}

/** Retire le paramètre de partage de la barre d'adresse une fois traité. */
export function clearUrlCode() {
  const url = new URL(window.location.href);
  if (!url.searchParams.has('c')) return;
  url.searchParams.delete('c');
  history.replaceState(null, '', url.toString());
}
