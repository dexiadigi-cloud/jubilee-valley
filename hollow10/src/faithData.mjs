// Faith content for Jubilee Valley. Keep this file free of drawing code so the
// same data can be checked in Node without a browser.
import bsb from './bsb.mjs'
import kjv from './kjv.mjs'
import rv from './rv.mjs'

// Three public-domain Bible translations. BSB is the English default, KJV is
// the English option, and Reina-Valera 1909 is the Spanish default. The player
// switches translations in the Meeting House header.
export const BIBLE_IDS=['bsb','kjv','rv1909']
export const BIBLE_VERSIONS={
 bsb:{name:'Berean Standard Bible',short:'BSB',text:bsb},
 kjv:{name:'King James Version',short:'KJV',text:kjv},
 rv1909:{name:'Reina-Valera 1909',short:'RV1909',text:rv}
}
let activeBible='bsb'
export const bibleVersion=()=>activeBible
export const bibleName=()=>BIBLE_VERSIONS[activeBible].name
export function setBible(id){if(BIBLE_VERSIONS[id])activeBible=id;return activeBible}

export const STORY_IDS=['letter','loaf','redline','invitation','paid','thanks']
export const NEED_IDS=['supper','coat','fare','roof','books']
export const EVENT_IDS=['advent','christmas','easter','harvest','choir']
export const PRAYER_IDS=['praise','thanks','sorry','help']

export function freshFaith(){
 return {
  bible:'bsb',
  readAloud:false,
  prayers:[],
  verses:{},
  worship:0,
  lastWorshipDay:0,
  bellDay:0,
  giving:0,
  needs:{},
  events:{},
  story:{},
  storyQuiet:false,
  serve:{},
  postcards:[]
 }
}
const dayValue=v=>Number.isSafeInteger(v)&&v>=0&&v<=1e9
const hasOnly=(obj,allowed)=>Object.keys(obj).every(k=>allowed.includes(k))
export function validFaith(f){
 if(!f||typeof f!=='object'||Array.isArray(f))return false
 if(typeof f.readAloud!=='boolean'||typeof f.storyQuiet!=='boolean')return false
 if(f.bible!==undefined&&!BIBLE_IDS.includes(f.bible))return false
 if(![f.worship,f.lastWorshipDay,f.bellDay,f.giving].every(dayValue))return false
 if(!Array.isArray(f.prayers)||f.prayers.length>200)return false
 for(const p of f.prayers){
  if(!p||typeof p!=='object'||Array.isArray(p))return false
  if(!PRAYER_IDS.includes(p.kind)||typeof p.text!=='string'||!p.text.trim()||p.text.length>300||!dayValue(p.day))return false
  if(p.answered!==undefined&&!dayValue(p.answered))return false
 }
 const map=(m,allowed,limit=1e9)=>m&&typeof m==='object'&&!Array.isArray(m)&&Object.keys(m).length<=limit&&Object.entries(m).every(([k,v])=>allowed(k)&&dayValue(v))
 if(!map(f.verses,k=>typeof k==='string'&&k.length>0&&k.length<=80,200))return false
 if(!map(f.needs,k=>NEED_IDS.includes(k),NEED_IDS.length))return false
 if(!map(f.events,k=>EVENT_IDS.includes(k),EVENT_IDS.length))return false
 if(!map(f.story,k=>STORY_IDS.includes(k),STORY_IDS.length))return false
 if(f.serve!==undefined&&!map(f.serve,k=>NEED_IDS.includes(k),NEED_IDS.length))return false
 if(f.postcards!==undefined&&(!Array.isArray(f.postcards)||f.postcards.length>60||f.postcards.some(x=>!x||typeof x!=='object'||Array.isArray(x)||typeof x.zone!=='string'||x.zone.length>60||!dayValue(x.day))))return false
 return hasOnly(f,['bible','readAloud','prayers','verses','worship','lastWorshipDay','bellDay','giving','needs','events','story','storyQuiet','serve','postcards'])
}

// The game week starts on Day 1. Every seventh day is the Lord's Day.
export const isLordDay=day=>Number.isInteger(day)&&day>0&&day%7===0
export const daysToLordDay=day=>isLordDay(day)?0:7-(day%7)
export const nextLordDay=day=>day+(daysToLordDay(day)||7)

