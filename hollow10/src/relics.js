// The three geological layers each yield a mineral, a geode and a keepsake find.
// The second trip through a layer can also turn up its legendary find.
export const relics=[
  ['Gold Pyrite','#ffcf44'],
  ['Rose Quartz','#f493bf'],
  ['Shell Stone','#f4b987'],
  ['Sunstone','#ff8048'],
  ['Turquoise','#22e2d5'],
  ['Leaf Stone','#a6e877'],
  ['Amethyst','#bc87ff'],
  ['Red Garnet','#f44465'],
  ['Spiral Stone','#ffdb95'],
  ['Fire Opal','#ff6350'],
  ['Meteor Iron','#69acf5'],
  ['1886 Pocket Watch','#fcd468']
].map(([name,color],i)=>({name,color,rarity:['Common','Uncommon','Rare','Legendary'][i>=9?3:i%3]}))
