// Screenshots for the itch.io page (wide, 1280 x 720).
// Run with: tools/qa/run.sh lines itch/shots.js
for(let i=0;i<40;i++)game.step(.033)
SHOT 01-title
game.hit('Space');for(let i=0;i<6;i++)game.step(.033)
for(let n=0;n<12&&game.ctx.modal;n++){game.hit('Space');for(let i=0;i<4;i++)game.step(.033)}
game.s.day=2;game.s.hour=9;game.s.money=140;game.s.coal=6
game.s.flags.moved=true;game.s.flags.jumped=true;game.s.flags.tourOffer=true;game.s.friends={boss:1}
game.s.show=game.s.show||{seen:{}};game.s.show.seen=game.s.show.seen||{};game.s.show.seen.creation=1
game.ctx.save?.()
game.ctx.open('calls');for(let i=0;i<6;i++)game.step(.033)
SHOT 02-calls
game.hit('Space');for(let i=0;i<180;i++)game.step(.033)
SHOT 03-valley-call
game.ctx.open('today');for(let i=0;i<6;i++)game.step(.033)
SHOT 04-today
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.s.calls.finished=game.s.day
game.s.money=196;game.s.coal=9;game.s.lamps=6;game.s.lampsDay=1
game.ctx.open('lamps');for(let i=0;i<6;i++)game.step(.033)
SHOT 05-lamps
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.s.lamps=10;game.s.hour=19.5;game.world.warp('union');for(let i=0;i<180;i++)game.step(.033)
SHOT 06-dusk-lamps
game.s.hour=8;game.s.day=4;game.s.calls.finished=3;game.s.calls.done={bunny:1};game.s.lamps=10;game.s.lampsDay=3;game.s.faith.needs.supper=3;game.s.kindness={otter:{n:1,day:3}}
game.ctx.woke();for(let i=0;i<6;i++)game.step(.033)
SHOT 07-night
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.cinema();for(let i=0;i<45;i++)game.step(.033)
SHOT 08-story-hall
game.stage.playItem(14);for(let i=0;i<10;i++)game.step(.033)
SHOT 09-story
game.stage.toggleNotes();for(let i=0;i<8;i++)game.step(.033)
SHOT 10-story-notes
({ok:true,modal:game.ctx.modal?.name||null,stage:!!game.stage})
