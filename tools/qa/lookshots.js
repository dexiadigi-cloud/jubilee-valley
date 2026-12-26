// Screens with the Boy and Girl looks: title, welcome, valley, cabin,
// wardrobe, photo studio and the journal Today tab.
game.step(.033);game.step(.033)
SHOT look-01-title-boy
CLICK 570 666
for(let i=0;i<4;i++)game.step(.033)
({lookAfterOneClick:game.s.look})
SHOT look-02-title-girl
CLICK 570 666
for(let i=0;i<4;i++)game.step(.033)
CLICK 570 666
for(let i=0;i<4;i++)game.step(.033)
CLICK 570 666
for(let i=0;i<4;i++)game.step(.033)
({lookBack:game.s.look})
game.hit('Space');for(let i=0;i<6;i++)game.step(.033)
SHOT look-03-boy-welcome
game.hit('Space');for(let i=0;i<6;i++)game.step(.033)
({look:game.s.look,jumpedAfterWelcome:!!game.s.flags.jumped})
SHOT look-04-boy-valley
game.ctx.enter('home');for(let i=0;i<18;i++)game.step(.033)
SHOT look-05-boy-cabin
game.ctx.exit();for(let i=0;i<8;i++)game.step(.033)
game.ctx.open('wardrobe');for(let i=0;i<5;i++)game.step(.033)
SHOT look-06-boy-wardrobe
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.hit('KeyP');for(let i=0;i<8;i++)game.step(.033)
SHOT look-07-boy-photo
game.hit('Escape');for(let i=0;i<4;i++)game.step(.033)
game.hit('KeyI');for(let i=0;i<3;i++)game.step(.033);for(let i=0;i<3;i++){game.hit('KeyD');for(let j=0;j<3;j++)game.step(.033)}for(let i=0;i<4;i++)game.step(.033)
SHOT look-08-boy-journal-today
game.ctx.close();for(let i=0;i<3;i++)game.step(.033)
game.ctx.open('wardrobe');for(let i=0;i<5;i++)game.step(.033)
game.hit('KeyD');for(let i=0;i<5;i++)game.step(.033)
({lookAfterCycle:game.s.look,hair:game.s.hair})
SHOT look-09-girl-wardrobe
game.ctx.close();for(let i=0;i<4;i++)game.step(.033)
SHOT look-10-girl-valley
game.ctx.enter('home');for(let i=0;i<18;i++)game.step(.033)
SHOT look-11-girl-cabin
game.ctx.exit();for(let i=0;i<8;i++)game.step(.033)
game.hit('KeyP');for(let i=0;i<8;i++)game.step(.033)
SHOT look-12-girl-photo
game.hit('Escape');for(let i=0;i<4;i++)game.step(.033)
game.hit('KeyI');for(let i=0;i<3;i++)game.step(.033);for(let i=0;i<3;i++){game.hit('KeyD');for(let j=0;j<3;j++)game.step(.033)}for(let i=0;i<4;i++)game.step(.033)
SHOT look-13-girl-journal-today
({done:true})