// Sites that rest on the Lord's Day. Rest is a gift, never a penalty: the day
// simply moves on at the cabin, and all needs are still there tomorrow.
export const REST_CLOSED={
 mine:'The Salt Mine is closed on the Lord’s Day. Rest today; the seams will wait.',
 shop:'The Mercantile is closed on the Lord’s Day. Rest and be glad.',
 market:'Market Row is closed on the Lord’s Day. The hats will wait.',
 diner:'The Welcome Table is closed on the Lord’s Day. Martha is at worship.',
 farm:'The fields can wait. It is the Lord’s Day.',
 crop:'The fields can wait. It is the Lord’s Day.',
 freight:'Valley Freight rests on the Lord’s Day.',
 popcorn:'The popcorn cart rests on the Lord’s Day.',
 foundry:'Moonstone Forge rests on the Lord’s Day.',
 smith:'Caleb’s forge rests on the Lord’s Day.',
 clock:'The Mill Clock can wait. It is the Lord’s Day.',
 race:'Harvest Hill rests on the Lord’s Day.',
 golf:'Glow Putt is closed on the Lord’s Day.',
 pinball:'Lantern Ball is closed on the Lord’s Day.',
 cart:'Rail Run rests on the Lord’s Day.',
 grove:'Boaz is resting today. The logs can wait.'
}

// Verse index: 12 Valley Tour stops and 28 Story Hall refs (30 cards; two
// cards share a tour verse).
export const TOUR_REFS=['Matthew 5:13','Luke 5:6','1 Corinthians 9:24','Matthew 5:15','Isaiah 40:31','Ephesians 5:19','Psalm 19:1','Romans 10:14','John 1:5','Psalm 119:105','Luke 19:10','Colossians 3:16']
export const STORY_REFS=['Genesis 1:1','Romans 6:23','Genesis 9:13','Genesis 15:5','Exodus 14:22','1 Samuel 17:47','Daniel 6:22','Jonah 2:9','John 10:11','Luke 15:6','Romans 5:8','Matthew 28:6','Luke 10:37','Luke 15:24','Luke 22:19–20','Mark 4:41','Matthew 28:19–20','Revelation 21:4–5','Matthew 14:29','Hebrews 11:30','1 Kings 18:38','John 6:11','Acts 27:44','Luke 15:10','Matthew 7:24','Matthew 18:33','Matthew 20:16','Matthew 13:32']
export const MEMORY_VERSES=[
 ...TOUR_REFS.map((ref,i)=>({key:ref,ref,get verse(){return verseFor(this.ref)},source:'Valley Tour',n:i+1})),
 ...STORY_REFS.map((ref,i)=>({key:ref,ref,get verse(){return verseFor(this.ref)},source:'Story Hall',n:i+1}))
]
export const verseFor=(ref,version=activeBible)=>(BIBLE_VERSIONS[version]?.text[ref]||bsb[ref]||'')
export const memoryVerse=key=>MEMORY_VERSES.find(v=>v.key===key)
// One verse for the whole game day. The same verse shows on the HUD all day
// and changes at the next day. Day 1 starts with the first memory verse.
export function verseToday(s){
 const list=MEMORY_VERSES
 const day=Number.isInteger(s?.day)&&s.day>0?s.day:1
 const index=(day-1)%list.length,v=list[index]
 return {key:v.key,ref:v.ref,text:verseFor(v.ref),index,source:v.source}
}

export const PRAYER_PROMPTS=[
 {id:'praise',label:'Praise',title:'Praise God for who He is',ref:'Psalm 100:4',get verse(){return verseFor(this.ref)},
  help:'Tell God who He is. You do not need big words.',
  starters:['God, You are good and faithful.','Lord, You are holy and kind.','Father, thank You for who You are.']},
 {id:'thanks',label:'Thank you',title:'Thank God for one gift today',ref:'1 Thessalonians 5:18',get verse(){return verseFor(this.ref)},
  help:'Look back on today. Name one good gift from God.',
  starters:['Thank You for Your grace to me.','Thank You for the people who love me.','Thank You for this day in the valley.']},
 {id:'sorry',label:'I am sorry',title:'Tell God where you have sinned',ref:'1 John 1:9',get verse(){return verseFor(this.ref)},
  help:'God is faithful and just to forgive. You can be honest with Him.',
  starters:['Father, I am sorry for my sin.','Forgive me for the wrong I have done.','Cleanse my heart and help me turn from sin.']},
 {id:'help',label:'Please help',title:'Ask God for help',ref:'Matthew 11:28–30',get verse(){return verseFor(this.ref)},
  help:'Jesus invites the weary to come to Him. Bring Him what is heavy.',
  starters:['Jesus, I am tired. Give me rest.','Help me love the person beside me.','Give me courage to do what is right.']}
]
export const prayerPrompt=id=>PRAYER_PROMPTS.find(p=>p.id===id)||PRAYER_PROMPTS[1]

