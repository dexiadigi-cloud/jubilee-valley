game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
(()=>{const out={};const errs=[];for(const look of ['boy','girl','man','woman']){try{game.ctx.preview(look);game.step(.033);for(let h=0;h<5;h++){game.ctx.cycleHair(1);game.step(.016)}for(let o=0;o<7;o++){game.ctx.cycleOutfit(1);game.step(.016)}for(let c=0;c<5;c++){game.ctx.cycleTint(1);game.step(.016)}for(let k=0;k<3;k++){game.ctx.cycleHat(1);game.step(.016)}game.ctx.open('wardrobe');game.step(.033);game.ctx.close();game.step(.016);out[look]={hair:game.s.hair,outfit:game.s.outfit,tint:game.s.tint,hat:game.s.hat}}catch(e){errs.push(look+': '+e.message)}}const raw=JSON.parse(localStorage.getItem('jubilee.valley.5')||'{}');out.saved={look:raw.look,hair:raw.hair,outfit:raw.outfit,tint:raw.tint,hat:raw.hat};out.errs=errs;return out})()
game.s.x=5;game.s.z=13.5;game.world.warp();game.ctx.preview('girl');for(let i=0;i<6;i++)game.step(.033)
game.hit('Space');game.step(.033);for(let i=0;i<5;i++)game.step(.033)
({jumping:game.world.jumping,y:+game.world.player.inner.position.y.toFixed(2)})
SHOT jump-girl
for(let i=0;i<40;i++)game.step(.033)
game.ctx.cinema();for(let i=0;i<45;i++)game.step(.033)
SHOT story-lobby2
