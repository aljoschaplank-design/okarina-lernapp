// Keep several GitHub Pages project apps on the same origin independent.
const storageKey='okarina-v1:'+new URL('./',location.href).pathname
const escapeHTML=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function makeOwnSong(value){
 if(!value||typeof value.title!=='string'||typeof value.notes!=='string')throw Error('Titel und Noten fehlen.')
 const title=value.title.trim(),bpm=Number(value.bpm),meter=Number(value.meter)
 if(!title||title.length>80||!Number.isInteger(bpm)||bpm<40||bpm>200||![2,3,4].includes(meter))throw Error('Bitte Titel, Tempo (40–200 BPM) und Taktart prüfen.')
 const sections=value.notes.trim().split(/\s*\|\s*|\n+/).filter(Boolean)
 if(!sections.length||sections.length>99||value.notes.length>14000)throw Error('Bitte höchstens 99 kurze Abschnitte eingeben.')
 let total=0
 const normalized=sections.map((s,i)=>{
  const tokens=s.trim().split(/\s+/)
  let length=0,hasTone=false
  for(const t of tokens){
   if(!/^[CDEFGAHcdefLIKJZ-](?:\d+(?:\.\d+)?|\.\d+)?!?$/.test(t))throw Error('Unbekannter Ton: '+t)
   const k=t[0],d=Number(t.slice(1).replace('!','')||1)
   if(!(k==='-'||Object.hasOwn(tones,k))||!(d>=.125&&d<=16)||!Number.isInteger(d*8))throw Error('Bitte Ton und Notenlänge prüfen: '+t)
   length+=d;hasTone||=k!=='-'
  }
  if(!hasTone||length%meter!==0)throw Error('Abschnitt '+(i+1)+' muss mindestens einen Ton und volle Takte enthalten.')
  total+=length
  return tokens.join(' ')
 })
 if(total*60/bpm>180)throw Error('Bitte höchstens drei Minuten pro Lied eingeben.')
 const raw={title,bpm,meter,notes:normalized.join(' | ')}
 const song=score(escapeHTML(title),'Eigenes Lied',bpm,meter,'Dein lokal gespeichertes Notenblatt. Wähle das passende Übetempo.',normalized.map((s,i)=>['Abschnitt '+(i+1),s,'Übe diesen Abschnitt in einem ruhigen Tempo.']))
 return {raw,song}
}
function loadOwnSongs(){
 songs.splice(3)
 const raw=[]
 for(const value of (Array.isArray(prefs.ownSongs)?prefs.ownSongs:[]).slice(0,30)){
  try{const item=makeOwnSong(value);raw.push(item.raw);songs.push(item.song)}catch{}
 }
 prefs.ownSongs=raw
}
function songAddButton(){
 return '<button class="soft addSong" onclick="songImport()">＋ Eigenes Lied hinzufügen</button>'
}
function songImport(){
 stopPlayback()
 $('dialog').innerHTML=`<div class="line"><h2 id="dialogTitle">Eigenes Lied</h2><button class="round" onclick="this.closest('dialog').close()" aria-label="Schließen">${ic('close')}</button></div>
 <p>Übertrage Noten, die dir gehören oder die du verwenden darfst. Sie bleiben auf diesem Gerät.</p>
 <form onsubmit="event.preventDefault();saveOwnSong()">
 <label>Titel<input id="ownTitle" required maxlength="80" placeholder="Mein Lied"></label>
 <div class="importFields"><label>Tempo (BPM)<input id="ownBpm" type="number" min="40" max="200" value="70" required></label><label>Taktart<select id="ownMeter"><option value="4">4/4</option><option value="3">3/4</option><option value="2">2/4</option></select></label></div>
 <label>Noten<textarea id="ownNotes" rows="5" required maxlength="14000" placeholder="C E G2 | F E D2"></textarea></label>
 <p class="importHelp">C D E F G A H sind tiefe Töne, c d e f die hohen. L = tiefes H, K = Cis, I = Fis, J = Gis, Z = hohes Cis. Eine Zahl bestimmt die Schläge (G2 = zwei, E.5 = ein halber). - = Pause. Trenne volle Abschnitte mit | oder einem Zeilenumbruch.</p>
 <p id="importError" role="alert"></p><button class="primary" type="submit">Lied speichern</button></form>`
 $('dialog').showModal()
}
function saveOwnSong(){
 try{
  if(prefs.ownSongs.length>=30)throw Error('Du kannst bis zu 30 eigene Lieder speichern.')
  const {raw,song}=makeOwnSong({title:$('#ownTitle').value,bpm:$('#ownBpm').value,meter:$('#ownMeter').value,notes:$('#ownNotes').value})
  prefs.ownSongs.push(raw);songs.push(song)
  save();$('dialog').close();location.hash='lied/'+(songs.length-1)
 }catch(e){$('#importError').textContent=e.message}
}
function removeOwnSong(){
 if(num<3||!confirm('Dieses selbst hinzugefügte Lied löschen?'))return
 prefs.ownSongs.splice(num-3,1)
 prefs.songs=prefs.songs.filter(i=>i!==num).map(i=>i>num?i-1:i)
 loadOwnSongs();save();location.hash='lieder'
}
function exportProgress(){
 const data={format:'okarina-backup-v1',done:prefs.done,best:prefs.best,ownSongs:prefs.ownSongs,songs:prefs.songs,settings:{volume:prefs.volume,mute:prefs.mute,speed:prefs.speed,songSpeed:prefs.songSpeed,pulse:prefs.pulse,count:prefs.count,accompany:prefs.accompany}}
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='okarina-fortschritt.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function restoreProgress(data){
 if(!data||data.format!=='okarina-backup-v1'||!Array.isArray(data.done))throw Error('Diese Datei ist keine Okarina-Sicherung.')
 const done=[...new Set(data.done.filter(i=>Number.isInteger(i)&&i>=0&&i<lessons.length))]
 const own=Array.isArray(data.ownSongs)?data.ownSongs.slice(0,30).map(s=>makeOwnSong(s).raw):[]
 prefs.done=done;prefs.ownSongs=own;loadOwnSongs()
 prefs.best=Object.fromEntries(Object.entries(data.best||{}).filter(([k,v])=>/^\d+$/.test(k)&&+k<lessons.length&&Number.isInteger(v)&&v>=0&&v<=3))
 prefs.songs=Array.isArray(data.songs)?[...new Set(data.songs.filter(n=>Number.isInteger(n)&&n>=0&&n<songs.length))]:[]
 prefs.steps={};prefs.rounds={}
 const settings=data.settings||{}
 for(const k of ['mute','count','accompany'])if(typeof settings[k]==='boolean')prefs[k]=settings[k]
 for(const k of ['volume','speed','songSpeed','pulse']){
  const v=settings[k],allowed=k==='volume'?Number.isInteger(v)&&v>=0&&v<=100:k==='pulse'?[45,55,60,70,80,90,100].includes(v):[40,50,60,70,80,90,100,110,120].includes(v)
  if(allowed)prefs[k]=v
 }
 save()
}
function importProgress(){
 const input=document.createElement('input');input.type='file';input.accept='.json,application/json'
 input.onchange=async()=>{
  try{
   const file=input.files[0];if(!file)return
   if(file.size>500000)throw Error('Die Sicherung ist zu groß.')
   const data=JSON.parse(await file.text())
   if(!confirm('Den Lernstand und die eigenen Lieder auf diesem Gerät durch die Sicherung ersetzen?'))return
   restoreProgress(data);$('dialog').close();location.hash='start';render();notice('Sicherung geladen.')
  }catch(e){notice(e.message||'Sicherung konnte nicht geladen werden.')}
 }
 input.click()
}
