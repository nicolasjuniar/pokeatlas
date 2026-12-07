# PokéAtlas

An open-source, game-agnostic Pokémon wiki built with **React**, **Vite** and **Tailwind CSS**. It is designed to host multiple Pokémon titles, but **only Pokémon Emerald is supported today**. All interface text is in English.

PokéAtlas is an unofficial fan project. It is not affiliated with, endorsed by, or connected to Nintendo, Game Freak, The Pokémon Company, GameFAQs, Fandom, Serebii.net or Bulbapedia.

---

## What is inside

The Emerald edition currently includes:

- **National Pokédex** — all 386 obtainable species with Generation III types, base stats, abilities, Egg Groups, evolution chains, level-up moves, TM/HM compatibility and Egg Moves.
- **Attackdex** — all 354 Emerald moves with effects, target, flags, contest data, and the Pokémon that learn each move (modeled after Serebii's Attackdex).
- **Abilities & Items** — 76 Generation III abilities and 309 items described in the Emerald version.
- **Hoenn atlas** — cities, routes 101–134, caves and event locations.
- **Gyms & Elite Four** — the actual Emerald rosters, movesets and held items.
- **Battle Frontier** — seven facilities, Frontier Brains, Symbols and Brain teams.
- **Contests, Tips, Glossary** — contest categories/ranks, the Generation III type chart, cloning glitch notes and terminology.
- **Training & Breeding** — EV/IV rules, natures, vitamins, EV-reducing berries, Egg Groups and inheritance rules.
- **Pickup & Hidden Items** — reward tables by level/floor and every Itemfinder location in Hoenn.
- **Global search** (`⌘K` / `Ctrl+K`) across pages, Pokémon, moves, abilities, items and worlds.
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
- All 386 Generation III sprites and all 386 official artwork images are in `public/sprites/pokemon/`.
- The Outfit and Plus Jakarta Sans fonts are in `public/fonts/`.

No network requests are needed to view the site. External links in the UI are only outbound citations to the original sources. To refresh the sprite/artwork snapshot, run `node scripts/download-assets.mjs` once while online.

### Themes

The header contains a theme toggle (sun/moon). The active theme is saved under `pokeatlas.theme` in `localStorage` and set on `<html data-theme>` by an inline script before React loads, so there is no flash of the wrong theme. Theme colors are driven by CSS custom properties in `src/index.css`; third-party color utilities are remapped for light mode.

---

## Data sources & attribution

PokéAtlas does not invent game data. It compiles and cross-checks publicly available references. Every page that uses third-party facts links back to the original source.

| Source | Used for | Link |
| --- | --- | --- |
| **GameFAQs** | Guide archive used as a **knowledge base**: breeding/EV/IV rules, Pickup reward tables, hidden-item locations, cloning notes. Raw guide text is *not* a wiki section. | [Emerald FAQ page](https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs) |
| **Serebii.net** | Hoenn Pokéarth locations, Gym Leader and Elite Four teams, Battle Frontier facilities/Brains, Attackdex-style move database inspiration. | [Emerald section](https://serebii.net/emerald/) · [Attackdex](https://www.serebii.net/attackdex/) |
| **Bulbapedia** | Release dates, "upper version" classification, story synopsis and changes from Ruby & Sapphire. | [Pokémon Emerald Version](https://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_Emerald_Version) |
| **veekun / PokéAPI dataset** | Generation III base data: 386 species, 354 moves, 76 abilities, 309 items, Hoenn Dex numbers, learnsets, Egg Moves and TM/HM numbers (`version_group_id = 6`, Emerald). | [veekun/pokedex](https://github.com/veekun/pokedex) |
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
      emerald/
        index.js                 # assembles the Emerald dataset
        game.js                  # curated Emerald content
        training.js              # EV/IV/nature/breeding rules
        pickup.js                # Pickup reward tables
        pokemon.json             # 386 species
        moves.json               # 354 moves with effects/flags
        abilities.json           # 76 abilities
        items.json               # 309 items
        hiddenItems.json         # 44 Itemfinder locations
        hoennDex.json            # 202 Hoenn Dex species IDs
        machines.json            # move → TM/HM number
        guides.js                # source-link metadata only
  components/
    Layout.jsx                   # sidebar, header, global search
    UI.jsx                       # shared UI primitives
    pages/                       # one lazily loaded file per page
scripts/
  download-assets.mjs            # refreshes local sprites/artwork while online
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
