game.ctx.start();for(let i=0;i<6;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.s.day=7;game.s.money=321;game.ctx.save()
({cur:game.profileInfo().find(p=>p.current).letter,list:game.profileInfo().map(p=>p.letter+':'+p.saved).join(',')})
game.ctx.open('profiles');for(let i=0;i<3;i++)game.step(.033)
game.ctx.modal.i=1;game.hit('Space');for(let i=0;i<2;i++)game.step(.033)
SLEEP 6500
game.ctx.start();for(let i=0;i<6;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
({step:'B',cur:game.profileInfo().find(p=>p.current).letter,slot:localStorage.getItem('jubilee.valley.slot'),day:game.s.day,money:game.s.money,list:game.profileInfo().map(p=>[p.letter,p.saved,p.day||0,p.money||0])})
game.s.day=2;game.s.money=55;game.ctx.save()
game.ctx.open('profiles');for(let i=0;i<3;i++)game.step(.033)
game.ctx.modal.i=0;game.hit('Space');for(let i=0;i<2;i++)game.step(.033)
SLEEP 6500
game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
({step:'A',cur:game.profileInfo().find(p=>p.current).letter,day:game.s.day,money:game.s.money,list:game.profileInfo().map(p=>[p.letter,p.saved,p.day||0,p.money||0])})
game.ctx.open('settings');for(let i=0;i<3;i++)game.step(.033)
game.ctx.modal.i=1;game.hit('Space');for(let i=0;i<2;i++)game.step(.033)
SLEEP 6500
(()=>{const c=document.createElement('canvas').getContext('2d');const m=f=>{c.font='40px '+f;return Math.round(c.measureText('Stories Big screen').width)};return {step:'easy',style:!!document.getElementById('jv-easy-font'),local:JSON.parse(localStorage.getItem('jubilee.valley.settings')),fat:m('Fat'),body:m('Body'),title:m('Title'),sans:m('sans-serif')}})()
game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
game.ctx.open('settings');for(let i=0;i<3;i++)game.step(.033)
SHOT reload-easy-settings
game.ctx.modal.i=1;game.hit('Space');for(let i=0;i<2;i++)game.step(.033)
SLEEP 6500
game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
({step:'fontback',style:!!document.getElementById('jv-easy-font'),local:JSON.parse(localStorage.getItem('jubilee.valley.settings'))})
game.ctx.open('profiles');for(let i=0;i<3;i++)game.step(.033)
game.ctx.modal.i=2;game.hit('Space');for(let i=0;i<2;i++)game.step(.033)
SLEEP 6500
game.ctx.start();for(let i=0;i<4;i++)game.step(.033);game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
({step:'C',cur:game.profileInfo().find(p=>p.current).letter,slot:localStorage.getItem('jubilee.valley.slot'),day:game.s.day,list:game.profileInfo().map(p=>[p.letter,p.saved,p.day||0,p.money||0])})
