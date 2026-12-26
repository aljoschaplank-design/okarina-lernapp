const $ = s=>document.querySelector(s)
const icons={
home:'<rect x="3" y="3" width="7" height="7" rx="1.7"/><rect x="14" y="3" width="7" height="7" rx="1.7"/><rect x="3" y="14" width="7" height="7" rx="1.7"/><rect x="14" y="14" width="7" height="7" rx="1.7"/>',
book:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>',
music:'<path d="M9 17V6L21 3V15"/><ellipse cx="5.6" cy="18" rx="3.4" ry="2.7"/><ellipse cx="17.6" cy="15.7" rx="3.4" ry="2.7"/>',
hand:'<path d="M7.5 13.5v-8a1.6 1.6 0 0 1 3.2 0V11 3.7a1.6 1.6 0 1 1 3.2 0V11 5a1.6 1.6 0 1 1 3.2 0v7-4a1.6 1.6 0 1 1 3.2 0v7a7 7 0 0 1-7 7q-4 0-6-3L3 13q-1-2.8 1.8-2.6z"/>',
sound:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
mute:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5zM16 9l6 6m0-6-6 6"/>',
settings:'<path d="M10 2h4l.7 2.4 2 .9 2.3-1.1 2.7 2.9-1.2 2.1.9 2 1.6.6v3.1l-2.3.8-.9 1.7.7 2-2.6 2.2-2-1-2 .6-.5 1.8h-3.2l-.9-2.1-1.8-.7-1.9.9-2.5-2.7.8-2-.7-1.8-2.1-.7v-3.6l2.2-.8.8-1.9-.9-2 2.8-2.4 2 .9 1.4-.7z" transform="translate(0 .3) scale(1 .94)"/><circle cx="12" cy="12" r="3.3"/>',
play:'<path fill="currentColor" d="M6.5 4.8q0-2 1.8-1L20 11q1.6 1 0 2L8.3 20.2q-1.8 1-1.8-1Z"/>',
pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
clock:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6v6l4 2"/>',
chev:'<path d="m9 6 6 6-6 6"/>',check:'<path d="M4 13l5 5L20 6"/>',close:'<path d="M6 6l12 12M6 18 18 6"/>',
loop:'<path d="M3 11V8q0-3 3-3h14m-3-3 3 3-3 3M21 13v3q0 3-3 3H4m3-3-3 3 3 3"/>',
crest:'<path fill="#c59634" stroke="none" d="M12 2 6.4 11.6h11.2ZM6 12 0.4 21.6h11.2ZM18 12l-5.6 9.6h11.2Z"/>',
path:'<path d="M9 18H6a4 4 0 0 1 0-8h11a3 3 0 1 0 0-6h-3"/><circle cx="6" cy="4" r="2"/><path d="M21 16q0 3-4 6-4-3-4-6a4 4 0 1 1 8 0Z"/><circle cx="17" cy="16" r=".65"/>',
reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>'
}
const ic=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`
const lessons=[
['Dein erster Ton','Haltung & erster Ton',4,'Lerne deine Okarina kennen und spiele Schritt für Schritt deinen ersten Ton.',[
['So hältst du deine Okarina','Setz dich aufrecht hin und lass die Schultern locker. Das Mundstück zeigt zu dir, die schmale Spitze nach rechts. Lege links und rechts je vier Finger auf die großen Löcher. Beide Daumen schließen die beiden Löcher unten.','C'],
['Greife das C','Schließe alle zehn Hauptlöcher mit den weichen Fingerkuppen. Lass die beiden kleinen Zusatzlöcher offen. Grün bedeutet geschlossen. Die zwei Kreise unter der Okarina stehen für deine Daumen.','C'],
['Lass dein C klingen','Umschließe die Spitze des Mundstücks locker mit den Lippen. Atme ein und blase sanft, als würdest du ohne Stimme „du“ sagen. Höre dir das C an und spiele es dreimal nach. Pfeift es? Prüfe die Finger und blase etwas sanfter.','C2 C2 C2']]],
['Atem & Klang','Luftstrom & Tonansatz',5,'Übe einen ruhigen Luftstrom und gib jedem Ton einen klaren Anfang.',[
['Halt den Luftstrom gleichmäßig','Greife C. Atme ruhig ein und halte den Ton vier langsame Schläge lang. Lass die Wangen locker. Schwankt der Ton, versuche, die Luft gleichmäßiger abzugeben.','C4 C4'],
['Trenne die Töne','Sag leise „du, du, du“ ohne Stimme. Stoppe den Luftstrom kurz mit der Zunge hinter den oberen Zähnen. Die Finger bleiben auf dem C. Spiele zweimal kurz und einmal lang.','C C C3']]],
['Die ersten drei Töne','C, D und E',6,'Wechsle mit nur zwei Fingern zwischen C, D und E.',[
['Vom C zum D','Greife C und hebe nur den rechten kleinen Finger ein wenig an. Das ist D. Lege ihn wieder auf, um zum C zurückzukehren. Probiere den Wechsel zuerst ohne Luft.','C2 D2 C2'],
['Und weiter zum E','Hebe vom D aus auch den rechten Ringfinger. Jetzt hörst du E. Beide Daumen bleiben unten. Gehe langsam zurück und schließe erst das Loch des Ringfingers, dann das des kleinen Fingers.','D2 E2 D2 C2'],
['Spiele auf und ab','Starte bei C und spiele bis E und wieder zurück. Hebe die Finger nur knapp über die Löcher. Lass jeden Ton gleichmäßig klingen und höre, wie die Töne höher und wieder tiefer werden.','C D E D C2']]],
['Ein Gefühl für Rhythmus','Kurze & lange Töne',5,'Spiele kurze und lange Töne in einem gleichmäßigen Takt.',[
['Finde den Puls','Höre die Folge an. Tippe mit dem Fuß gleichmäßig mit und zähle „eins, zwei, drei, vier“. Jeder Ton dauert genau einen Schlag. Dann spielst du mit.','C D E D'],
['Zähle weiter','Spiele C und D je einen Schlag. Halte E über die Schläge drei und vier. Spiele dann D und E kurz und lande auf einem langen C. Die Striche unter den Buchstaben zeigen die Tonlänge.','C D E2 D E C2']]],
['Die Tonleiter entdecken','Von F bis zum hohen D',8,'Lerne die Griffe für deine ersten Melodien.',[
['F und G','Beim E sind rechts noch Zeige- und Mittelfinger auf den Löchern. Hebe den Mittelfinger für F und dann den Zeigefinger für G. Stütze das Instrument mit dem rechten kleinen Finger neben seinem Loch.','E2 F2 G2 F2 E2'],
['A und H','Lass beim G die rechte Hand offen und beide Daumen geschlossen. Hebe links den Ringfinger für A und zusätzlich den Mittelfinger für H. Der linke kleine Finger bleibt liegen. International heißt H auch B.','G2 A2 H2 A2 G2'],
['Das hohe C und D','Hebe vom H aus den linken Zeigefinger für das hohe C. Stütze das Instrument mit ihm neben dem Loch, dann löse für das hohe D den linken Daumen. Blase bei höheren Tönen etwas kräftiger. Der kleine Strich markiert die hohe Lage.','H2 c2 d2 c2 H2'],
['Eine ganze Tonleiter','Spiele von C bis zum hohen C. Gehe jeden Griff in Ruhe durch. Mache eine Pause zum Atmen und probiere es in umgekehrter Reihenfolge.','C D E F G A H c2']]],
['Deine erste Melodie','Sprünge und Tonfolgen',6,'Verbinde vertraute Griffe zu einer kleinen eigenen Übung.',[
['Vom G zum E','Beginne auf G. Schließe für E den rechten Zeige- und Mittelfinger gleichzeitig. Übe langsam und vermeide Zwischentöne.','G2 E2 G2 E2'],
['Kleine Waldmelodie','Spiele C, E und G in gleichmäßigem Takt. Halte den letzten Ton über zwei Schläge.','C E G2 F E D2 G E D C C4']]]
]
lessons.push(...course)
// Quarter-note units, upper octave in lower case. Optional ! marks a short articulation.
// L = low H, K = Cis, I = Fis, J = Gis, Z = upper Cis. A dash is a measured rest.
const parse=s=>s.trim().split(/\s+/).map(t=>[t[0],Number(t.slice(1).replace('!','')||1),t.endsWith('!')])
const beats=a=>a.reduce((sum,[,d])=>sum+d,0)
const clockText=s=>Math.floor((s+1e-6)/60)+':'+String(Math.floor(s+1e-6)%60).padStart(2,'0')

// A single clock for audio, section boundaries, seeking and fingering changes.
// Cadences slow note by note. A speed change scales the complete performance.
function score(title,difficulty,bpm,meter,about,sections){
 const music=[],bars=[],onsets=[0]
 let pos=0,seconds=0
 for(const [label,text,tip,pace=[]] of sections){
  const notes=parse(text),start=pos,length=beats(notes),time=seconds
  const index=music.length
  if(length%meter!==0)throw new Error(label+' liegt nicht im Takt')
  for(const note of notes){
   const d=note[1],local=pos-start
   let tempo=bpm;for(const [at,value] of pace)if(local>=at)tempo=value
   // Keep the written value separate from the performed duration.
   note.push(d*bpm/tempo)
   music.push(note)
   seconds+=60*d/tempo;pos+=d
   onsets.push(seconds)
  }
  bars.push({label,tip,notes,start,length,index,time,seconds:seconds-time,
   onsets:onsets.slice(index).map(t=>t-time)})
 }
 return {title,difficulty,bpm,meter,about,bars,music,seconds,onsets}
}
const songs=[
 score('Waldspaziergang','Leicht',70,4,'Eine eigenständige Übung in C-Dur mit Vierteln und Halben.',[
  ['Anfang','C E D2 E G F2 C E G E D2 C2','Zähle vier Schläge pro Takt und halte die Halben aus.'],
  ['Antwort','F E D2 G F E2 D F E D C4','Lande ruhig auf C.'],
 ]),
 score('Abend am See','Mittel',78,3,'Eine eigene Übung im Dreivierteltakt.',[
  ['Erste Zeile','E G A G2 E F A G D2 -','Betone jede Eins leicht.'],
  ['Zweite Zeile','G H c A2 G F.5 E.5 D G E2 C','Teile einen Schlag für die zwei Achtel.'],
 ]),
 score('Bergpfad','Anspruchsvoll',84,4,'Eine eigene Übung in G-Dur mit Fis, Achteln und Pausen.',[
  ['Aufstieg','D E I G H2 A G I.5 G.5 A H2 d c H2','Achte auf Fis und halte die Achtel gleichmäßig.'],
  ['Abstieg','c H A - G1.5 I.5 E D A.5 G.5 I G D E2 G2','Zähle auch während der Pause.'],
 ])
]
const tones={
C:[0,0,'Schließe alle acht großen Löcher oben und beide Daumenlöcher.'],
D:[2,1,'Hebe nur den rechten kleinen Finger. Beide Daumen bleiben auf den Löchern.'],
E:[4,2,'Hebe rechts den kleinen Finger und den Ringfinger.'],
F:[5,3,'Rechts bleibt oben nur der Zeigefinger liegen. Links bleibt alles geschlossen.'],
G:[7,4,'Öffne rechts alle vier Löcher. Links und mit beiden Daumen hältst du die Löcher zu.'],
A:[9,5,'Öffne rechts alle vier Löcher und links das Loch des Ringfingers. Beide Daumen bleiben liegen.'],
H:[11,6,'Schließe links nur mit dem kleinen Finger und dem Zeigefinger. Beide Daumen bleiben liegen.'],
c:[12,7,'Schließe nur mit dem linken kleinen Finger und beiden Daumen.'],
d:[14,8,'Schließe nur mit dem linken kleinen Finger und dem rechten Daumen. Stütze die Okarina neben den Löchern.'],
e:[16,9,'Nur der linke kleine Finger schließt sein Loch. Rolle den rechten Daumen an den Lochrand, um die Okarina zu stützen.'],
f:[17,10,'Alle Löcher sind offen. Stütze die Okarina mit linkem Zeigefinger, rechtem kleinen Finger und rechter Daumenkante neben den Löchern.']
}
// Closed-hole indices follow the drawing, with the two thumbs at 8 and 9.
Object.assign(tones,{
 L:[-1,0,'Greife C. Schiebe den rechten Mittelfinger so vor, dass er auch das kleine Zusatzloch schließt. Blase sanft.'],
 K:[1,1,'Greife D. Decke mit dem rechten Mittelfinger zusätzlich das kleine Loch darüber ab.'],
 I:[6,4,'Links und mit beiden Daumen alles schließen. Rechts liegt oben nur der Mittelfinger auf.'],
 J:[8,5,'Greife A. Schließe zusätzlich das Loch des rechten Ringfingers. Beide Daumen bleiben unten.'],
 Z:[13,8,'Greife das hohe D und schließe zusätzlich mit dem rechten Ringfinger. Der linke Daumen bleibt frei.']
})
const covered={L:[0,1,2,3,4,5,6,7,8,9,11],K:[0,1,2,3,4,5,6,8,9,11],I:[0,1,2,3,5,8,9],J:[0,2,3,6,8,9],Z:[0,6,9]}
const spelling={L:'H₄',K:'C♯',I:'F♯',J:'G♯',Z:'C♯′','-':'Pause'}
const name=k=>spelling[k]||(k===k.toLowerCase()?k.toUpperCase()+'′':k)
let prefs={ownSongs:[],rounds:{},best:{},pulse:60,done:[],songs:[],steps:{},songSpeed:100,accompany:true,volume:55,speed:80,count:true,mute:false}
try { Object.assign(prefs,JSON.parse(localStorage.getItem(storageKey))) } catch {}
loadOwnSongs()
function save(){try{localStorage.setItem(storageKey,JSON.stringify(prefs))}catch{notice('Fortschritt nur in dieser Sitzung verfügbar.')}}
let toast
function notice(msg){clearTimeout(toast);$('#alert').innerText=msg;toast=setTimeout(()=>$('#alert').innerText='',2700)}
let running=false,preview=-1,idx=0,part=-1,loop=false,seq=[],route,num,paused=false
const player=document.querySelector('#player')
let track=null,frame=0,watchdog=0,resumeTime=null
// Render one mono PCM file per request. No separate play() after the count-in.
// Short wavetable voices keep the time to first play low on mobile, even at 40 %.
const palettes={}
function table(type){
 if(palettes[type])return palettes[type]
 const partials={
  flute:[1,.06,.025,.008],bass:[1,.34,.15,.05],choir:[1,.45,.28,.1,.19,.12,.02,.08],
  reed:[1,.3,.22,.11,.08,.04,.05]
 }[type],wave=new Float32Array(4096)
 for(let i=0;i<4096;i++){
  const phase=i*Math.PI/2048
  let value=0
  for(let n=0;n<partials.length;n++)value+=partials[n]*Math.sin((n+1)*phase+.31*n)
  wave[i]=value
 }
 return palettes[type]=wave
}
function arrange(pcm,rate,lead,beat,level,notes,starts,songId,offset,backing){
 const hz=midi=>440*2**((midi-69)/12)
 function voice(type,midi,at,seconds,gain){
  const first=Math.round(at*rate),length=Math.min(pcm.length-first,Math.round(seconds*rate))
  const wave=table(type),step=hz(midi)*4096/rate,vol=gain*level
  const pluck=type==='bass',pad=type==='choir'
  const attack=Math.max(1,Math.min(length*.24,rate*(pluck ? .003:pad ? .17:.018)))
  const release=Math.max(1,Math.min(length*.25,rate*(pad ? .32:.044)))
  const decay=pluck?Math.exp(-3.2/rate):1
  const vibrato=type==='flute' ? .0024:pad ? .0018:.001
  let phase=0,amp=vol,delta=step
  for(let i=0;i<length;i++){
   if(!pluck&&(i&127)===0)delta=step*(1+vibrato*Math.min(1,i/(rate*.38))*Math.sin(31*i/rate))
   const rise=i/attack,fall=(length-i)/release
   const v=wave[(phase|0)&4095]*amp*(rise<1?rise:fall<1?fall:1)
   pcm[first+i]+=v;phase+=delta;amp*=decay
  }
 }
 for(let i=0;i<notes.length;i++){
  const [key,d,short,performed=d]=notes[i],seconds=beat*performed
  if(key!=='-'){
   const midi=72+tones[key][0],at=starts[i]
   const sustain=short?seconds*.68:seconds-Math.min(.019,seconds*.12)
   voice('flute',midi,at,sustain,.93)
  }
 }
 if(backing&&songId!==null){
  const meter=songs[songId].meter
  for(let b=0;b<beats(notes);b++){
   const first=Math.round((lead+b*beat)*rate),step=((b+offset)%meter===0?1220:760)*2*Math.PI/rate
   for(let j=0;j<rate*.07&&first+j<pcm.length;j++)pcm[first+j]+=Math.sin(j*step)*Math.exp(-60*j/rate)*level*.12
  }
 }
}
function recording(notes,beat,count=0,songId=null,offset=0,pulse=0){
 const tick=beat
 const rate=24000,lead=count*tick,starts=[]
 let duration=lead
 for(const [,d,,performed=d] of notes){starts.push(duration);duration+=performed*beat}
 const total=Math.round(duration*rate),buffer=new ArrayBuffer(44+total*2)
 const header=new DataView(buffer),pcm=new Int16Array(buffer,44)
 function tag(offset,text){for(let i=0;i<text.length;i++)header.setUint8(offset+i,text.charCodeAt(i))}
 function word(offset,value){header.setUint16(offset,value,true)}
 function size(offset,value){header.setUint32(offset,value,true)}
 tag(0,'RIFF');size(4,36+total*2);tag(8,'WAVE');tag(12,'fmt ');size(16,16)
 word(20,1);word(22,1);size(24,rate);size(28,rate*2);word(32,2);word(34,16)
 tag(36,'data');size(40,total*2)
 // iOS controls the system volume. Apply the app's gain to the samples.
 const level=15700*(prefs.volume||55)/100
 for(let c=0;c<count;c++){
  const first=Math.round(c*tick*rate),step=(c===count-1?1250:830)*2*Math.PI/rate
  for(let i=0;i<rate*.12;i++)pcm[first+i]=Math.round(Math.sin(i*step)*Math.exp(-45*i/rate)*.68*level)
 }
 if(pulse){
  // Use the same audio clock for count-in, downbeats and the moving marker.
  for(let j=count;j<count+beats(notes);j++){
   const first=Math.round(j*tick*rate),step=(j%pulse===0?1220:760)*2*Math.PI/rate
   for(let i=0;i<rate*.09&&i+first<total;i++)pcm[first+i]=Math.round(Math.sin(i*step)*Math.exp(-55*i/rate)*.55*level)
  }
  return {file:new Blob([buffer],{type:'audio/wav'}),starts,lead,tick}
 }
 const mix=new Float32Array(total)
 arrange(mix,rate,lead,beat,level,notes,starts,songId,offset,prefs.accompany)
 let peak=0
 for(let i=Math.round(lead*rate);i<total;i++)if(Math.abs(mix[i])>peak)peak=Math.abs(mix[i])
 const scale=peak>30200?30200/peak:1
 for(let i=Math.round(lead*rate);i<total;i++)pcm[i]=Math.round(mix[i]*scale)
 return {file:new Blob([buffer],{type:'audio/wav'}),starts,lead,tick}
}
function quiet(){return prefs.mute||!prefs.volume}
function release(){
 if(track?.game)disarmTaps()
 const status=$('#listenState')
 if(status){status.innerHTML='';if(!round||round.stage!==1)highlight(-1)}
 const old=track;track=null
 cancelAnimationFrame(frame);clearTimeout(watchdog)
 player.onended=player.onpause=player.onerror=player.onplaying=null
 player.pause()
 if(old){player.removeAttribute('src');player.load();URL.revokeObjectURL(old.url)}
}
function stopPlayback(){
 release();running=false;preview=-1;paused=false;resumeTime=null
 document.querySelectorAll('.preview').forEach(el=>{el.innerHTML=ic('play',18);el.setAttribute('aria-label',el.title)})
 updatePlay()
}
function soundMessage(message){
 const info=$('#soundInfo')
 if(info&&$('dialog').open)info.textContent=message
 else notice(message)
}
function failPlayback(err){
 stopPlayback()
 soundMessage(err?.name==='NotAllowedError'?'Wiedergabe blockiert. Öffne die App direkt in Safari und tippe erneut auf Play.':'Audio konnte nicht starten. Lade die Seite neu und versuche den Tontest in den Einstellungen.')
}
function follow(t){
 if(t!==track||!running)return
 const now=player.currentTime
 const left=Math.max(0,Math.ceil((t.lead-now)/t.tick))
 if(left!==t.left){t.left=left;updatePlay()}
 if(!left){
  let j=0
  while(j+1<t.starts.length&&t.starts[j+1]<=now)j++
  if(j!==idx)show(j)
  if(route==='lied')playbackPosition((now-t.lead)*t.speed)
 }
 frame=requestAnimationFrame(()=>follow(t))
}
function begin(t){
 try{
  clearTimeout(watchdog)
  watchdog=setTimeout(()=>{if(track===t&&player.currentTime===0)failPlayback()},5000)
  const promise=player.play()
  if(promise)promise.catch(err=>{if(track===t)failPlayback(err)})
 }catch(err){if(track===t)failPlayback(err)}
}
function listen(notes,beat,count=0,songId=null,offset=0,pulse=0){
 release()
 try{
  if(quiet())soundMessage('Der App-Ton ist aus. Schalte ihn über das Lautsprechersymbol ein.')
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  const {file,starts,lead,tick}=recording(notes,beat,count,songId,offset,pulse)
  const t=track={url:URL.createObjectURL(file),starts,lead,tick,left:count,speed:songId===null?1:beat>0?60/(songs[songId].bpm*beat):1}
  player.muted=quiet()
  player.src=t.url
  player.onerror=()=>{if(track===t&&player.error)failPlayback(player.error)}
  player.onplaying=()=>{
   if(track!==t)return
   clearTimeout(watchdog);cancelAnimationFrame(frame)
   if(running)follow(t)
  }
  player.onpause=()=>{
   if(track!==t||!player.paused||player.ended||player.error||player.currentTime===0)return
   if(running)pausePractice();else stopPlayback()
  }
  player.onended=()=>{
   if(track!==t)return
   if(running&&loop){
    player.currentTime=t.lead;show(0);begin(t)
   }else{
    if(running&&idx!==seq.length-1)show(seq.length-1)
    if(running&&route==='lied')playbackPosition(activeScore().seconds)
    const keepPlace=paused&&route==='lied'
    stopPlayback()
    if(keepPlace){paused=true;updatePlay()}
   }
  }
  updatePlay()
  begin(t)
 }catch(err){failPlayback(err)}
}
function tone(k,secs=.95){listen([[k,1]],secs)}
function sample(i){
 let active=preview===i;stopPlayback();if(active)return
 preview=i
 let b=$('#p'+i);b.innerHTML=ic('pause',18);b.setAttribute('aria-label','Wiedergabe stoppen')
 listen(songs[i].music,60/songs[i].bpm,0,i)
}

const nav=[['start','home','Übersicht'],['lektionen','book','Lektionen'],['lieder','music','Lieder'],['griffe','hand','Grifftabelle']]
const clock=t=>`<span class="time">${ic('clock',17)}${t} Min.</span>`
const done=i=>prefs.done.includes(i)
const current=()=>lessons.findIndex((l,i)=>!done(i))
const label=s=>`<div class="label">${ic('crest',21)}${s}</div>`
function tools(){
 let muted=prefs.mute||!prefs.volume
 $('.tools').innerHTML=`<button class="round" onclick="toggleSound()" aria-label="Ton ${muted?'einschalten':'ausschalten'}" title="Ton ${muted?'einschalten':'ausschalten'}">${ic(muted?'mute':'sound',22)}</button><button class="round" onclick="settings()" aria-label="Einstellungen" title="Einstellungen">${ic('settings',22)}</button>`
}
function toggleSound(){
 prefs.mute=!quiet();if(!prefs.volume)prefs.volume=55
 save();tools();player.muted=quiet()
 if(!quiet()&&!running&&preview<0)tone('C',.65)
}
function testSound(){
 if(quiet()){prefs.mute=false;if(!prefs.volume)prefs.volume=55;save();tools()}
 $('#volume').value=prefs.volume;$('#vol').textContent=prefs.volume+' %'
 $('#soundInfo').textContent='Du solltest drei aufsteigende Töne hören. Falls es still bleibt, erhöhe während des Tests die Medienlautstärke und prüfe die Bluetooth-Ausgabe.'
 listen([['C',1],['E',1],['G',1.5]],.7)
}
function settings(){
 const modal=$('dialog')
 modal.innerHTML=`<div class="line"><h2 id="dialogTitle">Einstellungen</h2><button class="round" onclick="this.closest('dialog').close()" aria-label="Schließen">${ic('close')}</button></div>
 <div class="instrument"><img src="lesson0.webp" alt=""><div><strong>Night by Noble</strong><br>Alt-C · 12 Löcher</div></div>
 <label class="line">Lautstärke <output id="vol">${prefs.mute?0:prefs.volume} %</output></label>
 <input id="volume" aria-label="Lautstärke" type="range" min="0" max="100" step="5" value="${prefs.mute?0:prefs.volume}" oninput="prefs.mute=false;prefs.volume=+value;$('#vol').textContent=value+' %';save();tools();player.muted=quiet()" onchange="if(!quiet())tone('G',.45)">
 <button class="soft" onclick="testSound()">${ic('sound',18)}Ton testen</button>
 <p id="soundInfo" role="status">Mit dem Tontest hörst du drei Töne. Er schaltet den App-Ton ein.</p>
 <label class="line">Vor dem Mitspielen einzählen <input type="checkbox" ${prefs.count?'checked':''} onchange="prefs.count=checked;save()"></label>
 <p>Deine Fortschritte bleiben in diesem Browser gespeichert.</p><button class="textbtn" onclick="resetAsk()">Fortschritt zurücksetzen</button>
 <div class="backupRow"><button class="soft" onclick="exportProgress()">Fortschritt sichern</button><button class="soft" onclick="importProgress()">Sicherung laden</button></div>
 <details><summary>Über die Übungen</summary><p>Die Griffbilder zeigen asiatische Standardgriffe. Vergleiche bei Halbtönen die Grifftabelle deiner Okarina. Die Hörbeispiele sind Referenztöne. Du vergleichst deinen Klang selbst. Die App macht keine Aufnahmen.</p><p>Die enthaltenen Übungsmelodien wurden für diesen Lernpfad erstellt. Eigene oder autorisierte Noten lassen sich lokal hinzufügen. Unabhängiges Lernprojekt.</p>
 <a href="Noten-Lizenz.txt" target="_blank" rel="noopener">Notenzeichen · Noto Music (SIL OFL)</a>
 <a href="https://pureocarinas.com/learning-ocarina-fingerings" target="_blank" rel="noopener">Griffe bei Pure Ocarinas</a></details>`
 stopPlayback();if(!modal.open)modal.showModal()
}
function resetAsk(){
 $('dialog').innerHTML=`<h2 id="dialogTitle">Fortschritt löschen?</h2><p>Alle abgeschlossenen Lektionen, Sterne, Übungsschritte und geübten Lieder werden zurückgesetzt.</p><div class="line"><button class="soft" onclick="settings()">Abbrechen</button><button class="primary" onclick="resetAll()">Zurücksetzen</button></div>`
}
function resetAll(){prefs.rounds={};prefs.best={};prefs.done=[];prefs.songs=[];prefs.steps={};save();$('dialog').close();location.hash='start';render()}
function hero(){
 let i=current(),l=lessons[i],all=i<0
 return `<section class="hero"><div>${label(all?lessons.length+' von '+lessons.length+' Lektionen':'Lektion '+(i+1)+' von '+lessons.length)}
 <h1>${all?'Alle Kapitel geschafft!':l[0]}</h1>
 <p>${all?'Spiele ein frisches Notenblatt oder kehre zu deinen Lieblingsliedern zurück.':l[3]}</p>
 <div class="actions"><a class="primary" href="#${all?'lieder':'lektion/'+i}">${ic('play',17)}${all?'Lied wählen':prefs.steps[i]?'Weiterlernen':'Lektion starten'}</a>${all?'':clock(l[2])}</div></div></section>`
}
function badge(i){
 if(i<6)return '<img src="lesson'+i+'.webp" alt="">'
 const stamps=['C','𝅗𝅥','G','C′','D′','♬','𝄽','3/4','♫','♩·','↗','·','♯','G','2/4','𝄽','♯','♬']
 const art=i===7?'<path d="M37 39V13" stroke="currentColor" stroke-width="2"/><ellipse cx="31" cy="40" rx="7" ry="4" fill="none" stroke="currentColor" stroke-width="3" transform="rotate(-23 31 40)"/>':i===12||i===21?symbol('q',24,53,.044):i===17?'<circle cx="33" cy="15" r="2"/><ellipse cx="30" cy="39" rx="7" ry="5" transform="rotate(-18 30 39)"/><path d="M36 39V20" stroke="currentColor" stroke-width="2"/>':'<text x="32" y="41" text-anchor="middle" font-family="Lora,serif" font-size="25" font-weight="bold">'+stamps[i-6]+'</text>'
 return '<span class="stamp chapter'+Math.floor(i/6)+'"><svg aria-hidden="true" viewBox="0 0 64 64" fill="currentColor"><circle cx="32" cy="32" r="27" stroke="currentColor" stroke-width=".8" opacity=".39" fill="none"/><path d="M8 16l2 4 4 2-4 2-2 4-2-4-4-2 4-2zm46 23 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#c59634"/>'+art+'</svg></span>'
}
function lessonList(compact=false){
 const chapter=Math.floor((current()<0?lessons.length-1:current())/6)
 return chapters.map((title,c)=>{
  if(compact&&chapter!==c)return ''
  let rows=''
  for(let i=c*6;i<c*6+6;i++){
   const [heading,sub,t]=lessons[i],stars=prefs.best[i]||0
   rows+='<a class="lesson '+(current()===i?'current ':'')+(done(i)?'done':'')+'" href="#lektion/'+i+'"><span class="num">'+(done(i)?ic('check',18):i+1)+'</span>'+badge(i)+'<span class="desc"><strong>'+heading+'</strong><span>'+(done(i)?'Abgeschlossen '+(stars?'<b class="stars" aria-label="'+stars+' Sterne">'+'★'.repeat(stars)+'</b>':''):prefs.steps[i]===lessons[i][4].length?'Übungsrunde fortsetzen':sub)+'</span></span>'+clock(t)+ic('chev',19)+'</a>'
  }
  const head='<span>Kapitel '+(c+1)+' · '+title+'</span>'
  return compact?'<div class="chapterName">'+head+'</div><div class="lessonlist">'+rows+'</div><a class="courseLink" href="#lektionen">Alle '+lessons.length+' Lektionen ansehen</a>':'<details class="chapter" '+(chapter===c?'open':'')+'><summary>'+head+'<small>'+lessons.slice(6*c,6*c+6).filter((_,j)=>done(j+6*c)).length+' / 6</small></summary><div class="lessonlist">'+rows+'</div></details>'
 }).join('')
}
function sheetLink(){
 return '<a class="instrument link" href="#blatt">'+badge(23)+'<div><strong>Unbekanntes Notenblatt</strong><br>Acht Takte zum Blattspielen</div>'+ic('music',24)+'</a>'
}
function songCards(){
 return `<div class="songlist">${songs.map(({title,difficulty:diff,seconds,bars},i)=>`<div class="song s${i%3}"><a href="#lied/${i}"><strong>${title}</strong><span class="meta"><span class="bars level${i}"><b></b><b></b><b></b></span>${diff}<span class="dot">·</span>${clockText(seconds)} · ${bars.length} Teile${prefs.songs.includes(i)?' · Geübt':''}</span></a><button id="p${i}" class="preview" title="${title} anhören" aria-label="${title} anhören" onclick="sample(${i})">${ic('play',18)}</button></div>`).join('')}</div>`
}
function progress(){
 return `<span class="progress"><span class="ring" style="--pct:${prefs.done.length/lessons.length*100}%"></span>${prefs.done.length} von ${lessons.length}</span>`
}
function home(){
 return hero()+`<div class="columns"><section><div class="line section"><h2>${ic('path',26)}Dein Lernpfad</h2>${progress()}</div>${lessonList(true)}</section>
 <section><div class="line section"><h2>${ic('music',26)}Übungslieder</h2><a class="all" href="#lieder">Alle ansehen</a></div>${songCards()}${songAddButton()}
 <a class="instrument link" href="#griffe"><img src="lesson0.webp" alt=""><div><strong>Night by Noble AC</strong><br>12 Löcher · Grifftabelle öffnen</div>${ic('hand',25)}</a>${sheetLink()}</section></div>`
}
function library(isSong){
 return `<div class="page catalog">${label(isSong?'Deine Musik':'Dein Lernpfad')}
 <div class="line"><h1>${isSong?'Übungslieder':'Lektionen'}</h1>${isSong?'':progress()}</div>
 <p>${isSong?'Play spielt das ganze Lied. Tippe auf den Titel, um die Griffe zu sehen, langsamer mitzuspielen oder einzelne Abschnitte zu üben.':'Öffne ein Kapitel und wähle eine Lektion. Jede endet mit drei Übungen. Gehe weiter, sobald du das Spielziel zweimal in Ruhe erreicht hast.'}</p>
 ${isSong?songCards()+songAddButton():lessonList()+sheetLink()}</div>`
}
function diagram(k){
 const order=[9,4,5,6,3,2,1,0,7,8]
 const points=[[47,103],[95,83],[145,64],[194,47],[238,107],[285,74],[335,59],[384,53],[88,217],[330,217],[115,121],[268,43]]
 return `<svg role="img" aria-label="Griff für ${name(k)}. ${tones[k][2]}" class="diagram" viewBox="0 0 450 246">
 <defs><linearGradient id="body" x1="20%" x2="46%" y1="0%" y2="100%"><stop stop-color="#20252c"/><stop offset=".34" stop-color="#53555a"/><stop offset="1" stop-color="#151a20"/></linearGradient></defs>
 <path fill="url(#body)" d="M12 129Q7 63 77 41C155 17 330 27 418 5Q436 1 437 65C375 108 258 117 228 179Q218 197 219 221Q194 235 146 228L141 190Q11 193 12 129"/>
 <path d="M146 219Q186 225 219 213" stroke="#9c9e9c" stroke-width="4" fill="none"/>
 <g fill="#4a6259" font-size="16" font-family="DM, sans-serif" text-anchor="middle" font-weight="700"><text x="88" y="12">Links</text><text x="349" y="14">Rechts</text><text x="53" y="223" text-anchor="end">L</text><text x="361" y="223" text-anchor="start">R</text><text x="277" y="180">Daumen</text></g>
 <path d="M107 216l19-16m185 16-22-20" stroke="#869c90" stroke-width="1.5"/>
 ${points.map(([x,y],j)=>{
 const closed=covered[k]?covered[k].includes(j):order[j]>=tones[k][1]
 return `<circle cx="${x}" cy="${y}" r="${j>9?9:15}" stroke="${j===8||j===9?'#34483f':'#161f21'}" stroke-width="2.5" fill="${closed?'#66e4ab':'#fffef7'}"/>${closed?`<circle cx="${x}" cy="${y}" r="${j>9?3:6}" fill="#11563d"/>`:''}`
 }).join('')}</svg>
 <div class="legend"><span><i></i>Geschlossen</span><span><i></i>Offen</span></div>`
}
function noteBtns(){
 return seq.map(([k,d],i)=>`<button aria-label="Ton ${i+1}, ${name(k)}" class="note ${k==='-'?'rest':''} ${i===idx?'selected':''}" onclick="pick(${i})">${k==='-'?'–':name(k)}${route==='griffe'?'':`<i style="width:${Math.min(80,16*d+7)}%"></i>`}</button>`).join('')
}
function grip(){
 let [k,d]=seq[idx]
 if(k==='-'){
  const next=seq.slice(idx+1).find(n=>n[0]!=='-')?.[0]
  return `<div class="grip"><div>${diagram(next||seq.slice(0,idx).reverse().find(n=>n[0]!=='-')[0])}</div><div class="explain"><div class="noteTitle">Pause</div><p>${next?'Bereite den nächsten Griff vor. Das Bild zeigt '+name(next)+'.':'Lass die Melodie ausklingen und atme ein.'}</p><small>${lengthText(d)}</small></div></div>`
 }
 return `<div class="grip"><div>${diagram(k)}</div><div class="explain"><div class="noteTitle">${name(k)}<button class="round" aria-label="Ton anhören" onclick="pick(idx)">${ic('sound')}</button></div><p>${tones[k][2]}</p>${route==='griffe'?'':`<small>${route==='lied'?'Schritt':'Ton'} ${idx+1} von ${seq.length} · ${lengthText(d)}</small>`}</div></div>`
}
function griffe(){
 idx=0;seq=Object.keys(tones).sort((a,b)=>tones[a][0]-tones[b][0]).map(k=>[k,1])
 return `<div class="page">${label('Night by Noble · Alt-C')}<h1>Grifftabelle</h1><p>Wähle einen Ton, um ihn zu hören und den Griff aus deiner Sicht zu sehen. Ein Strich kennzeichnet die hohen Töne.</p><section class="panel"><div class="notes">${noteBtns()}</div><div id="grip">${grip()}</div></section><p>Das Mundstück zeigt zu dir. Links liegen von außen nach innen kleiner Finger, Ringfinger, Mittelfinger und Zeigefinger. Rechts ist die Reihenfolge umgekehrt. Bei H₄ und C♯ schließt du das rechte Zusatzloch. ♯ bedeutet einen Halbton höher. Die besten Griffe für Halbtöne können je nach Modell abweichen.</p><a class="soft" href="#lektion/0">Haltung üben</a></div>`
}
function songOptions(s){
 return `<div class="practiceSetup">
 <label><span>Abschnitt</span><select id="section" onchange="changePart(Number(value))">
 <option value="-1" ${part<0?'selected':''}>Ganzes Lied · ${clockText(s.seconds)}</option>
 ${s.bars.map(({label,time},i)=>`<option value="${i}" ${part===i?'selected':''}>${i+1}. ${label} · ${clockText(time)}</option>`).join('')}</select></label>
 <label class="accompany"><input type="checkbox" ${prefs.accompany?'checked':''} onchange="mixChange(checked)">Leiser Metronompuls</label>
 </div>`
}
function activeScore(){
 const song=songs[num]
 return part===-1?song:song.bars[part]
}
function playbackPosition(seconds){
 if(route!=='lied')return
 const elapsed=$('#elapsed'),slider=$('#position')
 if(!elapsed||!slider)return
 const now=Math.min(Number(slider.max),seconds)
 slider.value=now
 const str=clockText(now)
 if(elapsed.textContent!==str)elapsed.textContent=str
}
function timestamp(i){
 const s=songs[num],{onsets,seconds}=activeScore()
 const section=part<0?s.bars.filter(b=>b.index<=i).pop():s.bars[part]
 return `<strong>${section.label}</strong><span><span id="elapsed">${clockText(onsets[i])}</span> / ${clockText(seconds)}</span>`
}
function songPosition(){
 return `<div class="songPosition"><div id="timing" class="line">${timestamp(0)}</div>
 <input id="position" aria-label="Stelle im Lied" type="range" min="0" max="${activeScore().seconds}" step="0.01" value="0" oninput="scrub(+value)" onchange="finishJump()"></div>`
}
let resumeSlide=false
function scrub(seconds){
 const {onsets}=activeScore()
 let i=0
 while(i<seq.length-1 && onsets[i+1]<=seconds+.000001)i++
 jump(i)
 playbackPosition(seconds)
}
function jump(i){
 if(running)resumeSlide=true
 stopPlayback();show(i);paused=i>0;updatePlay()
}
function finishJump(){
 if(resumeSlide){resumeSlide=false;playPause()}
}
function mixChange(enabled){
 prefs.accompany=enabled;save()
 if(running){playPause();playPause()}
}
function centerNote(i){
 const row=$('.practice .notes'),node=row?.children?.[i]
 if(row&&node&&route==='lied'){
  row.scrollLeft=node.offsetLeft+(node.offsetWidth-row.clientWidth)/2
 }
}
function lengthText(d){
 const n={2.5:'2½',2.75:'2¾',3.25:'3¼',3.5:'3½',.125:'⅛',.25:'¼',.5:'½',.75:'¾',1.25:'1¼',1.5:'1½',1.75:'1¾',2.25:'2¼',7.5:'7½'}
 return (n[d]||String(d).replace('.',','))+(d<=1?' Schlag':' Schläge')
}
function trainer(){
 if(route==='lektion'&&part===lessons[num][4].length){
  round=prefs.rounds[num]||newRound()
  return trialView()
 }
 const sheet=route==='lektion'&&num>=6
 guided=!sheet||num<11
 const song=route==='lied',l=song?songs[num]:lessons[num],list=song?l.bars:l[4],last=part===list.length-1,whole=song&&part===-1
 const title=song?l.title:list[part][0],desc=song?(whole?l.about:list[part].tip):list[part][1]
 idx=0;resumeSlide=false;seq=song?(whole?l.music:list[part].notes):parse(list[part][2])
 let tag=song?l.difficulty+' · '+l.meter+'/4 · '+l.bpm+' BPM':'Lektion '+(num+1)+' · '+l[0]
 const back=part>0?'changePart(part-1)':song&&!whole?'changePart(-1)':"location.hash='"+(song?'lieder':'lektionen')+"'"
 return `<div class="page practice ${song?'fullSong':''}">
 <div class="line">${label(tag)}<a class="round" href="#${song?'lieder':'lektionen'}" aria-label="Übung schließen">${ic('close')}</a></div>
 <h1>${title}</h1>
 ${song?songOptions(l)+(num>=3?'<button class="clue" onclick="removeOwnSong()">Eigenes Lied entfernen</button>':''):`<div class="steps"><strong>Schritt ${part+1} von ${list.length}</strong>${list.map((s,i)=>`<button class="${i<=part?'on':''}" aria-label="Schritt ${i+1}" onclick="changePart(${i})"></button>`).join('')}</div><p>${desc}</p>`}
 ${song?'':'<button class="practiceLink" onclick="startRound()">'+ic('crest',17)+(prefs.rounds[num]?'Übungsrunde fortsetzen':'Direkt zu den 3 Übungen')+'</button>'}
 <section class="panel">${sheet?sheetLesson():''}<div id="grip" ${guided?'':'hidden'}>${grip()}</div>
 ${song?songPosition():''}
 ${sheet?'':'<div class="notes">'+noteBtns()+'</div>'}
 <div class="transport"><button class="round" title="Zum Anfang" aria-label="Zum Anfang" onclick="stopPlayback();show(0)">${ic('reset')}</button>
 <button class="primary" id="play" onclick="playPause()">${ic('play',16)}Abspielen</button>
 <button class="round" id="loop" title="Wiederholen" aria-label="Wiederholen" aria-pressed="${loop}" onclick="loop=!loop;this.setAttribute('aria-pressed',loop)">${ic('loop')}</button>
 <label class="tempo">Tempo <select aria-label="Tempo" onchange="tempoChange(value)">${[40,50,60,70,80,90,100,110,120].map(v=>`<option value="${v}" ${(song?prefs.songSpeed:prefs.speed)===v?'selected':''}>${v} %</option>`).join('')}</select></label></div>
 <small><span id="tipText">${sheet?(guided?'Tippe auf eine Note, um den Griff zu sehen und den Ton zu hören.':'Spiele zuerst ohne Vorlage. Vergleiche dann mit dem Hörbeispiel.'):(song?'Ziehe den Regler zur gewünschten Stelle. ':'')+'Tippe auf einen Ton, um ihn einzeln zu hören.'}</span> ${prefs.count?'Vor dem Start hörst du '+(song?l.meter:lessonCount())+' Klicks.':''}</small></section>
 ${song?`<p class="listenTip">${desc}</p>`:''}
 <div class="line foot"><button class="soft" onclick="${back}">${whole||(!song&&part===0)?'Zur Übersicht':part===0?'Ganzes Lied':'Zurück'}</button>
 <button class="primary" onclick="${whole?'complete()':last&&!song?'startRound()':last?'changePart(-1)':'changePart(part+1)'}">${whole?'Lied geübt':last?song?'Ganzes Lied':'Zu den Übungen':song?'Nächster Teil':'Weiter'}</button></div>
 </div>`
}
function complete(){
 stopPlayback()
 let song=route==='lied',arr=song?prefs.songs:prefs.done
 if(!arr.includes(num))arr.push(num)
 if(!song){prefs.steps[num]=0;delete prefs.rounds[num]}save()
 let next=current(),title=song?songs[num].title:lessons[num][0]
 const scoreInfo=song?'':'<p class="stars">'+('★'.repeat(prefs.best[num]||0))+('☆'.repeat(3-(prefs.best[num]||0)))+' · Bestes Ergebnis</p>'
 const dest=song?'lieder':next<0?'blatt':'lektion/'+next
 $('#main').innerHTML=`<section class="page success">${badge(song?5:num)}${label(song?'Lied geübt':'Lektion abgeschlossen')}<h1>${title}</h1>${scoreInfo}<p>${song?'Du hast das Lied geübt. Probiere beim nächsten Mal, es aus dem Gedächtnis zu spielen.':next<0?'Alle vier Kapitel geschafft! Bleib mit einem neuen Blatt pro Übungstag in Form.':'Du hast '+prefs.done.length+' von '+lessons.length+' Lektionen abgeschlossen. Nimm dir ruhig Zeit für eine Pause.'}</p>
 <div class="actions"><a class="primary" href="#${dest}">${song?'Zu den Liedern':next<0?'Neues Notenblatt':'Lektion '+(next+1)}</a><button class="soft" onclick="render()">Wiederholen</button>${song?'':'<button class="soft" onclick="startRound(true)">Übungen wiederholen</button>'}</div>${!song&&num===5?'<a class="courseLink" href="#lied/0">Waldspaziergang üben</a>':''}</section>`
 window.scrollTo(0,0)
}
function changePart(i){
 stopPlayback();part=i
 if(route==='lektion'){prefs.steps[num]=i;save()}
 $('#main').innerHTML=trainer()
 if(window.scrollY>100)window.scrollTo(0,0)
}
function show(i){
 idx=i;$('#grip').innerHTML=grip();if(route==='lektion'&&num>=6)highlight(i)
 if(route==='lied'){
  $('#timing').innerHTML=timestamp(i);playbackPosition(activeScore().onsets[i])
  centerNote(i)
 }
 document.querySelectorAll('.note').forEach((el,j)=>{el.classList.toggle('selected',i===j);el.setAttribute('aria-pressed',i===j)})
}
function pick(i){
 stopPlayback();show(i)
 if(seq[i][0]!=='-')tone(seq[i][0])
 if(route==='lied'&&i>0){paused=true;updatePlay()}
}
function updatePlay(){
 const b=$('#play'),left=track?.left
 if(b)b.innerHTML=ic(running?'pause':'play',16)+(running?(left?'Start in '+left:'Pause'):paused?'Weiter':'Abspielen')
}
function pausePractice(){
 const cursor=track&&route==='lied'?Math.max(0,(player.currentTime-track.lead)*track.speed):null
 stopPlayback();paused=true;resumeTime=cursor;updatePlay()
}
function playPause(){
 if(running){pausePractice();return}
 const resume=paused,from=idx,position=resumeTime
 stopPlayback();running=true
 if(!resume)show(0)
 const song=route==='lied'?songs[num]:null
 const beat=60/(song?song.bpm:70)*100/(song?prefs.songSpeed:prefs.speed)
 const count=!resume&&prefs.count?(song?song.meter:lessonCount()):0
 listen(seq,beat,count,song?num:null,song&&part>=0?song.bars[part].start:0)
 if(resume&&track&&(from>0||position>0)){
  const t=track
  const seek=()=>{if(t===track)player.currentTime=position===null?t.starts[from]:position/t.speed}
  if(player.readyState>=1)seek()
  else player.addEventListener('loadedmetadata',seek,{once:true})
 }
}
function tempoChange(value){
 prefs[route==='lied'?'songSpeed':'speed']=Number(value);save()
 if(running){playPause();playPause()}
}

document.querySelector('dialog').addEventListener('close',()=>{if(!running&&preview<0)release()})
function render(){
 stopPlayback();$('dialog').close()
 let [key,number]=location.hash.slice(1).split('/')
 route=key||'start';num=Number(number);loop=false
 if((route==='lektion'||route==='lied')&&(!Number.isInteger(num)||!(route==='lektion'?lessons:songs)[num]))route='start'
 let tab=route==='blatt'?'lektionen':route==='lektion'?'lektionen':route==='lied'?'lieder':route
 if(!nav.some(([k])=>k===tab))tab=route='start'
 $('nav').innerHTML=nav.map(([key,icon,title])=>`<a href="#${key}" ${tab===key?'aria-current="page"':''}>${ic(icon)}${title}</a>`).join('')
 tools()
 part=route==='lektion'?prefs.steps[num]||0:-1
 if(route==='blatt'){num=lessons.length-1;round=newRound();round.stage=2}
 $('#main').innerHTML=route==='blatt'?freeView():route==='start'?home():route==='griffe'?griffe():route==='lektion'||route==='lied'?trainer():library(route==='lieder')
 document.title=(route==='start'?'Übersicht':$('h1').textContent)+' · Okarina'
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopPlayback()})
document.addEventListener('keydown',e=>{if(e.code==='Space'&&$('#play')&&!$('dialog').open&&!e.target.closest('button,a,input,select')){e.preventDefault();playPause()}})
render()
