// Pickup reward tables transcribed from the GameFAQs Pickup List (Emerald).
export const pickupLevels = [
  { range: '1–10', most: ['Potion'], common: ['Antidote', 'Super Potion', 'Great Ball', 'Repel', 'Escape Rope', 'X-Attack'], uncommon: ['Full Heal'], rare: ['Ultra Ball'], almostNever: ['Hyper Potion', 'Nugget'] },
  { range: '11–20', most: ['Antidote'], common: ['Super Potion', 'Great Ball', 'Repel', 'Escape Rope', 'X-Attack', 'Full Heal'], uncommon: ['Ultra Ball'], rare: ['Hyper Potion'], almostNever: ['Nugget', "King's Rock"] },
  { range: '21–30', most: ['Super Potion'], common: ['Great Ball', 'Repel', 'Escape Rope', 'X-Attack', 'Full Heal', 'Ultra Ball'], uncommon: ['Hyper Potion'], rare: ['Rare Candy'], almostNever: ["King's Rock", 'Full Restore'] },
  { range: '31–40', most: ['Great Ball'], common: ['Repel', 'Escape Rope', 'X-Attack', 'Full Heal', 'Ultra Ball', 'Hyper Potion'], uncommon: ['Rare Candy'], rare: ['Protein'], almostNever: ['Full Restore', 'Ether'] },
  { range: '41–50', most: ['Repel'], common: ['Escape Rope', 'X-Attack', 'Full Heal', 'Ultra Ball', 'Hyper Potion', 'Rare Candy'], uncommon: ['Protein'], rare: ['Revive'], almostNever: ['Ether', 'White Herb'] },
  { range: '51–60', most: ['Escape Rope'], common: ['X-Attack', 'Full Heal', 'Ultra Ball', 'Hyper Potion', 'Rare Candy', 'Protein'], uncommon: ['Revive'], rare: ['HP Up'], almostNever: ['White Herb', 'TM44 Rest'] },
  { range: '61–70', most: ['X-Attack'], common: ['Full Heal', 'Ultra Ball', 'Hyper Potion', 'Rare Candy', 'Protein', 'Revive'], uncommon: ['HP Up'], rare: ['Full Restore'], almostNever: ['TM44 Rest', 'Elixir'] },
  { range: '71–80', most: ['Full Heal'], common: ['Ultra Ball', 'Hyper Potion', 'Rare Candy', 'Protein', 'Revive', 'HP Up'], uncommon: ['Full Restore'], rare: ['Max Revive'], almostNever: ['Elixir', 'TM01 Focus Punch'] },
  { range: '81–90', most: ['Ultra Ball'], common: ['Hyper Potion', 'Rare Candy', 'Protein', 'Revive', 'HP Up', 'Full Restore'], uncommon: ['Max Revive'], rare: ['PP Up'], almostNever: ['TM01 Focus Punch', 'Leftovers'] },
  { range: '91–100', most: ['Hyper Potion'], common: ['Rare Candy', 'Protein', 'Revive', 'HP Up', 'Full Restore', 'Max Revive'], uncommon: ['PP Up'], rare: ['Max Elixir'], almostNever: ['Leftovers', 'TM26 Earthquake'] },
]

export const pyramidAllFloors = { common: ['Hyper Potion', 'Ether', 'Revive'] }

export const pyramidFloors = [
  { range: '0–6', common: ['Cheri Berry', 'Lum Berry', 'Fluffy Tail'], rare: ['Shell Bell', 'Brightpowder', 'Max Revive', 'Sacred Ash'] },
  { range: '7–13', common: ['Pecha Berry', 'Leppa Berry', 'Dire Hit'], rare: ['Choice Band', 'Leftovers', 'Full Restore', 'Max Elixir'] },
  { range: '14–20', common: ['Rawst Berry', 'Lum Berry', 'X Attack'], rare: ['Focus Band', 'Scope Lens', 'Max Revive', 'Sacred Ash'] },
  { range: '21–27', common: ['Lum Berry', 'Leppa Berry', 'X Defend'], rare: ["King's Rock", 'Quick Claw', 'Full Restore', 'Max Elixir'] },
  { range: '28–34', common: ['Chesto Berry', 'Lum Berry', 'X Speed'], rare: ['Shell Bell', 'Brightpowder', 'Max Revive', 'Sacred Ash'] },
  { range: '35–41', common: ['Lum Berry', 'Leppa Berry', 'X Accuracy'], rare: ['Choice Band', 'Leftovers', 'Full Restore', 'Max Elixir'] },
  { range: '42–48', common: ['Lum Berry', 'X Special'], rare: ['Focus Band', 'Scope Lens', 'Max Revive', 'Sacred Ash'] },
  { range: '49–55', common: ['Lum Berry', 'Leppa Berry', 'Guard Special'], rare: ["King's Rock", 'Quick Claw', 'Full Restore', 'Max Elixir'] },
  { range: '56–62', common: ['Lum Berry', 'Fluffy Tail'], rare: ['Shell Bell', 'Brightpowder', 'Max Revive', 'Sacred Ash'] },
  { range: '63–69', common: ['Lum Berry', 'Leppa Berry', 'Dire Hit'], rare: ['Choice Band', 'Leftovers', 'Full Restore', 'Max Elixir'] },
  { range: '70–76', common: ['Lum Berry', 'X Attack'], rare: ['Focus Band', 'Scope Lens', 'Max Revive', 'Sacred Ash'] },
  { range: '77–83', common: ['Lum Berry', 'Leppa Berry', 'X Defend'], rare: ["King's Rock", 'Quick Claw', 'Full Restore', 'Max Elixir'] },
  { range: '84–90', common: ['Lum Berry', 'X Speed'], rare: ['Shell Bell', 'Brightpowder', 'Max Revive', 'Sacred Ash'] },
  { range: '91–97', common: ['Lum Berry', 'Leppa Berry', 'X Accuracy'], rare: ['Choice Band', 'Leftovers', 'Full Restore', 'Max Elixir'] },
  { range: '98–104', common: ['Lum Berry', 'X Special'], rare: ['Focus Band', 'Scope Lens', 'Max Revive', 'Sacred Ash'] },
  { range: '105–111', common: ['Lum Berry', 'Leppa Berry', 'Guard Special'], rare: ["King's Rock", 'Quick Claw', 'Full Restore', 'Max Elixir'] },
  { range: '112–118', common: ['Lum Berry', 'Fluffy Tail'], rare: ['Shell Bell', 'Brightpowder', 'Max Revive', 'Sacred Ash'] },
  { range: '119–125', common: ['Lum Berry', 'Leppa Berry', 'Dire Hit'], rare: ['Choice Band', 'Leftovers', 'Full Restore', 'Max Elixir'] },
  { range: '126–132', common: ['Lum Berry', 'X Attack'], rare: ['Focus Band', 'Scope Lens', 'Max Revive', 'Sacred Ash'] },
  { range: '133+', common: ['Lum Berry', 'Leppa Berry', 'X Defend'], rare: ["King's Rock", 'Quick Claw', 'Full Restore', 'Max Elixir'] },
]
