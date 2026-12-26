// Question, correct choice, distractors, explanation, melody or rhythm puzzle,
// and the listening goal for the independent performance.
const tasks=[
 ['Welche Löcher bleiben beim C offen?','Die zwei kleinen Zusatzlöcher','Beide Daumenlöcher','Alle auf der rechten Seite','Beim C deckst du acht große Löcher oben und die beiden Daumenlöcher ab.','C','Meine drei C klingen klar und ohne Pfeifen.'],
 ['Was gibt dem Ton einen klaren Anfang?','Ein sanftes „du“ ohne Stimme','Die Wangen aufblasen','Das Mundstück festbeißen','Die Zunge gibt den Luftstrom kurz frei. Schultern und Wangen bleiben locker.','C C C3','Ich spiele zweimal kurz und einmal lang mit ruhiger Luft.'],
 ['Welcher Finger hebt sich vom C zum D?','Rechter kleiner Finger','Linker Daumen','Rechter Zeigefinger','Beide Daumen bleiben geschlossen. Zum E kommt noch der rechte Ringfinger dazu.','C E D','Ich wechsle zwischen C, D und E, ohne einen Zwischenton zu hören.'],
 ['Wie viele Schläge hörst du bei kurz, kurz, lang, wenn lang doppelt zählt?','Vier','Drei','Sechs','Die beiden kurzen Töne dauern zusammen zwei Schläge, der lange noch einmal zwei.','C D E2 D2 E C','Mein Fuß zählt gleichmäßig weiter, wenn ich einen Ton halte.'],
 ['Was bleibt beim hohen C geschlossen?','Linker kleiner Finger und beide Daumen','Nur die Daumen','Alle Löcher der linken Hand','Der kleine Finger links bleibt bis zum hohen E auf dem Loch.','G A H c','Der Aufstieg klingt gleichmäßig. Meine Okarina liegt auch oben sicher in der Hand.'],
 ['Wie gelingen große Sprünge ohne Zwischentöne?','Die Finger gleichzeitig bewegen','Die Finger nacheinander heben','Den Luftstrom verstärken','Probiere den Wechsel zuerst stumm. Gib dem Zielton dann einen sauberen Anfang.','G E G E','Ich springe direkt vom G zum E und halte beide Töne gleichmäßig.'],
 ['Welcher Ton steht ganz am Anfang?','D','C','E','D liegt in der Lücke zwischen Hilfslinie und unterster Linie.','D E C D','Ich erkenne C, D und E an der Lage und finde die passenden Griffe.'],
 ['Wie viele Schläge dauert die letzte Note?','Vier','Einen','Zwei','Der leere Kopf ohne Hals ist eine ganze Note.','C D E2 C4','Ich halte die halben und ganzen Noten bis zum nächsten Einsatz.'],
 ['Wie heißt der höchste Ton auf dem Blatt?','G','F','E','Die zweite Linie von unten ist die G-Linie.','E G F D C2 G2','Ich finde jedes G an der zweiten Linie und greife die Sprünge sauber.'],
 ['Welcher Ton sitzt auf der mittleren Linie?','H','A','C′','Die Mitte ist H. A liegt direkt darunter und C′ darüber.','G H c A G A H2','Ich erkenne das hohe C auch bei abwärts gerichteten Hälsen.'],
 ['Wie heißt der oberste Ton?','D′','C′','D','Die vierte Linie von unten trägt D′. Für diesen Ton öffnest du den linken Daumen.','G d H A G E C2','Ich lande nach dem großen Sprung sicher und ohne Suchbewegung.'],
 ['Wie viele Takte siehst du?','Vier','Zwei','Acht','Jede Zeile enthält hier zwei Takte. Der Doppelstrich beendet das Stück.','E F G2 A F E D G A G E D2 C2','Ich spiele alle vier Takte und finde nach dem Zeilenwechsel die Eins.'],
 ['Auf welchem Schlag setzt der erste Ton ein?','Auf zwei','Auf eins','Auf drei','Die Viertelpause verbraucht die Eins.','- G E2 F - D2 C2 -2','Ich lasse beide Pausen vollständig still und steige rechtzeitig wieder ein.'],
 ['Wie viele Viertelschläge gehören hier in einen Takt?','Drei','Vier','Zwei','Die obere Zahl gibt die Anzahl der Schläge an.','G2 E F E D C2 -','Bei jedem neuen Takt liegt die Betonung auf der Eins.'],
 ['Wie viele Töne spielst du auf Schlag eins?','Zwei','Einen','Vier','Der Balken verbindet ein Achtelpaar. Beide Töne teilen sich einen Schlag.','G.5 A.5 H c2 H A.5 G.5 E2','Die Achtel sind gleich lang. Der Fuß behält seinen Puls.'],
 ['Wann setzt die zweite Note ein?','Auf „und“ nach zwei','Auf zwei','Auf drei','Die punktierte Viertel nimmt drei halbe Schläge ein.','E1.5 F.5 G2 A.5 G.5 E D2','Das einzelne Achtel sitzt kurz vor dem nächsten Schlag.'],
 ['Auf welcher Zählzeit beginnt der Auftakt?','Vier','Eins','Drei','Vor dem ersten vollen Viervierteltakt steht nur eine Viertelnote.','G C E G A G2 E D C3','Ich höre die Klicks, beginne auf vier und betone erst die nächste Eins.'],
 ['Wie viele Töne spielst du hier staccato?','Vier','Drei','Zwei','Vier Punkte über oder unter den Köpfen kürzen den Klang. Der Punkt rechts neben A verlängert die Dauer.','C! E! G2 A3 - G! F! E D C4','Ich spiele die kurzen Töne deutlich, ohne schneller zu werden.'],
 ['Wie oft spielst du auf diesem Blatt Fis?','Zweimal','Einmal','Dreimal','Im ersten Takt gilt das Kreuz auch für das zweite F. Im zweiten Takt ist es aufgehoben.','I G I E F E F G','Ich wechsle am Taktstrich vom Fis zum F und höre den Unterschied.'],
 ['Was bedeutet das Kreuz gleich hinter dem Schlüssel?','Alle F werden zu Fis','Nur das erste F wird zu Fis','Alle G werden zu Gis','In G-Dur bleibt das Fis für das ganze Stück erhalten.','G I G A H A I G','Ich spiele jedes F als Fis, auch in der neuen Zeile.'],
 ['Welcher Takt wiederholt den ersten genau?','Takt 3','Takt 2','Takt 4','Die ersten beiden Noten kommen im dritten Takt wieder. Der Schluss ändert sich.','C D E2 C D G2 E.5 F.5 G C2','Ich schaue beim Halten eines Tons schon zur nächsten Gruppe.'],
 ['Du verlierst in Takt zwei den Anschluss. Mit welchem Ton beginnt Takt drei?','F','E','A','Die nächste Zeile beginnt im ersten Zwischenraum. Zähle bis zur Eins und starte dort.','C D E G A G E2 F G A F E D C2','Ich bleibe im Puls oder setze nach einem Fehler auf der nächsten Eins wieder ein.'],
 ['Welcher Plan passt zu diesem Blatt?','Drei Schläge, jedes F als Fis','Vier Schläge, jedes F als Fis','Drei Schläge, normales F','Das Kreuz gilt durchgehend. Die obere 3 bestimmt den Puls.','G1.5 A.5 H A I G G.5 A.5 H c H A G I E I G3','Ich halte sechs Takte durch und beachte das Kreuz und die Atempausen.'],
 ['Was musst du beim Start beachten?','Vier Schläge und Fis','Drei Schläge und Fis','Vier Schläge und F','Das Kreuz am Schlüssel steht für Fis und die obere 4 für vier Schläge.','D G H2 A I G - G.5 A.5 H d c H A I G','Ich spiele acht Takte ohne Vorhören, halte den Puls und beachte die Vorzeichen.']
]
const rhythmic=[2,4,8,13,14,15,16,17]
const trialMeter=n=>[14,23].includes(n)?3:n===21?2:4
function optionsFor(n){return {meter:trialMeter(n),pickup:n===17?1:0,key:[20,23,24].includes(n)}}
const choice=a=>a[Math.floor(Math.random()*a.length)]
function shuffled(a){
 const list=a.slice()
 for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
 return list
}
// Musical fragments are grouped by their function. At the end, the player
// reads a new phrase, a related answer and a variation with a closing cadence.
function mystery(n){
 const pick=s=>choice(s.split('|'))
 let opts=optionsFor(n),text
 if(n<=6){
  text=['C2 C2 C2','C C C2',pick('C E D C|D E C D|E D C D'),pick('C D E2 D E C2|E D C2 E2 D C'),pick('F G A H c H A G|G A H c d c H G'),'C E G2 F E D2'][n-1]
  if(n===1)opts.meter=3
 }else if(n<=20){
  const pair=(a,b)=>pick(a)+' '+pick(b)
  const patterns=[
   ['C D E D|E D C D|C E D C','E D E C|D E D C'],
   ['C2 D E|E D C2|D2 E2','C4|E2 D C|E D C2'],
   ['C E G F|G F E G|E G E F','G E C2|E F D C'],
   ['G A H c|E G H c|G H c2','H A G2|H G A G'],
   ['G d H G|G d c A|A d H A','G E C2|G F D2'],
   ['C D E G A G E2|E G A G F E D2','F A G E D2 C2|G E F D C4'],
   ['- E G2 G - F E|G2 -2 - G A G','F - D E C2 -2|E D - G C2 -2'],
   ['C E G A2 G|E G c H2 A','G E D C2 -|F2 D C2 -'],
   ['C.5 D.5 E G2 G A.5 G.5 E2|E F.5 G.5 A G H.5 c.5 H A2','G.5 F.5 E D E C4|F A G.5 F.5 E D2 C2'],
   ['C1.5 D.5 E G A3 G|G1.5 A.5 H c H3 A','G1.5 F.5 E D C4|F.5 E.5 D G2 E D C2'],
   ['E C E G A G2 E D|G C D E G A G E D','F G E D C3|E G A G C3'],
   ['C! E! G2 A3 -|E! F! G A G2 E -','F! A! G F E D C2|G! E! D E C4'],
   ['E I G I F D C2|I G I E F A G2','D E I G F E D2|A I G I F D C2'],
   ['G H d2 c H A I|D E I G A H c A','G A I D E I G2|H A G I D2 G2']
  ]
  text=pair(...patterns[n-7])
 }else if(n===21){
  const a=pick('C.5 D.5 E|E.5 F.5 G|G E')
  text=[a,'G2',a,'A2',pick('A G|F A'),'E.5 F.5 G D E C2'].join(' ')
 }else if(n===22){
  text=[pick('C E F G|E.5 F.5 G E D'),'A G E -',pick('F G A F|E G A G'),'E D C2',pick('G A.5 H.5 c H|E.5 F.5 G A H'),'A G E - F A G F E D C2'].join(' ')
 }else if(n===23){
  text=[pick('G1.5 A.5 H|D.5 E.5 I G|H.5 c.5 d H'),'A2 -',pick('G A H|G.5 A.5 H c'),'H2 -',pick('A I D|E I A|H A I'),'G3'].join(' ')
 }else{
  opts.key=Math.random()<.5
  const a=pick('C E G2|E.5 F.5 G E G|C1.5 D.5 E G|G E C E')
  const b=pick('A G E -|G2 E -|A.5 H.5 c G -')
  const c=pick('F A G E|A1.5 G.5 F E|E.5 F.5 G A F')
  const bridge=pick('D E G2|F E D2|E D C2')
  const answer=pick('A.5 H.5 c H -|G A H -|A2 G -')
  const end=pick('F G E D C4|G.5 F.5 E F D E D C2|F1.5 E.5 D G E D C2')
  text=[a,b,c,bridge,a,answer,end].join(' ')
  if(opts.key){
   const motif=pick('G A H d|D.5 E.5 I A G|G1.5 A.5 H d|H G A H')
   text=[motif,pick('c H A -|H2 G -|A.5 H.5 c A -'),pick('G.5 A.5 H A I|E I G H|A1.5 G.5 I D'),pick('E I G2|A H d2'),motif,pick('d c H -|c2 A -'),pick('H A G I E I G2|G A I D G4|H.5 A.5 G A I E I G2')].join(' ')
  }
 }
 return {notes:parse(text),opts}
}
let round=null
function newRound(){
 return {stage:0,order:shuffled([1,2,3]),marks:[],cursor:0,miss:false,solved:false,hint:false,feedback:'',sheet:mystery(num+1),reveal:false,bar:-1}
}
function startRound(fresh=false){
 stopPlayback()
 part=lessons[num][4].length
 round=(!fresh&&prefs.rounds[num])||newRound()
 prefs.steps[num]=part
 redraw(true)
}
function freeView(){
 return '<section class="page trial"><div class="line">'+label('Freies Üben · 8 Takte')+'<a class="round" href="#lektionen" aria-label="Zurück">'+ic('close')+'</a></div><h1>Vom Blatt spielen</h1><div class="panel">'+playTask()+'</div><a class="courseLink" href="#lektion/6">Notenlesen ab Lektion 7 lernen</a></section>'
}
function redraw(top=false){
 if(route==='blatt'){
  $('#main').innerHTML=freeView()
  if(top)window.scrollTo(0,0)
  return
 }
 prefs.rounds[num]=round
 save()
 $('#main').innerHTML=trialView()
 if(top)window.scrollTo(0,0)
}
function nextRound(){
 stopPlayback()
 if(route==='blatt'){renewSheet();return}
 round.marks.push(!round.miss)
 round.stage++;round.miss=false;round.hint=false;round.solved=false;round.feedback=''
 if(round.stage===3){
  prefs.best[num]=Math.max(prefs.best[num]||0,round.marks.filter(Boolean).length)
  delete prefs.rounds[num]
  complete()
 }else redraw(true)
}
function resultArea(){
 return '<div class="response '+(round.solved?'win':'retry')+'" aria-live="polite">'+(round.feedback||'')+'</div>'+
  (round.stage===1&&round.solved&&num>=3&&rhythmic.includes(num+1)?rhythmGame():'')+
  (round.solved?'<button class="primary advance" onclick="nextRound()">Nächste Runde</button>':'')
}
function answerQuiz(j){
 if(round.solved)return
 round.solved=j===1
 if(!round.solved)round.miss=true
 round.feedback=(round.solved?'Richtig! ':'Versuch es noch einmal. ')+tasks[num][4]
 redraw()
}
function quiz(){
 const t=tasks[num]
 return '<h2>'+t[0]+'</h2>'+(num>=6?staff(parse(t[5]),optionsFor(num+1)):'')+
  '<div class="answers">'+round.order.map(j=>'<button class="choice '+(round.solved&&j===1?'correct':'')+'" '+(round.solved?'disabled':'')+' onclick="answerQuiz('+j+')">'+t[j]+'</button>').join('')+'</div>'+resultArea()
}
function puzzleData(){
 const n=num+1,notes=parse(tasks[num][5]),time=rhythmic.includes(n)
 const token=([k,d])=>time? (k==='-'?'Pause ':'')+({.5:'½',1.5:'1½'}[d]||d):k==='-'?'–':name(k)
 const expected=notes.map(token)
 let choices
 if(time)choices=[...new Set([...expected,'1','2',...(n>=8?['4']:[])])].sort()
 else choices=[...'CDEFG'+(n>4?'AHcd':'')].map(name)
 if(!time){
  if(n>=19&&![21,22].includes(n))choices.splice(4,0,'F♯')
  choices=choices.filter(v=>expected.includes(v)||n<=4&&['C','D','E'].includes(v)||n===7&&['C','D','E'].includes(v))
  if(expected.includes('–'))choices.push('–')
 }
 return {notes,time,expected,choices}
}
function selectGrip(j){
 round.solved=j===1
 if(!round.solved)round.miss=true
 round.feedback=round.solved?'Genau. Nur die beiden kleinen Zusatzlöcher sind frei.':'Schau auf die rechte Seite. Alle vier großen Löcher müssen geschlossen sein.'
 redraw()
}
function inputPuzzle(j){
 if(round.solved)return
 const {notes,expected,choices}=puzzleData()
 const i=round.cursor,got=choices[j]
 stopPlayback()
 if(got===expected[i]){
  if(notes[i][0]!=='-')tone(notes[i][0],.25)
  round.cursor++
  round.solved=round.cursor===expected.length
  round.feedback=round.solved?'Gelöst! Spiele die Folge jetzt einmal selbst.':''
 }else{
  round.miss=true
  round.feedback='Stelle '+(i+1)+' stimmt noch nicht. '+(round.hint?'Gesucht ist '+expected[i]+'.':'Versuche es noch einmal oder nutze den Tipp.')
 }
 redraw()
}
function puzzle(){
 if(num===0)return '<h2>Welches Griffbild zeigt C?</h2><p>Grün bedeutet geschlossen. Vergleiche die großen Löcher.</p><div class="gripChoices">'+round.order.map((j,i)=>'<button class="choice '+(round.solved&&j===1?'correct':'')+'" '+(round.solved?'disabled':'')+' onclick="selectGrip('+j+')" aria-label="Bild '+(i+1)+', '+(j-1)+' große Löcher offen">'+diagram(['C','D','E'][j-1]).split('<div class="legend">')[0].replace('id="body"','id="body'+i+'"').replace('url(#body)','url(#body'+i+')')+'</button>').join('')+'</div>'+resultArea()
 const n=num+1,{notes,time,expected,choices}=puzzleData()
 const prompt=time?'Tippe die Dauer der Zeichen von links nach rechts in Schlägen ein.':n<7?'Höre die Folge und tippe sie aus dem Gedächtnis nach. Der erste Ton ist '+expected[0]+'.':'Tippe die Notennamen der Reihe nach an. Ein Strich steht für eine Pause.'
 return '<h2>'+(time?'Der Rhythmuscode':n<7?'Das Wald-Echo':'Die Notenspur')+'</h2><p>'+(time&&n<7?'Höre zuerst zu. Tippe für jeden Ton seine Länge in Schlägen an.':prompt)+'</p>'+
 (n>=7?staff(notes,{...optionsFor(n),active:round.cursor}):'')+
 '<div class="slots">'+expected.map((v,i)=>'<span class="'+(i===round.cursor?'target':'')+'">'+(i<round.cursor?v:'·')+'</span>').join('')+'</div>'+
 '<div class="pads">'+choices.map((v,i)=>'<button class="choice" '+(round.solved?'disabled':'')+' onclick="inputPuzzle('+i+')">'+v+'</button>').join('')+'</div>'+
 '<div class="aux"><button class="soft" onclick="trialSound(\'echo\')">'+ic('sound',17)+' Folge hören</button>'+(!round.solved?'<button class="clue" onclick="stopPlayback();round.hint=round.miss=true;round.feedback=\'Als Nächstes kommt \'+puzzleData().expected[round.cursor]+\'.\';redraw()">Tipp</button>':'')+'</div>'+soundStatus()+resultArea()
}
function soundStatus(){
 return '<div id="listenState" class="listenState" aria-live="polite"></div>'
}
function trialSound(mode){
 stopPlayback()
 if(quiet()){notice('Schalte den Ton oben am Lautsprechersymbol ein.');return}
 const tap=mode==='tap'
 const {notes,opts}=round.sheet
 const ref=$('#reference');if(ref)ref.innerHTML=''
 const clock=mode==='clock'||tap,echo=mode==='echo'
 let phrase=echo||tap?puzzleData().notes:notes,first=0
 const single=!echo&&!tap&&round.reveal&&round.bar>=0
 if(single){
  const bar=measures(notes,opts.meter,opts.pickup)[round.bar]
  first=bar[0].i;phrase=notes.slice(first,first+bar.length)
 }
 const pickup=single&&round.bar!==0?0:opts.pickup
 const count=echo?0:opts.meter-pickup
 const beat=echo ? .76 : tap ? 60/(num<7?60:num<14?70:78) : 60/prefs.pulse
 listen(phrase,beat,count,null,0,clock?opts.meter:0)
 const t=track
 if(!t)return
 if(tap)armTaps(t,phrase)
 const box=$(tap?'#beatCount':'#listenState')
 box.innerHTML='<span id="beatStatus"></span><button class="soft" onclick="stopPlayback()">Stopp</button>'
 const status=$('#beatStatus')
 let last=-2
 function sync(){
  if(track!==t)return
  const sec=player.currentTime
  const pulse=Math.floor(sec/beat+.00001)
  if(pulse!==last){
   status.textContent=echo?'Hör gut zu …':pulse<count?'Start in '+(count-pulse):'Schlag '+(pulse%opts.meter+1)
   last=pulse
  }
  if(!echo){
   let i=-1
   while(i+1<t.starts.length&&t.starts[i+1]<=sec)i++
   if(t.current!==i){
    t.current=i
    highlight(i<0?-1:first+i)
    if(tap)document.querySelectorAll('.tapRun span').forEach((el,j)=>el.classList.toggle('now',j===i))
   }
  }
  frame=requestAnimationFrame(sync)
 }
 sync()
}
function renewSheet(){
 stopPlayback()
 const old=JSON.stringify(round.sheet.notes)
 for(let i=0;i<8;i++){
  round.sheet=mystery(num+1)
  if(JSON.stringify(round.sheet.notes)!==old)break
 }
 round.reveal=false;round.bar=-1;round.feedback='';redraw(true)
}
function inspectNote(i){
 stopPlayback()
 const [k,d]=round.sheet.notes[i]
 if(k!=='-')tone(k,.75)
 highlight(i)
 $('#reference').innerHTML=k==='-'?'<b>Pause · '+lengthText(d)+'</b><p>Bleib im Puls und bereite den nächsten Griff vor.</p>':'<div class="grip"><div>'+diagram(k)+'</div><div class="explain"><div class="noteTitle">'+name(k)+'</div><p>'+tones[k][2]+'</p><small>'+lengthText(d)+'</small></div></div>'
}
function playTask(){
 const n=num+1,{notes,opts}=round.sheet,seen=round.reveal
 const bars=measures(notes,opts.meter,opts.pickup)
 const text=notes.map(([k,d])=>'<span><b>'+(k==='-'?'–':name(k))+'</b>'+lengthText(d)+'</span>').join('')
 const changeable=![1,2,6].includes(n)
 return '<h2>'+(n<7?'Jetzt bist du dran':n<12?'Spiele die Noten':'Dein unbekanntes Blatt')+'</h2>'+
 '<p>'+(!seen?(n<7?'Greife die Folge zuerst stumm. Spiele dann zum Puls.':'Lies zuerst in Ruhe. Spiele dann allein oder zum Puls. „Nur Puls“ zählt dich ein und hält dann den Takt.'):'Höre die Vorlage und vergleiche mit deinem Spiel.'+(n>=7?' Wähle bei Bedarf einen einzelnen Takt.':'') )+'</p>'+
 (n<7?'<div class="earlyNotes">'+text+'</div>':staff(notes,{...opts,labels:seen,tappable:seen?'reference':false}))+
 (seen&&n>=7?'<small class="sheetHelp">Tippe auf eine Note, um ihren Griff zu sehen und sie zu hören.</small><div class="reference" id="reference"></div>':'')+
 '<div class="aux">'+(seen&&n>=7?'<label>Abschnitt <select onchange="stopPlayback();round.bar=+value;save()"><option value="-1">Alles</option>'+bars.map((_,i)=>'<option value="'+i+'" '+(i===round.bar?'selected':'')+'>Takt '+(i+1)+'</option>').join('')+'</select></label>':'')+
 '<label>Tempo <select onchange="stopPlayback();prefs.pulse=+value;save()">'+[45,55,60,70,80,90,100].map(v=>'<option value="'+v+'" '+(v===prefs.pulse?'selected':'')+'>'+v+' BPM</option>').join('')+'</select></label>'+
 '<button class="soft" onclick="trialSound(\'clock\')">'+ic('clock',18)+' Nur Puls</button>'+
 (seen?'<button class="primary" onclick="trialSound(\'model\')">'+ic('play',16)+' Anhören</button>':'')+'</div>'+soundStatus()+
 '<div class="goal"><strong>Mein Ziel</strong><p>'+tasks[num][6]+'</p><small>Du beurteilst dein Spiel selbst. Die App nimmt keinen Ton auf.</small></div>'+
 (seen?'<div class="aux"><button class="soft" onclick="stopPlayback();round.reveal=false;round.bar=-1;redraw(true)">Noch mal spielen</button><button class="primary" onclick="nextRound()">'+(route==='blatt'?'Nächstes Blatt':'Ziel erreicht')+'</button></div>':'<button class="primary advance" onclick="stopPlayback();round.reveal=true;redraw(true)">Gespielt · vergleichen</button>')+
 (changeable&&!(seen&&route==='blatt')?'<button class="clue advance" onclick="renewSheet()">'+ic('reset',16)+' '+(n>6?'Neues Blatt':'Neue Folge')+'</button>':'')
}
function trialView(){
 return '<section class="page trial"><div class="line">'+label('Lektion '+(num+1)+' · Übungsrunde')+'<a class="round" href="#lektionen" aria-label="Zur Übersicht">'+ic('close')+'</a></div>'+
 '<h1>'+lessons[num][0]+'</h1><div class="trails">'+['Wissen',num===0?'Griffbild':rhythmic.includes(num+1)?'Rhythmus':num<6?'Gehör':'Noten','Spielen'].map((v,j)=>'<span class="'+(j===round.stage?'active':j<round.stage?'past':'')+'">'+(j<round.stage?(round.marks[j]?'★':'✓'):j+1)+' · '+v+'</span>').join('')+'</div>'+
 '<div class="panel">'+[quiz,puzzle,playTask][round.stage]()+'</div>'+
 '<div class="line foot"><button class="soft" onclick="changePart(lessons[num][4].length-1)">Zur Lektion</button><button class="clue" onclick="startRound(true)">Neu starten</button></div>'+
 '<small>Ein Stern für jede direkt gelöste Runde und für dein Spielziel. Du kannst jederzeit wiederholen.</small></section>'
}

