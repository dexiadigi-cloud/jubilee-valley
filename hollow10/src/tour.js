// The clips on these tickets are crops from the playable game.
import art from './tourArt.json'
import {rect,oval,line} from './painter.js'
import {text,gradient,copy} from './folio.js'
import {mark} from './touchart.js'
import {verseFor} from './faithData.mjs'
import {speak,stopSpeech,available as speechReady} from './voice.js'
const ink='#212337',paper='#fffaf0',mint='#1b796a',gold='#ffd164',mist='#eee8da'
// Each stop has a verse from the design charter and one story beat that ties
// the mini-game to it. Verse text defaults to the Berean Standard Bible; the
// Meeting House header can switch it to the King James Version.
export const stops=[
 ['mine','Salt of the Earth','Matthew 5:13','You are the salt of the earth. But if the salt loses its savor, how can it be made salty again? It is no longer good for anything, except to be thrown out and trampled by men.','The miners dig salt for every kitchen in the valley. Jesus says His people are salt too: they make the world around them better.'],
 ['fish','The Great Catch','Luke 5:6','When they had done so, they caught such a large number of fish that their nets began to tear.','Peter let down the nets just as Jesus said. The catch was so big that the nets tore.'],
 ['race','Run the Good Race','1 Corinthians 9:24','Do you not know that in a race all the runners run, but only one receives the prize? Run in such a way as to take the prize.','Every runner wants the prize. Paul says to run the race of faith with all your heart.'],
 ['pinball','Lantern Ball','Matthew 5:15','Neither do people light a lamp and put it under a basket. Instead, they set it on a stand, and it gives light to everyone in the house.','Here the lamp sits high so all can see it. Jesus said to let your light shine the same way.'],
 ['glide','Wings Like Eagles','Isaiah 40:31','But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary, they will walk and not faint.','An eagle rides the wind and does not flap to stay up. Those who wait on the Lord rise on strength that is not their own.'],
 ['vinyl','Sing a New Song','Ephesians 5:19','Speak to one another with psalms, hymns, and spiritual songs. Sing and make music in your hearts to the Lord,','This hymn was sung by believers long before you were born. Sing it to God from the heart.'],
 ['stars','The Heavens Declare','Psalm 19:1','The heavens declare the glory of God; the skies proclaim the work of His hands.','Look up. The stars say nothing, yet they tell the glory of God to the whole earth.'],
 ['onAir','Tell the Good News','Romans 10:14','How then can they call on the One in whom they have not believed? And how can they believe in the One of whom they have not heard? And how can they hear without someone to preach?','To hear the good news, someone must tell it. Someone told you. Now the tower is yours to use.'],
 ['vale','The Light Shines','John 1:5','The Light shines in the darkness, and the darkness has not overcome it.','The dark is deep in Shadow Vale, but it cannot put out one small light.'],
 ['flight','A Lamp to My Feet','Psalm 119:105','Your word is a lamp to my feet and a light to my path.','A lantern lights the next step, not the whole road. God’s word is a lamp for the step you are on.'],
 ['bell','The Lost Are Found','Luke 19:10','For the Son of Man came to seek and to save the lost.','One bell was lost in the deep water. The shepherd does not stay with the ninety-nine; He comes to seek the one who is lost.'],
 ['porch','Sing Together','Colossians 3:16','Let the word of Christ richly dwell within you as you teach and admonish one another with all wisdom, and as you sing psalms, hymns, and spiritual songs with gratitude in your hearts to God.','On the porch, neighbors sing together. Paul says to sing with gratitude in your hearts to God.']
]
const quote=v=>{let t=String(v).trim();if(t.endsWith(','))t=t.slice(0,-1)+'…';return (t.startsWith('“')?'':'“')+t+(t.endsWith('”')?'':'”')}
export function grandTour(ctx,start,back){
 const seen=new Set(),images={}
 let open=false,index=0,story=null
 function readStory(){
  const d=stops[story]
  if(!d)return
  if(!speechReady()){ctx.toast?.('This browser has no read-aloud voice.');return}
  speak(d[1]+'. '+verseFor(d[2])+' '+d[4])
 }
 function toggleRead(){
  const f=ctx.state.faith
  if(!f)return
  f.readAloud=!f.readAloud
  if(f.readAloud)readStory();else stopSpeech()
  ctx.tone(560,.07,'sine',.04)
 }
 const cols=()=>ctx.portrait?3:4
  for(const [id] of stops)if(!images[id]){
   const img=new Image();img.src=art[id];images[id]=img
  }
 function show(){open=true}
 function enter(i){
  if(!open)return
  index=i;open=false
  start(stops[index][0])
 }
 function close(){open=false;story=null;stopSpeech();back()}
 function leaveStory(){story=null;stopSpeech();ctx.tone(430,.06,'sine',.04,610)}
 function returned(){
  const played=index
  seen.add(played)
  story=played
  for(let i=1;i<=12;i++)if(!seen.has((played+i)%12)){index=(played+i)%12;break}
  show()
  if(ctx.state.faith?.readAloud)readStory()
 }
 function update(){
  if(story!==null){
   if(ctx.hit('Escape')||ctx.hit('KeyT')){stopSpeech();story=null;close();return}
   if(ctx.hit('KeyR')){toggleRead();return}
   if(ctx.hit('Space')||ctx.hit('Enter'))leaveStory()
   return
  }
  if(ctx.hit('Escape')||ctx.hit('KeyT')){close();return}
  const dir=+ctx.hit('KeyD')-+ctx.hit('KeyA')+cols()*(ctx.hit('KeyS')-ctx.hit('KeyW'))
  if(dir){index=(index+dir+12)%12;ctx.tone(458,.059,'sine',.043,618)}
  if(ctx.hit('Space')||ctx.hit('Enter'))enter(index)
 }
 function drawStory(c,w,h,tall){
  const s=stops[story],id=s[0],label=s[1],ref=s[2],beat=s[4],verse=verseFor(ref)||s[3]
  const cy=tall?61:55,x=tall?24:48
  rect(c,0,0,w,h,gradient(c,0,0,w,h,'#fffaf0','#efe7d7'))
  const backHot=ctx.button(x-8,cy-44,88,88,close)
  oval(c,x+35,cy,tall?36:31,tall?31:31,backHot?mint:ink)
  mark(c,'back',x+35,cy,38,paper)
  text(c,'Valley Tour',x+94,cy,tall?47:45,295,ink)
  const cardW=tall?w-68:1040,cardX=(w-cardW)/2
  const fullH=h-(tall?132:104)-(tall?96:62)
  const cardH=tall?Math.min(fullH,790):fullH
  const cardY=tall?132+Math.max(0,(fullH-cardH)/2):104
  const pad=tall?36:58
  rect(c,cardX,cardY,cardW,cardH,paper,30,'#e7d9bb',3)
  text(c,'STOP '+String(story+1).padStart(2,'0')+'  OF  12',cardX+pad,cardY+(tall?58:50),tall?24:22,cardW-pad*2-220,mint,'left','Body')
  text(c,ref,cardX+cardW-pad,cardY+(tall?58:50),tall?24:22,260,'#8a6a5a','right','Body')
  text(c,label,cardX+pad,cardY+(tall?118:104),tall?42:40,cardW-pad*2,ink,'left','Title')
  line(c,[cardX+pad,cardY+(tall?150:132),cardX+cardW-pad,cardY+(tall?150:132)],'#e3d6b8',2)
  copy(c,quote(verse),cardX+pad,cardY+(tall?172:150),cardW-pad*2,tall?176:140,tall?30:28,'#3a3346','left')
  line(c,[cardX+pad,cardY+(tall?372:310),cardX+cardW-pad,cardY+(tall?372:310)],'#e3d6b8',2)
  copy(c,beat,cardX+pad,cardY+(tall?394:330),cardW-pad*2,tall?170:118,tall?27:24,ink,'left')
  const bw=Math.min(380,cardW-pad*2),bx=cardX+(cardW-bw)/2,by=cardY+cardH-(tall?98:72)
  const rw=190,rx=tall?cardX+(cardW-rw)/2:cardX+pad,ry=tall?by-72:by
  const on=!!ctx.state.faith?.readAloud
  const rHot=ctx.button(rx,ry,rw,tall?62:54,toggleRead)
  rect(c,rx,ry,rw,tall?62:54,on?gold:rHot?ink:mint,tall?31:27)
  text(c,'Read aloud: '+(on?'On':'Off'),rx+rw/2,ry+(tall?33:29),tall?24:20,rw-16,on?ink:rHot?paper:ink,'center')
  const hot=ctx.button(bx,by,bw,tall?62:54,leaveStory)
  rect(c,bx,by,bw,tall?62:54,hot?ink:mint,tall?31:27)
  text(c,'Back to the tour',bx+bw/2,by+(tall?33:29),tall?28:24,bw-28,paper,'center')
  if(!tall)text(c,'Space to return   ·   R to read aloud',w/2,h-16,20,520,'#575563','center','Body')
 }
 function draw(c){
  const tall=ctx.portrait,w=tall?720:1280,h=tall?ctx.phoneH:720,short=tall&&h<960
  if(story!==null){drawStory(c,w,h,tall);return}
  const x=tall?24:48,gap=tall?14:20,top=tall?(short?130:171):117
  const n=cols(),rows=12/n,bottom=tall?(short?67:110):67
  const bw=(w-x*2-gap*(n-1))/n,bh=(h-top-bottom-(rows-1)*gap)/rows
  const cy=tall?61:55
  rect(c,0,0,w,h,gradient(c,0,0,w,h,'#fffaf0','#efe7d7'))
  const backHot=ctx.button(x-8,cy-44,88,88,close)
  oval(c,x+35,cy,tall?36:31,tall?36:31,backHot?mint:ink)
  mark(c,'back',x+35,cy,38,paper)
  text(c,'Valley Tour',x+94,cy,tall?47:45,295,ink)
  const count=seen.size+' / 12'
  const right=w-x
  rect(c,right-145,cy-28,145,56,seen.size===12?gold:'#d8eadf',28)
  text(c,count,right-72,cy+1,27,116,seen.size===12?ink:mint,'center')
  const note='Try a short game, then read its verse. Your save is not changed.'
  text(c,note,tall?w/2:419,tall?top-30:cy+1,tall?27:24,tall?w-46:550,'#575563',tall?'center':'left','Body')
  const hand=ctx.touch&&!ctx.padActive
  stops.forEach(([id,label],i)=>{
   const left=x+i%n*(bw+gap),y=top+Math.floor(i/n)*(bh+gap)
   const hot=ctx.button(left,y,bw,bh,()=>enter(i))
   const active=!hand&&i===index
   const strip=tall?Math.min(65,bh*.306):45
   const pic=bh-strip,im=images[id]
   const r=tall?22:20
   if(active||hot)rect(c,left-5,y-5,bw+10,bh+10,active?mint:'#8bc5b5',r+5)
   rect(c,left,y+4,bw,bh,'#2519281a',r)
   c.save();c.beginPath();c.roundRect(left,y,bw,bh,r);c.clip()
   c.fillStyle=active?ink:paper;c.fillRect(left,y,bw,bh)
   if(im.naturalWidth){
    const k=Math.max(bw/im.naturalWidth,pic/im.naturalHeight)
    const sw=bw/k,sh=pic/k
    c.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)/2,sw,sh,left,y,bw,pic)
   }
   const tag=seen.has(i)
   oval(c,left+27,y+26,18,18,tag?mint:'#101a32e3',0,'#fff8d861',1)
   if(tag)line(c,[left+19,y+26,left+25,y+32,left+35,y+20],paper,3.2)
   else text(c,String(i+1).padStart(2,'0'),left+27,y+26,17,30,paper,'center')
   const mid=y+pic+strip*.5
   text(c,label,left+(tall?11:17),mid,tall?27:25,bw-(tall?40:54),active?paper:ink)
   mark(c,'next',left+bw-(tall?16:23),mid,tall?20:24,active?gold:mint)
   c.restore()
  })
  const pad=ctx.padActive
  const guide=hand?'Tap a stop to play. Exit it to come back here.':pad?'D-pad to choose     '+ctx.padLabel('A')+' to play     '+ctx.padLabel('B')+' to return':'Arrow keys to choose     •     Enter to play     •     Esc to return'
  text(c,guide,w*.5,h-bottom*.48,tall?26:22,w-40,'#504e60','center','Body')
 }
 return {get open(){return open},show,update,draw,returned,get index(){return index}}
}