// Personal needs at the Meeting House. Gifts cost talents and never pay back.
export const NEEDS=[
 {id:'supper',title:'Suppers for Milltown',cost:25,helper:'Martha',kind:'otter',
  desc:'Hot meals for anyone who comes to the Welcome Table.',act:'Help cook',
  serve:'You chopped vegetables and set the tables at the Welcome Table. Martha waved from the kitchen.',
  done:'Martha sends word: forty suppers were paid for, in full. No name on the envelope.',
  thanks:'The lower town ate well last night. Somebody paid for forty suppers. I have my guesses.'},
 {id:'coat',title:'A warm coat for the night watchman',cost:30,helper:'Bram',kind:'rat',
  desc:'A thick coat for the man who watches the rail yard at night.',act:'Sew a coat',
  serve:'You held the cloth while Bram sewed the coat. The needlework was slow, and worth it.',
  done:'The night watchman wore his new coat all night. He says he was warm for the first time in years.',
  thanks:'The watchman wore that coat all night. Would not take it off for soup.'},
 {id:'fare',title:'A train fare for a stranger',cost:20,helper:'Toby',kind:'pup',
  desc:'A ticket home for a traveler who came in with nothing.',act:'Pack a meal',
  serve:'You packed a warm meal for the traveler and walked him to the train.',
  done:'A traveler left on the morning train with a ticket and a warm meal. Toby did not ask his name.',
  thanks:'That traveler made it home. Sent a postcard with no address and three hugs in ink.'},
 {id:'books',title:'Books for the valley school',cost:35,helper:'Ruth',kind:'owl',
  desc:'Six new books for the one-room school near Heritage Hall.',act:'Read aloud',
  serve:'You read a chapter aloud to the younger children at the school.',
  done:'Six new books arrived at the school. The children have already worn the corners soft.',
  thanks:'The school books came. The children have already worn soft the corners. What a gift.'},
 {id:'roof',title:'A new roof for the widow on Mill Row',cost:45,helper:'Boaz',kind:'bear',
  desc:'Fix the roof over the widow’s kitchen before the rain comes.',act:'Carry shingles',
  serve:'You carried shingles up the ladder while the other helpers nailed the roof.',
  done:'The widow’s roof held through the night rain. She sent over a jar of jam for the whole street.',
  thanks:'Her roof held all night. She sent jam and made me promise to share.'}
]
export const need=id=>NEEDS.find(n=>n.id===id)
export const firstOpenNeed=s=>NEEDS.find(n=>!(s.faith?.needs?.[n.id]))

// The church year: five short celebrations. They can be enjoyed on any day,
// more than once; nothing is ever lost by waiting.
export const FESTIVALS=[
 {id:'advent',name:'Advent Lantern Walk',season:'Advent',tag:'A light in the dark',color:'#334680',accent:'#ffd36a',
  about:'Light five lanterns along the path and remember the light that came into the world.',
  ref:'Isaiah 9:2',get verse(){return verseFor(this.ref)},done:'The lanterns are lit. The light has dawned.'},
 {id:'christmas',name:'Christmas Hymn Sing',season:'Christmas',tag:'Joy to the world',color:'#8b2f3c',accent:'#ffe08a',
  about:'Sing four lines of “Joy to the World” and remember the Savior born in Bethlehem.',
  ref:'Luke 2:11',get verse(){return verseFor(this.ref)},done:'Joy to the world! The Lord is come.',hymn:'disc7'},
 {id:'easter',name:'Easter Sunrise',season:'Easter',tag:'He is risen',color:'#4a3b78',accent:'#ffd27a',
  about:'Roll the stone from the tomb and see the morning light.',
  ref:'Matthew 28:6',get verse(){return verseFor(this.ref)},done:'He is not here; He has risen!'},
 {id:'harvest',name:'Harvest Meal',season:'Harvest',tag:'Give thanks',color:'#8a5a24',accent:'#ffcf64',
  about:'Set the long table with good gifts and share a meal of thanksgiving.',
  ref:'1 Thessalonians 5:18',get verse(){return verseFor(this.ref)},done:'All are welcome at the table. Give thanks.'},
 {id:'choir',name:'Sunday Choir',season:'The Lord’s Day',tag:'Sing together',color:'#27675f',accent:'#ffe39a',
  about:'Invite five neighbors to join the song and sing with gratitude to God.',
  ref:'Colossians 3:16',get verse(){return verseFor(this.ref)},done:'Five voices, one song. Sing to the Lord with gratitude.'}
]
export const festival=id=>FESTIVALS.find(f=>f.id===id)

