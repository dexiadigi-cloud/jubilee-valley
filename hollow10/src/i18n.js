// Language support for Jubilee Valley. English stays the source language;
// every visible string passes through tr() on its way to the screen. Missing
// Spanish entries are recorded so QA can find gaps (never shown to players).
import {lang} from './access.js'
import ES from './es.json'
const dict=ES&&typeof ES==='object'?ES:{}
const esValues=new Set(Object.values(dict).filter(v=>typeof v==='string'))
const missing=new Set()
const BOOKS={Genesis:'Génesis',Exodus:'Éxodo','1 Samuel':'1 Samuel','1 Kings':'1 Reyes',Psalm:'Salmos',Isaiah:'Isaías',Daniel:'Daniel',Jonah:'Jonás',Matthew:'Mateo',Mark:'Marcos',Luke:'Lucas',John:'Juan',Acts:'Hechos',Romans:'Romanos','1 Corinthians':'1 Corintios',Ephesians:'Efesios',Colossians:'Colosenses','1 Thessalonians':'1 Tesalonicenses',Hebrews:'Hebreos',Revelation:'Apocalipsis','1 John':'1 Juan'}
const REF=/^((?:[123] )?[A-Z][a-zA-Z]+) (\d+:\d+(?:[–-]\d+)?)$/
// Already-Spanish text (including Bible text and double-passed values) is
// returned unchanged so helpers can call tr() more than once safely.
const SPAN=/[áéíóúñü¿¡«»]|\b(?:del|los|las|una|para|que|por|más|día|días|tú|tus|sus|pero|cuando|gracias|hola|amén|señor|dios|jesús|nuestro|nuestra|está|están|también|puedes|postales|cuentos|tarjetas|peces|corazones|semillas|brotes|hojas|flores|frutos|talentos|gemas|personas|partes|pasos|años|minutos|segundos|puntos|niveles|estrellas|mascotas|vecinos|versículos|oraciones|fiestas|perfil|biblia|voz|semana|frente|durante|mejores|vistos|guardados|canta|himnos|antiguos|siguiente|cenas|parada|domingo|paso|de|la|el|en|con|se|su|un|al|lo|es|y)\b/i
const KEYS=/^(?:[A-Z]( \/ [A-Z])?|[A-Z]( [A-Z]){1,3}|Space|Shift|ShiftLeft|ShiftRight|Ctrl|Enter|Tab|Esc|Backspace|LS|RB|LB|RS|LT|RT|L3|R3|D-pad|A–Z)$/
function pattern(text){
 let m
 if((m=REF.exec(text))&&BOOKS[m[1]])return BOOKS[m[1]]+' '+m[2]
 if((m=/^Day (\d+)$/.exec(text)))return 'Día '+m[1]
 if((m=/^Day (\d+) · (.+)$/.exec(text)))return 'Día '+m[1]+' · '+tr(m[2])
 if((m=/^(.+) · Day (\d+)$/.exec(text)))return tr(m[1])+' · Día '+m[2]
 if((m=/^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(text)))return m[1]+':'+m[2]+(m[3]==='AM'?' a. m.':' p. m.')
 if((m=/^Level (\d+) of (\d+)$/.exec(text)))return 'Nivel '+m[1]+' de '+m[2]
 if((m=/^([+-]?\d+) talents?$/.exec(text)))return m[1]+(m[1]==='1'||m[1]==='-1'?' talento':' talentos')
 if((m=/^([+-]?\d+) coal$/.exec(text)))return m[1]+' de carbón'
 if((m=/^([+-]?\d+) gems?$/.exec(text)))return m[1]+(m[1]==='1'?' gema':' gemas')
 if((m=/^\+(\d+) talents!?$/.exec(text)))return '+'+m[1]+' talentos'
 if((m=/^Verse (\d+) of (\d+)$/.exec(text)))return 'Versículo '+m[1]+' de '+m[2]
 if((m=/^(\d+) of (\d+) built$/.exec(text)))return m[1]+' de '+m[2]+' construidos'
 if((m=/^(\d+) of (\d+) bearing fruit\.$/.exec(text)))return m[1]+' de '+m[2]+' dando fruto.'
 if((m=/^Verses learned: (\d+) of (\d+)\.$/.exec(text)))return 'Versículos aprendidos: '+m[1]+' de '+m[2]+'.'
 if((m=/^Given so far: (\d+) talents?\. Gifts are never paid back\.$/.exec(text)))return 'Dado hasta ahora: '+m[1]+' talentos. Los regalos nunca se devuelven.'
 if((m=/^Given so far: (\d+) talents?\.$/.exec(text)))return 'Dado hasta ahora: '+m[1]+' talentos.'
 if((m=/^Family nights this week: (\d+)$/.exec(text)))return 'Noches en familia esta semana: '+m[1]
 if((m=/^Say hello to (.+) outside (.+) to learn what they need\.$/.exec(text)))return 'Saluda a '+m[1]+' frente a '+tr(m[2])+' para saber qué necesita.'
 if((m=/^(\d+) of (\d+) (.+)$/.exec(text))){const rest=tr(m[3]);if(rest!==m[3])return m[1]+' de '+m[2]+' '+rest}
 if((m=/^Profile ([A-D])$/.exec(text)))return 'Perfil '+m[1]
 if((m=/^(\d+) of (\d+)$/.exec(text)))return m[1]+' de '+m[2]
 if((m=/^(\d+) of (\d+) favors done$/.exec(text)))return m[1]+' de '+m[2]+' favores hechos'
 if((m=/^(\d+) of (\d+) postcards?$/.exec(text)))return m[1]+' de '+m[2]+' postales'
 if((m=/^(\d+) of (\d+) fish$/.exec(text)))return m[1]+' de '+m[2]+' peces'
 if((m=/^(\d+) of (\d+) seen$/.exec(text)))return m[1]+' de '+m[2]+' vistos'
 if((m=/^(\d+) of (\d+) celebrations kept\.$/.exec(text)))return m[1]+' de '+m[2]+' fiestas celebradas.'
 if((m=/^(\d+) of (\d+) kept$/.exec(text)))return m[1]+' de '+m[2]+' guardados'
 if((m=/^(\d+) picture-Bible stories$/.exec(text)))return m[1]+' cuentos de la Biblia en imágenes'
 if((m=/^Next reward at (\d+) stories?$/.exec(text)))return 'Próximo premio a los '+m[1]+' cuentos'
 if((m=/^Critters found (\d+) of (\d+)$/.exec(text)))return 'Criaturas encontradas '+m[1]+' de '+m[2]
 if((m=/^Critter hunt: (.+)$/.exec(text)))return 'Búsqueda de criaturas: '+tr(m[1])
 if((m=/^Passage: (.+)$/.exec(text)))return 'Pasaje: '+tr(m[1])
 if((m=/^Week (\d+) of (\d+)$/.exec(text)))return 'Semana '+m[1]+' de '+m[2]
 if((m=/^Print week (\d+)$/.exec(text)))return 'Imprimir semana '+m[1]
 if((m=/^Tune: (.+)$/.exec(text)))return 'Melodía: '+m[1]
 if((m=/^Story (\d+) of (\d+)$/.exec(text)))return 'Cuento '+m[1]+' de '+m[2]
 if((m=/^Read story (\d+)$/.exec(text)))return 'Leer cuento '+m[1]
 if((m=/^Stop (\d+) \/ (\d+)$/.exec(text)))return 'Parada '+m[1]+' / '+m[2]
 if((m=/^Caught\s+(\d+)$/.exec(text)))return 'Atrapados: '+m[1]
 if((m=/^Rod (\d+)$/.exec(text)))return 'Caña '+m[1]
 if((m=/^Start with: (.+)$/.exec(text)))return 'Empieza con: '+tr(m[1])
 if((m=/^Hymn: (.+?)\. (.+)$/.exec(text))){const q=tr(m[1]),r=tr(m[2]);if(q!==m[1]||r!==m[2])return 'Himno: '+q+'. '+r}
 if((m=/^Step (\d+) of (\d+)\. (.+)$/.exec(text)))return 'Paso '+m[1]+' de '+m[2]+'. '+tr(m[3])
 if((m=/^· (.+)$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return '· '+q}
 // These start with a single capital and a space, so they sit before the hotkey rule.
 if((m=/^A week in the valley · Family recap$/.exec(text)))return 'Una semana en el valle · Resumen familiar'
 if((m=/^A family certificate · Profile ([A-D]) · Day (\d+) · (.+)$/.exec(text)))return 'Certificado familiar · Perfil '+m[1]+' · Día '+m[2]+' · '+m[3]
 if((m=/^A \/ D Switch track • Space Full steam$/.exec(text)))return 'A / D Cambiar de vía · Espacio A todo vapor'
 if((m=/^(Space|Esc|Enter|Tab|Shift|Ctrl|[A-Z])\s+(.+)$/.exec(text))){const q=tr(m[2]);if(q!==m[2])return m[1]+' '+q}
 if((m=/^Motor (\d+)$/.exec(text)))return 'Motor '+m[1]
 if((m=/^(\d+) steps?$/.exec(text)))return m[1]+' pasos'
 if((m=/^(\d+) rides so far$/.exec(text)))return m[1]+' viajes hasta ahora'
 // Text reaches pattern() with single spaces (white space is tidied first).
 if((m=/^Space Start (.+)$/.exec(text)))return 'Espacio Empezar '+tr(m[1])
 if((m=/^Start (.+)$/.exec(text)))return 'Empezar '+tr(m[1])
 if((m=/^(Space|Tap) Hop off at (.+)$/.exec(text)))return (m[1]==='Tap'?'Toca':'Espacio')+' Bájate en '+tr(m[2])
 if((m=/^Hop off at (.+)$/.exec(text)))return 'Bájate en '+tr(m[1])
 if((m=/^Three simple steps for Day (\d+)\. You can do them in any order\.$/.exec(text)))return 'Tres pasos sencillos para el Día '+m[1]+'. Puedes hacerlos en cualquier orden.'
 if((m=/^Three simple steps for Day (\d+)\.$/.exec(text)))return 'Tres pasos sencillos para el Día '+m[1]+'.'
 if((m=/^Tap the map button at the top\. Pick (.+), then tap Travel here\. Tap A( at the gate| at the door)?\.$/.exec(text)))return 'Toca el botón del mapa arriba. Elige '+tr(m[1])+', toca Viajar aquí y luego toca A'+(m[2]?(m[2]===' at the gate'?' en la entrada.':' en la puerta.'):'.')
 if((m=/^Tap the map button at the top\. Pick (.+), then tap Travel here\. Tap Cast\.$/.exec(text)))return 'Toca el botón del mapa arriba. Elige '+tr(m[1])+', toca Viajar aquí y luego toca Lanzar.'
 if((m=/^Page (\d+) of (\d+)$/.exec(text)))return 'Página '+m[1]+' de '+m[2]
 if((m=/^Next: (.+)$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return 'Siguiente: '+q}
 if((m=/^Give (\d+) talents?$/.exec(text)))return 'Dar '+m[1]+(m[1]==='1'?' talento':' talentos')
 if((m=/^Serve: (.+)$/.exec(text)))return 'Servir: '+tr(m[1])
 if((m=/^Read aloud: (On|Off)$/.exec(text)))return 'Leer en voz alta: '+(m[1]==='On'?'Sí':'No')
 if((m=/^The next Lord’s Day is in (\d+) days?\.$/.exec(text)))return 'El próximo Día del Señor es en '+m[1]+(m[1]==='1'?' día.':' días.')
 if((m=/^(\d+) prayers? saved\.$/.exec(text)))return m[1]+(m[1]==='1'?' oración guardada.':' oraciones guardadas.')
 if((m=/^(\d+) best friends$/.exec(text)))return m[1]+' mejores amigos'
 if((m=/^Co-op · ([A-Z]+)$/.exec(text)))return 'Cooperativo · '+m[1]
 if((m=/^In this room: (\d+) of (\d+)$/.exec(text)))return 'En esta sala: '+m[1]+' de '+m[2]
 if((m=/^Boat: (\d+) of (\d+) fish$/.exec(text)))return 'Barca: '+m[1]+' de '+m[2]+' peces'
 if((m=/^Story night: (.+)$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return 'Noche de cuentos: '+q}
 if((m=/^Hymn sing: (.+)$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return 'Canto de himnos: '+q}
 if((m=/^(.+?) \(([^)]+)\) · (.+)$/.exec(text))){const q=tr(m[1]),r=tr(m[3]);if(q!==m[1]||r!==m[3])return q+' ('+m[2]+') · '+r}
 if((m=/^(.+?): (\d+)\/(\d+) coal · (\d+)\/(\d+) talents?$/.exec(text)))return tr(m[1])+': '+m[2]+'/'+m[3]+' de carbón · '+m[4]+'/'+m[5]+' talentos'
 if((m=/^(.+?) · step (\d+)$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return q+' · paso '+m[2]}
 if((m=/^(.+?) · built together ✓$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return q+' · construido juntos ✓'}
 // New printable and summary lines with middle dots.
 if((m=/^A week in the valley · Family recap$/.exec(text)))return 'Una semana en el valle · Resumen familiar'
 if((m=/^A family certificate · Profile ([A-D]) · Day (\d+) · (.+)$/.exec(text)))return 'Certificado familiar · Perfil '+m[1]+' · Día '+m[2]+' · '+m[3]
 if((m=/^Days (\d+) to (\d+)$/.exec(text)))return 'Días '+m[1]+' a '+m[2]
 if((m=/^\((.+?)\)\.$/.exec(text)))return '('+tr(m[1])+').'
 if((m=/^\((.+?)\)\. At home or in class: (.+)$/.exec(text)))return '('+tr(m[1])+'). En casa o en clase: '+tr(m[2])
 if((m=/^A \/ D Switch track • Space Full steam$/.exec(text)))return 'A / D Cambiar de vía · Espacio A todo vapor'
 if((m=/^Couch play · 2 players, one device$/.exec(text)))return 'Juego de sofá · 2 jugadores, un dispositivo'
 // Co-op asks, invites and travel.
 if((m=/^(.+) is going to (.+)\.$/.exec(text)))return tr(m[1])+' va a '+tr(m[2])+'.'
 if((m=/^(.+) asks to join$/.exec(text)))return tr(m[1])+' pide entrar'
 if((m=/^(.+) asks to join the room\.$/.exec(text)))return tr(m[1])+' pide entrar a la sala.'
 // Story Hall picks and reading.
 if((m=/^Try this one next: (.+)$/.exec(text)))return 'Prueba este después: '+tr(m[1])
 // Pets and cabin life.
 if((m=/^You need (\d+) more talents for a (bow|bell|scarf)\.$/.exec(text)))return 'Necesitas '+m[1]+' talentos más para '+({bow:'un lazo',bell:'una campanita',scarf:'una bufanda'}[m[2]])+'.'
 if((m=/^(.+) got a jolly bell!$/.exec(text)))return tr(m[1])+' consiguió una campanita alegre!'
 if((m=/^(.+) got a cozy scarf!$/.exec(text)))return tr(m[1])+' consiguió una bufanda calentita!'
 if((m=/^(.+) got a pretty bow!$/.exec(text)))return tr(m[1])+' consiguió un lazo precioso!'
 if((m=/^(.+) has all three accessories!$/.exec(text)))return tr(m[1])+' ya tiene los tres accesorios!'
 if((m=/^(.+) learned to (spin|roll over|dance)!$/.exec(text)))return tr(m[1])+' aprendió a '+({spin:'girar','roll over':'rodar',dance:'bailar'}[m[2]])+'!'
 if((m=/^(.+) (spins|rolls over|dances) for joy!$/.exec(text)))return tr(m[1])+' '+({spins:'gira','rolls over':'rueda',dances:'baila'}[m[2]])+' de alegría!'
 if((m=/^Press Space to learn (spin|roll over|dance)\.$/.exec(text)))return 'Pulsa Espacio para aprender a '+({spin:'girar','roll over':'rodar',dance:'bailar'}[m[1]])+'.'
 if((m=/^(.+) can (spin|roll over|dance)\. Press Space for another trick\.$/.exec(text)))return tr(m[1])+' sabe '+({spin:'girar','roll over':'rodar',dance:'bailar'}[m[2]])+'. Pulsa Espacio para otro truco.'
 if((m=/^With (.+) the (canary|little brown bat|star-nosed mole|cave salamander) · (\d+) of 5 hearts$/.exec(text)))return 'Con '+tr(m[1])+' ('+tr(m[2])+') · '+m[3]+' de 5 corazones'
 if((m=/^With (.+) the (canary|little brown bat|star-nosed mole|cave salamander)$/.exec(text)))return 'Con '+tr(m[1])+' ('+tr(m[2])+')'
 if((m=/^With ([^,]{1,16})$/.exec(text)))return 'Con '+tr(m[1])
 if((m=/^(canary|little brown bat|star-nosed mole|cave salamander) · (\d+) hearts$/.exec(text)))return tr(m[1])+' · '+m[2]+' corazones'
 // County train drive.
 if((m=/^To (Jubilee Valley|Cedar Falls|Milltown|Beacon Ridge)$/.exec(text)))return 'A '+tr(m[1])
 if((m=/^County line to (.+)! \+(\d+) talents$/.exec(text)))return '¡Línea del condado a '+tr(m[1])+'!   +'+m[2]+' talentos'
 if((m=/^County line to (.+)!$/.exec(text)))return '¡Línea del condado a '+tr(m[1])+'!'
 if((m=/^(\d+) coins?$/.exec(text)))return m[1]+(m[1]==='1'?' moneda':' monedas')
 if((m=/^\+(\d+) first ride$/.exec(text)))return '+'+m[1]+' primer viaje'
 if((m=/^\+(\d+) coins picked up$/.exec(text)))return '+'+m[1]+' monedas recogidas'
 // Couch play.
 if((m=/^Player (\d+) · Couch play$/.exec(text)))return 'Jugador '+m[1]+' · Juego de sofá'
 if((m=/^Player (\d+) scored ([\d,.]+)\.$/.exec(text)))return 'El jugador '+m[1]+' hizo '+m[2]+'.'
 if((m=/^Player (\d+) wins! ([\d,.]+) to ([\d,.]+)$/.exec(text)))return '¡Gana el jugador '+m[1]+'! '+m[2]+' a '+m[3]
 if((m=/^A tie! ([\d,.]+) each$/.exec(text)))return '¡Empate! '+m[1]+' cada uno'
 if((m=/^Player (\d+): (.+)$/.exec(text)))return 'Jugador '+m[1]+': '+m[2]
 // Family recap and certificate.
 if((m=/^Stories we read(?: \((\d+)\))?$/.exec(text)))return 'Cuentos que leímos'+(m[1]?' ('+m[1]+')':'')
 if((m=/^Prayers written this week: (\d+) \(kept private in your save\)$/.exec(text)))return 'Oraciones escritas esta semana: '+m[1]+' (privadas en tu partida)'
 if((m=/^Worshiped at the Meeting House this week: (Yes|Not yet)$/.exec(text)))return 'Adoraste en la Casa de Reunión esta semana: '+(m[1]==='Yes'?'Sí':'Todavía no')
 if((m=/^Times of worship so far: (\d+)$/.exec(text)))return 'Veces que has adorado: '+m[1]
 if((m=/^Feasts kept this week: (.+)$/.exec(text)))return 'Fiestas celebradas esta semana: '+tr(m[1])
 if((m=/^Valley needs given: (\d+) of (\d+)(?: \(this week: (.+)\))?$/.exec(text)))return 'Necesidades del valle cubiertas: '+m[1]+' de '+m[2]+(m[3]?' (esta semana: '+tr(m[3])+')':'')
 if((m=/^Times served at a valley need this week: (\d+)(?: \((.+)\))?$/.exec(text)))return 'Veces que serviste esta semana: '+m[1]+(m[2]?' ('+tr(m[2])+')':'')
 if((m=/^Favours done for neighbours this week: (\d+)$/.exec(text)))return 'Favores hechos a vecinos esta semana: '+m[1]
 if((m=/^Neighbours greeted: (\d+)$/.exec(text)))return 'Vecinos saludados: '+m[1]
 if((m=/^Best friends: (\d+)$/.exec(text)))return 'Mejores amigos: '+m[1]
 if((m=/^Family nights so far: (\d+)(?: \(last on Day (\d+)\))?$/.exec(text)))return 'Noches en familia: '+m[1]+(m[2]?' (última el Día '+m[2]+')':'')
 if((m=/^Fruit of the Spirit: (.+)$/.exec(text)))return 'Fruto del Espíritu: '+tr(m[1])
 if((m=/^Talk together: (.+)$/.exec(text)))return 'Hablemos: '+tr(m[1])
 if((m=/^At home or in class: (.+)$/.exec(text)))return 'En casa o en clase: '+tr(m[1])
 if((m=/^Picture-Bible stories read: (\d+)$/.exec(text)))return 'Cuentos de la Biblia en imágenes leídos: '+m[1]
 if((m=/^Memory verses learned: (\d+)$/.exec(text)))return 'Versículos aprendidos de memoria: '+m[1]
 if((m=/^Prayers written to God: (\d+)$/.exec(text)))return 'Oraciones escritas a Dios: '+m[1]
 if((m=/^Gifts given to valley needs: (\d+) of (\d+)$/.exec(text)))return 'Regalos dados a necesidades del valle: '+m[1]+' de '+m[2]
 if((m=/^Favours done for neighbours: (\d+) of (\d+)$/.exec(text)))return 'Favores hechos a vecinos: '+m[1]+' de '+m[2]
 if((m=/^Times serving at a valley need: (\d+)$/.exec(text)))return 'Veces que serviste en una necesidad del valle: '+m[1]
 if((m=/^Church-year feasts kept: (\d+) of (\d+)$/.exec(text)))return 'Fiestas del año de la iglesia celebradas: '+m[1]+' de '+m[2]
 if((m=/^You win! (.+)$/.exec(text)))return '¡Ganaste! '+m[1]
 if((m=/^(.+) wins! (.+)$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return q+' gana. '+m[2]}
 if((m=/^It is a tie at (.+)!$/.exec(text)))return '¡Es un empate en '+m[1]+'!'
 if((m=/^Tie game! (.+)$/.exec(text)))return '¡Empate! '+m[1].replace(' and ',' y ')
 if((m=/^(.+) joined$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return q+' se unió'}
 if((m=/^(.+) left$/.exec(text))){const q=tr(m[1]);if(q!==m[1])return q+' salió'}
 if((m=/^(Hat|Hair|Outfit|Color): (.+)$/.exec(text))){const k={Hat:'Sombrero',Hair:'Peinado',Outfit:'Ropa',Color:'Color'}[m[1]],q=tr(m[2]);if(q!==m[2]||m[1]==='Color')return k+': '+q}
 if((m=/^(.+) is turning the pages$/.exec(text)))return tr(m[1])+' pasa las páginas'
 if((m=/^Today step done! (.+)$/.exec(text)))return '¡Paso de hoy hecho! '+tr(m[1])
 if((m=/^Bible text: (.+)$/.exec(text)))return 'Texto bíblico: '+tr(m[1])
 if((m=/^Bible: (.+)$/.exec(text)))return 'Biblia: '+m[1]
 // Today's call and the valley lamps (30 December 2026).
 if((m=/^Call: (.+) · (\d+) of (\d+)$/.exec(text)))return 'Llamado: '+tr(m[1])+' · '+m[2]+' de '+m[3]
 if((m=/^Call: (.+)$/.exec(text)))return 'Llamado: '+tr(m[1])
 if((m=/^Day (\d+) in your valley$/.exec(text)))return 'Día '+m[1]+' en tu valle'
 if((m=/^Tomorrow’s callers: (.+) and (.+)\.$/.exec(text)))return 'Llamados de mañana: '+tr(m[1])+' y '+tr(m[2])+'.'
 if((m=/^Today’s call: (.+)$/.exec(text)))return 'Llamado de hoy: '+tr(m[1])
 if((m=/^Call done: (.+)$/.exec(text)))return 'Llamado hecho: '+tr(m[1])
 if((m=/^Call done for (.+)!\s+(.+)$/.exec(text)))return '¡Llamado hecho para '+tr(m[1])+'! '+tr(m[2])
 if((m=/^Call (\d+)$/.exec(text)))return 'Llamado '+m[1]
 if((m=/^(.+) needs (\d+) gems? for this call\.$/.exec(text)))return tr(m[1])+' necesita '+m[2]+(m[2]==='1'?' gema':' gemas')+' para este llamado.'
 if((m=/^Needs (\d+) gems?$/.exec(text)))return 'Necesita '+m[1]+(m[1]==='1'?' gema':' gemas')
 if((m=/^\+(\d+) talents and \+1 postcard$/.exec(text)))return '+'+m[1]+' talentos y +1 postal'
 if((m=/^\+(\d+) talents and \+(\d+) coal$/.exec(text)))return '+'+m[1]+' talentos y '+m[2]+' de carbón'
 if((m=/^\+(\d+) talents and \+(\d+) gems$/.exec(text)))return '+'+m[1]+' talentos y '+m[2]+' gemas'
 if((m=/^Given Day (\d+)$/.exec(text)))return 'Dado el Día '+m[1]
 if((m=/^\+1 postcard$/.exec(text)))return '+1 postal'
 if((m=/^Lamps lit: (\d+) of (\d+)$/.exec(text)))return 'Faroles encendidos: '+m[1]+' de '+m[2]
 if((m=/^(\d+) more lamps open a new kind of call\.$/.exec(text)))return m[1]+' faroles más abren un nuevo tipo de llamado.'
 if((m=/^Light today’s lamp · (\d+) talents \+ (\d+) coal$/.exec(text)))return 'Enciende el farol de hoy · '+m[1]+' talentos + '+m[2]+' de carbón'
 if((m=/^Lamp (\d+) of (\d+) is lit\.$/.exec(text)))return 'Farol '+m[1]+' de '+m[2]+' encendido.'
 if((m=/^Give again: (\d+) talents?$/.exec(text)))return 'Dar otra vez: '+m[1]+(m[1]==='1'?' talento':' talentos')
 if((m=/^Need (\d+) more talents$/.exec(text)))return 'Faltan '+m[1]+' talentos'
 if((m=/^Need (\d+) more coal$/.exec(text)))return 'Faltan '+m[1]+' de carbón'
 if((m=/^Need (\d+) more$/.exec(text)))return 'Faltan '+m[1]
 if((m=/^You need (\d+) more talents\.$/.exec(text)))return 'Necesitas '+m[1]+' talentos más.'
 if((m=/^You need (\d+) more coal\.$/.exec(text)))return 'Necesitas '+m[1]+' de carbón más.'
 for(const sep of ['·','•']){
  const re=new RegExp('\\s+'+sep+'\\s+')
  if(re.test(text)){
   const bits=text.split(new RegExp('(\\s+'+sep+'\\s+)')),changed=[]
   const out=bits.map(b=>{if(b.trim()===sep)return b;const t=tr(b.trim());changed.push(t!==b.trim());return t})
   if(changed.some(Boolean))return out.join('')
  }
 }
 if(/\s+\+\s+/.test(text)){
  const bits=text.split(/(\s+\+\s+)/),changed=[]
  const out=bits.map(b=>{if(b.trim()==='+')return b;const t=tr(b.trim());changed.push(t!==b.trim());return t})
  if(changed.some(Boolean))return out.join('')
 }
 return null
}
export function tr(text){
 if(lang()!=='es'||typeof text!=='string'||!/[A-Za-z]/.test(text))return text
 if(SPAN.test(text)||esValues.has(text))return text
 const hit=dict[text]
 if(typeof hit==='string')return hit
 const tidy=text.replace(/\s+/g,' ').trim()
 if(tidy!==text&&typeof dict[tidy]==='string')return dict[tidy]
 const p=pattern(tidy)
 if(p!==null)return p
 if(text.length<900&&/[.!?;]\s/.test(text)){
  const parts=text.split(/(?<=[.!?;])\s+/)
  let ok=true
  const out=parts.map(part=>{
   const d=dict[part]
   if(typeof d==='string')return d
   const q=pattern(part)
   if(q!==null)return q
   ok=false;return part
  })
  if(ok)return out.join(' ')
 }
 if(text.length>1&&!/^[\d\s:–-]+$/.test(text)&&!REF.test(text)&&!KEYS.test(tidy))missing.add(text)
 return text
}
export function missingTexts(){return [...missing]}
export function resetMissing(){missing.clear()}
// Translate the text nodes inside a small printed HTML sheet.
function unesc(s){return s.replace(/&middot;/g,'·').replace(/&ldquo;/g,'“').replace(/&rdquo;/g,'”').replace(/&hellip;/g,'…').replace(/&rsquo;/g,'’').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')}
function escHtml(s){return s.replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
export function trHtml(html){
 if(lang()!=='es')return html
 return String(html).split(/(<[^>]*>)/).map(part=>{
  if(!part||part[0]==='<'||!/[A-Za-z]/.test(part))return part
  const lead=/^\s*/.exec(part)[0],trail=/\s*$/.exec(part)[0],dec=unesc(part.trim())
  if(dec[0]==='“'&&dec[dec.length-1]==='”')return part
  let out=tr(dec)
  if(out===dec&&/\s[·•]\s/.test(dec)){
   const bits=dec.split(/(\s+[·•]\s+)/),done=bits.map(b=>/^\s*[·•]\s*$/.test(b)?b:tr(b.trim()))
   if(done.some((x,i)=>x!==bits[i]))out=done.join('')
  }
  if(out===dec)return part
  return lead+escHtml(out)+trail
 }).join('')
}