// Bonus round. Compare taps to the actual WAV clock, so loading time is irrelevant.
function rhythmGame(){
 return '<section class="beatGame"><strong>Bonus · Triff den Takt</strong><p>Tippe nach dem Einzählen genau einmal pro Ton. Halte bei Pausen still. Bei einer langen Note tippst du nur am Anfang.</p><div id="beatPad"><button class="soft" onclick="trialSound(\'tap\')">Rhythmusspiel starten</button></div><div class="beatResult" role="status" id="beatResult"></div></section>'
}
function armTaps(t,phrase){
 const hits=phrase.flatMap(([k],i)=>k==='-'?[]:[t.starts[i]])
 t.game={hits,matched:new Set(),extras:0,window:Math.min(.22,t.tick*.23)}
 const pad=$('#beatPad')
 pad.innerHTML='<div id="beatCount" class="listenState"></div><div class="slots tapRun">'+puzzleData().expected.map(v=>'<span>'+v+'</span>').join('')+'</div><button class="primary tapTarget" onpointerdown="registerTap()" onclick="if(event.detail===0)registerTap()">Tippen</button>'
 $('#beatResult').textContent='Starte nach dem Einzählen.'
 const ended=player.onended
 player.onended=()=>{
  if(t===track){
   const {matched,hits,extras}=t.game
   const score=matched.size
   $('#beatResult').textContent=score+' von '+hits.length+' Einsätzen getroffen. '+(extras?'Zusätzliche Anschläge · '+extras+'. Achte auf die Notenlängen.':score===hits.length?'Perfekt im Puls!':'Hör dir die Folge noch einmal an und versuche es erneut.')
  }
  ended()
 }
 pad.scrollIntoView?.({block:'center'})
}
function registerTap(){
 if(!track?.game||player.paused)return
 const {hits,matched,window:limit}=track.game
 const t=player.currentTime
 const box=$('#beatResult')
 if(t<hits[0]-limit){box.textContent='Gleich geht es los …';return}
 const j=hits.findIndex(at=>Math.abs(t-at)<=limit)
 if(j>=0&&!matched.has(j)){
  matched.add(j)
  box.textContent='Treffer! '+matched.size+' von '+hits.length
 }else{
  track.game.extras++
  box.textContent='Knapp daneben. Bleib im Puls.'
 }
}
function disarmTaps(){
 const pad=$('#beatPad')
 if(!pad)return
 pad.innerHTML='<button class="soft" onclick="trialSound(\'tap\')">Noch einmal spielen</button>'
 highlight(-1)
}