// Eight short Lord's Day teachings. They follow the Nicene faith and point to
// Christ, without one church's special rules. Each is paired with a hymn.
export const LESSONS=[
 {id:'light',title:'The Light of the World',ref:'John 8:12',hymn:'disc0',get verse(){return verseFor(this.ref)},
  body:[
   'Jesus said, “I am the light of the world.” Light shows us the way. It also shows us what is really there. The Bible says our world is dark without God.',
   'We cannot make a light bright enough to reach heaven. Jesus came down from the Father to be our light. He shows us who God is and leads us home.',
   'When we follow Jesus, we do not walk in the dark. He gives us the light of life, today and forever.'
  ],
  prayer:'Lord Jesus, thank You for being the light. Help me follow You today and walk in Your way.',
  practice:'Look for one dark corner today. Ask God to shine His light there.',
  talk:'Where do you see dark that needs God’s light?'},
 {id:'grace',title:'Grace, Not Works',ref:'Ephesians 2:8–9',hymn:'disc2',get verse(){return verseFor(this.ref)},
  body:[
   'Grace is a gift we do not earn. The Bible says we are saved by grace, through faith. It is not from ourselves. It is the gift of God.',
   'We could never do enough good works to pay for our sin. Jesus paid the whole price. Boasting has no place at the cross.',
   'Good works still matter, but they come after the gift. We obey and serve because God first loved us. They are fruit, not payment.'
  ],
  prayer:'Father, thank You for saving me by grace. I cannot earn Your love. Help me serve You with a thankful heart.',
  practice:'Say thank you to God for one gift you did not earn.',
  talk:'What is one gift you did not earn this week?'},
 {id:'shepherd',title:'The Good Shepherd',ref:'John 10:11',hymn:'disc3',get verse(){return verseFor(this.ref)},
  body:[
   'A shepherd stays with his sheep. He knows each one by name. When danger comes, he does not run away.',
   'Jesus called Himself the good shepherd. He did not only show us the way. He laid down His life for the sheep.',
   'He rose again and still cares for His people. You are not lost in the crowd to Him. Trust Him, and follow where He leads.'
  ],
  prayer:'Good Shepherd, thank You for knowing me and caring for me. Help me listen to Your voice today.',
  practice:'When you feel lost, read Psalm 23 and remember the Shepherd.',
  talk:'When have you felt lost or alone? Who cared for you?'},
 {id:'cross',title:'The Cross',ref:'Romans 5:8',hymn:'disc4',get verse(){return verseFor(this.ref)},
  body:[
   'God proved His love for us at the cross. He did not wait for us to become good. While we were still sinners, Christ died for us.',
   'Jesus had done nothing wrong. He took our sin and guilt on Himself. The holy God provided the payment we could not make.',
   'This is grace: the innocent dying for the guilty. Because Jesus paid it, your debt need not crush you. Turn from sin and trust Him.'
  ],
  prayer:'Lord Jesus, thank You for dying for me while I was still a sinner. I trust You as my Savior.',
  practice:'Read Luke 23 slowly this week and thank Jesus for the cross.',
  talk:'What does the cross show us about God’s love?'},
 {id:'tomb',title:'The Empty Tomb',ref:'Matthew 28:6',hymn:'disc7',get verse(){return verseFor(this.ref)},
  body:[
   'They came to the tomb at dawn. The stone was rolled away. An angel said, “He is not here; He has risen, just as He said.”',
   'Death is the great enemy, and Jesus defeated it. The empty tomb proves that His sacrifice was accepted. His promise is true.',
   'We do not serve a dead teacher. We serve a risen Lord. His resurrection gives us hope now and forever.'
  ],
  prayer:'Risen Lord, thank You for defeating sin and death. Fill me with hope and courage today.',
  practice:'Tell someone this week that Jesus is alive.',
  talk:'Why does the empty tomb give us hope?'},
 {id:'salt',title:'Salt and Light',ref:'Matthew 5:13',hymn:'disc6',get verse(){return verseFor(this.ref)},
  body:[
   'Salt seasons food and keeps it from spoiling. Jesus said His people are salt for the world. Light shines where people can see it.',
   'Our good works are meant to be seen, but not to make us famous. They point others to our Father in heaven.',
   'We do not shine by our own strength. Jesus is the light in us. Keep close to Him and let your life show His goodness.'
  ],
  prayer:'Father, let my words and actions point people to You. Keep me close to Jesus today.',
  practice:'Do one quiet good deed this week for someone who cannot pay you back.',
  talk:'How can your words and actions point others to God?'},
 {id:'rest',title:'Rest for the Weary',ref:'Matthew 11:28–30',hymn:'disc3',get verse(){return verseFor(this.ref)},
  body:[
   'Jesus gives a tender invitation: “Come to Me, all you who are weary and burdened.” He knows our tired hearts.',
   'He does not ask us to pretend we are strong. He asks us to take His yoke and learn from Him. He is gentle and humble.',
   'Rest is not laziness. It is trust. On the Lord’s Day we stop our work and remember that God holds the world, not us.'
  ],
  prayer:'Jesus, I bring You my tired heart. Teach me to rest in Your love and to carry only what You give me.',
  practice:'Take ten quiet minutes today without a screen. Thank God for His care.',
  talk:'What helps your family rest and trust God?'},
 {id:'love',title:'Love One Another',ref:'John 13:34–35',hymn:'disc5',get verse(){return verseFor(this.ref)},
  body:[
   'Jesus gave His followers a new commandment: love one another. The measure is His own love, shown on the cross.',
   'This love is more than a warm feeling. It serves, forgives and keeps its word. It is patient with the weak.',
   'When we love like this, we do not make ourselves great. We show that we belong to Jesus. Ask Him for a heart that loves as He loves.'
  ],
  prayer:'Lord Jesus, give me a heart like Yours. Help me love the people You have placed beside me.',
  practice:'Name one person who is hard to love. Pray for them today.',
  talk:'Who is hard to love right now? How can you serve them?'}
]
export const lessonForWeek=worship=>LESSONS[Math.max(0,worship)%LESSONS.length]
export const lessonNumber=(s)=>{
 const f=s.faith,count=Math.max(0,(f.worship||0)-(f.lastWorshipDay===s.day?1:0))
 return count%LESSONS.length
}

