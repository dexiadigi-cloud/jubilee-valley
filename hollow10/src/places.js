export const sites=[
 ['home','Home','home',0,-7],['shop','The Mercantile','shop',-11.8,-7],['mine','Salt Mine','mine',12,-7],
 ['fish','Stillwater Lake','fish',-25,-7],['race','Harvest Hill','garage',39,-22],
 ['bowl','Lamplight Lanes','lanes',21,16],['museum','Aquarium','museum',-35,16],
 ['station','Rail depot','station',-17,16],['coast','Gullwing Pier','fish',-7,35],
 ['deep','Stillwater Cave','cave',15,-26],['forest','Boaz’s cabin','cabin',-16,-27],
 ['farm','Open Fields','cabin',-44,32],['grove','Cedar Grove','stump',-44,-31],
 ['fair','Picnic grounds','stump',46,2],['light','Lantern Point','tower',38,35],
 ['union','Meeting House','east',88,-6],['diner','The Welcome Table','east',73,15],['cart','Rail Run','east',78,-26],
 ['hall','Heritage Hall','east',100,-24],['market','Market Row','east',94,17],['lodge','Hot Springs','east',108,-5],
 ['falls','Cedar Falls','view',62,-24],['wheel','Jubilee Pier','pier',107,34],
 ['clock','Mill Clock','lower',290,-15],['rescue','Lantern Rescue','lower',310,-15],
 ['golf','Glow Putt','lower',332,-15],['pinball','Lantern Ball','lower',332,9],
 ['freight','Valley Freight','lower',268,-15],['foundry','Moonstone Forge','lower',268,9],
 ['stage','Lamplight Hall','lower',310,9],['lift','No. 4 Lift','lower',290,9],
 ['cinema','The Story Hall','square',500,-7],['smith','Caleb’s Forge','square',484,-4],['popcorn','Popcorn Cart','square',516,-4],
 ['radio','Beacon Tower','ridge',700,-6],['vinyl','Hymn Drop','ridge',672,-6],['tram','Cloudline Depot','ridge',700,20],['glide','Kite Bluff','ridge',728,-6],['stars','Stargazer Ridge','ridge',700,-32]
].map(([id,name,kind,x,z])=>({id,name,kind,x,z,y:z+4.24}))
export const site=id=>sites.find(s=>s.id===id)
export const villagers=[
 ['boss','Mr. Hale','mine',['Good morning. The mine is closed today, so we are mending the lift. Would you hand me that spanner?','Your father worked this seam. He wrote his name on the beam up there. I read it every morning.','Take your time, friend. Nobody here is paid by the hour any more.']],
 ['rat','Bram','shop',['Take an apple from the crate. My treat. You look like you have been walking all day.','I keep the bread on the left shelf. Take the loaf that is marked down. It is still good.','Somebody paid for your groceries last week and would not leave a name. I will not guess.']],
 ['cat','Silas','bowl',['Sit with me a moment. I bowled badly, and the tea is warm.','I bowled a perfect game once. The lane lights went out and I still remember the sound.','A young one from the valley bowled beside me and cheered for every pin I knocked down.']],
 ['bear','Boaz','fish',['The lake is calm this morning. Sit down. The fish will wait for you.','Three of my neighbors came out to watch the sunrise. Nobody said a word and it was good.','I caught nothing all day, and I went home glad. That is a fine kind of day.']],
 ['pup','Toby','station',['Take the county map. The fare is free for anyone who asks.','The last train comes back with one more passenger than it left with. That is how it should be.','Somebody left a coat on the platform. I will keep it here until they come back.']],
 ['coon','Amos','race',['I gave the mower to my neighbor for the winter. He needs it more than I do.','We measure horsepower in actual horses here. We have half of one, and he is very willing.','The other Amos has my trophy. He can keep it. He has had a hard year.']],
 ['bunny','Hannah','lodge',['Rest here as long as you like. The water is hot and the towels are clean.','If you hear frogs singing in the vents, please hum along. They like company.','Somebody left flowers on the front step. No note. I have my suspicions and I am grateful.']],
 ['fox','Jasper','cart',['The brakes are new. Take a slow run and tell me how she sounds.','Toby will not let me drive the passenger train, on account of the passengers. Fair enough.','Somebody put my whistle in the time capsule. I left it there for the children to find.']],
 ['owl','Ruth','hall',['I catalogued a sandwich yesterday. My own lunch. I labelled it Tuesday and ate it.','Look for glittering seams. Every stone here tells a story of patient work.','That old card is real. Somebody kept it for you all these years. What a gift.']],
 ['otter','Martha','diner',['Sit anywhere. The soup is on the stove and it is not expensive.','The cook is a rat, and a good one. He keeps the kitchen spotless and the soup warm.','A note came from the lower town. Forty suppers, paid in full. No name on it.']]
].map(([kind,name,home,lines])=>({kind,name,home,lines}))
export const roads=[
 [[-28,-2],[-17,-2],[-8,-2],[0,-2],[12,-2],[22,-2],[35,3],[46,10]],
 [[-16,-24],[-16,-13],[-18,-2],[-17,7],[-17,21],[-9,30],[-7,45]],
 [[-44,-26],[-29,-24],[-16,-22],[3,-22],[15,-21],[28,-19],[39,-17],[49,-17]],
 [[0,-2],[.5,6],[0,13],[0,21],[2,33],[0,43]],
 [[-50,20],[-36,21],[-16,21],[0,21],[19,21],[34,21],[48,19]],
 [[21,-20],[21,-2],[16,6],[11,14],[10,22],[18,34],[27,40],[38,40]],
 [[-50,38],[-38,37],[-28,39],[-22,35],[-8,40],[5,40],[16,36]],
 [[-35,21],[-34,30],[-34,37]],[[48,-17],[49,-6],[47,11],[48,21],[43,32],[38,40]],
 [[-36,21],[-32,11],[-31,2],[-25,-2]],
 [[49,-17],[56,-20],[77,-22],[100,-20],[113,-19]],
 [[46,6],[51,0],[56,-2],[88,-2],[108,-1],[116,-3]],
 [[78,-22],[73,-14],[73,-1],[73,19],[74,32],[83,39],[94,40],[107,38],[115,34]],
 [[99,-20],[90,-14],[88,-2],[92,5],[94,21],[91,32],[94,40]],
 [[111,-19],[112,-12],[108,-1],[109,11],[112,21],[107,38]],
 [[73,19],[94,21],[112,21]],
 [[43,32],[56,32],[74,32],[91,32],[106,33]],
 [[82,0],[80,7],[81,13],[79,19]]
]
export const START={x:.45,z:7.5}
export const caches=[[-53,-22],[5,-32],[54,-12],[-24,30],[19,43],[45,25],[-42,7],[26,1]]
export const lake=[-41,-8,12.2,10.8]
export const hills=[[-29,-11,2.5],[5,-16,4.1],[32,-7,6.4],[36,-33,7.1],[48,-27,6.2],[32,30,2.94],[-51,12,3.1],[-28,28,3],[-24,-34,4],[-1,-32,4],[8,10,1.7],[86,-32,3.52],[99,3,4.3],[82,27,3.9],[111,-29,4.8],[88,12,2.6],[115,13,2.6]]
export const outline=[-56,118,-36,46]
export function zone(x,z){
 if(x>600)return 'Beacon Ridge'
 if(x>400)return 'Market Square'
 if(x>200)return 'Milltown'
 if(x>56){
  if(z>29)return 'Jubilee Pier'
  if(x<70&&z<9)return 'Cedar Falls'
  if(z< -15)return 'Keepsake Ridge'
  if(z>12)return 'Market Row'
  if(x>101)return 'Cedar Springs'
  return 'Cedar Falls'
 }
 if(z>31&&x>-30)return 'Gullwing Coast'
 if(x<-26&&z>=26)return 'Open Fields'
 if(x<-24&&z<9&&z>-21)return 'Stillwater Lake'
 if(x<-9&&z<-15)return 'Cedar Grove'
 if(x>22&&z<-10)return 'Harvest Hill'
 if(x>39&&z<12)return 'Fairgrounds'
 if(x>12&&z>9)return 'Lamplight Row'
 if(z<-14)return 'Lantern Ridge'
 if(x>28)return 'Fairgrounds'
 if(x<-25)return 'Museum Row'
 return 'Jubilee'
}
export const farmplots=[[-39,35],[-36,35],[-39,38],[-36,38]]

export const orchards=[[79,-9],[82,-9],[79,-6],[82,-6]]
