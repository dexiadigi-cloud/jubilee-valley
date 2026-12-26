game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.cinema();for(let i=0;i<45;i++)game.step(.033)
({phase:game.stage.phase})
SHOT story-lobby
game.stage.playItem(20);for(let i=0;i<8;i++)game.step(.033)
SHOT story-elijah
game.stage.toggleNotes();for(let i=0;i<6;i++)game.step(.033)
SHOT story-elijah-notes
game.stage.toggleNotes();for(let i=0;i<2;i++)game.step(.033)
game.stage.playItem(22);for(let i=0;i<4;i++)game.step(.033)
game.stage.toggleNotes();for(let i=0;i<6;i++)game.step(.033)
SHOT story-paul-notes
game.stage.toggleNotes();for(let i=0;i<2;i++)game.step(.033)
game.stage.playItem(14);for(let i=0;i<4;i++)game.step(.033)
game.stage.toggleNotes();for(let i=0;i<6;i++)game.step(.033)
SHOT story-supper-notes
game.stage.toggleNotes();for(let i=0;i<2;i++)game.step(.033)
game.stage.openShelf();for(let i=0;i<6;i++)game.step(.033)
SHOT story-shelf
game.hit('Escape');for(let i=0;i<6;i++)game.step(.033)
game.hit('Escape');for(let i=0;i<8;i++)game.step(.033)
({mode:game.mode})
game.ctx.open('controls');for(let i=0;i<8;i++)game.step(.033)
SHOT controls2
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.enter('diner');for(let i=0;i<16;i++)game.step(.033);game.hit('Space');for(let i=0;i<6;i++)game.step(.033)
SHOT diner-intro2