// Quick click-and-enjoy church-year pictures.
export const HYMN_COPY={
 disc0:{tune:'New Britain',lyrics:[
  ['Amazing grace! how sweet the sound','That saved a wretch like me!','I once was lost, but now am found,','Was blind, but now I see.'],
  ['’Twas grace that taught my heart to fear,','And grace my fears relieved;','How precious did that grace appear','The hour I first believed!']
 ],story:'John Newton was a sailor and a slave-ship captain. God changed his heart. He later preached the gospel and spoke against the slave trade. He wrote this hymn to tell what grace had done for him.'},
 disc1:{tune:'Nicaea',lyrics:[
  ['Holy, holy, holy! Lord God Almighty!','Early in the morning our song shall rise to Thee;','Holy, holy, holy! Merciful and mighty!','God in three Persons, blessèd Trinity!'],
  ['Holy, holy, holy! All the saints adore Thee,','Casting down their golden crowns around the glassy sea;','Cherubim and seraphim falling down before Thee,','Which wert, and art, and evermore shalt be.']
 ],story:'Reginald Heber served as a pastor in England and later as a missionary bishop in India. He wrote this hymn to praise the triune God. Its picture of worship around the throne echoes Revelation 4.'},
 disc2:{tune:'Nettleton',lyrics:[
  ['Come, Thou Fount of every blessing,','Tune my heart to sing Thy grace;','Streams of mercy, never ceasing,','Call for songs of loudest praise.','Teach me some melodious sonnet,','Sung by flaming tongues above;','Praise the mount! I’m fixed upon it,','Mount of Thy redeeming love.'],
  ['O to grace how great a debtor','Daily I’m constrained to be!','Let Thy goodness, like a fetter,','Bind my wandering heart to Thee.','Prone to wander, Lord, I feel it,','Prone to leave the God I love;','Here’s my heart, O take and seal it,','Seal it for Thy courts above.']
 ],story:'Robert Robinson wrote these words as a young preacher. The hymn asks God to hold a heart that is quick to wander. “Ebenezer” means a stone of help (1 Samuel 7:12). Grace is the fountain that keeps us.'},
 disc3:{tune:'Converse',lyrics:[
  ['What a friend we have in Jesus,','All our sins and griefs to bear!','What a privilege to carry','Everything to God in prayer!','O what peace we often forfeit,','O what needless pain we bear,','All because we do not carry','Everything to God in prayer!'],
  ['Have we trials and temptations?','Is there trouble anywhere?','We should never be discouraged;','Take it to the Lord in prayer.','Can we find a friend so faithful','Who will all our sorrows share?','Jesus knows our every weakness;','Take it to the Lord in prayer.']
 ],story:'Joseph Scriven wrote these lines to comfort his mother when she was ill and far away. He knew deep sorrow in his own life. He pointed his mother, and us, to Jesus as a friend who carries our griefs.'},
 disc4:{tune:'Ville du Havre',lyrics:[
  ['When peace like a river attendeth my way,','When sorrows like sea billows roll;','Whatever my lot, Thou hast taught me to say,','It is well, it is well with my soul.'],
  ['My sin—oh, the bliss of this glorious thought!—','My sin, not in part but the whole,','Is nailed to the cross, and I bear it no more,','Praise the Lord, praise the Lord, O my soul!'],
  ['It is well (it is well) with my soul (with my soul),','It is well, it is well with my soul.']
 ],story:'Horatio Spafford wrote this hymn after great loss, including the sinking of the ship that carried four of his daughters. He turned to Christ in his grief. The peace he sings of is not the absence of sorrow. It is resting in the Savior.'},
 disc5:{tune:'Old 100th',lyrics:[
  ['Praise God, from whom all blessings flow;','Praise Him, all creatures here below;','Praise Him above, ye heavenly host;','Praise Father, Son, and Holy Spirit. Amen.']
 ],story:'Thomas Ken wrote this short doxology for students to sing at the end of the day. Churches around the world still sing it as the Doxology. It gathers every blessing and sends all praise back to God.'},
 disc6:{tune:'Jesus Loves Me (Bradbury)',lyrics:[
  ['Jesus loves me! this I know,','For the Bible tells me so;','Little ones to Him belong;','They are weak, but He is strong.','Yes, Jesus loves me!','Yes, Jesus loves me!','Yes, Jesus loves me!','The Bible tells me so.'],
  ['Jesus loves me! He who died','Heaven’s gate to open wide;','He will wash away my sin,','Let His little child come in.','Yes, Jesus loves me!','Yes, Jesus loves me!','Yes, Jesus loves me!','The Bible tells me so.']
 ],story:'Anna Warner wrote these words to comfort a sick child. William Bradbury later added the tune and the refrain. The simple truth at the center is for every age: Jesus loves me.'},
 disc7:{tune:'Antioch',lyrics:[
  ['Joy to the world! the Lord is come;','Let earth receive her King;','Let every heart prepare Him room,','And heaven and nature sing,','And heaven and nature sing,','And heaven and nature sing.'],
  ['He rules the world with truth and grace,','And makes the nations prove','The glories of His righteousness,','And wonders of His love,','And wonders of His love,','And wonders of His love.']
 ],story:'Isaac Watts based these words on Psalm 98. He wrote hymns when most churches only sang Psalms. This one celebrates the coming of Christ the King at Christmas, and His reign over all the earth.'}
}
export const HYMN_REFS={disc0:'Romans 5:8',disc1:'Revelation 4:8',disc2:'1 Samuel 7:12',disc3:'Matthew 11:28–30',disc4:'John 14:27',disc5:'Psalm 150:6',disc6:'1 John 4:19',disc7:'Psalm 98:4'}

