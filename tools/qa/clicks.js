game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.cinema();for(let i=0;i<45;i++)game.step(.033)
({mode:game.stage.mode})
CLICK 470 230
for(let i=0;i<8;i++)game.step(.033)
({mode:game.stage.mode,index:game.stage.index,title:game.stage.deck.title})
CLICK 338 37
for(let i=0;i<6;i++)game.step(.033)
({notes:game.stage.notes})
CLICK 973 687
for(let i=0;i<8;i++)game.step(.033)
({index:game.stage.index,title:game.stage.deck.title})
CLICK 86 37
for(let i=0;i<6;i++)game.step(.033)
({mode:game.stage.mode})
game.hit('Escape');for(let i=0;i<6;i++)game.step(.033)
game.hit('Escape');for(let i=0;i<8;i++)game.step(.033)
({mode:game.mode})
(()=>{const fire=code=>{window.dispatchEvent(new KeyboardEvent('keydown',{code,bubbles:true}));game.step(.033);window.dispatchEvent(new KeyboardEvent('keyup',{code,bubbles:true}));game.step(.033)};const out={};fire('KeyM');out.M=game.ctx.modal?.name;fire('Escape');out.closed=!game.ctx.modal;fire('KeyI');out.I=game.ctx.modal?.name;fire('Escape');fire('KeyH');out.H=game.ctx.modal?.name;fire('Escape');fire('KeyP');out.P=game.ctx.modal?.name;fire('Escape');fire('KeyC');for(let i=0;i<40;i++)game.step(.033);out.C=game.mode;game.ctx.exit();for(let i=0;i<8;i++)game.step(.033);fire('KeyR');out.R=!!game.ctx.radioOpen;fire('Escape');return out})()
