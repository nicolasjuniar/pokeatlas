// Curated GameShark / Action Replay codes for the three GBA Hoenn games.
// Transcribed from the GameFAQs code FAQs listed in `sources`.
export const disclaimer = 'These codes are unofficial community hacks. They can corrupt saves or mark your Pokémon as hacked. Back up your save, use at your own risk, and check the original FAQ for full instructions.'

export const sources = {
  rubySapphireAR: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/22318',
  rubySapphireGS: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/20888',
  emerald: 'https://gamefaqs.gamespot.com/gba/921905-pokemon-emerald-version/faqs/38469',
}

export const codeSets = [
  {
    scope: 'ruby-sapphire',
    type: 'Action Replay / GameShark V3',
    title: 'Ruby & Sapphire — master & essentials',
    source: sources.rubySapphireAR,
    codes: [
      { name: 'Master Code (Ruby)', note: 'Enter first to enable the other codes in Ruby.',
        lines: ['DE00AAFD 2EBD05D0', '530823D9 16558191'] },
      { name: 'Master Code (Sapphire)', note: 'Enter first to enable the other codes in Sapphire.',
        lines: ['DE00AAFD 2EBD05D0', 'B4564EFE 23F44BF2'] },
      { name: 'Lotta Money', note: 'Gives you a large amount of money.',
        lines: ['D190B41E FAE74D9E'] },
      { name: 'Walk Through Walls', note: 'Type 6 code: walk over trees, rocks, houses and water.',
        lines: ['E03B0649 5D67050C', '78DA95DF 44018CB4'] },
      { name: 'Always Catch Pokémon', note: 'Captures any Pokémon on the first throw.',
        lines: ['6637A9FB98D7FAA4', '8BB602F78CEB681A'] },
      { name: 'Fast Egg Hatch', note: 'Every step counts as 255 steps for egg hatching.',
        lines: ['9E17B966 367DE205'] },
      { name: 'Immediate Battle', note: 'Press L + R in tall grass or a cave to trigger a battle.',
        lines: ['B6C5368A 08BE8FF4', '3D0D314F 0B31D0FA'] },
      { name: 'Mirage Island Always Open', note: 'Mirage Island appears on Route 130.',
        lines: ['61260541 1EB19C53'] },
      { name: 'Southern Island Event', note: 'Enables the Latios/Latias battle on Southern Island.',
        lines: ['0332305F 41A5F851'] },
      { name: 'Feebas Seed', note: 'Helps locate the Feebas tiles.',
        lines: ['9438D4DE FBC02019'] },
    ],
  },
  {
    scope: 'ruby-sapphire',
    type: 'GameShark / GSA',
    title: 'Ruby & Sapphire — item codes',
    source: sources.rubySapphireGS,
    codes: [
      { name: 'Master Ball', note: 'Item code from the GSA item list.',
        lines: ['6890AC86 6E1C8937'] },
      { name: 'Rare Candy', note: 'Item code from the GSA item list.',
        lines: ['C620A808 C00F6833'] },
    ],
  },
  {
    scope: 'emerald',
    type: 'Action Replay',
    title: 'Emerald — ROM patch & misc',
    source: sources.emerald,
    codes: [
      { name: 'Wild Pokémon are Shiny', note: 'Patch slots 1 & 2. All wild Pokémon produced by the patch share the same ID.',
        lines: ['77BFC010 FE8DCA24', 'B2C5E8F4 074034FB', '9C1FE7D6 B07AE5A0', '63149984 A8C01E2C'] },
      { name: 'Walk Through Walls', note: 'ROM patch slot 1. Cannot cross the map border or walk through characters.',
        lines: ['7881A409 E2026E0C', 'C56CFACA DC167904'] },
      { name: 'No Random Battles', note: 'Prevents wild encounters; trainer/event battles still work.',
        lines: ['2C5490D9 EB69CACB'] },
      { name: 'Full Light in Dark Areas', note: 'Lights caves without needing Flash.',
        lines: ['0C7BD341 E9775222'] },
    ],
  },
]