// The Nicene Creed, with short plain notes. Only the old, shared faith of the
// Church; no party rules and no political position.
export const CREED={
 title:'The Nicene Creed',
 intro:'Christians around the world have said these words together for more than 1,600 years. They sum up the good news of the Bible.',
 sections:[
  {name:'The Father',creed:'I believe in one God, the Father almighty, maker of heaven and earth, of all things visible and invisible.',
   plain:'There is one God. He made everything. He is holy, good and strong.'},
  {name:'The Son',creed:'I believe in one Lord Jesus Christ, the only Son of God, begotten from the Father before all ages, God from God, Light from Light, true God from true God, begotten, not made; of the same essence as the Father. Through him all things were made. For us and for our salvation he came down from heaven; he became incarnate by the Holy Spirit and the virgin Mary, and was made human. He was crucified for us under Pontius Pilate; he suffered and was buried. The third day he rose again, according to the Scriptures. He ascended to heaven and is seated at the right hand of the Father. He will come again with glory to judge the living and the dead, and his kingdom will never end.',
   plain:'Jesus is fully God and fully man. He came to save us, died on the cross for our sin, rose again, and will return as King.'},
  {name:'The Holy Spirit',creed:'I believe in the Holy Spirit, the Lord, the giver of life, who proceeds from the Father and the Son. With the Father and the Son he is worshipped and glorified. He has spoken through the prophets.',
   plain:'The Holy Spirit is God. He gives new life, speaks through the Bible, and helps us follow Jesus.'},
  {name:'The Church and the Hope',creed:'I believe in one holy, catholic and apostolic Church. I acknowledge one baptism for the forgiveness of sins. I look for the resurrection of the dead, and the life of the world to come. Amen.',
   plain:'God gathers one Church from every nation. He forgives sin, raises the dead, and gives eternal life to His people.'}
 ],
 note:'“Catholic” in this old creed means the whole Church through all ages, not one denomination. Jubilee Valley holds to the Bible and this old faith. We do not take sides in party disputes.',
 verseRef:'Ephesians 2:8–9'
}

