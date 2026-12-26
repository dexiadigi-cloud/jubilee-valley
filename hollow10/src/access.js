// Accessibility and comfort settings. They live outside the save file, so
// they apply to every family profile on this device.
const KEY='jubilee.valley.settings'
const DEFAULTS={text:'normal',font:'default',motion:'auto',lang:'en'}
const allowed={text:['normal','large'],font:['default','easy'],motion:['auto','reduce'],lang:['en','es']}
let data={...DEFAULTS}
try{
 const raw=JSON.parse(localStorage.getItem(KEY)||'{}')
 if(raw&&typeof raw==='object')for(const k of Object.keys(DEFAULTS))if(allowed[k].includes(raw[k]))data[k]=raw[k]
}catch{}
const media=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null
export function setting(key){return data[key]}
export function lang(){return data.lang}
export function settings(){return {...data}}
export function setSetting(key,value){
 if(!(key in DEFAULTS)||!allowed[key].includes(value))return false
 data[key]=value
 try{localStorage.setItem(KEY,JSON.stringify(data))}catch{}
 return true
}
// Large text grows letters by 15 percent where the game draws text.
export function textScale(){return data.text==='large'?1.15:1}
// The switch can ask for less motion even when the device does not.
export function reduceMotion(){return data.motion==='reduce'||!!media?.matches}
export function easyFont(){return data.font==='easy'}
export function applyBody(){
 if(typeof document!=='undefined'&&document.body){
  document.body.classList.toggle('jv-large',data.text==='large')
  document.body.classList.toggle('jv-motion',reduceMotion())
 }
 if(typeof document!=='undefined'&&document.documentElement)document.documentElement.lang=data.lang==='es'?'es':'en'
}
// The easy-read font (Atkinson Hyperlegible) replaces all three game fonts.
// It is added before the first font load so every canvas and page uses it.
export function applyEasyFont(){
 if(typeof document==='undefined'||!easyFont())return false
 if(document.getElementById('jv-easy-font'))return true
 const src=typeof window!=='undefined'?window.JV_EASY:''
 if(typeof src!=='string'||!/^[A-Za-z0-9+/=]+$/.test(src))return false
 const style=document.createElement('style')
 style.id='jv-easy-font'
 style.textContent=['Fat','Body','Title'].map(f=>"@font-face{font-family:'"+f+"';src:url(data:font/woff2;base64,"+src+") format('woff2');font-display:block}").join('\n')
 document.head.append(style)
 return true
}
