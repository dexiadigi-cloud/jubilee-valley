// The Story Hall. Illustrated Bible stories drawn on a local canvas and shown
// on the hall screen. No video, no network and no file input.
import * as T from 'three'
import {palace} from './palace.js'
import {model} from './smith.js'
import {txt} from './ui.js'
import {rect,line,oval,poly,ink,cream,gold,teal,icon} from './painter.js'
import {verseFor,bibleName} from './faithData.mjs'
import {art,quote} from './storyArt.js'
import {artFor,drawCover,onArtReady} from './artImg.js'
import {speak,stopSpeech,available as speechReady,caption} from './voice.js'
import {textScale} from './access.js'
import {tr,trHtml} from './i18n.js'
const {sin,cos,PI,abs,max,min,floor}=Math
const wine='#ad2940',navy='#181127',pine='#2f7a63'
const paper='#fff9e9'
export const cards=[
 {title:'Creation',ref:'Genesis 1:1',
  verse:'In the beginning God created the heavens and the earth.',
  say:['God made the sky and the sea.','He spoke, and light came. The light was good.','He made every living thing, and He called it all very good.'],
  sky:['#ffe08a','#f6a45e'],ground:'#3f7d5e',art:'sun'},
 {title:'The fall',ref:'Romans 6:23',
  verse:'For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.',
  say:['God gave Adam and Eve a garden full of good things.','One tree was not theirs to take. They took it, and sin came in.','God did not leave them. He promised Someone would come to put it right.'],
  sky:['#ffd9a8','#f0b07a'],ground:'#6a8f5a',art:'tree'},
 {title:'Noah and the ark',ref:'Genesis 9:13',
  verse:'I have set My rainbow in the clouds. It will be a sign of the covenant between Me and the earth.',
  say:['Noah built the ark just as God told him.','The rain fell for forty days. The ark stayed safe.','When the water went down, God set a rainbow in the sky.'],
  sky:['#9fd8e8','#cfe9d4'],ground:'#2f6f86',art:'ark'},
 {title:'Abraham and the stars',ref:'Genesis 15:5',
  verse:'Look to the heavens and count the stars, if you are able. So shall your offspring be.',
  say:['God led Abraham outside at night.','“Count the stars,” God said.','Abraham believed God, and God kept His promise.'],
  sky:['#1b2551','#2c3f74'],ground:'#6a5a45',art:'stars'},
 {title:'Moses and the sea',ref:'Exodus 14:22',
  verse:'The waters were divided, and the Israelites went through the sea on dry ground.',
  say:['The people stood at the edge of the water.','Moses stretched out his hand, and God made a path.','They walked through on dry ground, and God led them home.'],
  sky:['#8ec9e0','#e6f2e4'],ground:'#2d6f7a',art:'sea'},
 {title:'David and the giant',ref:'1 Samuel 17:47',
  verse:'The battle is the LORD’s, and He will give you into our hands.',
  say:['David was young. He carried a sling and five smooth stones.','He trusted God more than he trusted armour.','God gave the victory, and the army went home in peace.'],
  sky:['#ffd7a0','#e8b07a'],ground:'#8a7448',art:'stone'},
 {title:'Daniel and the lions',ref:'Daniel 6:22',
  verse:'My God sent His angel and shut the mouths of the lions.',
  say:['Daniel prayed to God every day, even when it cost him.','He was put in a den of lions for the night.','God sent His angel, and the lions did not hurt him.'],
  sky:['#2a2340','#4a3b58'],ground:'#6b5237',art:'lion'},
 {title:'Jonah and the great fish',ref:'Jonah 2:9',
  verse:'Salvation belongs to the LORD.',
  say:['Jonah ran from the work God gave him.','A great storm came, and a great fish swallowed him.','Inside, Jonah prayed. God heard him and set him on the shore.'],
  sky:['#7fc3d8','#3f8ca8'],ground:'#215a72',art:'fish'},
 {title:'The good shepherd',ref:'John 10:11',
  verse:'I am the good shepherd. The good shepherd lays down His life for the sheep.',
  say:['The shepherd knows each sheep by name.','He leads them to green grass and quiet water.','When one is in danger, he does not run away.'],
  sky:['#ffd98a','#a9d39a'],ground:'#4a7a4a',art:'staff'},
 {title:'The lost sheep',ref:'Luke 15:6',
  verse:'Rejoice with me, for I have found my sheep that was lost.',
  say:['One little sheep wandered far from the flock.','The shepherd left the ninety-nine and went to look.','He found it, carried it home, and called his friends to rejoice.'],
  sky:['#f7c67e','#ffe9b3'],ground:'#6d8b52',art:'lamb'},
 {title:'The cross',ref:'Romans 5:8',
  verse:'But God proves His love for us in this: While we were still sinners, Christ died for us.',
  say:['Jesus did nothing wrong. He healed the sick and spoke of God’s love.','He took our sin on Himself and died on a cross.','He paid the debt we could not pay. Then the tomb was empty.'],
  sky:['#3a3350','#6b5560'],ground:'#352c33',art:'cross'},
 {title:'The empty tomb',ref:'Matthew 28:6',
  verse:'He is not here; He has risen, just as He said.',
  say:['They came at dawn and found the stone rolled away.','The tomb was empty. The cloths were folded and left behind.','An angel said, “He is risen.” They ran home with great joy.'],
  sky:['#ffd6a0','#ffeccc'],ground:'#8a9c72',art:'tomb'},
 {title:'The good Samaritan',ref:'Luke 10:37',
  verse:'',
  say:['A man was hurt on the road. Two people walked past him.','A Samaritan stopped. He cleaned the wounds and paid for the man to rest at an inn.','Jesus said, “Go and do likewise.”'],
  sky:['#ffd7a0','#e8c08a'],ground:'#8a7448',art:'samaritan',
  context:'Jesus told this story to show what love for a neighbor looks like.',
  questions:['Who was the neighbor in the story?','Who has God placed near you to help?','What mercy can you show this week?'],passage:'Luke 10:25–37'},
 {title:'The prodigal son',ref:'Luke 15:24',
  verse:'',
  say:['A son took his father’s money and left home. He wasted it all.','He came home with nothing, ready to be a servant.','His father ran to him, hugged him and threw a feast. “He was lost and is found!”'],
  sky:['#ffd9a0','#ffe9b8'],ground:'#7a9a5c',art:'prodigal',
  context:'A father runs to welcome his lost son home, just as God welcomes sinners.',
  questions:['What did the father do when his son came home?','How does this story show God’s grace?','Who needs your welcome today?'],passage:'Luke 15:11–32'},
 {title:'The last supper',ref:'Luke 22:19–20',
  verse:'',
  say:['Jesus shared a meal with His disciples on the night He was betrayed.','He took bread and gave thanks. “This is My body, given for you.”','He took the cup: “This cup is the new covenant in My blood, poured out for you.”'],
  sky:['#3a3350','#6b5560'],ground:'#352c33',art:'supper',
  context:'Jesus gave bread and the cup to His followers to remember His sacrifice.',
  questions:['What did Jesus say the bread and cup mean?','Why did Jesus give thanks before the meal?','How do we remember Jesus today?'],passage:'Luke 22:14–20'},
 {title:'Calming the storm',ref:'Mark 4:41',
  verse:'',
  say:['A great storm came on the lake. Waves filled the boat.','Jesus stood up and said to the wind and sea, “Peace! Be still.”','The wind stopped. His friends asked, “Who is this? Even the wind and sea obey Him!”'],
  sky:['#2c3b56','#5a6a7a'],ground:'#1f4a5c',art:'storm',
  context:'Jesus spoke peace to the wind and the sea, and they obeyed Him.',
  questions:['What did Jesus say to the storm?','What does this show about who Jesus is?','What storm can you bring to Him in prayer?'],passage:'Mark 4:35–41'},
 {title:'The great commission',ref:'Matthew 28:19–20',
  verse:'',
  say:['The risen Jesus met His followers on a mountain.','He sent them to every nation: make disciples, baptize and teach His words.','“And surely I am with you always, even to the end of the age.”'],
  sky:['#9fd8e8','#ffe9c4'],ground:'#6a8f5a',art:'commission',
  context:'The risen Jesus sends His followers to make disciples of all nations.',
  questions:['What did Jesus tell His followers to do?','What promise did He give them?','Who can you tell about Jesus?'],passage:'Matthew 28:16–20'},
 {title:'New creation',ref:'Revelation 21:4–5',
  verse:'',
  say:['God showed John a new heaven and a new earth.','He will wipe away every tear. There will be no more death, mourning, crying or pain.','The One on the throne said, “Behold, I make all things new.”'],
  sky:['#ffe08a','#ffd0a0'],ground:'#7a9a9a',art:'new',
  context:'God promises a new creation with no more tears, pain or death.',
  questions:['What will God wipe away?','What does it mean that He makes all things new?','What hope does this give you today?'],passage:'Revelation 21:1–5'},
 {title:'Peter walks on water',ref:'Matthew 14:29',
  verse:'“Come,” said Jesus. Then Peter got down out of the boat, walked on the water, and came toward Jesus.',
  say:['The boat was far from shore, and the wind was strong.','Jesus said, “Come.” Peter stepped out and walked on the water toward Him.','When Peter was afraid and cried out, Jesus reached out His hand and caught him.'],
  sky:['#3b6f95','#f7c376'],ground:'#1f6470',art:'peter',
  critter:'Look by the wooden plank on the right for a small green frog.',
  context:'Peter walked on the water while he kept his eyes on Jesus, and Jesus caught him when he sank.',
  questions:['What did Jesus say to Peter?','What happened when Peter became afraid?','What do you do when you feel afraid?'],passage:'Matthew 14:22–33'},
 {title:'The walls of Jericho',ref:'Hebrews 11:30',
  verse:'By faith the walls of Jericho fell, after the people had marched around them for seven days.',
  say:['God told Joshua and the people to march around Jericho once a day for six days.','On the seventh day they marched seven times. The priests blew their trumpets.','The people shouted, and the walls fell down. God gave them the city.'],
  sky:['#ffd89a','#f2b872'],ground:'#b98c5c',art:'jericho',
  critter:'Look high on the right wall for an orange cat peeking from a notch.',
  context:'The people trusted God and obeyed, and He brought the walls down.',
  questions:['What did the people do for seven days?','Who made the walls fall?','What does it look like to trust God even when it seems strange?'],passage:'Joshua 6:1–20'},
 {title:'Elijah and the fire',ref:'1 Kings 18:38',
  verse:'Then the fire of the LORD fell and consumed the sacrifice, the wood, the stones, and the dust, and it licked up the water in the trench.',
  say:['Elijah built an altar and poured water over it until even the trench was full.','He prayed, “O LORD, let it be known today that You are God.”','Fire fell from heaven and burned up the offering. The people bowed and said, “The LORD, He is God!”'],
  sky:['#3a2a4a','#e08a44'],ground:'#6a4a3a',art:'elijah',
  critter:'Look on the rocks in the bottom corners for two blue lizards.',
  context:'God answered Elijah’s prayer with fire, and the people saw that the LORD is God.',
  questions:['What did Elijah ask God to show?','How did God answer?','How can you pray when you want others to know God?'],passage:'1 Kings 18:30–39'},
 {title:'Five loaves and two fish',ref:'John 6:11',
  verse:'Then Jesus took the loaves and the fish, gave thanks, and distributed to those who were seated as much as they wanted.',
  say:['A boy gave his five loaves and two fish to Jesus. It looked far too small.','Jesus gave thanks and shared the food with the whole crowd.','Everyone ate until they were full, and twelve baskets were left over.'],
  sky:['#9fd8e8','#ffe3a6'],ground:'#6f9a58',art:'five',
  critter:'Look by the bread baskets at the bottom for a little brown mouse.',
  context:'A small gift in Jesus’ hands fed more than five thousand people.',
  questions:['What did the boy bring?','What did Jesus do with it?','What small gift can you share?'],passage:'John 6:1–13'},
 {title:'Paul’s shipwreck',ref:'Acts 27:44',
  verse:'The rest were to follow on planks and various parts of the ship. In this way everyone was brought safely to land.',
  say:['Paul sailed for Rome, but a great storm drove the ship toward the rocks.','Paul told everyone to take courage: God would keep every life safe.','The ship broke apart, and all on board reached the shore on planks and boards.'],
  sky:['#43506a','#e9c47e'],ground:'#2f6f86',art:'shipwreck',
  critter:'Look by the tent on the right for a green crab, and on the sand for a starfish.',
  context:'God kept Paul and everyone on the ship safe, just as He promised.',
  questions:['What did Paul tell the sailors in the storm?','How did everyone get to shore?','What promise of God can you remember in a hard time?'],passage:'Acts 27:13–44'},
 {title:'Samuel’s stone of help',ref:'1 Samuel 7:12',
  verse:'',
  say:['The people were afraid, so Samuel prayed to the LORD.','God gave them peace. Samuel set up a tall stone to remember it.','“Thus far the LORD has helped us,” he said.'],
  sky:['#ffd89a','#a9d39a'],ground:'#5d8a54',art:'samuel',
  critter:'Look by the foot of the tall stone for a small green frog.',
  context:'Samuel set up a stone called Ebenezer to remember that God had helped His people.',
  questions:['What did Samuel set up?','What did the stone help the people remember?','How has the Lord helped you so far?'],passage:'1 Samuel 7:2–12',
  prayer:'Lord, thank You for helping us all the way to this day. Help me remember Your goodness.'},
 {title:'Zacchaeus in the tree',ref:'Luke 19:10',
  verse:'',
  say:['Zacchaeus was too short to see over the crowd, so he climbed a sycamore tree.','Jesus saw him and said, “Zacchaeus, come down. I will stay at your house today.”','Zacchaeus came down with joy and welcomed Him gladly.'],
  sky:['#9fd8e8','#ffe3a6'],ground:'#6f9a58',art:'zacchaeus',
  critter:'Look on the branch beside Zacchaeus for a small orange cat.',
  context:'Jesus came to seek and save the lost, and He called Zacchaeus down from the tree.',
  questions:['Why did Zacchaeus climb the tree?','What did Jesus say to him?','How did Zacchaeus answer?'],passage:'Luke 19:1–10',
  prayer:'Jesus, thank You for looking for the lost. Help me come to You with joy.'},
 // Parables pack (stories 26 to 30).
 {title:'The lost coin',ref:'Luke 15:10',
  verse:'',
  say:['A woman had ten silver coins. One of them slipped away and was lost.','She lit a lamp and swept the whole house until she found it.','Then she called her friends to rejoice. Jesus said heaven rejoices when one lost person turns to God.'],
  sky:['#ffd9a0','#f3c07a'],ground:'#8a6a4a',art:'coin',
  context:'Jesus told this parable to show how much heaven rejoices when one lost sinner repents.',
  questions:['What did the woman do when she lost the coin?','What did she do when she found it?','How does God feel when someone turns to Him?'],passage:'Luke 15:8–10',
  prayer:'Father, thank You for seeking the lost. Help me turn to You and rejoice with You.'},
 {title:'The two builders',ref:'Matthew 7:24',
  verse:'',
  say:['Two builders heard the words of Jesus and set out to build a house.','The wise builder dug deep and set the house on solid rock. Rain fell, the wind blew, and the house stood firm.','The foolish builder built on sand. The storm came, and the house fell with a great crash.'],
  sky:['#9fb8d8','#e9d0a0'],ground:'#7a8a6a',art:'builders',
  context:'Jesus said that everyone who hears His words and obeys them is like a wise builder on rock.',
  questions:['What did the wise builder build on?','What happened when the storm came to each house?','What does it mean to build your life on Jesus’ words?'],passage:'Matthew 7:24–27',
  prayer:'Lord Jesus, help me hear Your words and obey them, even when the storm blows.'},
 {title:'The servant who would not forgive',ref:'Matthew 18:33',
  verse:'',
  say:['A servant owed the king a debt far too large to pay. The king had pity and forgave it all.','Later that servant found a fellow servant who owed him a small amount. He would not forgive and sent him to prison.','The king heard and said, “Shouldn’t you have had mercy, as I had mercy on you?”'],
  sky:['#e8b98a','#ffe6b8'],ground:'#8a7048',art:'servant',
  context:'Jesus taught that we forgive others because God has forgiven us so much.',
  questions:['What did the king do for the servant who owed so much?','What did the servant do to his friend?','Why should we forgive others?'],passage:'Matthew 18:21–35',
  prayer:'Father, thank You for forgiving me. Help me forgive others with a kind and willing heart.'},
 {title:'The workers in the vineyard',ref:'Matthew 20:16',
  verse:'',
  say:['Early in the morning a landowner hired workers for his vineyard and promised them a fair day’s wage.','At noon and again in the evening he hired more workers, even some who had waited all day.','When the sun went down, he paid every worker the same gift. “Are you jealous because I am generous?” he asked.'],
  sky:['#ffd48a','#ffedb0'],ground:'#6f9a58',art:'vineyard',
  context:'Jesus told this story to show that God’s kingdom is a gift of grace, not a wage we earn.',
  questions:['When did the landowner hire the workers?','What did each worker receive?','What does this story teach us about God’s grace?'],passage:'Matthew 20:1–16',
  prayer:'Father, thank You for Your generous grace. Help me be glad when You bless others.'},
 {title:'The mustard seed',ref:'Matthew 13:32',
  verse:'',
  say:['Jesus told of a tiny mustard seed that a farmer planted in his field.','It was the smallest seed, but it grew into a large tree with strong branches.','Birds of the air came and made their nests in its branches. God’s kingdom starts small and grows.'],
  sky:['#a8dce8','#ffe8b0'],ground:'#6f9a58',art:'mustard',
  context:'Jesus said God’s kingdom is like a mustard seed: small at first, then growing into something big enough to shelter others.',
  questions:['How big was the seed?','What did it become as it grew?','What can grow when we trust God with small things?'],passage:'Matthew 13:31–32',
  prayer:'Lord, thank You for the small seeds You plant in my life. Help them grow for Your glory.'}
]
// Study notes: every story has a short context line, three talk-about
// questions, a passage to read and a short prayer.
const studyExtra={
 'Creation':{context:'God made everything by His word, and He called it good.',
  questions:['What did God make?','What did God say about His creation?','How can you thank God for what He made?'],passage:'Genesis 1:1–31',
  prayer:'Father, thank You for making the heavens and the earth. Help me care for what You made.'},
 'The fall':{context:'Adam and Eve disobeyed God, and sin came into the world. God promised Someone would come to put it right.',
  questions:['What did Adam and Eve do wrong?','What did God promise after the fall?','Why do we need a Savior?'],passage:'Genesis 3:1–24',
  prayer:'Lord, I am sorry for my sin. Thank You for Your promise to save.'},
 'Noah and the ark':{context:'God kept Noah and his family safe through the flood and set the rainbow as a sign of His covenant.',
  questions:['What did God tell Noah to build?','What did the rainbow mean?','How has God kept His promises to you?'],passage:'Genesis 6:9–22; 9:8–17',
  prayer:'God, thank You for keeping Your promises. Help me trust You.'},
 'Abraham and the stars':{context:'God promised Abraham more children than the stars, and Abraham believed Him.',
  questions:['What did God show Abraham?','What did God promise?','How did Abraham respond?'],passage:'Genesis 15:1–6',
  prayer:'Lord, make my faith strong like Abraham’s. Help me believe Your promises.'},
 'Moses and the sea':{context:'God opened a path through the sea and led His people out of Egypt.',
  questions:['What did Moses do at the water?','What happened to the sea?','How did God rescue His people?'],passage:'Exodus 14:10–31',
  prayer:'God, thank You for making a way for Your people. Help me follow You.'},
 'David and the giant':{context:'David faced Goliath with a sling and trust in God, not with armour.',
  questions:['Why was David not afraid of Goliath?','Who did David say would win the battle?','What does this teach us about courage?'],passage:'1 Samuel 17:32–50',
  prayer:'Lord, help me trust You when I face something big.'},
 'Daniel and the lions':{context:'Daniel kept praying to God, and God kept him safe in the lions’ den.',
  questions:['What did Daniel do every day?','How did God protect Daniel?','What can you do when following God is hard?'],passage:'Daniel 6:1–23',
  prayer:'Father, give me courage to pray and follow You every day.'},
 'Jonah and the great fish':{context:'Jonah ran from God, but God showed mercy and gave him another chance.',
  questions:['Where did Jonah run?','What did Jonah pray inside the fish?','How did God show mercy?'],passage:'Jonah 1:1–3:10',
  prayer:'Lord, thank You for mercy. Help me obey You and not run away.'},
 'The good shepherd':{context:'Jesus calls Himself the good shepherd who knows, leads and protects His sheep.',
  questions:['How does the shepherd care for His sheep?','Who are His sheep?','How does Jesus show His love for us?'],passage:'John 10:1–18',
  prayer:'Jesus, thank You for being my good shepherd. Help me listen to Your voice.'},
 'The lost sheep':{context:'Jesus told this story to show how much God rejoices when a lost sinner comes home.',
  questions:['What did the shepherd do when one sheep was lost?','How did the shepherd feel when he found it?','How does God feel when someone turns to Him?'],passage:'Luke 15:1–7',
  prayer:'Father, thank You for seeking the lost. Help me come home to You.'},
 'The cross':{context:'Jesus took the punishment for our sin so we could be forgiven and brought back to God.',
  questions:['Why did Jesus die on the cross?','What did Jesus do for us?','What does His death show about God’s love?'],passage:'Romans 5:6–11; John 19:16–30',
  prayer:'Jesus, thank You for dying for my sin. I trust in You.'},
 'The empty tomb':{context:'Jesus rose from the dead just as He said, and He is alive forever.',
  questions:['What did the women find at the tomb?','What did the angel say?','Why is the empty tomb good news?'],passage:'Matthew 28:1–10',
  prayer:'Risen Jesus, fill my heart with joy. Help me tell others that You are alive.'},
 'The good Samaritan':{prayer:'Lord, open my eyes to the person near me who needs help today.'},
 'The prodigal son':{prayer:'Father, thank You for running to welcome me home. Make me quick to forgive.'},
 'The last supper':{prayer:'Jesus, thank You for giving Your body and blood for me. Help me remember You.'},
 'Calming the storm':{prayer:'Prince of Peace, quiet my heart and help me trust You in the storm.'},
 'The great commission':{prayer:'Lord, send me to love and tell others about You. Thank You for being with me always.'},
 'New creation':{prayer:'God, thank You for Your promise to make all things new. Fix my hope on that day.'},
 'Peter walks on water':{prayer:'Jesus, help me keep my eyes on You when I am afraid.'},
 'The walls of Jericho':{prayer:'Lord, help me obey You even when Your way seems strange.'},
 'Elijah and the fire':{prayer:'O LORD, You alone are God. Help me pray and trust You to answer.'},
 'Five loaves and two fish':{prayer:'Jesus, thank You for what You can do with a small gift. Use what I bring You.'},
 'Paul’s shipwreck':{prayer:'God, thank You for keeping Paul safe. Help me remember Your promise in hard times.'}
}
for(const d of cards){
 const x=studyExtra[d.title];if(!x)continue
 if(!d.context)d.context=x.context
 if(!d.questions)d.questions=x.questions
 if(!d.passage)d.passage=x.passage
 d.prayer=x.prayer
}
const cardVerse=d=>verseFor(d.ref)||d.verse
const count=cards.length
const aspect=1280/720,READ_TIME=15
// The end of the show quest. Another paid the debt long before the player
// arrives. One short scene, one verse. No money changes hands.
const debtLines=[
 'Every seat is full. The hall is open.',
 'On the step you find the deed to your cabin.',
 'Across it, in an unknown hand: Paid in full.',
 'You did not earn it. Another paid the price.',
 'Long before you came, it was paid for you.'
]
const debtVerse={ref:'Romans 5:8',text:'But God proves His love for us in this: While we were still sinners, Christ died for us.'}
function centre(c,text,x,y,maxw,size,col,gap=size*1.32,font='Body'){
 text=tr(String(text))
 const ts=textScale(),step=gap*ts
 c.save();c.font=(size*ts)+'px '+font+',sans-serif'
 const words=String(text).split(' '),rows=[]
 let row=''
 for(const w of words){
  const t=row?row+' '+w:w
  if(row&&c.measureText(t).width>maxw){rows.push(row);row=w}else row=t
 }
 if(row)rows.push(row)
 c.restore()
 rows.forEach((r,i)=>txt(c,r,x,y+i*step,size,col,'center',font))
 return rows.length
}
function para(c,text,x,y,maxw,size,col,lh,font='Body'){
 text=tr(String(text))
 const ts=textScale(),step=lh*ts
 c.save();c.font=(size*ts)+'px '+font+',sans-serif'
 const words=String(text).split(' '),rows=[]
 let row=''
 for(const w of words){
  const t=row?row+' '+w:w
  if(row&&c.measureText(t).width>maxw){rows.push(row);row=w}else row=t
 }
 if(row)rows.push(row)
 c.restore()
 rows.forEach((r,i)=>txt(c,r,x,y+i*step,size,col,'left',font))
 return rows.length
}
function rowsFor(c,text,maxw,size,font='Body'){
 text=tr(String(text))
 c.save();c.font=(size*textScale())+'px '+font+',sans-serif'
 const words=String(text).split(' ');let n=1,row=''
 for(const w of words){
  const t=row?row+' '+w:w
  if(row&&c.measureText(t).width>maxw){n++;row=w}else row=t
 }
 c.restore();return n
}
const textureSize=[1280,720]
function poster(c){
 const g=c.createRadialGradient(638,419,11,640,340,781)
 g.addColorStop(0,'#e0783c');g.addColorStop(.55,'#b63041');g.addColorStop(1,'#391637')
 rect(c,0,0,1280,720,g)
 for(let j=0;j<24;j++){
  const a=j*PI/12+.3
  poly(c,[640,339,640+920*cos(a),339+920*sin(a),640+920*cos(a+.13),339+920*sin(a+.13)],'#ffb1521c')
 }
 for(let j=0;j<44;j++){
  let x=j*367%1236+23,y=j*267%672+24,r=5+1.6*sin(j)
  c.save();c.translate(x,y);c.scale(r,r)
  poly(c,[0,-1,.21,-.22,1,0,.21,.21,0,1,-.21,.21,-1,0,-.21,-.22],cream);c.restore()
 }
 for(const k of [18,34])rect(c,k,k,1280-k*2,720-k*2,'#0000',24,k===18?gold:'#eb9c57',3)
 txt(c,'A JUBILEE VALLEY PREMIERE',640,110,34,cream)
 const title='FIRST LIGHT'
 for(const [dy,col,w] of [[15,ink,24],[5,wine,21],[-2,gold,13]])txt(c,title,640,305+dy,160,col,'center','Title',w,col)
 txt(c,title,640,304,160,'#fff3ca','center','Title')
 rect(c,247,401,786,75,'#531f37',40,'#ffce6a',4)
 txt(c,'A STORY FROM THE VALLEY     •     ONE SHOWING',640,441,33,cream)
 for(let i=0;i<17;i++)oval(c,224+i*52,638,8,8,Math.floor(i*3)%3?gold:'#fff9df')
}
export function create(ctx){
 const scene=new T.Scene(),s=ctx.state,q=s.show
 const screenMaterial=new T.MeshBasicMaterial({color:0x06040a,toneMapped:false})
 const hall=palace(scene,screenMaterial),{camera,screen}=hall
 const canvas=document.createElement('canvas')
 canvas.width=textureSize[0];canvas.height=textureSize[1]
 const paint2d=canvas.getContext('2d')
 const glow=new T.Color(0xffca89),sample=glow.clone(),aim=new T.Vector3()
 let phase=q.built&&!q.premiere?'opening':'lobby',shelf=0,shelfPage=0,notes=false
 let t=0,age=0,seat=q.seat??1,active=0,reaction=0,fade=4,flat=false
 let index=0,progress=0,notice='',showing=0,swap=0,hidden=false,done=false
 let rvList=[],rvAt=0,rvShow=false,lastHl=-1
 let texture=null
 const unit=q.built?model(q.style||0):null
 const reviewMap=()=>q.review||(q.review={})
 function reviewDue(){const r=reviewMap(),d=s.day||1;return Object.keys(r).map(Number).filter(i=>Number.isInteger(i)&&i>=0&&i<count&&r[i]&&r[i].due<=d).sort((a,b)=>a-b)}
 // The first story not yet read, or -1 when all are seen.
 function nextUnseen(){const seen=q.seen||{};for(let i=0;i<count;i++)if(!seen[i])return i;return -1}
 // Start the lobby on the story the hint points to, not on story 01.
 {const first=nextUnseen();if(first>=0)active=first}
 // 'Pick for me' opens an unseen story, or a random one when all are seen.
 function pickStory(){
  if(phase!=='lobby'&&phase!=='award')return
  const i=nextUnseen()
  active=i>=0?i:Math.floor(Math.random()*count)
  read(active);fade=2.6
 }
 // Map the read-aloud progress to title (0), verse (1) or story line (2+).
 // The lengths are taken after translation, so Spanish highlights line up too.
 function storyLine(d,cap){
  if(!cap||!cap.text)return -1
  const full=String(cap.text),n=full.length
  if(n<2)return -1
  const at=Math.max(0,Math.min(n-1,cap.mark||0)),p=at/(n-1)
  const segs=[tr(String(d.title)),cardVerse(d),...d.say.map(x=>tr(String(x)))]
  const lens=segs.map(x=>Math.max(1,x.length)),total=lens.reduce((a,b)=>a+b,0)
  let acc=0
  for(let i=0;i<segs.length;i++){if(p*total<acc+lens[i])return i;acc+=lens[i]}
  return segs.length-1
 }
 function drawCard(i){
  paint2d.setTransform(1,0,0,1,0,0)
  paint2d.clearRect(0,0,1280,720)
  const d=cards[i],ts=textScale(),big=ts>1
  // Only the story card highlights along with the read-aloud voice.
  const storyHl=phase==='movie'&&!notes?storyLine(d,caption()):-1
  if(notes){
   const bg=paint2d.createLinearGradient(0,0,0,720)
   bg.addColorStop(0,'#fffaf0');bg.addColorStop(1,'#efe7d7')
   rect(paint2d,0,0,1280,720,bg)
   rect(paint2d,48,28,1184,664,paper+'f4',28,'#3a243026',3)
   txt(paint2d,'STUDY NOTES',640,62,22,'#ad2940','center','Fat')
   txt(paint2d,d.title,640,106,42,ink,'center','Title')
   txt(paint2d,d.ref,640,144,22,'#8a6a5a','center','Fat')
   const vb=big?21:23,vg=big?27:29,cb=big?20:22,cl=big?26:28,qb=big?19:21,ql=big?25:27
   const n=centre(paint2d,quote(cardVerse(d)),640,184,1080,vb,'#3a3346',vg,'Body')
   let y=184+n*vg*ts+10
   y+=para(paint2d,d.context||d.say[0],120,y,1040,cb,ink,cl)*cl*ts+10
   const qs=d.questions||['What does this story show about God?','What does it show about people?','What will you do about it this week?']
   txt(paint2d,'TALK TOGETHER',120,y+3,18,'#ad2940','left','Fat')
   y+=26*ts
   for(const q of qs)y+=para(paint2d,'•  '+tr(q),140,y,1000,qb,'#116a58',ql)*ql*ts+2
   if(d.prayer){
    y+=8
    txt(paint2d,'PRAY',120,y+2,18,'#ad2940','left','Fat')
    para(paint2d,d.prayer,194,y+2,960,qb,'#5a4038',ql)
   }
   if(d.critter)txt(paint2d,'Critter hunt: '+d.critter,640,650,18,'#116a58','center','Body')
   txt(paint2d,'Passage: '+(d.passage||d.ref)+'   ·   '+bibleName(),640,674,19,'#6b5750','center','Body')
   return
  }
  // A painted picture fills the band above the paper panel; without one, the
  // card keeps its sky gradient and code drawing.
  const pic=artFor('story',d.art)
  if(pic){
   drawCover(paint2d,pic,0,0,1280,392)
   rect(paint2d,0,392,1280,328,d.ground)
  }else{
   const sky=paint2d.createLinearGradient(0,0,0,720)
   sky.addColorStop(0,d.sky[0]);sky.addColorStop(.42,d.sky[1]);sky.addColorStop(1,d.ground)
   rect(paint2d,0,0,1280,720,sky)
   paint2d.save();art(d,paint2d);paint2d.restore()
  }
  rect(paint2d,56,392,1168,268,paper+'f4',28,'#3a243026',3)
  rect(paint2d,84,34,382,36,'#1c1730a8',18)
  txt(paint2d,'JUBILEE VALLEY   ·   THE STORY HALL',102,53,18,'#fff9e9','left','Fat')
  rect(paint2d,1104,34,100,36,'#1c1730a8',18)
  txt(paint2d,String(i+1).padStart(2,'0')+'  /  '+String(count).padStart(2,'0'),1154,53,18,'#fff9e9','center','Fat')
  // Read along: a soft gold band behind the line being read aloud.
  if(storyHl===0){
   paint2d.save();paint2d.font=(48*ts)+'px Title,sans-serif'
   const tw=paint2d.measureText(tr(String(d.title))).width;paint2d.restore()
   rect(paint2d,640-tw/2-18,432-30*ts,tw+36,60*ts,'#ffe08ab8',18)
  }
  txt(paint2d,d.title,640,432,48,ink,'center','Title')
  // Fit the verse and the story lines inside the paper panel (y 392 to 660).
  const qt=quote(cardVerse(d))
  let vs=25
  for(const size of [25,23,21,19]){vs=size;if(rowsFor(paint2d,qt,1010,size)<=2)break}
  const vrows=rowsFor(paint2d,qt,1010,vs)
  if(storyHl===1)rect(paint2d,124,482-vs*ts/2-4,1032,(vrows-1)*(vs+5)*ts+vs*ts+8,'#ffe08a9e',14)
  centre(paint2d,qt,640,482,1010,vs,'#6b5750',vs+5,'Body')
  const sy=482+vrows*(vs+5)*ts+4
  let ss=23,slh=28
  for(const [size,lh] of (big?[[21,26],[20,25],[19,24],[18,23],[17,22],[16,21]]:[[23,28],[22,27],[21,26],[20,25],[19,24],[18,23],[17,22]])){
   ss=size;slh=lh
   let rows=0
   for(const line2 of d.say)rows+=rowsFor(paint2d,line2,1010,size)
   if(sy+(rows-1)*lh*ts<=(d.critter?622:648))break
  }
  let yy=sy
  if(storyHl>=2){
   let top=sy
   for(let k=0;k<storyHl-2&&k<d.say.length;k++)top+=rowsFor(paint2d,tr(String(d.say[k])),1010,ss)*slh*ts
   if(storyHl-2<d.say.length){
    const n=rowsFor(paint2d,tr(String(d.say[storyHl-2])),1010,ss)
    rect(paint2d,124,top-ss*ts/2-4,1032,(n-1)*slh*ts+ss*ts+8,'#ffe08a9e',14)
   }
  }
  for(const line2 of d.say){
   const nrows=centre(paint2d,line2,640,yy,1010,ss,'#4a3a36',slh,'Body')
   yy+=nrows*slh*ts
  }
  if(d.critter){
   rect(paint2d,230,630,820,29,'#e9f5e9',14)
   txt(paint2d,'Critter hunt: '+d.critter,640,645,17,'#116a58','center','Body')
  }
 }
 // Pictures load from the page itself. If one arrives after the card was
 // painted, paint the showing card again.
 const stopArt=onArtReady(()=>{if(phase==='movie'&&!notes){drawCard(index);if(texture)texture.needsUpdate=true}})
 function show(i,quiet){
  index=(i%count+count)%count;lastHl=-1
  if(ctx.coop?.watch?.kind==='story')ctx.coop.watchStep?.(index)
  drawCard(index)
  if(texture)texture.needsUpdate=true
  progress=0;swap=.26;fade=3.4
  if(!quiet){ctx.tone(430,.09,'sine',.04,610);notice=''}
  const seen=q.seen=q.seen||{}
  if(!seen[index]){
   seen[index]=s.day||1
   const n=Object.keys(seen).length
   for(const [at,reward,flag] of [[3,60,'story3'],[6,120,'story6'],[9,180,'story9'],[12,240,'story12'],[15,300,'story15'],[18,360,'story18'],[21,420,'story21'],[23,500,'story23'],[25,600,'story25'],[28,700,'story28'],[30,800,'story30']]){
    if(n>=at&&!s.flags[flag]){
     s.flags[flag]=true;s.money+=reward
     if(ctx.celebrate)ctx.celebrate(at+' stories read!  +'+reward+' talents')
     else{ctx.jingle?.();ctx.toast?.(at+' stories read!  +'+reward+' talents')}
    }
   }
   ctx.save?.()
  }
  const r=reviewMap()
  if(!r[index]){r[index]={due:(s.day||1)+1,box:0};ctx.save?.()}
  if(s.faith?.readAloud&&speechReady()){const d=cards[index];speak(d.title+'. '+cardVerse(d)+' '+d.say.join(' '))}
 }
 function toggleNotes(){
  if(phase!=='movie'&&phase!=='lobby')return
  notes=!notes;drawCard(phase==='lobby'?active:index)
  if(texture)texture.needsUpdate=true
  ctx.tone(520,.06,'sine',.03)
 }
 function readCard(){
  if(phase!=='movie'&&phase!=='lobby'&&phase!=='shelf')return
  const d=cards[phase==='shelf'?shelf:phase==='lobby'?active:index]
  if(!speechReady()){notice='This browser has no read-aloud voice.';showing=2.4;return}
  speak(d.title+'. '+cardVerse(d)+' '+d.say.join(' '))
 }
 function attach(){
  if(!texture){
   texture=new T.CanvasTexture(canvas)
   texture.colorSpace=T.SRGBColorSpace
   texture.generateMipmaps=false
   texture.minFilter=T.LinearFilter
  }
  screenMaterial.map=texture;screenMaterial.color.set(0xffffff);screenMaterial.needsUpdate=true
 }
 if(unit){
  scene.add(unit);unit.scale.setScalar(1.29);unit.visible=false
  if(phase==='opening'){
   paint2d.clearRect(0,0,1280,720);poster(paint2d);attach()
  }
 }
 const machine=new T.PointLight(0xffc868,0,8);machine.position.set(1.72,5.67,9.65);scene.add(machine)
 ctx.theaterMusic(true)
 function release(){
  if(texture){texture.dispose();texture=null}
  screenMaterial.map=null;screenMaterial.color.set(0x06040a);screenMaterial.needsUpdate=true
 }
 function lobby(){
  release();phase='lobby';age=0;showing=0;hidden=false;progress=0;notes=false;rvShow=false
  // Point the selection and the Space button at the next unseen story.
  const next=nextUnseen();if(next>=0)active=next
  const r=reviewMap();let added=false
  for(const k of Object.keys(q.seen||{}))if(!r[k]){r[k]={due:(s.day||1)+1,box:0};added=true}
  if(added)ctx.save?.()
  stopSpeech();ctx.theaterMusic(true)
 }
 function back(){
  if(phase==='movie'){
   if(ctx.coop?.host&&ctx.coop?.watch?.kind==='story')ctx.coop.watchEnd?.()
   lobby();return
  }
  if(phase==='shelf'){phase='lobby';return}
  if(phase==='review'){lobby();return}
  ctx.exit()
 }
 function read(i){
  active=i;show(i);phase='movie';age=0;showing=0;hidden=false
  attach();ctx.theaterMusic(false)
 }
 function openShelf(){shelf=active;shelfPage=floor(shelf/10);phase='shelf';age=0}
 function changeSeat(d){
  seat=(seat+3+d)%3;q.seat=seat;flat=false;fade=3;ctx.save()
  ctx.tone(473+d*67,.103,'sine',.036,589)
 }
 function cheer(){
  if(reaction>.28)return
  reaction=1
  for(let i=0;i<6;i++)ctx.tone([235,411,278,339,380,421][i],.09,'triangle',.026,121,i*.042)
 }
 function premiere(){
  if(q.premiere||!q.built)return
  q.premiere=true;q.premiereDay=s.day;s.flags.deed=true;ctx.save();ctx.jingle();cheer()
  phase='award';age=0
 }
 function fullscreen(){
  if(document.fullscreenElement){document.exitFullscreen?.();return}
  if(!document.documentElement.requestFullscreen){flat=true;return}
  document.documentElement.requestFullscreen().catch(()=>{flat=true})
 }
 function toggleFlat(){flat=!flat;fade=2.3}
 function press(){if(fade<=0&&phase==='movie')fade=3.25}
 function move(){if(phase==='movie')fade=3}
 function choose(){
  if(phase==='award'){lobby();return}
  if(phase==='shelf'){read(shelf);return}
  if(phase==='lobby'){read(active);return}
  if(phase==='movie'){show(index+1)}
 }
 function practice(){
  const i=12+index
  stopSpeech()
  if(ctx.practiceVerse)ctx.practiceVerse(i)
  else ctx.exit()
 }
 function openReview(){
  if(phase!=='lobby'&&phase!=='shelf')return
  const due=reviewDue()
  if(!due.length){notice='No verses due today. Read a story to add one for tomorrow.';showing=2.4;ctx.tone(392,.08,'sine',.04);return}
  release();rvList=due;rvAt=0;rvShow=false;phase='review';age=0;showing=0;hidden=false;notes=false
  stopSpeech();ctx.theaterMusic(true)
  if(s.faith?.readAloud&&speechReady()){const d=cards[rvList[0]];speak('Remember this verse. '+d.title+'. '+d.ref)}
 }
 function speakReview(){
  const d=cards[rvList[rvAt]]
  if(d&&s.faith?.readAloud&&speechReady())speak(d.ref+'. '+cardVerse(d))
 }
 function finishReview(ok){
  const i=rvList[rvAt];if(i==null)return
  const r=reviewMap(),rec=r[i]||{due:s.day||1,box:0}
  if(ok){
   rec.box=Math.min(2,(rec.box||0)+1)
   rec.due=(s.day||1)+([3,7,7][rec.box-1]??7)
   q.remembered=(q.remembered||0)+1
   ctx.jingle?.()
  }else{rec.box=0;rec.due=(s.day||1)+1}
  r[i]=rec;ctx.save?.()
  ctx.tone(ok?640:392,.09,'sine',.04)
  rvAt++;rvShow=false
  if(rvAt>=rvList.length){
   phase='lobby';age=0;stopSpeech()
   ctx.toast?.(ok?'Verse kept! It will come back in a few days.':'We will try that verse again tomorrow.')
   return
  }
  if(s.faith?.readAloud&&speechReady()){const d=cards[rvList[rvAt]];speak('Remember this verse. '+d.title+'. '+d.ref)}
 }
 function esc(t){return String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
 function printStory(i){
  const k=((i|0)%count+count)%count,d=cards[k]
  let sheet=document.getElementById('print-sheet')
  if(!sheet){sheet=document.createElement('div');sheet.id='print-sheet';sheet.setAttribute('aria-hidden','true');document.body.append(sheet)}
  const qs=d.questions||['What does this story show about God?','What does it show about people?','What will you do about it this week?']
  sheet.innerHTML=trHtml('<h1>'+esc(d.title)+'</h1><div class="ps-ref">'+esc(d.ref)+' &middot; Passage: '+esc(d.passage||d.ref)+' &middot; '+esc(bibleName())+' &middot; Day '+esc(s.day||1)+'</div><div class="ps-verse">&ldquo;'+esc(cardVerse(d))+'&rdquo;</div><h2>The story</h2><div class="ps-story">'+d.say.map(x=>'<p>'+esc(x)+'</p>').join('')+'</div><h2>What it means</h2><p>'+esc(d.context||d.say[0])+'</p><h2>Talk together</h2><ol>'+qs.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><h2>Pray</h2><p>'+esc(d.prayer||'')+'</p>'+(d.critter?'<h2>Critter hunt</h2><p>'+esc(d.critter)+'</p>':'')+'<div class="ps-foot">Jubilee Valley &middot; The Story Hall &middot; A printable story sheet for home or class.</div>')
  ctx.tone?.(520,.06,'sine',.03)
  try{window.print()}catch{}
 }
 function key(){
  let h=ctx.hit
  // While watching together, friends follow the host's page and only Esc leaves.
  if(ctx.coop?.status==='connected'&&ctx.coop?.watch?.kind==='story'&&!ctx.coop.host){
   if(h('Escape'))ctx.exit()
   return
  }
  if(h('Escape')){back();return}
  if(phase==='opening')return
  if(phase==='review'){
   if(h('Space')&&!ctx.pointer.hit){if(!rvShow){rvShow=true;ctx.tone(520,.07,'sine',.04);speakReview()}else finishReview(true);return}
   if(h('KeyD')&&rvShow){finishReview(true);return}
   if(h('KeyA')&&rvShow){finishReview(false);return}
   if(h('KeyP')&&rvList[rvAt]!=null)printStory(rvList[rvAt])
   return
  }
  if(h('KeyR')){readCard();return}
  if(h('KeyN')){toggleNotes();return}
  if(phase==='shelf'){
   const d=Number(h('KeyS')||h('KeyD'))-Number(h('KeyW')||h('KeyA'))
   if(d){shelf=(shelf+d+count)%count;shelfPage=floor(shelf/10);ctx.tone(473,.05,'sine',.03,520);return}
   if(h('Space')&&!ctx.pointer.hit){choose();return}
   if(h('KeyP')&&!ctx.pointer.hit)printStory(shelf)
   return
  }
  if(phase==='lobby'||phase==='award'){
   if(phase==='lobby'){
    const delta=Number(h('KeyS')||h('KeyD'))-Number(h('KeyW')||h('KeyA'))
    if(delta)active=(active+delta+count)%count
    if(h('KeyT')&&!ctx.pointer.hit){openReview();return}
    if(h('KeyP')&&!ctx.pointer.hit){printStory(active);return}
    if(h('KeyG')&&!ctx.pointer.hit){pickStory();return}
   }
   if(h('Space')&&!ctx.pointer.hit){choose();fade=2.6;return}
   return
  }
  if(h('Space')&&!ctx.pointer.hit){choose();fade=2.6;return}
  if(h('KeyP')&&!ctx.pointer.hit){printStory(index);return}
  if(h('KeyA')){show(index-1);return}
  if(h('KeyD')){show(index+1);return}
  if(h('KeyB'))toggleFlat()
  if(h('KeyH'))hidden=!hidden
  if(h('KeyM'))lobby()
  if(h('KeyC'))cheer()
  if(h('KeyV'))ctx.mute()
 }
 function update(dt){
  t+=dt;age+=dt;showing-=dt;fade-=dt
  if(phase==='movie'&&!notes)progress+=dt
  reaction=max(0,reaction-dt*1.16)
  key()
  // Repaint the story card when the read-along highlight moves to a new line.
  if(phase==='movie'&&!notes&&texture){
   const cap=caption(),hl=cap?storyLine(cards[index],cap):-1
   if(hl!==lastHl){lastHl=hl;drawCard(index);texture.needsUpdate=true}
  }
  if(phase==='opening'&&age>=4.48)premiere()
  let ceremony=phase==='opening'||phase==='award'
  if(unit){
   unit.visible=ceremony
   unit.position.set(0,4.79+.106*sin(t*3.1),6.7)
   unit.rotation.y=ceremony?-.47+.37*sin(t*1.71)+(phase==='opening'?2*PI*max(0,1-age/2)**3:0):0
   unit.tick?.(t,ceremony?1:0)
   machine.intensity=ceremony?24+4*sin(t*6):0
  }
  if(swap>0){
   swap-=dt
   screenMaterial.color.set(swap>0?0x2a1720:0xffffff)
  }
  if(phase==='movie'&&!notes&&progress>READ_TIME)show(index+1,true)
  if(phase==='movie')sample.set(phase==='movie'&&notes?0xffe2b0:0xffd8a0)
  else sample.set(phase==='opening'?0xffc434:0xffab6a)
  glow.lerp(sample,min(1,dt*4.2))
  hall.update(t,phase==='movie'?seat:1,glow,reaction)
  if(phase==='opening'&&age>1.4&&age-dt<=1.4){cheer();ctx.jingle()}
  if(phase==='opening'&&age>2.8&&age-dt<=2.8)cheer()
 }
 function bounds(){
  let v=aim.set(-8,4.5,0).applyMatrix4(screen.matrixWorld).project(camera)
  let x=640+640*v.x,y=(1-v.y)*(ctx.portrait?ctx.theaterH||720:720)*.5
  return [x,y,1280-x*2,(1280-x*2)/aspect]
 }
 function watchMarker(){
  if(!(ctx.coop?.status==='connected'&&ctx.coop?.watch?.kind==='story'))return ''
  return ctx.coop.host?'Your turn to turn the page':((ctx.coop.hostLabel||'Host')+' is turning the pages')
 }
 function draw(c){
  if(ctx.portrait)return
  const [x,y,w,h]=bounds()
  const movie=phase==='movie',ceremony=phase==='opening'||phase==='award'
  function btn(left,top,width,label,fn,on=false,fs=21,ht=44){
   let hover=ctx.button(left,top,width,ht,fn),color=on?gold:hover?'#fff5dd':'#29192e'
   rect(c,left,top,width,ht,color,ht/2,on?'#fff0c3':'#ffe4ac',2)
   txt(c,label,left+width*.5,top+ht/2,fs,on||hover?ink:cream)
  }
  function captionBand(){
   const cap=caption();if(!cap)return
   const full=String(cap.text||''),at=Math.max(0,Math.min(full.length,cap.mark||0))
   let a=at;while(a>0&&full[a-1]!=='.'&&full[a-1]!=='!'&&full[a-1]!=='?')a--
   let b=at;while(b<full.length&&full[b]!=='.'&&full[b]!=='!'&&full[b]!=='?')b++
   if(b<full.length)b++
   const line=(full.slice(a,b)||full).trim();if(!line)return
   const ts=textScale();let size=21
   c.save();c.font=(size*ts)+'px Body,sans-serif'
   while(size>13&&c.measureText(line).width>990){size--;c.font=(size*ts)+'px Body,sans-serif'}
   c.restore()
   rect(c,120,592,1040,42,'#120d21e8',21,'#ffe4ac',1.6)
   txt(c,line,640,614,size,'#ffe9b0')
  }
  if(phase==='review'){
   const d=cards[rvList[rvAt]],ts=textScale()
   rect(c,0,0,1280,720,'#120d21ee')
   rect(c,140,64,1000,592,'#1b1128f6',30,gold,3)
   txt(c,'REMEMBER THIS VERSE',640,108,23,gold,'center','Fat')
   txt(c,d.title,640,158,42,gold,'center','Title')
   txt(c,d.ref,640,198,23,'#ffe9b0','center','Fat')
   const words=cardVerse(d).split(' '),cut=Math.ceil(words.length*.42)
   const shown=rvShow?words.join(' '):words.map((w,i)=>i<cut?w:(w.length<=3?'·':'_____')).join(' ')
   const size=ts>1?26:31
   const lines=centre(c,quote(shown),640,276,830,size,'#fff7df',42,'Body')
   txt(c,rvShow?'Did you remember it?':'Say it from your heart, then show the verse.',640,276+lines*42*ts+24,22,cream,'center','Body')
   if(!rvShow)btn(430,548,420,'Space   Show the verse',()=>{rvShow=true;ctx.tone(520,.07,'sine',.04);speakReview()},true,24,52)
   else{
    btn(250,548,370,'A   Again tomorrow',()=>finishReview(false),false,22,52)
    btn(650,548,380,'D   I remembered it',()=>finishReview(true),true,22,52)
   }
   txt(c,(rvAt+1)+' of '+rvList.length+'   ·   '+d.ref,640,624,19,'#ffe9b0','center','Body')
   return
  }
  if(phase==='shelf'){
   rect(c,0,0,1280,720,'#120d21f4')
   txt(c,'STORY SHELF',640,58,44,gold,'center','Title')
   txt(c,'Read any story again. The words do not change.',640,98,21,cream,'center','Body')
   const pages=Math.ceil(count/10),pg=Math.min(pages-1,shelfPage)
   const slice=cards.map((d,i)=>[d,i]).slice(pg*10,pg*10+10)
   slice.forEach(([d,i],k)=>{
    const left=48,top=128+k*45,wid=430
    const hot=ctx.button(left,top,wid,40,()=>{shelf=i;ctx.tone(520,.06)})
    rect(c,left,top,wid,40,i===shelf?'#f9dfa6':hot?'#2f2144':'#241732',12,i===shelf?gold:'#4a3a5e',2)
    txt(c,String(i+1).padStart(2,'0')+'  '+tr(d.title),left+16,top+20,19,i===shelf?ink:cream,'left','Fat')
    txt(c,d.ref,left+wid-14,top+20,14,i===shelf?wine:'#c3a9c9','right','Body')
   })
   if(pages>1){
    btn(48,592,130,'‹ Earlier',()=>{shelfPage=Math.max(0,pg-1)},false,18,42)
    txt(c,'Page '+(pg+1)+' of '+pages,250,616,18,cream)
    btn(322,592,130,'Later ›',()=>{shelfPage=Math.min(pages-1,pg+1)},false,18,42)
   }
   const d=cards[shelf]
   rect(c,506,128,736,512,'#1b1128f2',24,gold,3)
   txt(c,d.title,876,178,34,gold,'center','Title')
   txt(c,d.ref,876,214,20,'#ffe9b0','center','Fat')
   const ts=textScale(),vb=ts>1?20:22,vg=ts>1?26:29,sb=ts>1?18:20,sl=ts>1?24:27
   const n=centre(c,quote(cardVerse(d)),876,262,664,vb,cream,vg,'Body')
   let yy=262+n*vg*ts+20
   d.say.forEach(s=>{yy+=para(c,s,540,yy,668,sb,'#f4e8d2',sl)*sl*ts+10})
   btn(506,584,166,'Esc   Back',()=>{phase='lobby'},false,20,44)
   btn(682,584,344,'Space   Read this story',()=>read(shelf),true,21,44)
   btn(1036,584,170,'P   Print sheet',()=>printStory(shelf),false,19,44)
   return
  }
  if(movie){
   if(!hidden){
    if(ctx.portrait)return
    rect(c,0,0,1280,71,'#120d21d9')
    btn(18,14,136,'‹   Stories',lobby)
    btn(162,14,100,'R   Read',readCard,false,20)
    btn(270,14,112,'N   Notes',toggleNotes,notes,20)
    txt(c,cards[index].title,394,36,22,cream,'left','Fat')
    txt(c,cards[index].ref,860,36,20,gold,'right','Fat',4,ink)
    btn(875,14,100,'Practice',practice,false,19)
    btn(983,14,96,'P   Print',()=>printStory(index),false,19)
    btn(1087,14,171,'F   Fullscreen',fullscreen,false,19)
    // Story night: a clear marker for whose turn it is to turn the page.
    const marker=watchMarker()
    if(marker){
     rect(c,480,80,320,34,'#120d21e6',17,gold,1.6)
     txt(c,marker,640,97,17,ctx.coop.host?gold:cream)
    }
    rect(c,0,649,1280,6,'#281930')
    rect(c,0,649,1280*min(1,progress/READ_TIME),6,gold)
    rect(c,0,655,1280,65,'#120d21de')
    btn(18,665,117,'Exit',ctx.exit)
    btn(157,665,197,flat?'B   Seats':'B   Big screen',toggleFlat,true)
    btn(374,665,62,'‹',()=>show(index-1),false,32)
    txt(c,String(index+1)+' of '+count,521,687,21,cream)
    btn(606,665,62,'›',()=>show(index+1),false,32)
    btn(693,665,167,'C   Cheer',cheer)
    btn(883,665,159,'Space   Next',choose)
    btn(1065,665,191,'H   Hide',()=>hidden=true)
   }else{
    btn(1065,665,191,'H   Show',()=>hidden=false)
   }
   captionBand()
   return
  }
  if(!ceremony){
   c.save();c.translate(x,y);c.scale(w/1280,h/720);poster(c);c.restore()
  }
  if(ctx.portrait)return
  if(phase==='lobby'){
   rect(c,x+6,y+6,w-12,h-12,'#231732',5,gold,3)
   txt(c,'THE STORY HALL',640,126,44,gold,'center','Title')
   const seenCount=Object.keys(q.seen||{}).length
   const tiers=[[3,'3'],[6,'6'],[9,'9'],[12,'12'],[15,'15'],[18,'18'],[21,'21'],[23,'23'],[25,'25'],[28,'28'],[30,'30']],nextTier=tiers.find(t=>seenCount<t[0])
   const critTotal=cards.filter(d=>d.critter).length,critFound=cards.filter((d,i)=>d.critter&&q.seen?.[i]).length
   txt(c,count+' picture-Bible stories   ·   '+seenCount+' of '+count+' seen   ·   '+(nextTier?'Next reward at '+nextTier[1]+' stories':'All story rewards earned!')+(critFound?'   ·   Critters found '+critFound+' of '+critTotal:'')+(q.remembered?'   ·   '+q.remembered+' kept':''),640,172,21,cream,'center','Body')
   const cols=count>25?6:count>20?5:6,rows=Math.ceil(count/cols),bw=(w-64)/cols,gapY=6,bh=min(70,(h*.60-gapY*(rows-1))/rows)
   // A long title shrinks to fit one line first, then wraps onto two lines, so
   // the title and the reference never run into each other or the next card.
   function fitTitle(text,avail){
    c.save();c.font='17px Fat, sans-serif'
    let size=17,lines=[text]
    if(c.measureText(text).width>avail){
     size=max(11,floor(17*avail/c.measureText(text).width))
     c.font=size+'px Fat, sans-serif'
     if(c.measureText(text).width>avail){
      const words=text.split(' ')
      let split=1,best=Infinity
      for(let k=1;k<words.length;k++){
       const a2=words.slice(0,k).join(' '),b2=words.slice(k).join(' ')
       const wid=max(c.measureText(a2).width,c.measureText(b2).width)
       if(wid<best){best=wid;split=k}
      }
      lines=[words.slice(0,split).join(' '),words.slice(split).join(' ')]
      if(best>avail)size=max(10,min(size,floor(size*avail/best)))
     }
    }
    c.restore()
    return {size,lines}
   }
   cards.forEach((d,i)=>{
    const left=x+32+(i%cols)*bw+6,top=y+h*.215+floor(i/cols)*(bh+gapY)
    const hot=ctx.button(left,top,bw-12,bh,()=>{active=i;read(i)})
    const lit=hot||i===active
    rect(c,left,top,bw-12,bh,lit?'#f9dfa6':'#2e2140',14,hot?gold:'#7f6a8f',2)
    const {size,lines}=fitTitle(tr(d.title),bw-26)
    const two=lines.length>1,fs=min(size,two?13:16),lh=fs+2
    const ty=two?top+bh*.32:top+bh*.44
    lines.forEach((line,j)=>txt(c,line,left+(bw-12)*.5,ty+j*lh,fs,lit?ink:cream,'center','Fat'))
    txt(c,String(i+1).padStart(2,'0')+' · '+d.ref,left+(bw-12)*.5,top+bh*.83,two?11.5:12.5,lit?wine:'#d3b9d6','center','Body')
    if(q.seen?.[i]){oval(c,left+bw-25,top+14,9,9,pine,0,gold,1.5);icon(c,'tick',left+bw-25,top+14,.5,gold)}
   })
   const dueN=reviewDue().length
   const btnY=y+h*.88,cardsBottom=y+h*.215+(rows-1)*(bh+gapY)+bh,nextI=nextUnseen()
   if(btnY-cardsBottom>=24)txt(c,nextI>=0?'Try this one next: '+cards[nextI].title:'All stories seen! Pick a favourite again.',640,Math.round(cardsBottom+(btnY-cardsBottom)*.5),17,'#ffe9b0')
   btn(24,btnY,218,'P   Print sheet',()=>printStory(active),false,19,52)
   btn(250,btnY,222,'T   Remember'+(dueN?'  ('+dueN+')':''),openReview,dueN>0,19,52)
   btn(480,btnY,312,'Space   Read story '+String(active+1).padStart(2,'0'),()=>read(active),true,20,52)
   if(!q.built)btn(800,btnY,246,'Caleb’s forge   ›',()=>ctx.ride('smith'),false,20,50)
   else btn(800,btnY,246,'Story shelf',openShelf,false,20,50)
   btn(1056,btnY,200,'G   Pick for me',()=>pickStory(),false,19,50)
  }
  if(ceremony){
   if(phase==='award'){
    rect(c,232,84,816,560,'#1b1128ee',28,gold,3)
    txt(c,'PAID IN FULL',640,164,62,gold,'center','Title',8,ink)
    txt(c,'The Story Hall is open',640,206,23,cream,'center','Body',4,ink)
    debtLines.forEach((ln,i)=>txt(c,ln,640,252+i*34,25,cream,'center','Body',5,ink))
    centre(c,'“'+debtVerse.text+'”',640,438,716,21,'#ffe9b0',26,'Body')
    txt(c,debtVerse.ref,640,488,19,gold,'center','Body',3,ink)
    btn(449,518,382,'See the stories',choose,true,26,52)
   }else{
    txt(c,'FIRST LIGHT',640,176,76,gold,'center','Title',9,ink)
    txt(c,'A Jubilee Valley story',640,235,27,cream,'center','Fat',6,ink)
   }
  }
  btn(24,19,142,'Esc   Exit',ctx.exit)
  btn(1035,19,221,'F   Fullscreen',fullscreen)
  if(!ctx.touch&&showing<=0&&!ceremony&&phase!=='lobby')txt(c,'A / D   Choose     •     Space   Read     •     C   Cheer',640,671,22,cream,'center','Body',6,ink)
  if(showing>0)txt(c,notice,640,609,22,gold,'center','Fat',6,ink)
 }
 function revealReview(){if(phase==='review'&&!rvShow){rvShow=true;ctx.tone(520,.07,'sine',.04);speakReview()}}
 return {scene,camera,update,draw,move,press,fullscreen,practice,playItem:i=>read(i),setupAction:i=>read(i),openShelf,openReview,revealReview,finishReview,printStory,choose,toggleNotes,readCard,
  get reviewDue(){return reviewDue().length},get reviewShow(){return rvShow},get reviewIndex(){return rvList[rvAt]??null},get reviewLeft(){return Math.max(0,rvList.length-rvAt)},get reviewCard(){const d=cards[rvList[rvAt]];return d?{title:d.title,ref:d.ref,verse:cardVerse(d)}:null},
  watchTo(i){const n=(i%count+count)%count;if(n!==index)show(n,true);if(phase!=='movie'){phase='movie';age=0;showing=0;hidden=false;attach();ctx.theaterMusic(false)}},
  get notes(){return notes},get shelfPage(){return shelfPage},get watchMarker(){return watchMarker()},
  turnShelf(d){const pages=Math.ceil(count/10);shelfPage=Math.max(0,Math.min(pages-1,shelfPage+d));ctx.tone(520,.06)},
  get cards(){return cards},get shelf(){return shelf},get active(){return active},pick:pickStory,get suggestion(){const i=nextUnseen();return i>=0?cards[i].title:''},get deck(){return {title:cards[index].title,verse:cardVerse(cards[index]),ref:cards[index].ref,share:false,awaiting:false,hint:showing>0?notice:'',seconds:'0:'+String(floor(progress)).padStart(2,'0'),progress,length:'0:'+READ_TIME}},
  mute(){ctx.mute()},get live(){return false},get index(){return index},get total(){return count},
  visibility(){},leave(){done=true;stopArt();stopSpeech();release();if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{})},
  get mode(){return phase},get source(){return 'story'},get video(){return null},get seat(){return seat},get flat(){return flat},get crop(){return null}}
}