// Six short scenes of the valley's grace story. Each page is written to be
// read aloud in a minute or less. No scene is ever forced on an old save.
export const STORY_SCENES=[
 {id:'letter',title:'The Letter',sub:'Day 1 · the last train',art:'letter',
  talk:'What would you say to someone who welcomed you with no price?',
  pages:[
   'You step off the last train into Jubilee Valley with one bag and a folded letter.',
   'The letter is from the company office. It says the cabin on the hill carries a debt. You did not make it. You have no way to pay it.',
   'A neighbor tips his hat as he passes. “Supper is on the stove at the Welcome Table. No charge.” You do not know what to say.',
   'You fold the letter and walk on. The valley is quiet, and somebody has left a light on for you.'
  ]},
 {id:'loaf',title:'The Loaf',sub:'A welcome with no price',art:'loaf',
  talk:'Who has welcomed you without asking for anything back?',
  pages:[
   'You have met a neighbor. When you return to the cabin, a warm loaf waits on the step.',
   'The note says: “Welcome to the valley. No charge. From someone who was welcomed here first.”',
   'You think of the debt letter in your pocket. Someone else has been paying for things you cannot pay.'
  ]},
 {id:'redline',title:'The Red Line',sub:'The old account book',art:'redline',
  talk:'How does it feel to know someone paid a debt you could not pay?',
  pages:[
   'At the Mercantile, Bram keeps the old account book under the counter.',
   'Your name is on a page with a debt beside it, more than you could ever earn.',
   'But someone has drawn a red line through the whole account. Beside it, in another hand: “Paid in full. Long before you came.”',
   'Bram shrugs. “I only keep the books. I never saw who paid.”'
  ]},
 {id:'invitation',title:'The Invitation',sub:'Every seat is open',art:'invitation',
  talk:'Why do you think the hall was made a gift for every child?',
  pages:[
   'The Story Hall is ready. Every lamp is lit, and every seat is open.',
   'Caleb says the hall was never a business. It was a gift from the people who came before you. They wanted the stories told to every child who came after.',
   'There is a seat waiting with your name on it. No ticket. No charge.'
  ]},
 {id:'paid',title:'Paid in Full',sub:'The deed and the old story',art:'paid',
  talk:'What does “paid in full” mean for you? Who paid it?',
  pages:[
   'You carry the deed home and read it again. “Paid in full.” You did not earn it. Another paid the price.',
   'This is the story of the whole valley. We owed a debt we could not pay. God is holy, and we have all turned from Him. Sin separates us from God, and the wages of sin is death.',
   'So God sent His Son, Jesus. He lived the perfect life we could not live. He took our sin on Himself and died on a cross. He paid the debt we could not pay.',
   'On the third day, Jesus rose from the dead. He is alive. Because He paid it all, we can be forgiven and made new.',
   'This is a gift, not wages. You do not pay it back. Turn from your sin and trust Jesus. You can only say thank you.'
  ],
  ref:'Romans 5:8'},
 {id:'thanks',title:'Thank You',sub:'A prayer that needs no payment',art:'thanks',
  talk:'What do you want to thank God for today?',
  pages:[
   'You cannot pay for a gift this great. But you can say thank you.',
   'Prayer is not a game bonus. It is simply talking to God. He hears you because of Jesus.',
   'Take a quiet minute. Tell God what this gift means to you.'
  ]}
]
export const scene=id=>STORY_SCENES.find(s=>s.id===id)
export function sceneUnlocked(s,id){
 const f=s.faith,st=f?.story||{}
 if(id==='letter')return true
 if(id==='loaf')return Object.keys(s.friends||{}).length>0||!!st.loaf
 if(id==='redline')return !!s.show?.started||!!st.redline
 if(id==='invitation')return !!s.show?.built||!!st.invitation
 if(id==='paid')return !!(s.flags?.deed&&s.show?.premiere)||!!st.paid
 if(id==='thanks')return !!st.paid||!!st.thanks
 return false
}
export function nextStory(s){
 const f=s.faith
 if(!f||f.storyQuiet)return null
 for(const id of ['letter','loaf','redline','invitation','paid']){
  if(!f.story[id]&&sceneUnlocked(s,id))return id
 }
 return null
}
// A grace scene after the first "letter" never opens on its own. The HUD
// shows a small hint and the player opens it at the Meeting House.
export function readyStory(s){
 const id=nextStory(s)
 return id&&id!=='letter'?id:null
}

