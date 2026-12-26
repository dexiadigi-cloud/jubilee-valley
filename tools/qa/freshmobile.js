game.ctx.start();for(let i=0;i<15;i++)game.step(.033);game.ctx.close();for(let i=0;i<6;i++)game.step(.033)
({touch:game.ctx.touch,portrait:game.ctx.portrait})
game.ctx.open('journal');for(let i=0;i<4;i++)game.step(.033)
game.ctx.modal.more=true;for(let i=0;i<4;i++)game.step(.033)
SHOT mob-journal-more
game.ctx.open('settings');for(let i=0;i<4;i++)game.step(.033)
SHOT mob-settings
game.ctx.modal.i=0;game.hit('Space');for(let i=0;i<4;i++)game.step(.033)
({large:document.body.classList.contains('jv-large'),saved:localStorage.getItem('jubilee.valley.settings')})
SHOT mob-settings-large
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.open('journal');for(let i=0;i<4;i++)game.step(.033)
SHOT mob-journal-large
game.ctx.open('profiles');for(let i=0;i<4;i++)game.step(.033)
({profiles:game.profileInfo().map(p=>p.letter+':'+p.saved).join(','),modal:game.ctx.modal?.name})
SHOT mob-profiles
game.ctx.open('settings');for(let i=0;i<4;i++)game.step(.033)
game.ctx.modal.i=0;game.hit('Space');for(let i=0;i<4;i++)game.step(.033)
({large:document.body.classList.contains('jv-large')})
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.cinema();for(let i=0;i<45;i++)game.step(.033)
game.s.show.seen={0:1,1:1};game.s.show.review={0:{due:game.s.day,box:0},1:{due:game.s.day,box:0}};for(let i=0;i<4;i++)game.step(.033)
({mode:game.stage.mode,due:game.stage.reviewDue})
SHOT mob-lobby
game.stage.openReview();for(let i=0;i<4;i++)game.step(.033)
({mode:game.stage.mode,show:game.stage.reviewShow,left:game.stage.reviewLeft,card:game.stage.reviewCard&&game.stage.reviewCard.title})
SHOT mob-review
game.stage.revealReview();for(let i=0;i<4;i++)game.step(.033)
({show:game.stage.reviewShow})
SHOT mob-review-shown
game.stage.finishReview(true);for(let i=0;i<4;i++)game.step(.033)
game.stage.revealReview();for(let i=0;i<2;i++)game.step(.033)
game.stage.finishReview(false);for(let i=0;i<4;i++)game.step(.033)
({mode:game.stage.mode,due:game.stage.reviewDue,boxes:[game.s.show.review[0].box,game.s.show.review[1].box],rem:game.s.show.remembered})
Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,pending:false,cancel(){this.speaking=false},getVoices:()=>[],speak(u){window.__u=u;this.speaking=true;setTimeout(()=>u.onboundary&&u.onboundary({name:'word',charIndex:58,charLength:4}),20)}}})
Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:function(t){this.text=t}})
game.s.faith.readAloud=true
game.stage.playItem(0);for(let i=0;i<8;i++)game.step(.033)
SLEEP 200
for(let i=0;i<4;i++)game.step(.033)
({movie:game.stage.mode,spoke:!!window.__u,text:(window.__u&&window.__u.text||'').slice(0,36)})
SHOT mob-movie
window.speechSynthesis.speaking=false
game.ctx.exit();for(let i=0;i<8;i++)game.step(.033)
game.ctx.enter('diner');for(let i=0;i<20;i++)game.step(.033)
SHOT mob-diner-intro
game.hit('KeyP');for(let i=0;i<8;i++)game.step(.033)
({phase:game.stage.phase,practice:game.stage.practice,ticket:game.stage.ticket})
SHOT mob-diner-practice
