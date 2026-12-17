/*
 * Service worker — généré par tools/gen-sw.mjs, ne pas modifier à la main.
 *
 * Stratégie :
 *   - navigations  : réseau d'abord, cache en secours (permet l'usage hors ligne)
 *   - autres URL   : cache d'abord, puis réseau (les assets sont versionnés)
 */

const BUILD = '__BUILD__';
const CACHE = 'sprite-tracker-' + BUILD;

// 401 fichiers, dont 382 illustrations.
const FILES = [
  "./",
  "index.html",
  "fr/",
  "fr/index.html",
  "fr/manifest.webmanifest",
  "assets/css/styles.css",
  "assets/js/app.js",
  "assets/js/art.js",
  "assets/js/data.js",
  "assets/js/i18n.js",
  "assets/js/pwa.js",
  "assets/js/salon.js",
  "assets/js/store.js",
  "assets/js/version.js",
  "assets/img/favicon.svg",
  "assets/img/icon-192.png",
  "assets/img/icon-512.png",
  "assets/img/icon-maskable-512.png",
  "assets/img/apple-touch-icon.png",
  "assets/sprites/adventure_bountyhunter.webp",
  "assets/sprites/adventure_cheatmaster.webp",
  "assets/sprites/adventure_gold.webp",
  "assets/sprites/adventure_loothacker.webp",
  "assets/sprites/adventure_normal.webp",
  "assets/sprites/adventure_quack.webp",
  "assets/sprites/adventure_trickortreat.webp",
  "assets/sprites/air_galaxy.webp",
  "assets/sprites/air_gold.webp",
  "assets/sprites/air_gummy.webp",
  "assets/sprites/air_holofoil.webp",
  "assets/sprites/air_normal.webp",
  "assets/sprites/aura_galaxy.webp",
  "assets/sprites/aura_gem.webp",
  "assets/sprites/aura_gold.webp",
  "assets/sprites/aura_gummy.webp",
  "assets/sprites/aura_normal.webp",
  "assets/sprites/barryopoisson_cursed.webp",
  "assets/sprites/barryopoisson_gold.webp",
  "assets/sprites/barryopoisson_lucky.webp",
  "assets/sprites/barryopoisson_normal.webp",
  "assets/sprites/batman_cube.webp",
  "assets/sprites/batman_galaxy.webp",
  "assets/sprites/batman_gold.webp",
  "assets/sprites/batman_gummy.webp",
  "assets/sprites/batman_holofoil.webp",
  "assets/sprites/batman_normal.webp",
  "assets/sprites/birthday_bountyhunter.webp",
  "assets/sprites/birthday_cheatmaster.webp",
  "assets/sprites/birthday_gold.webp",
  "assets/sprites/birthday_loothacker.webp",
  "assets/sprites/birthday_normal.webp",
  "assets/sprites/birthday_trickortreat.webp",
  "assets/sprites/blinky_bountyhunter.webp",
  "assets/sprites/blinky_cheatmaster.webp",
  "assets/sprites/blinky_gold.webp",
  "assets/sprites/blinky_loothacker.webp",
  "assets/sprites/blinky_normal.webp",
  "assets/sprites/blinky_trickortreat.webp",
  "assets/sprites/boss_cube.webp",
  "assets/sprites/boss_galaxy.webp",
  "assets/sprites/boss_gold.webp",
  "assets/sprites/boss_gummy.webp",
  "assets/sprites/boss_normal.webp",
  "assets/sprites/burdie_frozen.webp",
  "assets/sprites/burdie_infinite.webp",
  "assets/sprites/burdie_normal.webp",
  "assets/sprites/bush_bountyhunter.webp",
  "assets/sprites/bush_cheatmaster.webp",
  "assets/sprites/bush_gold.webp",
  "assets/sprites/bush_loothacker.webp",
  "assets/sprites/bush_normal.webp",
  "assets/sprites/bush_quack.webp",
  "assets/sprites/bush_trickortreat.webp",
  "assets/sprites/calamordu_cursed.webp",
  "assets/sprites/calamordu_gold.webp",
  "assets/sprites/calamordu_lucky.webp",
  "assets/sprites/calamordu_normal.webp",
  "assets/sprites/cammo_frozen.webp",
  "assets/sprites/cammo_infinite.webp",
  "assets/sprites/cammo_normal.webp",
  "assets/sprites/carpediem_cursed.webp",
  "assets/sprites/carpediem_gold.webp",
  "assets/sprites/carpediem_lucky.webp",
  "assets/sprites/carpediem_normal.webp",
  "assets/sprites/chiri_frozen.webp",
  "assets/sprites/chiri_infinite.webp",
  "assets/sprites/chiri_normal.webp",
  "assets/sprites/crash_bountyhunter.webp",
  "assets/sprites/crash_cheatmaster.webp",
  "assets/sprites/crash_gold.webp",
  "assets/sprites/crash_loothacker.webp",
  "assets/sprites/crash_normal.webp",
  "assets/sprites/crash_trickortreat.webp",
  "assets/sprites/crown_bountyhunter.webp",
  "assets/sprites/crown_cheatmaster.webp",
  "assets/sprites/crown_gold.webp",
  "assets/sprites/crown_loothacker.webp",
  "assets/sprites/crown_normal.webp",
  "assets/sprites/crown_trickortreat.webp",
  "assets/sprites/deer_bountyhunter.webp",
  "assets/sprites/deer_cheatmaster.webp",
  "assets/sprites/deer_gold.webp",
  "assets/sprites/deer_loothacker.webp",
  "assets/sprites/deer_normal.webp",
  "assets/sprites/deer_trickortreat.webp",
  "assets/sprites/demon_galaxy.webp",
  "assets/sprites/demon_gem.webp",
  "assets/sprites/demon_gold.webp",
  "assets/sprites/demon_gummy.webp",
  "assets/sprites/demon_normal.webp",
  "assets/sprites/dirk_frozen.webp",
  "assets/sprites/dirk_infinite.webp",
  "assets/sprites/dirk_normal.webp",
  "assets/sprites/dream_cube.webp",
  "assets/sprites/dream_galaxy.webp",
  "assets/sprites/dream_gold.webp",
  "assets/sprites/dream_gummy.webp",
  "assets/sprites/dream_normal.webp",
  "assets/sprites/duck_galaxy.webp",
  "assets/sprites/duck_gem.webp",
  "assets/sprites/duck_gold.webp",
  "assets/sprites/duck_gummy.webp",
  "assets/sprites/duck_normal.webp",
  "assets/sprites/dumpsterdive_bountyhunter.webp",
  "assets/sprites/dumpsterdive_cheatmaster.webp",
  "assets/sprites/dumpsterdive_gold.webp",
  "assets/sprites/dumpsterdive_loothacker.webp",
  "assets/sprites/dumpsterdive_normal.webp",
  "assets/sprites/dumpsterdive_trickortreat.webp",
  "assets/sprites/durrry_frozen.webp",
  "assets/sprites/durrry_infinite.webp",
  "assets/sprites/durrry_normal.webp",
  "assets/sprites/earth_cube.webp",
  "assets/sprites/earth_galaxy.webp",
  "assets/sprites/earth_gem.webp",
  "assets/sprites/earth_gold.webp",
  "assets/sprites/earth_gummy.webp",
  "assets/sprites/earth_normal.webp",
  "assets/sprites/earth_quack.webp",
  "assets/sprites/eightbit_bountyhunter.webp",
  "assets/sprites/eightbit_cheatmaster.webp",
  "assets/sprites/eightbit_gold.webp",
  "assets/sprites/eightbit_loothacker.webp",
  "assets/sprites/eightbit_normal.webp",
  "assets/sprites/eightbit_trickortreat.webp",
  "assets/sprites/escargophone_normal.webp",
  "assets/sprites/fin_frozen.webp",
  "assets/sprites/fin_infinite.webp",
  "assets/sprites/fin_normal.webp",
  "assets/sprites/fire_cube.webp",
  "assets/sprites/fire_galaxy.webp",
  "assets/sprites/fire_gold.webp",
  "assets/sprites/fire_gummy.webp",
  "assets/sprites/fire_holofoil.webp",
  "assets/sprites/fire_normal.webp",
  "assets/sprites/fire_quack.webp",
  "assets/sprites/fishy_cube.webp",
  "assets/sprites/fishy_galaxy.webp",
  "assets/sprites/fishy_gold.webp",
  "assets/sprites/fishy_gummy.webp",
  "assets/sprites/fishy_normal.webp",
  "assets/sprites/fixem_frozen.webp",
  "assets/sprites/fixem_infinite.webp",
  "assets/sprites/fixem_normal.webp",
  "assets/sprites/frecinette_cursed.webp",
  "assets/sprites/frecinette_gold.webp",
  "assets/sprites/frecinette_lucky.webp",
  "assets/sprites/frecinette_normal.webp",
  "assets/sprites/ghost_galaxy.webp",
  "assets/sprites/ghost_gold.webp",
  "assets/sprites/ghost_gummy.webp",
  "assets/sprites/ghost_holofoil.webp",
  "assets/sprites/ghost_normal.webp",
  "assets/sprites/glitch_frozen.webp",
  "assets/sprites/glitch_infinite.webp",
  "assets/sprites/glitch_normal.webp",
  "assets/sprites/honey_bountyhunter.webp",
  "assets/sprites/honey_cheatmaster.webp",
  "assets/sprites/honey_gold.webp",
  "assets/sprites/honey_loothacker.webp",
  "assets/sprites/honey_normal.webp",
  "assets/sprites/honey_trickortreat.webp",
  "assets/sprites/ironmouse_normal.webp",
  "assets/sprites/jackrabbit_bountyhunter.webp",
  "assets/sprites/jackrabbit_cheatmaster.webp",
  "assets/sprites/jackrabbit_gold.webp",
  "assets/sprites/jackrabbit_loothacker.webp",
  "assets/sprites/jackrabbit_normal.webp",
  "assets/sprites/jackrabbit_trickortreat.webp",
  "assets/sprites/johnwick_normal.webp",
  "assets/sprites/jonesy_bountyhunter.webp",
  "assets/sprites/jonesy_cheatmaster.webp",
  "assets/sprites/jonesy_gold.webp",
  "assets/sprites/jonesy_loothacker.webp",
  "assets/sprites/jonesy_normal.webp",
  "assets/sprites/jonesy_quack.webp",
  "assets/sprites/jonesy_trickortreat.webp",
  "assets/sprites/killswitch_bountyhunter.webp",
  "assets/sprites/killswitch_cheatmaster.webp",
  "assets/sprites/killswitch_gold.webp",
  "assets/sprites/killswitch_loothacker.webp",
  "assets/sprites/killswitch_normal.webp",
  "assets/sprites/killswitch_trickortreat.webp",
  "assets/sprites/king_galaxy.webp",
  "assets/sprites/king_gold.webp",
  "assets/sprites/king_gummy.webp",
  "assets/sprites/king_holofoil.webp",
  "assets/sprites/king_normal.webp",
  "assets/sprites/klombo_bountyhunter.webp",
  "assets/sprites/klombo_cheatmaster.webp",
  "assets/sprites/klombo_gold.webp",
  "assets/sprites/klombo_loothacker.webp",
  "assets/sprites/klombo_normal.webp",
  "assets/sprites/klombo_quack.webp",
  "assets/sprites/klombo_trickortreat.webp",
  "assets/sprites/lilflacko_cursed.webp",
  "assets/sprites/lilflacko_gold.webp",
  "assets/sprites/lilflacko_lucky.webp",
  "assets/sprites/lilflacko_normal.webp",
  "assets/sprites/liluzivertjr_cursed.webp",
  "assets/sprites/liluzivertjr_gold.webp",
  "assets/sprites/liluzivertjr_lucky.webp",
  "assets/sprites/liluzivertjr_normal.webp",
  "assets/sprites/llama_galaxy.webp",
  "assets/sprites/llama_gem.webp",
  "assets/sprites/llama_gold.webp",
  "assets/sprites/llama_gummy.webp",
  "assets/sprites/llama_normal.webp",
  "assets/sprites/maddival_frozen.webp",
  "assets/sprites/maddival_infinite.webp",
  "assets/sprites/maddival_normal.webp",
  "assets/sprites/marqueswell_cursed.webp",
  "assets/sprites/marqueswell_gold.webp",
  "assets/sprites/marqueswell_lucky.webp",
  "assets/sprites/marqueswell_normal.webp",
  "assets/sprites/megaman_normal.webp",
  "assets/sprites/minicrapoulpe_cursed.webp",
  "assets/sprites/minicrapoulpe_gold.webp",
  "assets/sprites/minicrapoulpe_lucky.webp",
  "assets/sprites/minicrapoulpe_normal.webp",
  "assets/sprites/minihatsune_cursed.webp",
  "assets/sprites/minihatsune_gold.webp",
  "assets/sprites/minihatsune_lucky.webp",
  "assets/sprites/minihatsune_normal.webp",
  "assets/sprites/morgana_bountyhunter.webp",
  "assets/sprites/morgana_cheatmaster.webp",
  "assets/sprites/morgana_gold.webp",
  "assets/sprites/morgana_loothacker.webp",
  "assets/sprites/morgana_normal.webp",
  "assets/sprites/morgana_trickortreat.webp",
  "assets/sprites/nordbere_cursed.webp",
  "assets/sprites/nordbere_gold.webp",
  "assets/sprites/nordbere_lucky.webp",
  "assets/sprites/nordbere_normal.webp",
  "assets/sprites/nox_frozen.webp",
  "assets/sprites/nox_infinite.webp",
  "assets/sprites/nox_normal.webp",
  "assets/sprites/nox_requiem.webp",
  "assets/sprites/onewishwillow_bountyhunter.webp",
  "assets/sprites/onewishwillow_cheatmaster.webp",
  "assets/sprites/onewishwillow_gold.webp",
  "assets/sprites/onewishwillow_loothacker.webp",
  "assets/sprites/onewishwillow_normal.webp",
  "assets/sprites/onewishwillow_trickortreat.webp",
  "assets/sprites/onigiri_bountyhunter.webp",
  "assets/sprites/onigiri_cheatmaster.webp",
  "assets/sprites/onigiri_gold.webp",
  "assets/sprites/onigiri_loothacker.webp",
  "assets/sprites/onigiri_normal.webp",
  "assets/sprites/onigiri_trickortreat.webp",
  "assets/sprites/orlando_cursed.webp",
  "assets/sprites/orlando_gold.webp",
  "assets/sprites/orlando_lucky.webp",
  "assets/sprites/orlando_normal.webp",
  "assets/sprites/overshield_bountyhunter.webp",
  "assets/sprites/overshield_cheatmaster.webp",
  "assets/sprites/overshield_gold.webp",
  "assets/sprites/overshield_loothacker.webp",
  "assets/sprites/overshield_normal.webp",
  "assets/sprites/overshield_trickortreat.webp",
  "assets/sprites/peanut_normal.webp",
  "assets/sprites/peely_galaxy.webp",
  "assets/sprites/peely_gold.webp",
  "assets/sprites/peely_gummy.webp",
  "assets/sprites/peely_holofoil.webp",
  "assets/sprites/peely_normal.webp",
  "assets/sprites/pepp_frozen.webp",
  "assets/sprites/pepp_infinite.webp",
  "assets/sprites/pepp_normal.webp",
  "assets/sprites/pierroquet_cursed.webp",
  "assets/sprites/pierroquet_gold.webp",
  "assets/sprites/pierroquet_lucky.webp",
  "assets/sprites/pierroquet_normal.webp",
  "assets/sprites/pollo_normal.webp",
  "assets/sprites/pond_bountyhunter.webp",
  "assets/sprites/pond_cheatmaster.webp",
  "assets/sprites/pond_gold.webp",
  "assets/sprites/pond_loothacker.webp",
  "assets/sprites/pond_normal.webp",
  "assets/sprites/pond_trickortreat.webp",
  "assets/sprites/punk_cube.webp",
  "assets/sprites/punk_galaxy.webp",
  "assets/sprites/punk_gem.webp",
  "assets/sprites/punk_gold.webp",
  "assets/sprites/punk_gummy.webp",
  "assets/sprites/punk_normal.webp",
  "assets/sprites/reaper_cube.webp",
  "assets/sprites/reaper_galaxy.webp",
  "assets/sprites/reaper_gem.webp",
  "assets/sprites/reaper_gold.webp",
  "assets/sprites/reaper_gummy.webp",
  "assets/sprites/reaper_holofoil.webp",
  "assets/sprites/reaper_normal.webp",
  "assets/sprites/seven_galaxy.webp",
  "assets/sprites/seven_gold.webp",
  "assets/sprites/seven_gummy.webp",
  "assets/sprites/seven_holofoil.webp",
  "assets/sprites/seven_normal.webp",
  "assets/sprites/shadow_bountyhunter.webp",
  "assets/sprites/shadow_cheatmaster.webp",
  "assets/sprites/shadow_gold.webp",
  "assets/sprites/shadow_loothacker.webp",
  "assets/sprites/shadow_normal.webp",
  "assets/sprites/shadow_trickortreat.webp",
  "assets/sprites/siroscar_cursed.webp",
  "assets/sprites/siroscar_gold.webp",
  "assets/sprites/siroscar_lucky.webp",
  "assets/sprites/siroscar_normal.webp",
  "assets/sprites/snowbud_frozen.webp",
  "assets/sprites/snowbud_infinite.webp",
  "assets/sprites/snowbud_normal.webp",
  "assets/sprites/songessereins_normal.webp",
  "assets/sprites/sonic_bountyhunter.webp",
  "assets/sprites/sonic_cheatmaster.webp",
  "assets/sprites/sonic_gold.webp",
  "assets/sprites/sonic_loothacker.webp",
  "assets/sprites/sonic_normal.webp",
  "assets/sprites/sonic_trickortreat.webp",
  "assets/sprites/specks_frozen.webp",
  "assets/sprites/specks_infinite.webp",
  "assets/sprites/specks_normal.webp",
  "assets/sprites/spookydash_bountyhunter.webp",
  "assets/sprites/spookydash_cheatmaster.webp",
  "assets/sprites/spookydash_gold.webp",
  "assets/sprites/spookydash_loothacker.webp",
  "assets/sprites/spookydash_normal.webp",
  "assets/sprites/spookydash_quack.webp",
  "assets/sprites/spookydash_trickortreat.webp",
  "assets/sprites/stitchup_frozen.webp",
  "assets/sprites/stitchup_infinite.webp",
  "assets/sprites/stitchup_normal.webp",
  "assets/sprites/stormscout_bountyhunter.webp",
  "assets/sprites/stormscout_cheatmaster.webp",
  "assets/sprites/stormscout_gold.webp",
  "assets/sprites/stormscout_loothacker.webp",
  "assets/sprites/stormscout_normal.webp",
  "assets/sprites/stormscout_trickortreat.webp",
  "assets/sprites/striker_galaxy.webp",
  "assets/sprites/striker_gold.webp",
  "assets/sprites/striker_gummy.webp",
  "assets/sprites/striker_holofoil.webp",
  "assets/sprites/striker_normal.webp",
  "assets/sprites/tadore_cursed.webp",
  "assets/sprites/tadore_gold.webp",
  "assets/sprites/tadore_lucky.webp",
  "assets/sprites/tadore_normal.webp",
  "assets/sprites/tails_bountyhunter.webp",
  "assets/sprites/tails_cheatmaster.webp",
  "assets/sprites/tails_gold.webp",
  "assets/sprites/tails_loothacker.webp",
  "assets/sprites/tails_normal.webp",
  "assets/sprites/tails_trickortreat.webp",
  "assets/sprites/vampire_bountyhunter.webp",
  "assets/sprites/vampire_cheatmaster.webp",
  "assets/sprites/vampire_gold.webp",
  "assets/sprites/vampire_loothacker.webp",
  "assets/sprites/vampire_normal.webp",
  "assets/sprites/vampire_trickortreat.webp",
  "assets/sprites/vinijr_normal.webp",
  "assets/sprites/water_galaxy.webp",
  "assets/sprites/water_gem.webp",
  "assets/sprites/water_gold.webp",
  "assets/sprites/water_gummy.webp",
  "assets/sprites/water_holofoil.webp",
  "assets/sprites/water_normal.webp",
  "assets/sprites/water_quack.webp",
  "assets/sprites/xray_bountyhunter.webp",
  "assets/sprites/xray_cheatmaster.webp",
  "assets/sprites/xray_gold.webp",
  "assets/sprites/xray_loothacker.webp",
  "assets/sprites/xray_normal.webp",
  "assets/sprites/xray_trickortreat.webp",
  "assets/sprites/zee_normal.webp",
  "assets/sprites/zeropoint_cube.webp",
  "assets/sprites/zeropoint_galaxy.webp",
  "assets/sprites/zeropoint_gem.webp",
  "assets/sprites/zeropoint_gold.webp",
  "assets/sprites/zeropoint_gummy.webp",
  "assets/sprites/zeropoint_holofoil.webp",
  "assets/sprites/zeropoint_normal.webp",
  "assets/sprites/zeropoint_quack.webp"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // addAll échoue en bloc si une seule requête rate : on tolère les manques.
      await Promise.all(
        FILES.map((f) => cache.add(new Request(f, { cache: 'reload' })).catch(() => {}))
      );
      // Pas de skipWaiting() ici : la nouvelle version reste « en attente » pour
      // que la page puisse proposer la mise à jour au lieu de l'imposer. C'est
      // le message 'skip-waiting' plus bas qui la déclenche.
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const noms = await caches.keys();
      await Promise.all(
        noms.filter((n) => n.startsWith('sprite-tracker-') && n !== CACHE).map((n) => caches.delete(n))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  // Le manifeste porte le nom et l'icône de l'application installée. Android
  // le relit régulièrement pour décider s'il faut mettre à jour le raccourci ;
  // servi depuis le cache, il y verrait toujours l'ancienne version et ne
  // renommerait jamais l'application. Réseau d'abord, cache en secours.
  if (url.pathname.endsWith('.webmanifest')) {
    event.respondWith(
      (async () => {
        try {
          const net = await fetch(req);
          if (net.ok) (await caches.open(CACHE)).put(req, net.clone());
          return net;
        } catch {
          return (await caches.match(req)) || Response.error();
        }
      })()
    );
    return;
  }

  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const net = await fetch(req);
          const cache = await caches.open(CACHE);
          cache.put(req, net.clone());
          return net;
        } catch {
          return (await caches.match(req)) || (await caches.match('fr/')) || Response.error();
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      // Correspondance exacte, version comprise.
      const hit = await caches.match(req);
      if (hit) return hit;

      try {
        const net = await fetch(req);
        if (net.ok) (await caches.open(CACHE)).put(req, net.clone());
        return net;
      } catch {
        // Hors ligne seulement : on accepte une autre version du même fichier,
        // faute de mieux. Tant qu'on a le réseau, jamais — sinon une page
        // fraîche se retrouverait servie avec du code périmé, et planterait.
        return (await caches.match(req, { ignoreSearch: true })) || Response.error();
      }
    })()
  );
});

// Permet à la page de demander l'activation immédiate d'une nouvelle version.
self.addEventListener('message', (e) => {
  if (e.data === 'skip-waiting') self.skipWaiting();
});