export function giveNeed(s,id){
 const n=need(id)
 if(!n||s.faith.needs[id])return {ok:false,reason:'done'}
 if(s.money<n.cost)return {ok:false,reason:'funds',short:n.cost-s.money}
 s.money-=n.cost
 s.faith.needs[id]=s.day
 s.faith.giving+=n.cost
 return {ok:true,need:n}
}
export function serveNeed(s,id){
 const n=need(id)
 if(!n||!s.faith||s.faith.needs[id])return false
 s.faith.serve=s.faith.serve||{}
 if(s.faith.serve[id]===s.day)return false
 s.faith.serve[id]=s.day
 return true
}

export function keepPrayerAnswered(s,p){
 if(!p||!s.faith)return false
 if(p.answered===s.day)return false
 p.answered=p.answered?0:s.day
 return true
}

export function finishService(s){
 const f=s.faith
 const first=f.lastWorshipDay!==s.day
 if(first){f.worship+=1;f.lastWorshipDay=s.day}
 return first
}
export function completeFestival(s,id){
 const fv=festival(id)
 if(!fv||!s.faith)return false
 const first=!s.faith.events[id]
 if(first)s.faith.events[id]=s.day
 return first
}
export function markVerseLearned(s,key){
 if(!key||!s.faith)return false
 if(s.faith.verses[key])return false
 s.faith.verses[key]=s.day
 return true
}
export function savePrayer(s,kind,text){
 const prompt=prayerPrompt(kind)
 const clean=String(text||'').trim().slice(0,300)
 if(!clean)return false
 if(s.faith.prayers.length>=200)s.faith.prayers.shift()
 s.faith.prayers.push({kind:prompt.id,text:clean,day:s.day})
 return true
}
export function worshipStatus(s){
 const f=s.faith
 return {lord:isLordDay(s.day),attended:f.lastWorshipDay===s.day,days:daysToLordDay(s.day),next:nextLordDay(s.day)}
}
