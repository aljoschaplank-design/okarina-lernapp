// Outlines from Noto Music, Copyright 2018 Google Inc. (SIL OFL 1.1, see Noten-Lizenz.txt)
const glyph={"g": "M314 801Q300 854 291 906Q282 958 282 1012Q282 1059 288.5 1100.5Q295 1142 307 1177Q320 1217 341 1252.5Q362 1288 385.5 1311Q409 1334 427 1334Q451 1334 493 1249Q514 1206 524 1156Q534 1106 534 1049Q534 978 515 907.5Q496 837 459.5 775Q423 713 372 666L407 498Q422 500 432 501Q442 502 447 502Q508 502 556 467.5Q604 433 632.5 377Q661 321 661 254Q661 177 621.5 115.5Q582 54 503 25Q508 8 532 -117Q538 -147 541 -164.5Q544 -182 545 -195Q546 -208 546 -225Q546 -275 521.5 -314.5Q497 -354 455.5 -376Q414 -398 363 -398Q311 -398 271 -378.5Q231 -359 208 -324.5Q185 -290 185 -245Q185 -197 211.5 -165Q238 -133 287 -133Q329 -133 355.5 -163.5Q382 -194 382 -236Q382 -272 357 -299Q332 -326 292 -326H282Q308 -365 364 -365Q433 -365 472 -320Q511 -275 511 -205Q511 -188 507 -159.5Q503 -131 493 -91Q483 -51 477.5 -25Q472 1 470 12Q436 2 390 2Q304 2 222 52Q142 102 96 184Q50 266 50 361Q50 451 91 530Q132 609 192.5 675Q253 741 314 801ZM341 826Q364 838 390 870.5Q416 903 440 945Q464 987 479 1029.5Q494 1072 494 1106Q494 1142 483 1163Q472 1184 445 1184Q421 1184 398.5 1162Q376 1140 358.5 1103.5Q341 1067 331 1022Q321 977 321 930Q321 898 327.5 872Q334 846 341 826ZM398 379Q371 373 347 353.5Q323 334 308.5 306.5Q294 279 294 248Q294 223 307 196.5Q320 170 339 154Q352 142 365 136Q380 129 380 123Q380 120 370 117Q332 126 301.5 151Q271 176 253.5 211.5Q236 247 236 287Q236 330 253.5 370Q271 410 302.5 442Q334 474 374 490L345 641Q229 547 174.5 456.5Q120 366 120 277Q120 212 154 156Q188 100 247 65.5Q306 31 380 31Q400 31 420.5 35Q441 39 464 45ZM495 55Q593 97 593 227Q593 270 571 305.5Q549 341 512 362Q475 383 429 383Z", "q": "M147 878 307 683Q257 624 230 581Q203 538 203 494Q203 457 227 416.5Q251 376 303 314L287 292Q243 320 205 320Q177 320 163 301.5Q149 283 149 257Q149 225 162.5 196.5Q176 168 199 142L186 123Q117 173 84 214Q51 255 51 303Q51 346 78 366Q105 386 143 386Q173 386 221 363V365L67 570Q168 659 168 736Q168 797 104 878Z", "sharp": "M502 82 404 39V-135H357V20L196 -58V-233H149V-77L51 -124V-46L149 0V245L51 198V276L149 323V482H196V342L357 420V590H404V439L502 485V408L404 361V116L502 160ZM357 97V342L196 264V19Z"}
function stepInfo(){
 const [,,,meter=4,pickup=0,key=false]=lessons[num][4][part]
 return {meter,pickup,key}
}
function lessonCount(){
 if(num<6)return 3
 const {meter,pickup}=stepInfo()
 return meter-pickup
}
function measures(notes,meter,pickup=0){
 const groups=[]
 let group=[],sum=0
 notes.forEach(([k,d,short],i)=>{
  group.push({k,d,short,i,beat:sum,y:70-5*'CDEFGAHcd'.indexOf(k==='I'?'F':k)})
  sum+=d
  if(sum===(groups.length?meter:pickup||meter)){groups.push(group);group=[];sum=0}
 })
 if(group.length)groups.push(group)
 return groups
}
const symbol=(id,x,y,s)=>'<path d="'+glyph[id]+'" transform="translate('+x+' '+y+') scale('+s+' -'+s+')" />'
function staff(notes,{meter=4,pickup=0,key=false,labels=false,active=-1,tappable=false}={}){
 const bars=measures(notes,meter,pickup)
 const sharp=(x,y)=>symbol('sharp',x-6,y+4,.022)
 const line=(x,y,w,z,t=1)=>'<path d="M'+x+' '+y+' L'+w+' '+z+'" stroke="currentColor" stroke-width="'+t+'"/>'
 let out='<div class="score">'
 for(let row=0;row<bars.length;row+=2){
  const pair=bars.slice(row,row+2),count=pair.reduce((a,b)=>a+b.length,0)
  const width=pair.length===2?360:Math.min(330,Math.max(195,90+count*36))
  const height=labels?106:89
  let left=36+(key?15:0)+(row===0?21:0)
  const sizes=pair.map(b=>b.reduce((v,n)=>v+Math.sqrt(n.d)+.32,1))
  const unit=(width-5-left)/sizes.reduce((a,b)=>a+b,0)
  let svg=symbol('g',1,60,.041)
  for(let n=0;n<5;n++)svg+=line(1,20+n*10,width-4,20+n*10,.87)
  if(key)svg+=sharp(41,20)
  if(row===0)svg+='<g font-family="serif" font-size="24" font-weight="bold" text-anchor="middle"><text x="'+(left-12)+'" y="38">'+meter+'</text><text x="'+(left-12)+'" y="58">4</text></g>'
  pair.forEach((bar,b)=>{
   const right=left+unit*sizes[b]
   let pos=left+unit*.55,altered=key
   for(const n of bar){
    const span=unit*(Math.sqrt(n.d)+.32)
    n.x=pos+span*.43
    n.sharp=n.k==='I'&&!altered
    if(n.sharp){n.x+=3;altered=true}
    pos+=span
   }
   for(let j=0;j<bar.length;j++){
    const a=bar[j],b=bar[j+1]
    if(a.d===.5&&b?.d===.5&&a.beat%1===0){
     const dir=(a.y+b.y)/2<=40?1:-1
     const end=(dir>0?Math.max:Math.min)(a.y,b.y)+dir*31
     const tilt=Math.max(-4,Math.min(4,(b.y-a.y)*.45))
     a.beam=[dir,end-tilt/2];b.beam=[dir,end+tilt/2]
     svg+=line(a.x-dir*5.2,a.beam[1],b.x-dir*5.2,b.beam[1],4)
     j++
    }
   }
   for(const {x,y,d,k,i,short,beam,sharp:mark} of bar){
    const aria=(k==='-'?'Pause':name(k))+', '+lengthText(d)
    const action=tappable==='reference'?'inspectNote':'pick'
    const control=tappable?' role="button" tabindex="0" aria-label="'+aria+'" onclick="'+action+'('+i+')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();event.stopPropagation();'+action+'('+i+')} "':''
    svg+='<g class="head'+(active===i?' lit':'')+'" data-index="'+i+'"'+control+'><rect class="halo" fill-opacity="0" x="'+(x-10)+'" y="9" width="20" height="70" rx="8"/>'
    if(k==='-'){
     svg+=d===2?'<rect x="'+(x-7)+'" y="35" width="14" height="5"/>':symbol('q',x-7,60,.04)
    }else{
     if(mark)svg+=sharp(x-14,y)
     if(k==='C')svg+=line(x-10,y,x+10,y,1.4)
     const dir=beam?beam[0]:y<=40?1:-1
     const stem=x-dir*5.2,tip=beam?beam[1]:y+dir*31
     if(d<4)svg+=line(stem,y,stem,tip,1.45)
     if(d===.5&&!beam)svg+='<path d="M'+stem+' '+tip+' q1 '+(-dir*7)+' 7 '+(-dir*11)+' q6 '+(-dir*6)+' 1 '+(-dir*13)+' q2 '+(dir*10)+' -8 '+(dir*16)+'Z"/>'
     svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(d===4?8:6.3)+'" ry="4.65" transform="rotate('+(d===4?0:-20)+' '+x+' '+y+')"/>'
     if(d>=2)svg+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(d===4?3.7:5)+'" ry="'+(d===4?3:2.1)+'" fill="white" transform="rotate('+(d===4?55:-33)+' '+x+' '+y+')"/>'
     if(d===1.5||d===3)svg+='<circle cx="'+(x+10)+'" cy="'+(y%10?y:y-5)+'" r="1.85"/>'
     if(short)svg+='<circle cx="'+x+'" cy="'+(y-dir*(y===70?9:y%10?10:15))+'" r="1.85"/>'
    }
    if(labels)svg+='<text x="'+x+'" y="99" text-anchor="middle" font-weight="700" font-size="14">'+(k==='-'?'–':name(k))+'</text>'
    svg+='</g>'
   }
   const final=row+b===bars.length-1
   svg+=line(right-(final?4:0),20,right-(final?4:0),60,1)
   if(final)svg+=line(right+1,20,right+1,60,3.3)
   left=right
  })
  out+='<svg viewBox="0 0 '+width+' '+height+'" style="max-width:'+width*1.52+'px" aria-label="Notenzeile '+(row/2+1)+'" xmlns="http://www.w3.org/2000/svg">'+svg+'</svg>'
 }
 return out+'</div>'
}
let guided=true
function sheetLesson(){
 return '<div class="line sheetTop"><strong>Notenblatt</strong><label class="assist"><input type="checkbox" '+(guided?'checked':'')+' onchange="setGuide(checked)">Griffhilfe</label></div><div id="staffView">'+staff(seq,{...stepInfo(),labels:guided,active:idx,tappable:guided})+'</div>'
}
function setGuide(on){
 guided=on
 $('#staffView').innerHTML=staff(seq,{...stepInfo(),labels:on,active:idx,tappable:on})
 $('#grip').hidden=!on
 $('#tipText').textContent=on?'Tippe auf eine Note, um den Griff zu sehen und den Ton zu hören.':'Spiele zuerst ohne Vorlage. Vergleiche dann mit dem Hörbeispiel.'
}
function highlight(i){
 document.querySelectorAll('.head').forEach(el=>el.classList.toggle('lit',Number(el.dataset.index)===i))
}
