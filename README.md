# PokéAtlas

An open-source Pokémon game wiki built with **React**, **Vite** and **Tailwind CSS**. It now covers **all five core Generation III titles**: Pokémon Ruby, Sapphire, Emerald, FireRed and LeafGreen. Both Hoenn and Kanto are documented, with version-exclusive content labeled. All interface text is in English.

PokéAtlas is an unofficial fan project. It is not affiliated with, endorsed by, or connected to Nintendo, Game Freak, The Pokémon Company, GameFAQs, Fandom, Serebii.net or Bulbapedia.

---

## What is inside

Each supported game currently includes:

- **National Pokédex** — all 386 obtainable species with Generation III types, base stats, abilities, Egg Groups, evolution chains, level-up moves, TM/HM compatibility and Egg Moves.
- **Attackdex** — all 354 Generation III moves with effects, target, flags, contest data, and version-specific learners (modeled after Serebii's Attackdex).
- **Abilities & Items** — 76 Generation III abilities and version-specific item lists (309 in Emerald, 281 in Ruby/Sapphire).
- **Hoenn & Kanto atlas** — 189 Pokéarth locations (99 Hoenn + 90 Kanto), each with its own detail page: exits, local map image (with offline fallback), version-specific wild Pokémon (species/rate/level), items, and complete trainer rosters.
- **Gyms & Elite Four** — version-specific rosters, movesets and held items (including Wallace vs. Juan and Steven vs. Wallace as Champion).
- **Battle Frontier** — seven facilities and Frontier Brains in Emerald; the Battle Tower only in Ruby/Sapphire.
- **Version Exclusives** — species unique to Ruby or Sapphire, with the partner version required to complete the Pokédex.
- **Contests, Tips, Glossary** — contest categories/ranks, the Generation III type chart, cloning glitch notes and terminology.
- **Training & Breeding** — EV/IV rules, natures, vitamins, EV-reducing berries, Egg Groups and inheritance rules.
- **Pickup & Hidden Items** — reward tables by level/floor and every Itemfinder location in Hoenn.
- **GameShark & Action Replay** — curated version-labeled code sets for Ruby, Sapphire and Emerald.
- **Global search** (`⌘K` / `Ctrl+K`) across pages, Pokémon, moves, abilities, items and worlds.
- **Unified coverage** — one wiki for all five Generation III games. There is no game toggle; version-exclusive content is labeled (e.g. “Emerald only”, “FireRed & LeafGreen only”) while shared content has no label.
- **Compact walkthrough reader** — three storylines (Emerald / Ruby & Sapphire / FireRed & LeafGreen) with one chapter visible at a time, step-by-step instructions, rewards and boss notes.
- **Light & dark themes** — toggle with the sun/moon button in the header. The choice is stored in `localStorage` and applied before first paint.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

Node 20+ is recommended. No API keys or backend are required; everything runs client-side.

### Fully offline

All data and visual assets used to render the wiki are bundled in the repo:

- Pokédex, moves, abilities, items, locations and guide-derived facts live in local JSON/JS files.
- All 386 Generation III sprites (PNG, 1.5 MB) and all 386 official artwork images (WebP q80, 8 MB) are in `public/sprites/pokemon/`.
- The Outfit and Plus Jakarta Sans fonts are in `public/fonts/`.

No network requests are needed to view the site. External links in the UI are only outbound citations to the original sources. To refresh the sprite/artwork snapshot, run `node scripts/download-assets.mjs` once while online.

### Themes

The header contains a theme toggle (sun/moon). The active theme is saved under `pokeatlas.theme` in `localStorage` and set on `<html data-theme>` by an inline script before React loads, so there is no flash of the wrong theme. Theme colors are driven by CSS custom properties in `src/index.css`; third-party color utilities are remapped for light mode.

---

## Data sources & attribution

PokéAtlas does not invent game data. It compiles and cross-checks publicly available references. Every page that uses third-party facts links back to the original source.

| Source | Used for | Link |
| --- | --- | --- |
| **GameFAQs** | Version-specific guide archives used as a **knowledge base**: breeding/EV/IV rules, Pickup reward tables, hidden-item locations, cloning notes, GameShark/Action Replay codes. Raw guide text is *not* a wiki section. | [Emerald](https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs) · [Ruby](https://gamefaqs.gamespot.com/gba/471243-pokemon-ruby-version/faqs) · [Sapphire](https://gamefaqs.gamespot.com/gba/563596-pokemon-sapphire-version/faqs) · [FireRed/LeafGreen](https://gamefaqs.gamespot.com/gba/918915-pokemon-fireredleafgreen-version/faqs) |
| **Serebii.net** | Hoenn & Kanto Pokéarth (locations, wild Pokémon, items, trainers, map images), Gym Leader and Elite Four teams, Battle Frontier/Battle Tower, version exclusives, Attackdex-style move data. | [Hoenn Pokéarth](https://www.serebii.net/pokearth/hoenn/) · [Kanto Pokéarth](https://www.serebii.net/pokearth/kanto/) · [Ruby & Sapphire](https://www.serebii.net/rubysapphire/) · [Emerald](https://serebii.net/emerald/) · [FireRed & LeafGreen](https://www.serebii.net/fireredleafgreen/) |
| **Bulbapedia** | Release dates, remake/upper version classification, story synopses and version differences. | [Ruby & Sapphire](https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Ruby_and_Sapphire_Versions) · [Emerald](https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Emerald_Version) · [FireRed & LeafGreen](https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_FireRed_and_LeafGreen_Versions) |
| **veekun / PokéAPI dataset** | Generation III base data: 386 species, 354 moves, 76 abilities, Hoenn Dex numbers, learnsets, Egg Moves and TM/HM numbers. `version_group_id = 6` for Emerald and `5` for Ruby/Sapphire. | [veekun/pokedex](https://github.com/veekun/pokedex) |
| **PokeAPI sprites** | Generation III sprites (64×64) and official artwork used for illustration. | [PokeAPI/sprites](https://github.com/PokeAPI/sprites) |

### How GameFAQs is used

GameFAQs is deliberately **not exposed as a menu or reader section**. Its community guides were read, compared with the structured Generation III dataset, and distilled into the wiki's own pages:

- Breeding/Training FAQ → `Training & Stats`
- Egg Move & Breeding Chain FAQs → `Breeding & Egg Groups`
- Pickup List → `Pickup Rewards`
- Itemfinder FAQ → `Hidden Items`
- Game Mechanics & Cloning guides → `Tips & Tricks`

The original authors retain copyright on their guides. Guide links on those pages point to the original GameFAQs entries.

---

## Project structure

```
src/
  context/GameContext.jsx        # active game + dataset provided to every page
  data/
    typeColors.js                # shared type colors
    games/
      registry.js                # supported games registry
      emerald/                   # Emerald dataset (version group 6)
        index.js, game.js, training.js, pickup.js, guides.js
        pokemon.json, moves.json, abilities.json, items.json
        hiddenItems.json, hoennDex.json, machines.json
      gen3/                      # shared Generation III / Ruby-Sapphire data
        shared.js                # shared arrays + story factory
        rsData.js                # Ruby/Sapphire gyms, Elite Four, Battle Tower
        learnsets-rs.json        # version group 5 learnsets + Egg Moves
        items-rs.json            # items described in Ruby/Sapphire
        pokearth.json            # 99 Hoenn locations
        pokearth-kanto.json      # 90 Kanto / Sevii locations
        learnsets-frlg.json      # version group 7 learnsets + Egg Moves
        items-frlg.json          # items described in FireRed/LeafGreen
        kantoDex.json            # Kanto Dex species IDs 001–151
        frlgData.js              # Kanto gyms, Elite Four, story, exclusives
      ruby/index.js              # Ruby dataset
      sapphire/index.js          # Sapphire dataset
      firered/index.js           # FireRed dataset
      leafgreen/index.js         # LeafGreen dataset
  components/
    Layout.jsx                   # sidebar, header, global search
    UI.jsx                       # shared UI primitives
    pages/                       # one lazily loaded file per page
scripts/
  download-assets.mjs            # refreshes local sprites/artwork while online
  scrape-pokearth.mjs            # refreshes the Hoenn Pokéarth dataset while online
  scrape-pokearth-kanto.mjs      # refreshes the Kanto Pokéarth dataset while online
  local-save-server.mjs          # optional helper used while archiving guide text
public/
  fonts/                         # bundled Outfit + Plus Jakarta Sans woff2
  sprites/pokemon/gen3/          # 386 local Generation III sprites
  sprites/pokemon/official/      # 386 local official artwork images
  gamefaqs/                      # local, gitignored source snapshot (not published)
```

---

## Adding another game

1. Create `src/data/games/<game-id>/` with `index.js`, `game.js` and dataset files.
2. Export a `data` object with the same keys used by the Emerald dataset (`pokemon`, `moves`, `abilities`, `items`, `gameInfo`, `navGroups`, `typeChart`, ...).
3. Register the game in `src/data/games/registry.js`.
4. Import the dataset into `src/context/GameContext.jsx` and add it to `gameData`.

Pages read everything through `useGame()`, so no page needs to be rewritten for a new game.

---

## License & legal notes

- **Code:** MIT — see [LICENSE](LICENSE).
- **Data and assets:** not covered by the MIT license. Pokémon names, sprites, guide text and third-party reference data belong to their respective owners.
- **Raw GameFAQs text:** `public/gamefaqs/` is ignored by Git and is intended only as a local source snapshot for personal reference. Do not commit or redistribute copyrighted guide text without permission.
- **Fan project:** no commercial use, no affiliation with Nintendo or the listed reference sites.

---

## Contributing

Issues and pull requests are welcome. When adding data:

1. Cite the original source in `README.md` or on the relevant page.
2. Prefer structured facts over pasted text.
3. Keep UI copy in English and preserve the multi-game data layout.
4. Run `npm run build` before opening a pull request.

---

## Credits

Built with React, Vite and Tailwind CSS. Thanks to GameFAQs contributors, Serebii.net, Bulbapedia, the veekun/PokéAPI dataset maintainers and the PokeAPI sprite maintainers for making this reference possible.
