// Pictures of the family pack screens on a wide screen (English).
game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
SHOT pack-01-firstday-hud
game.ctx.open('today');for(let i=0;i<4;i++)game.step(.033)
SHOT pack-02-today
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.hit('KeyI');for(let i=0;i<3;i++)game.step(.033);for(let i=0;i<3;i++){game.hit('KeyD');for(let j=0;j<3;j++)game.step(.033)}for(let i=0;i<4;i++)game.step(.033)
SHOT pack-03-journal-today
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.photo();for(let i=0;i<4;i++)game.step(.033);game.hit('Space');for(let i=0;i<6;i++)game.step(.033)
game.ctx.open('album');for(let i=0;i<5;i++)game.step(.033)
SHOT pack-04-album
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.s.faith.needs.supper=game.s.day;game.s.faith.giving=25
game.ctx.open('faith',{page:'hub'});for(let i=0;i<4;i++)game.step(.033)
SHOT pack-05-faith-hub
game.ctx.open('faith',{page:'fruit'});for(let i=0;i<4;i++)game.step(.033)
SHOT pack-06-fruit
game.ctx.open('faith',{page:'grownups'});for(let i=0;i<4;i++)game.step(.033)
SHOT pack-07-grownups
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.open('familynight');for(let i=0;i<4;i++)game.step(.033)
SHOT pack-08-familynight-welcome
game.hit('Space');for(let i=0;i<4;i++)game.step(.033)
SHOT pack-09-familynight-story
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.cinema();for(let i=0;i<45;i++)game.step(.033)
SHOT pack-10-story-lobby-30
game.stage.playItem(25);for(let i=0;i<8;i++)game.step(.033)
SHOT pack-11-story-parable
game.stage.toggleNotes();for(let i=0;i<6;i++)game.step(.033)
SHOT pack-12-story-parable-notes
game.ctx.exit();for(let i=0;i<8;i++)game.step(.033)
game.hit('KeyQ');for(let i=0;i<3;i++)game.step(.033);game.ctx.modal.i=9;for(let i=0;i<4;i++)game.step(.033)
SHOT pack-13-neighbors-memory
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.openBoat({goal:4,caught:{},done:false});for(let i=0;i<45;i++)game.step(.033)
SHOT pack-14-boat
game.hit('Escape');for(let i=0;i<8;i++)game.step(.033)
game.ctx.open('settings');for(let i=0;i<4;i++)game.step(.033)
SHOT pack-15-settings-en
game.ctx.modal.i=8;game.ctx.choose();for(let i=0;i<4;i++)game.step(.033)
SHOT pack-16-settings-es
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.open('faith',{page:'hub'});for(let i=0;i<4;i++)game.step(.033)
SHOT pack-17-faith-hub-es
game.ctx.open('faith',{page:'fruit'});for(let i=0;i<4;i++)game.step(.033)
SHOT pack-18-fruit-es
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.open('today');for(let i=0;i<4;i++)game.step(.033)
SHOT pack-19-today-es
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.open('settings');for(let i=0;i<3;i++)game.step(.033);game.ctx.modal.i=8;game.ctx.choose();for(let i=0;i<3;i++)game.step(.033);game.ctx.close();for(let i=0;i<2;i++)game.step(.033)
({lang:document.documentElement.lang,bible:game.s.faith.bible})
