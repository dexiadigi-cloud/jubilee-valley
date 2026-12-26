// Pictures in assets/art/ are copied beside the page as art/<key>.jpg at build
// time, and build.py lists their keys in window.JV_ART. They load in the
// background so the title screen opens at once. Every picture is optional:
// while one is missing or still loading, the caller keeps drawing its own code
// art. A missing file or a failed load never throws.
const pictures={},ready={},waiters=[]
const listed=typeof window!=='undefined'?window.JV_ART:null
const keys=Array.isArray(listed)?listed:listed&&typeof listed==='object'?Object.keys(listed):[]
const dir=typeof document!=='undefined'?new URL('art/',document.baseURI):null
if(dir)for(const key of keys){
 const img=new Image()
 img.decoding='async'
 img.onload=()=>{ready[key]=true;for(const f of [...waiters])f()}
 img.onerror=()=>{try{delete pictures[key]}catch{}}
 try{img.src=new URL(encodeURIComponent(key)+'.jpg',dir).href}catch{continue}
 pictures[key]=img
}
// True once the picture can be drawn. Returns null when there is no picture.
export function artFor(kind,id){
 const img=pictures[kind+'-'+id]
 return img&&ready[kind+'-'+id]&&img.naturalWidth?img:null
}
// Run fn when more pictures arrive. Returns a function that cancels the wait.
export function onArtReady(fn){
 waiters.push(fn)
 return ()=>{const i=waiters.indexOf(fn);if(i>=0)waiters.splice(i,1)}
}
// Draw img so that it fills the rectangle, cropping the overflow evenly.
// The picture is never stretched. r rounds the corners.
export function drawCover(c,img,x,y,w,h,ox=.5,oy=.5,r=0){
 if(!img||!img.naturalWidth||w<=0||h<=0)return false
 const iw=img.naturalWidth,ih=img.naturalHeight,sc=Math.max(w/iw,h/ih),sw=w/sc,sh=h/sc
 const sx=Math.max(0,Math.min(iw-sw,(iw-sw)*ox)),sy=Math.max(0,Math.min(ih-sh,(ih-sh)*oy))
 c.save()
 c.beginPath()
 if(r>0)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)
 c.clip()
 c.drawImage(img,sx,sy,sw,sh,x,y,w,h)
 c.restore()
 return true
}
