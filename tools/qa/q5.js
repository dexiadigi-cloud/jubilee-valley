(()=>{game.ctx.start();for(let i=0;i<6;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033);return {mode:game.mode,intro:!!game.ctx.intro}})()
(()=>{game.ctx.cinema();for(let i=0;i<30;i++)game.step(.033);return {cardCount:game.stage.cards.length,critters:game.stage.cards.filter(c=>c.critter).map(c=>[c.title,c.critter])}})()
for(let i=0;i<18;i++){game.hit('KeyD');game.step(.033)}
game.hit('Space');for(let i=0;i<55;i++)game.step(.07)
({idx:game.stage.index,mode:game.stage.mode})
SHOT q5-cinema-peter-hint
game.hit('KeyN');for(let i=0;i<10;i++)game.step(.033)
SHOT q5-cinema-notes-hint
game.hit('KeyN');for(let i=0;i<4;i++)game.step(.033)
game.hit('Escape');for(let i=0;i<10;i++)game.step(.033)
game.hit('Escape');for(let i=0;i<10;i++)game.step(.033)
({mode:game.mode})
game.ctx.enter('rescue');for(let i=0;i<12;i++)game.step(.033)
game.hit('Space');for(let i=0;i<10;i++)game.step(.033)
({owned:game.s.pets.owned,active:game.s.pets.active})
game.hit('KeyN');for(let i=0;i<6;i++)game.step(.033)
SHOT q5-rescue-name-open
(()=>{const inp=document.querySelector('#pet-name-layer input');inp.value='Biscuit';document.querySelector('#pet-name-layer .pet-name-save').click();for(let i=0;i<8;i++)game.step(.033);return {names:game.s.pets.names,hidden:document.getElementById('pet-name-layer').hidden}})()
SHOT q5-rescue-named
game.hit('Escape');for(let i=0;i<10;i++)game.step(.033)
({mode:game.mode,layer:!!document.getElementById('pet-name-layer')})
game.ctx.open('journal');game.ctx.modal.tab=1;game.ctx.modal.night=true;for(let i=0;i<6;i++)game.step(.033)
SHOT q5-journal-name
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.enter('home');for(let i=0;i<12;i++)game.step(.033)
game.s.money=500
for(let i=0;i<4;i++){game.hit('KeyS');game.step(.033)}
for(let i=0;i<3;i++){game.hit('KeyD');game.step(.033)}
game.hit('Space');for(let i=0;i<8;i++)game.step(.033)
({rowTrial:game.s.home.active,money:game.s.money})
game.hit('KeyS');game.step(.033)
for(let i=0;i<2;i++){game.hit('KeyD');game.step(.033)}
game.hit('Space');for(let i=0;i<8;i++)game.step(.033)
({active:game.s.home.active,owned:game.s.home.owned,money:game.s.money})
SHOT q5-home-decor
game.hit('Escape');for(let i=0;i<10;i++)game.step(.033)
game.s.money=100
game.s.freight.best=Array(8).fill(1);game.s.freight.solved=8;game.s.freight.level=8
game.ctx.enter('freight');for(let i=0;i<10;i++)game.step(.033)
({mode:game.mode,fmode:game.stage.mode})
SHOT q5-freight-five
(()=>{let sel=0;const flip=[0,1,3,4,5,6,7];for(const k of flip){while(sel!==k){game.hit('KeyD');game.step(.033);sel=(sel+1)%9}game.hit('Space');game.step(.033)}while(sel!==8){game.hit('KeyD');game.step(.033);sel=(sel+1)%9}game.hit('Space');game.step(.033);return {mode:game.stage.mode,matched:game.stage.matched}})()
for(let i=0;i<240;i++)game.step(.033)
({fmode:game.stage.mode,solved:game.s.freight.solved,level:game.s.freight.level,money:game.s.money,best:game.s.freight.best})
SHOT q5-freight-solved
game.hit('Escape');for(let i=0;i<10;i++)game.step(.033)
game.s.money=100;game.s.moonstone=0;game.s.moonTotal=0;game.s.flags.timecard=true
Object.assign(game.s.mine,{depth:7,cut:[],damage:{},bag:{coal:0,gems:0},moons:[0,0],claimed:[]})
game.ctx.enter('mine');for(let i=0;i<10;i++)game.step(.033)
({mode:game.mode,phone:game.stage.phone.heading})
SHOT q5-mine-gallery8
game.hold('KeyW');for(let i=0;i<230;i++)game.step(.033);game.up('KeyW');for(let i=0;i<4;i++)game.step(.033)
({heading:game.stage.phone.heading,route:game.stage.phone.route})
game.hit('Space');for(let i=0;i<12;i++)game.step(.033)
({depth:game.s.mine.depth,claimed:game.s.mine.claimed,money:game.s.money,moon:game.s.moonstone,note:game.stage.phone.note,route:game.stage.phone.route})
SHOT q5-mine-deep
