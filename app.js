const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const R=i=>{const x=Math.sin(i*12.9898+1)*43758.5453;return x-Math.floor(x)},E=n=>n.nodeType==1?n:n.parentElement;
const opt=(l,v)=>l.map(o=>{const[k,n]=Array.isArray(o)?o:[o,o];return`<option value="${k}" ${k==v?'selected':''}>${n}</option>`}).join('');
const STRUCTS={three:['Beginning / Setup','Middle / Confrontation','End / Resolution'],seven:['Hook','Plot Turn 1','Pinch Point 1','Midpoint','Pinch Point 2','Plot Turn 2','Resolution'],
freytag:['Exposition','Rising Action','Climax','Falling Action','Dénouement'],fichtean:['Inciting Incident','Crisis 1','Crisis 2','Crisis 3','Climax','Falling Action'],custom:[]};
const SN=[['three','Three-point structure'],['seven','Seven-point structure'],['freytag',"Freytag's pyramid"],['fichtean','Fichtean curve'],['custom','Custom (blank)']];
const BG={library:{n:'Library shelf',img:'library.jpg',bar:'#3a2a1e',acc:'#c4672a',pal:['#d9822b','#7fa05a','#4a6b8a','#a8452f','#c9a46a','#2f5a3a','#8a5a3a']},
ballroom:{n:'Ballroom',img:'ballroom.jpg',bar:'#1f3b2b',acc:'#b8913a',pal:['#3f7a4a','#c9a24a','#a8452f','#8fae6a','#6b4a1e','#d8c38a','#1f4a35']},
forest:{n:'Enchanted forest',img:'forest.jpg',bar:'#3e2a1c',acc:'#b5652f',pal:['#b5652f','#d9a35a','#6b7a5a','#8a3b23','#c9b79c','#3e4a3d','#e0b872']},
sky:{n:'Celestial map',img:'sky.jpg',bar:'#141f3a',acc:'#b8963e',pal:['#d9c17a','#4a5f8a','#a9b8d0','#b8963e','#1c2a4a','#e8dcb5','#6f86b0']},
watercolour:{n:'Watercolour courtyard',img:'watercolour.jpg',bar:'#4a3a2a',acc:'#2e7a8a',pal:['#6aa84f','#2e7a8a','#d64933','#c9a46a','#7a5a3a','#a8c98a','#e8a33d']}};
const BOOKC=['#5b7f9c','#c46f35','#d9b98a','#7d2f28','#8a5233','#3d5a3a','#4a6f8c'];
const FMT=[['bullets','Bullet points'],['beats','Plot points by chapter'],['timeline','Timeline'],['stickies','Sticky notes']];
const THEMES=[['stars','Starry sky'],['cup','Goblet'],['climb','Rock climber'],['knit','Knitted scarf'],['cake','Cake'],['plant','Growing plant']];
const FL={rose:'#d9a08f',tulip:'#e0a77a',sunflower:'#e3c06a',daisy:'#f6efe2',lavender:'#b3a6cf',bluebell:'#9fb0d0',poppy:'#cf7a62'};
const LANGS=[['en-GB','English (UK)'],['en-US','English (US)'],['en-AU','English (Australia)'],['en-CA','English (Canada)'],['en-NZ','English (NZ)'],['en-ZA','English (South Africa)'],['fr','French'],['de-DE','German'],['es','Spanish'],['it','Italian'],['nl','Dutch'],['pt-PT','Portuguese (PT)'],['pt-BR','Portuguese (BR)']];
const PB=[['line','Line'],['stars','* * *'],['fleuron','❦ Fleuron'],['dinkus','⁂ Dinkus'],['space','Blank space'],['page','New page']];
const CF=[['name','Name'],['role','Role'],['age','Age'],['look','Appearance'],['traits','Personality',1],['goal','Goals / motivation',1],['arc','Arc & changes log',1],['notes','Notes',1]];
const RF=[['author','Author (Surname, I.)'],['title','Title'],['year','Year'],['pub','Publisher / site'],['url','URL'],['acc','Accessed date']];
const HANDLE='<span class="blk-h" contenteditable="false"><button data-act="up">▲</button><button data-act="down">▼</button><b draggable="true" title="Drag">⠿</b></span>';

const UNDO=[];UNDO.pending=false;
function snap(){const j=JSON.stringify({S,V});if(UNDO.pending)UNDO[UNDO.length-1]=j;else UNDO.push(j);if(UNDO.length>40)UNDO.shift();UNDO.pending=true}
function undoToast(){let t=$('#undo');if(!t){t=document.createElement('div');t.id='undo';t.className='toast';document.body.append(t)}t.innerHTML='Change made <button data-act="undo">↶ Undo</button>';clearTimeout(t.h);t.h=setTimeout(()=>t.remove(),9000)}
addEventListener('input',e=>{if(e.isTrusted&&!(e.target.tagName=='SELECT'||e.target.type=='checkbox')){UNDO.length=0;UNDO.pending=false;$('#undo')?.remove()}},true);
let S;try{S=JSON.parse(localStorage.getItem('wdesk'))}catch(e){}S=S||{books:[],garden:[],sess:{}};
let V={},LR=null,D=null,T;
const save=()=>{if(UNDO.pending){UNDO.pending=false;undoToast()}clearTimeout(T);T=setTimeout(()=>{try{localStorage.setItem('wdesk',JSON.stringify(S))}catch(e){}window.cloudSave&&cloudSave(S)},300)};
const cur=()=>S.books.find(x=>x.id==V.b),chap=id=>cur()?.chapters.find(c=>c.id==id);
const newCh=n=>({id:uid(),title:'Chapter '+n,desc:'',html:'<p><br></p>',pt:''});
function setStruct(b,t){b.plan.type=t;b.plan.points=STRUCTS[t].map((n,i)=>({id:uid(),name:n,color:BG[b.bg].pal[i%7],text:''}))}
function newBook(t){const b={id:uid(),title:t,updated:Date.now(),color:BOOKC[Math.floor(Math.random()*7)],bg:'library',track:false,target:80000,sessTarget:500,theme:'stars',flower:'rose',lang:'en-GB',dict:[],gram:false,notes:'<p><br></p>',refs:[],chapters:[newCh(1)],plan:{name:'My structure',type:'three',formats:['bullets'],points:[],stickies:[],chars:[],beats:[]}};setStruct(b,'three');return b}
if(!S.books.length){const b=newBook('The Lighthouse Keeper');b.chapters=[1,2,3].map(newCh);b.chapters[0].html='<p>The lamp had not gone out in forty years. Tonight it flickered.</p>';b.chapters[0].pt=b.chapters[1].pt=b.plan.points[0].id;b.chapters[2].pt=b.plan.points[1].id;S.books.push(b);S.books.push(Object.assign(newBook('Salt & Iron'),{updated:1}),Object.assign(newBook('Starfall'),{updated:2}),Object.assign(newBook('The Glass Orchard'),{updated:3}))}
S.books.forEach(b=>{b.bg??='library';b.track??=false;b.plan.beats??=[]});

const words=h=>(h||'').replace(/<span class="blk-h"[\s\S]*?<\/span>/g,'').replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ').split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
const total=b=>b.chapters.reduce((a,c)=>a+words(c.html),0);
function sess(b){const d=new Date().toDateString();let s=S.sess[b.id];if(!s||s.date!=d){s=S.sess[b.id]={date:d,start:total(b),planted:false};save()}return s}
function clean(h){const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.blk-h').forEach(n=>n.remove());d.querySelectorAll('.mk,.cmt,.blk,.gerr').forEach(n=>n.replaceWith(...n.childNodes));return d}
const plain=h=>{const t=document.createElement('textarea');t.innerHTML=clean(h).innerHTML.replace(/<\/(p|div|h\d)>|<br>/g,'\n').replace(/<hr[^>]*>/g,'\n* * *\n').replace(/<[^>]+>/g,'');return t.value.trim()};

/* ---------- progress art ---------- */
const INK='stroke="#4a3b2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
function flower(f,x,y,s){let o='';for(let i=0;i<5;i++)o+=`<ellipse cx="${x}" cy="${y-14*s}" rx="${10*s}" ry="${16*s}" transform="rotate(${i*72} ${x} ${y})" fill="${FL[f]}" stroke="#5a4636" stroke-width="${1.2*s}"/>`;
for(let i=0;i<6;i++){const a=i*1.05;o+=`<line x1="${x}" y1="${y}" x2="${x+Math.cos(a)*10*s}" y2="${y+Math.sin(a)*10*s}" stroke="#7a4a2e" stroke-width="${s}"/>`}return o+`<circle cx="${x}" cy="${y}" r="${4*s}" fill="#c99a4a" stroke="#5a4636" stroke-width="${s}"/>`}
function plantOld(p,f,x,y,s){const I=`stroke="#5a4636" stroke-width="${1.6*s}" stroke-linecap="round"`;let o=`<path d="M${x-40*s} ${y} Q${x} ${y-14*s} ${x+40*s} ${y}Z" fill="#9a7a62"/>`;
for(let i=-3;i<=3;i++)o+=`<line x1="${x+i*9*s}" y1="${y-5*s}" x2="${x+i*12*s}" y2="${y}" ${I} stroke-width="${.8*s}"/>`;
if(p<.12)return o+`<ellipse cx="${x}" cy="${y-8*s}" rx="${12*s}" ry="${7*s}" fill="#c8a27a" ${I}/>`;
if(p<.25)return o+`<ellipse cx="${x-4*s}" cy="${y-6*s}" rx="${11*s}" ry="${6*s}" fill="#c8a27a" ${I}/><path d="M${x+4*s} ${y-8*s} Q${x+10*s} ${y-36*s} ${x-4*s} ${y-32*s}" fill="none" ${I}/><ellipse cx="${x-10*s}" cy="${y-30*s}" rx="${8*s}" ry="${5*s}" fill="#9aa883" ${I}/>`;
const h=(60+220*Math.min(1,p))*s,b=y-6*s,top=b-h;o+=`<path d="M${x} ${b} Q${x-8*s} ${b-h/2} ${x} ${top}" fill="none" ${I}/>`;
const n=Math.min(4,Math.floor(p*5));for(let i=0;i<=n;i++){const ly=b-h*(.22+i*.16),L=(12+4*i)*s;[-1,1].forEach(d=>{const cx=x+d*L,cy=ly-L*.35;o+=`<ellipse cx="${cx}" cy="${cy}" rx="${L}" ry="${L*.36}" transform="rotate(${-d*28} ${cx} ${cy})" fill="#8c9a78" ${I} stroke-width="${s}"/><line x1="${x}" y1="${ly}" x2="${x+d*L*1.8}" y2="${ly-L*.8}" stroke="#5a4636" stroke-width="${.6*s}"/>`})}
return o+(p>=1?flower(f,x,top,s*1.3):`<ellipse cx="${x}" cy="${top-(p>.6?10:6)*s}" rx="${(p>.6?8:5)*s}" ry="${(p>.6?14:9)*s}" fill="${p>.6?FL[f]:'#c8a27a'}" ${I}/>`)}
function oldArt(t,p,f){p=Math.min(1,p);let s='';
if(t=='stars'){s='<rect x="-500" width="1300" height="400" fill="#0b1d3a"/>';for(let i=0;i<Math.round(p*160);i++)s+=`<circle cx="${R(i)*600-150}" cy="${R(i+99)*400}" r="${.5+R(i+7)*1.1}" fill="#fff8d0"/>`;if(p>=1)s+='<circle cx="230" cy="70" r="28" fill="#fff3b0"/>'}
else if(t=='cup'){const bowl='M70 40 L230 40 L214 150 Q150 190 86 150Z',lv=172-132*p;
s=`<clipPath id="gb"><path d="${bowl}"/></clipPath><path d="${bowl}" fill="#efe6d6"/><rect x="60" y="${lv}" width="180" height="150" fill="#9fb6b8" opacity=".8" clip-path="url(#gb)"/>${p>0?`<path d="M72 ${lv} Q150 ${lv+6} 228 ${lv}" fill="none" stroke="#6f8f92" stroke-width="1.5" clip-path="url(#gb)"/>`:''}
<path d="${bowl}" fill="none" ${INK}/><path d="M80 130 Q150 165 220 130" fill="none" ${INK} stroke-width="1.2"/>${[95,125,175,205].map(x=>`<path d="M${x} 150 q6 -22 18 -10 q-8 2 -6 10" fill="none" ${INK} stroke-width="1.3"/>`).join('')}
<g fill="#d9c8ac" ${INK}><ellipse cx="150" cy="186" rx="22" ry="11"/><rect x="141" y="196" width="18" height="16"/><ellipse cx="150" cy="236" rx="46" ry="25"/><ellipse cx="150" cy="268" rx="20" ry="8"/><path d="M138 276 L132 330 Q112 348 78 360 L222 360 Q188 348 168 330 L162 276Z"/><rect x="70" y="360" width="160" height="12"/></g>
${[-30,-15,0,15,30].map(d=>`<path d="M${150+d} 212 Q${150+d*1.25} 236 ${150+d} 260" fill="none" ${INK} stroke-width="1"/>`).join('')}`}
else if(t=='climb'){const rx=y=>y<210?165-(y-40)*45/170:120-(y-210)*90/185,mt='M30 395 L120 210 L165 40 L178 30 L200 70 L235 230 L285 395Z',y=380-335*p,x=rx(y)+3;let h='';
for(let i=0;i<26;i++){const yy=55+i*13,L=rx(yy);h+=`<line x1="${L+6}" y1="${yy}" x2="${L+50+i*4}" y2="${yy+26}" stroke="#4a3b2e" stroke-width="${2.6-i*.06}" opacity=".75"/>`}
s=`<clipPath id="mt"><path d="${mt}"/></clipPath><path d="${mt}" fill="#f1e8d3"/><g clip-path="url(#mt)">${h}</g><path d="${mt}" fill="none" ${INK}/>
<path d="M${x} ${y} L${rx(392)+2} 392" fill="none" stroke="#8a3b23" stroke-width="1" stroke-dasharray="3 3"/><g fill="none" ${INK}><circle cx="${x+5}" cy="${y-24}" r="5" fill="#4a3b2e"/><path d="M${x+4} ${y-18} L${x} ${y-2} M${x} ${y-2} L${x-6} ${y+10} M${x} ${y-2} L${x+7} ${y+8} M${x+3} ${y-14} L${x+14} ${y-26} M${x+14} ${y-26} l4 -3 M${x+3} ${y-12} L${x-6} ${y-18}"/></g>
${p>=1?`<path d="M178 30 L178 0 L200 8 L178 14" fill="#a8452f" ${INK}/>`:''}`}
else if(t=='knit'){const L=125*p;let sc='';for(let yy=0;yy<L;yy+=10)sc+=`<path d="M136 ${232+yy} l7 8 l7 -8 l7 8 l7 -8" fill="none" stroke="#7a4a2e" stroke-width="1.3"/>`;
s=`<g ${INK}><line x1="40" y1="372" x2="260" y2="372"/><path d="M95 372 L105 300 H195 L205 372" fill="#e9dfcc"/><path d="M108 300 Q96 186 150 172 Q204 186 192 300Z" fill="#fbf7ef"/>
<circle cx="150" cy="140" r="32" fill="#fbf7ef"/><circle cx="150" cy="104" r="12" fill="#c9a27a"/><path d="M134 140 q5 4 10 0 M156 140 q5 4 10 0 M143 154 q7 5 14 0" fill="none"/>
<path d="M118 200 Q120 230 146 222 M182 200 Q180 230 154 222" fill="none"/><line x1="118" y1="190" x2="178" y2="240"/><line x1="182" y1="190" x2="122" y2="240"/>
<rect x="134" y="228" width="32" height="${L+4}" rx="3" fill="#d99a7a"/>${sc}<circle cx="230" cy="352" r="20" fill="#c98b6a"/><path d="M214 342 q16 8 30 -2 M212 356 q18 8 34 -4 M220 334 q4 16 0 36" fill="none" stroke-width="1.2"/><path d="M212 345 Q190 300 162 236" fill="none" stroke="#c98b6a" stroke-width="1.5"/>
<path d="M52 372 L58 330 H100 L106 372Z" fill="#a8823a"/><path d="M60 332 Q79 300 98 332" fill="none" stroke-width="3"/></g>`}
else if(t=='cake'){s=`<g ${INK}>`;
if(p<.5){const lv=300-40*(p*2);s+=`<path d="M48 170 L54 140 Q80 128 106 140 L112 170 L112 255 H48Z" fill="#c8a27a"/><circle cx="80" cy="205" r="20" fill="#f3e9d6"/><text x="80" y="209" font-size="10" text-anchor="middle" fill="#7a4a2e" stroke="none">FLOUR</text>
${p>.15?'<circle cx="215" cy="215" r="20" fill="#c9604f"/><path d="M215 195 q2 -10 8 -12" fill="none"/>':''}${p>.3?'<rect x="190" y="130" width="46" height="56" rx="8" fill="#f3e2b8"/><ellipse cx="213" cy="128" rx="20" ry="9" fill="#c9604f"/><text x="213" y="165" font-size="10" text-anchor="middle" fill="#a8452f" stroke="none">SUGAR</text>':''}
<path d="M70 300 Q150 ${lv-20} 230 300 Q150 300 70 300" fill="#c89a5e" stroke="none"/><path d="M60 290 Q70 372 150 372 Q230 372 240 290Z" fill="#efe6d2"/>${[90,120,150,180,210].map((x,i)=>`<polygon points="${x},318 ${x+8},328 ${x},338 ${x-8},328" fill="${i%2?'#8c9a78':'#c9604f'}" stroke-width="1"/>`).join('')}
<ellipse cx="150" cy="290" rx="90" ry="12" fill="#c89a5e"/><line x1="170" y1="286" x2="215" y2="215" stroke="#8a5a3a" stroke-width="6"/>`}
else if(p<1){const k=(p-.5)*2,h=30+60*k,c=`rgb(${232-30*k|0},${201-60*k|0},${138-60*k|0})`;s+=`<rect x="50" y="200" width="200" height="170" rx="10" fill="#e9dfcc"/><rect x="66" y="216" width="168" height="120" rx="6" fill="#f6efe2"/><line x1="70" y1="320" x2="230" y2="320"/>
<path d="M90 320 L96 ${320-h} H204 L210 320Z" fill="${c}"/><path d="M96 ${320-h} Q150 ${305-h-12*k} 204 ${320-h}" fill="${c}"/>${[110,150,190].map(x=>`<path d="M${x} 190 q8 -12 0 -24 q-8 -12 0 -24" fill="none" stroke="#c9604f" stroke-width="1.5" opacity="${k}"/>`).join('')}`}
else s+=`<ellipse cx="150" cy="350" rx="110" ry="18" fill="#b8c4a0"/><rect x="70" y="240" width="160" height="105" fill="#f3e2b8"/><rect x="70" y="285" width="160" height="12" fill="#c9604f"/>
<path d="M66 240 Q150 222 234 240 L234 252 q-10 14 -20 0 q-10 16 -22 0 q-12 14 -24 0 q-12 16 -24 0 q-12 14 -24 0 q-12 16 -24 0 q-10 14 -20 0Z" fill="#fbf3e2"/><path d="M150 214 q6 -18 18 -22" fill="none"/><circle cx="150" cy="222" r="11" fill="#a8452f"/>`;
s+='</g>'}
else s=plantOld(p,f,150,370,1);
return`<svg viewBox="0 0 300 400" preserveAspectRatio="${t=='stars'?'xMidYMid slice':'xMidYMid meet'}">${s}</svg>`}

const MB='';
const STG=[['seed.png',443,660,130,420,180,120,70],['seed.png',443,660,130,280,180,110,80],['seed.png',443,660,120,70,210,170,110],
['plant.png',736,736,0,440,60,150,40],['plant.png',736,736,75,380,110,210,80],['plant.png',736,736,200,300,130,290,110],['plant.png',736,736,340,220,160,370,150],['plant.png',736,736,490,90,246,500,240]];
const FLF={rose:'hue-rotate(-25deg) saturate(1.8)',tulip:'saturate(1.7)',sunflower:'hue-rotate(18deg) saturate(2.4)',daisy:'grayscale(.7) brightness(1.1)',lavender:'hue-rotate(235deg) saturate(1.5)',bluebell:'hue-rotate(195deg) saturate(1.6)',poppy:'hue-rotate(-35deg) saturate(2.8)'};
function stage(i,f){if(i==7)return`<svg x="0" y="160" width="240" height="340" viewBox="0 0 240 340">${FIMG(f)}</svg>`;const[src,W,H,x,y,cw,ch,dw]=STG[i],dh=dw*ch/cw,img=`<image href="${src}" width="${W}" height="${H}"/>`;
return`<svg x="${(240-dw)/2}" y="${500-dh}" width="${dw}" height="${dh}" viewBox="${x} ${y} ${cw} ${ch}" ${MB}>${img}${i==7?`<clipPath id="fc${f}"><circle cx="555" cy="410" r="62"/><circle cx="675" cy="305" r="58"/><circle cx="595" cy="200" r="80"/></clipPath><g clip-path="url(#fc${f})" style="filter:${FLF[f]}">${img}</g>`:''}</svg>`}
const FLOWERS=[['rose','Rose'],['daisy','Daisy'],['tulip','Tulip'],['sunflower','Sunflower'],['hydrangea','Hydrangea'],['lily','Lily'],['carnation','Carnation'],['lavender','Lavender'],['pansy','Pansy'],['geranium','Geranium'],['calla','Calla lily'],['cyclamen','Cyclamen'],['larkspur','Larkspur']],FLI={rose:'rose.png',daisy:'daisy.png',tulip:'tulip.png',sunflower:'sunflower.png',hydrangea:'hydrangea.png',lily:'lily.png',carnation:'carnation.png',lavender:'lavender.png',pansy:'pansy.png',geranium:'geranium.png',calla:'calla.png',cyclamen:'cyclamen.png',larkspur:'larkspur.png'};
const flk=f=>FLI[f]?f:({bluebell:'larkspur',poppy:'geranium'}[f]||'rose'),FIMG=f=>`<image href="${FLI[flk(f)]}" width="240" height="340"/>`;
S.books.forEach(b=>b.flower=flk(b.flower));S.garden.forEach(g=>g.f=flk(g.f));
const bloom=f=>`<svg viewBox="0 0 240 340">${FIMG(f)}</svg>`;
function plant(p,f,x,y,s){const h=240*s;return`<svg x="${x-h*.24}" y="${y-h}" width="${h*.48}" height="${h}" viewBox="0 0 240 500">${stage(Math.min(7,Math.floor(Math.max(0,p)*7.99)),f)}</svg>`}
function star(x,y,r,big){let o=`<path d="M${x} ${y-r}L${x+r*.16} ${y-r*.16}L${x+r} ${y}L${x+r*.16} ${y+r*.16}L${x} ${y+r}L${x-r*.16} ${y+r*.16}L${x-r} ${y}L${x-r*.16} ${y-r*.16}Z" fill="#e6cf8a"/>`;
if(big)for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;o+=`<line x1="${x}" y1="${y}" x2="${x+Math.cos(a)*r*2.2}" y2="${y+Math.sin(a)*r*2.2}" stroke="#e6cf8a" stroke-width=".4"/>`}return o}
function art(t,p,f){p=Math.min(1,p);let s='';
if(t=='stars'){s='<rect x="-500" width="1300" height="400" fill="#16213d"/><g fill="none" stroke="#c9ad62" stroke-width=".5" opacity=".35">';
for(let r=60;r<=420;r+=45)s+=`<circle cx="60" cy="200" r="${r}"/>`;for(let k=0;k<24;k++){const a=k*Math.PI/12;s+=`<line x1="60" y1="200" x2="${60+Math.cos(a)*450}" y2="${200+Math.sin(a)*450}"/>`}s+='</g>';
const n=Math.round(p*120),pts=[];for(let i=0;i<n;i++){const x=R(i)*600-150,y=R(i+99)*400,k=R(i+7);pts.push([x,y]);s+=k>.85?star(x,y,6+k*5,1):k>.55?star(x,y,3+k*2):`<circle cx="${x}" cy="${y}" r="${.6+k}" fill="#efe2b8"/>`}
for(let i=1;i<n;i++)if(i%6&&Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1])<160)s+=`<line x1="${pts[i-1][0]}" y1="${pts[i-1][1]}" x2="${pts[i][0]}" y2="${pts[i][1]}" stroke="#e6cf8a" stroke-width=".5" opacity=".7"/>`;
if(p>=1){for(let k=0;k<16;k++){const a=k*Math.PI/8,L=k%2?52:78;s+=`<path d="M${60+Math.cos(a-.12)*36} ${200+Math.sin(a-.12)*36}L${60+Math.cos(a)*L} ${200+Math.sin(a)*L}L${60+Math.cos(a+.12)*36} ${200+Math.sin(a+.12)*36}Z" fill="#e6cf8a"/>`}s+='<circle cx="60" cy="200" r="38" fill="#f3e6c4" stroke="#c9ad62"/>'}}
else if(t=='cup'){const u=uid();return`<svg viewBox="0 0 534 1228" preserveAspectRatio="xMidYMid meet"><image href="goblet.png" width="534" height="1228" ${MB}/><clipPath id="gb${u}"><path d="M63 38 L106 150 L126 250 L134 287 L430 287 L436 250 L455 150 L466 38Z"/></clipPath><rect x="0" y="${287-249*p}" width="534" height="400" fill="#6b1f2e" opacity=".82" clip-path="url(#gb${u})"/><path d="M40 ${287-249*p} H500" stroke="#9a3448" stroke-width="3" clip-path="url(#gb${u})"/></svg>`}
else if(t=='cake'){const u=uid(),BC={bowl:[129,597,166,134],flour:[200,258,175,177],cin:[398,330,87,125],sugar:[65,725,140,155],whisk:[63,562,53,162],roll:[50,25,205,150],slice:[372,465,176,130],pie:[425,180,200,125]};
const BK=(c,x,y,w,rot=0,ex='')=>{const[cx,cy,cw,ch]=BC[c],h=w*ch/cw;return`<g transform="rotate(${rot} ${x+w/2} ${y+h/2})"><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${cx} ${cy} ${cw} ${ch}" ${ex}><image href="bake.png" width="736" height="920"/></svg></g>`};
const pour=(c,w,col,dash,svg)=>{const[,,cw,ch]=BC[c]||[0,0,1,1.2],h=w*ch/cw,x=200-w/2,y=95-h/2,a=-125*Math.PI/180,mx=200+h/2*Math.sin(a)*.9,my=95-h/2*Math.cos(a)*.9;
return`<path d="M${mx} ${my} Q${mx-8} ${my+70} 150 278" fill="none" stroke="${col}" stroke-width="${dash?3:7}" stroke-linecap="round" ${dash?'stroke-dasharray="2 6"':''} opacity=".9"/>`+(svg||BK(c,x,y,w,-125))};
const K='stroke="#4a3b2e" stroke-width="2" stroke-linejoin="round"',st=Math.floor(p*10);let o='';
if(st<6){const m=`<mask id="bw${u}"><rect width="300" height="400" fill="#fff"/><ellipse cx="151" cy="277" rx="90" ry="30"/><rect x="160" y="236" width="40" height="40"/></mask>`;
o=m+`<g mask="url(#bw${u})">${BK('bowl',55,245,190)}</g><ellipse cx="151" cy="277" rx="89" ry="29" fill="#efe6d2" ${K}/>`;
if(p>=.1)o+=`<ellipse cx="148" cy="284" rx="${st>=4?78:50}" ry="${st>=4?17:12}" fill="${st>=4?'#ecd9b4':'#f8f3e8'}" stroke="#d9cdb5"/>`;
if(p>=.2)for(let i=0;i<14;i++)o+=`<circle cx="${110+R(i+3)*80}" cy="${276+R(i+9)*14}" r="1.6" fill="#8a4a2a"/>`;
if(p>=.3)o+='<circle cx="135" cy="282" r="9" fill="#f2b33d" stroke="#c98a1d"/><circle cx="162" cy="286" r="9" fill="#f2b33d" stroke="#c98a1d"/>';
if(p>=.5)for(let i=0;i<10;i++)o+=`<rect x="${115+R(i+31)*70}" y="${278+R(i+37)*10}" width="3" height="3" fill="#fff" stroke="#ccc" stroke-width=".5"/>`;
o+=[()=>'',()=>pour('flour',110,'#f8f3e8'),()=>pour('cin',60,'#8a4a2a',1),
()=>`<path d="M118 150 q14 -26 30 0 l-5 -6 -5 6 -5 -6 -5 6 -5 -6z" fill="#f3ead8" ${K}/><path d="M156 150 q16 -26 30 0 l-5 6 -5 -6 -5 6 -5 -6 -5 6z" fill="#f3ead8" ${K} transform="rotate(25 170 150)"/><path d="M150 160 q-6 12 0 18 q6 -6 0 -18" fill="#f2b33d"/><path d="M150 180 Q150 230 150 270" stroke="#f2b33d" stroke-width="4" stroke-dasharray="6 10"/>`,
()=>pour('',80,'#fbfbf6',0,`<g transform="rotate(-125 200 95)"><path d="M172 60 L228 60 L224 130 Q200 140 176 130Z" fill="#f3ead8" ${K}/><path d="M228 72 q22 6 0 40" fill="none" ${K} stroke-width="5"/><path d="M176 70 L168 58 L180 60" fill="#f3ead8" ${K}/>${[185,200,215].map(x=>`<polygon points="${x},98 ${x+6},105 ${x},112 ${x-6},105" fill="#5b7fa6"/>`).join('')}<rect x="178" y="118" width="44" height="5" fill="#c9604f"/></g>`),
()=>pour('sugar',100,'#ffffff',1)][st]()}
else if(st<7)o=`<mask id="bx${u}"><rect width="300" height="400" fill="#fff"/><rect x="160" y="236" width="45" height="40"/></mask><g mask="url(#bx${u})">${BK('bowl',55,245,190)}</g><ellipse cx="151" cy="279" rx="86" ry="26" fill="#c8955a"/>${[...Array(12)].map((_,i)=>`<circle cx="${100+R(i+81)*100}" cy="${268+R(i+83)*20}" r="1.5" fill="#8a5a2e"/>`).join('')}<path d="M105 283 q45 -18 95 -2 M120 292 q32 -12 64 0" fill="none" stroke="#a8743d" stroke-width="2"/><clipPath id="wc${u}"><rect width="300" height="272"/></clipPath><g clip-path="url(#wc${u})">${BK('whisk',140,169,45,188)}</g><ellipse cx="152" cy="272" rx="16" ry="4" fill="none" stroke="#8a5a2e" stroke-width="1.5"/>`;
else if(st<8)o=BK('roll',35,190,230)+'<path d="M40 330 h20 M240 300 h20" stroke="#4a3b2e" stroke-width="1.5"/>';
else if(p<.95){const g=(p-.8)/.15;o=`<rect x="45" y="130" width="210" height="240" rx="14" fill="#b5523b" ${K}/><rect x="45" y="130" width="210" height="44" rx="14" fill="#9a4330" ${K}/>${[90,130,170,210].map(x=>`<circle cx="${x}" cy="152" r="9" fill="#f3e2b8" ${K}/>`).join('')}
<rect x="68" y="195" width="164" height="140" rx="10" fill="#3a2a1e" ${K}/><rect x="74" y="201" width="152" height="128" rx="7" fill="#f0a24a" opacity="${.35+g*.5}"/>${BK('pie',85,240,130)}<rect x="74" y="201" width="152" height="128" rx="7" fill="none" stroke="#fff6" stroke-width="3"/>
${[110,150,190].map(x=>`<path d="M${x} 120 q8 -12 0 -24 q-8 -12 0 -24" fill="none" stroke="#c9604f" stroke-width="2" opacity="${g}"/>`).join('')}<line x1="110" y1="370" x2="110" y2="392" ${K}/><line x1="190" y1="370" x2="190" y2="392" ${K}/>`}
else{o=BK('slice',40,240,220);if(p>=1){for(let i=0;i<18;i++)o+=`<rect x="${85+R(i+61)*135}" y="${255+R(i+67)*22-(R(i+61)*135)*.08}" width="6" height="2" rx="1" fill="${['#c9604f','#5b7fa6','#8c9a78','#f2b33d'][i%4]}" transform="rotate(${R(i+71)*180} ${88+R(i+61)*135} ${256+R(i+67)*22})"/>`;
[[105,262],[145,256],[185,250]].forEach(([x,y])=>o+=`<circle cx="${x}" cy="${y+4}" r="11" fill="#fbf3e2" stroke="#e0d2b8"/><path d="M${x} ${y-8} q4 -14 12 -16" fill="none" stroke="#5a4636" stroke-width="1.5"/><circle cx="${x}" cy="${y-4}" r="7" fill="#b8323a" stroke="#7a1f25"/>`)}}
return`<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid meet">${o}</svg>`}
else if(t=='plant')return`<svg viewBox="0 0 240 500" preserveAspectRatio="xMidYMid meet">${stage(Math.min(7,Math.floor(p*7.99)),f)}</svg>`;
else s=CLIMB_KNIT(t,p);
return`<svg viewBox="0 0 300 400" preserveAspectRatio="${t=='stars'?'xMidYMid slice':'xMidYMid meet'}">${s}</svg>`}
const CLIMB_KNIT=(t,p)=>oldArt(t,p).replace(/^<svg[^>]*>|<\/svg>$/g,'');
/* ---------- views ---------- */
function render(){const b=cur(),bs=document.body;bs.className=b?'bk':'hm';if(b){const g=BG[b.bg];bs.style.setProperty('--img',`url(${g.img})`);bs.style.setProperty('--bar',g.bar);bs.style.setProperty('--acc',g.acc)}else bs.removeAttribute('style');
$('#pop').style.display='none';const SEL='.pane,.ed,.side,.plan',sig=[V.b,V.L,V.R,V.ch].join('|'),sc=sig==render.sig?$$(SEL).map(e=>e.scrollTop):[];render.sig=sig;
$('#app').innerHTML=b?bookV(b):V.page=='bunnies'?bunniesV():homeV();$$(SEL).forEach((e,i)=>{if(sc[i])e.scrollTop=sc[i]});if(V.focus){const f=document.querySelector(`textarea[data-id="${V.focus}"],input[data-id="${V.focus}"]`);V.focus=null;f&&f.focus({preventScroll:true})}if(b)stats()}
const LEAF=w=>`<svg viewBox="0 0 20 30" width="${w}"><path d="M10 29 V3 M10 9 q-7 -2 -8 -8 q6 1 8 8 M10 15 q7 -2 8 -8 q-6 1 -8 8 M10 21 q-7 -2 -8 -8 q6 1 8 8 M10 27 q7 -2 8 -8 q-6 1 -8 8" fill="none" stroke="#d9b45a" stroke-width="1.1"/></svg>`;
function vine(n,cls){let st='',o='';for(let i=0;i<n;i++){const x=30+Math.sin(i*.7)*12,y=i*22+10,d=i%2?1:-1,lx=x+d*14,ly=y+6;st+=`L${x} ${y} `;
o+=`<ellipse cx="${lx}" cy="${ly}" rx="13" ry="7" fill="${['#4f7a3a','#6f9a4a','#a9b97a','#3f6b34'][i%4]}" stroke="#24391b" stroke-width="1" transform="rotate(${d*35+15} ${lx} ${ly})"/><line x1="${x}" y1="${y}" x2="${lx+d*9}" y2="${ly+2}" stroke="#24391b" stroke-width=".7"/>`}
return`<svg class="vine ${cls}" viewBox="0 0 60 ${n*22+20}" width="60"><path d="M30 0 ${st}" fill="none" stroke="#4a3b22" stroke-width="2"/>${o}</svg>`}
const K1='stroke="#2a1d14" stroke-width="1.5"';
const CUP=`<svg viewBox="0 0 70 56" width="76"><path d="M8 10 H52 L48 42 Q30 50 12 42Z" fill="#f3ead8" ${K1}/><path d="M52 16 q14 2 2 18" fill="none" stroke="#f3ead8" stroke-width="5"/>${[14,24,34,44].map(x=>`<circle cx="${x}" cy="15" r="1.8" fill="#b8323a"/>`).join('')}<path d="M30 42 q-2 -12 4 -20 M31 33 q-8 -4 -10 -8 M33 28 q8 -2 10 -8" fill="none" stroke="#3f6b3a" stroke-width="1.6"/><ellipse cx="30" cy="50" rx="27" ry="4" fill="#e6dccb" ${K1}/></svg>`;
const POT=`<svg viewBox="0 0 120 86" width="120"><path d="M20 40 q-20 4 -6 26" fill="none" stroke="#2a1d14" stroke-width="8"/><path d="M20 40 q-20 4 -6 26" fill="none" stroke="#f3ead8" stroke-width="5"/><ellipse cx="54" cy="56" rx="34" ry="26" fill="#f3ead8" ${K1}/><path d="M86 54 q18 -4 26 -24 l-6 0 q-8 14 -20 16" fill="#f3ead8" ${K1}/><ellipse cx="54" cy="31" rx="19" ry="5" fill="#f3ead8" ${K1}/><circle cx="54" cy="23" r="4" fill="#f3ead8" ${K1}/>
<path d="M40 70 q6 -20 16 -26 M48 56 q-8 -2 -10 -9 M52 50 q8 -4 8 -11 M60 68 q4 -12 12 -16 M64 60 q8 2 10 -3 M34 60 q2 -6 -2 -10" fill="none" stroke="#3f6b3a" stroke-width="1.8"/><ellipse cx="54" cy="82" rx="30" ry="3" fill="#0006"/></svg>`;
const FRAME=`<svg viewBox="0 -12 64 90" width="70"><path d="M22 6 L32 -8 L42 6" fill="none" stroke="#9a7a4a" stroke-width="1.5"/><rect x="2" y="4" width="60" height="74" fill="#7a5232" ${K1}/><rect x="9" y="11" width="46" height="60" fill="#efe6d2"/>${plantOld(1,'poppy',32,66,.17)}</svg>`;
const lie=(c,w)=>`<div class="lie" style="--c:${c};width:${w}px"></div>`;
const pot=f=>`<svg class="pot" viewBox="0 0 110 200">${plantOld(1,f,55,150,.42)}${plantOld(.7,f,34,150,.32)}${plantOld(.8,f,78,150,.36)}<polygon points="22,145 88,145 80,198 30,198" fill="#b8693a" ${K1}/><rect x="18" y="140" width="74" height="12" rx="3" fill="#c97a45" ${K1}/></svg>`;
const inkT=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+(n>>8&255)*.59+(n&255)*.11)>150?'#2a1d14':'#f6ecd6'};
function homeV(){const[f,...r]=[...S.books].sort((a,b)=>b.updated-a.updated);
return`<header class="top"><h1>My Library</h1><span id="sync"></span><button data-act="newbook">+ New book</button><button data-act="logout">Log out</button></header>
<div class="lib"><img src="shelf.jpg" alt=""><div class="bcover" data-act="bunnies" title="Open Plot Bunnies">${RIMG('fluffy',0)}<b>Plot Bunnies</b><small>${(S.ideas||[]).length} idea${(S.ideas||[]).length==1?'':'s'}</small></div><div class="srow">
${f?`<div class="lcover" data-act="open" data-id="${f.id}" style="--c:${f.color};color:${inkT(f.color)}"><b>${esc(f.title)}</b><small>${total(f).toLocaleString()} words</small><button class="del" data-act="delbook" data-id="${f.id}">✕</button></div>`:''}
${r.map(x=>{const h=R(x.id.charCodeAt(0)*7+x.id.charCodeAt(1));return`<div class="spine" data-act="open" data-id="${x.id}" title="${esc(x.title)}" style="--c:${x.color};color:${inkT(x.color)};height:${74+h*18}%;width:${3.4+h*1.4}cqw"><span>${esc(x.title)}</span></div>`}).join('')}
${S.garden.map(g=>`<div class="gpot" title="${esc(g.book)}, ${g.date}">${bloom(g.f)}<img src="pot.png" alt=""></div>`).join('')}</div></div>
<h2 class="gh">Progress garden</h2><div class="garden">${S.garden.map(g=>`<figure>${bloom(g.f)}<figcaption>${esc(g.book)}<br>${g.date}</figcaption></figure>`).join('')||'<p>Turn on the word tracker with the growing plant graphic and hit a session target to grow flowers here and on your bookshelf.</p>'}</div>`}
const PANES=[['manuscript','Manuscript'],['plan','Planning'],['notes','Notes']];
function bookV(b){return`<header class="top"><button data-act="home">← Library</button><input class="btitle" data-f="title" value="${esc(b.title)}">
<select data-act="exp"><option value="">Export…</option>${opt([['epub','EPUB'],['doc','Word (.doc)'],['html','HTML'],['md','Markdown'],['txt','Plain text'],['pdf','PDF (print)']])}</select>
<button data-act="set">⚙ Settings</button></header>${V.set?`<div class="settings">
<label>Cover colour <input type="color" data-f="color" value="${b.color}"></label>
<label><input type="checkbox" data-f="track" data-r ${b.track?'checked':''}> Word tracker</label>${b.track?`<label>Book target <input type="number" data-f="target" value="${b.target}"></label><label>Session target <input type="number" data-f="sessTarget" value="${b.sessTarget}"></label>`:''}
<label><input type="checkbox" data-f="gram" data-r ${b.gram?'checked':''}> Grammar checker</label>${b.gram?`<label>Language <select data-f="lang">${opt(LANGS,b.lang)}</select></label><button data-act="dict">📖 Dictionary</button>`:''}</div>`:''}${V.snd?soundV():''}
<nav class="tabs">${PANES.map(([k,n])=>`<button data-act="tab" data-k="${k}" class="${V.L==k?'on':''}">${n}</button>`).join('')}<span style="flex:1"></span><button data-act="snd">Sound &amp; font</button><button data-act="bgpick">Background</button><button data-act="split">${V.R?'✕ Close split':'⇆ Split screen'}</button>${V.R?` Other side: <select data-act="R">${opt(PANES,V.R)}</select>`:''}</nav>
<div id="stats"></div><main class="panes"><div class="pane" style="${V.R?`flex:0 0 ${V.sw||50}%`:''}">${pane(b,V.L)}</div>${V.R?`<div class="divider" title="Drag to resize"></div><div class="pane">${pane(b,V.R)}</div>`:''}</main>`}
const pane=(b,k)=>k=='plan'?planV(b):k=='notes'?notesV(b):msV(b);
function stats(){const b=cur(),e=$('#stats');if(!b||!e)return;$$('.wc').forEach(w=>w.textContent=words(chap(w.dataset.id)?.html)+' words');
if(!b.track){e.style.display='none';$$('.art').forEach(a=>{a.innerHTML='';a.parentNode.classList.remove('wm')});return}e.style.display='';
const t=total(b),s=sess(b),sw=Math.max(0,t-s.start),p=b.sessTarget>0?sw/b.sessTarget:0,k=(S.tc?'c':'o')+b.theme;
if(e.dataset.k!=k){e.dataset.k=k;e.innerHTML=S.tc?`<button data-act="tcol" title="Show tracker">▸</button> Session <progress id="sp1"></progress> <b id="sw1"></b> / <span id="st1"></span> words`
:`<button data-act="tcol" title="Hide tracker">▾</button> Book <progress id="bp"></progress> <b id="bw"></b> / <input type="number" class="tg" data-f="target" value="${b.target}"> · Session <progress id="sp1"></progress> <b id="sw1"></b> / <input type="number" class="tg" data-f="sessTarget" value="${b.sessTarget}"> words
<button data-act="newsess">New session</button> Graphic <select data-f="theme" data-r>${opt(THEMES,b.theme)}</select>${b.theme=='plant'?` Flower <select data-f="flower">${opt(FLOWERS,flk(b.flower))}</select>`:''}`}
const q=id=>e.querySelector('#'+id),sp=q('sp1');q('sw1').textContent=sw;if(q('st1'))q('st1').textContent=b.sessTarget;sp.max=b.sessTarget||1;sp.value=Math.min(sw,sp.max);
if(q('bp')){q('bp').max=b.target||1;q('bp').value=Math.min(t,q('bp').max);q('bw').textContent=t.toLocaleString()}
if(b.theme=='plant'&&p>=1&&!s.planted)A.plant();
$$('.art').forEach(a=>{a.className='art'+(b.theme=='stars'?' full':'');a.parentNode.classList.toggle('wm',b.theme!='stars');a.innerHTML=art(b.theme,p,b.flower)})}
function msV(b){const pts=b.plan.points,P=id=>pts.find(p=>p.id==id),c=b.chapters.find(x=>x.id==V.ch)||b.chapters[0],p=P(c.pt),nums=id=>b.chapters.map((c,i)=>c.pt==id?i+1:0).filter(Boolean).join(', ');V.ch=c.id;
return`<div class="ms"><aside class="side ${V.side?'':'shut'}"><button data-act="side">${V.side?'«':'»'}</button>${V.side?`<h3>Chapters</h3>
<ol>${b.chapters.map((x,i)=>{const q=P(x.pt);return`<li draggable="true" data-chli="${x.id}" data-act="goto" data-id="${x.id}" class="${x.id==c.id?'on':''}" style="border-left:6px solid ${q?q.color:'#ccc'}">${i+1}. ${esc(x.title)}${q?`<small>${esc(q.name)}</small>`:''}${x.desc?`<em>${esc(x.desc)}</em>`:''}</li>`}).join('')}</ol><button data-act="addch">+ Chapter</button>`:''}</aside>
<div class="edw"><div class="art"></div><section class="ed"><div class="tb"><button data-act="edit">✎ Editing ${V.edit?'▴':'▾'}</button>${V.edit?`<select data-act="pb"><option value="">Page break…</option>${opt(PB)}</select>
<button data-act="mk" data-k="red">🖍 Red pen</button><button data-act="mk" data-k="re">◆ Restructure</button><button data-act="unmark">⌫ Clear mark</button>
<button data-act="blk">▣ Make block</button><button data-act="movesel">⇄ Move text</button><button data-act="split2">✂ Split chapter</button>${b.gram?'<button data-act="gram">✓ Grammar</button><button data-act="dict">📖 Dictionary</button>':''}`:''}</div>
<article class="chap" data-id="${c.id}"><div class="ptnote" style="background:${p?p.color:'#eee'}">${p?`${esc(p.name)} · chapters ${nums(p.id)}`:'Not assigned to a structure point'}</div>
<input class="ctitle" data-o="chapters" data-id="${c.id}" data-f="title" data-r value="${esc(c.title)}">
<div class="crow"><select data-o="chapters" data-id="${c.id}" data-f="pt" data-r><option value="">Structure point…</option>${opt(pts.map(x=>[x.id,esc(x.name)]),c.pt)}</select><span class="wc" data-id="${c.id}"></span>
<button data-act="movech" data-id="${c.id}">Move chapter</button><button data-act="delch" data-id="${c.id}">Delete chapter</button></div>
<div class="page" contenteditable="true" spellcheck="${b.gram?'false':'true'}" lang="${b.lang}" data-o="chapters" data-id="${c.id}" data-f="html">${c.html}</div></article>
${b.gram?'<div id="gram" class="gram"></div>':''}</section><div class="wcfloat"><span class="wc" data-id="${c.id}"></span></div><div class="jump"><button data-act="top" title="To top">⤒</button><button data-act="bottom" title="To bottom">⤓</button></div></div></div>`}
function planV(b){const P=b.plan,has=x=>P.formats.includes(x),cn=id=>b.chapters.map((c,i)=>[c,i]).filter(([c])=>(c.pt||'')==id),
chip=([c,i],col)=>`<span class="chip" draggable="true" data-chip="${c.id}" style="background:${col}">${i+1}. ${esc(c.title)}</span>`;
return`<div class="plan"><h2>Planning</h2><div class="overview"><label>Description<textarea data-f="plan.desc" placeholder="What is this story about?">${esc(P.desc||'')}</textarea></label><label>Overall arc<textarea data-f="plan.arc" placeholder="How does the story change from beginning to end?">${esc(P.arc||'')}</textarea></label></div><div class="row"><label>Structure name <input data-f="plan.name" data-r value="${esc(P.name)}"></label>
<label>Template <select data-act="struct">${opt(SN,P.type)}</select></label><span>Formats: ${FMT.map(([k,n])=>`<label><input type="checkbox" data-act="fmt" data-k="${k}" ${has(k)?'checked':''}> ${n}</label>`).join(' ')}</span>${has('beats')?`<label>Plot points view <select data-f="plan.bv" data-r>${opt([['chapter','Grouped by chapter'],['list','One list with chapter markers']],P.bv||'chapter')}</select></label>`:''}</div>
<h3>${esc(P.name)}: structure points and chapter groups</h3><div class="points">${P.points.map(p=>`<div class="pt" data-ptdrop="${p.id}" style="border-color:${p.color}">
<div class="pth"><button class="dot" data-act="cyc" data-id="${p.id}" title="Change colour" style="background:${p.color}"></button><input data-o="plan.points" data-id="${p.id}" data-f="name" data-r value="${esc(p.name)}"><button data-act="delpt" data-id="${p.id}">✕</button></div>
<div class="chips">${cn(p.id).map(x=>chip(x,p.color)).join('')}<button data-act="addchs" data-id="${p.id}">+ Add chapters</button></div>
${has('bullets')?`<textarea rows="8" placeholder="• beats (one per line)" data-o="plan.points" data-id="${p.id}" data-f="text">${esc(p.text)}</textarea>`:''}${has('beats')?`<div class="beats" data-bpt="${p.id}">${(()=>{const bs=P.beats.filter(x=>x.pt==p.id),cols=Object.fromEntries(b.chapters.map((c,i)=>[c.id,i])),
row=(x,mk)=>`<div class="beat" data-beat="${x.id}"><span class="bdrag" draggable="true" data-bd="${x.id}" title="Drag to move">⠿</span>${mk?`<select data-o="plan.beats" data-id="${x.id}" data-f="ch" data-r title="Chapter" style="background:${x.ch?p.color:'#bbb'}"><option value="">–</option>${opt(b.chapters.map((c,i)=>[c.id,'Ch '+(i+1)]),x.ch)}</select>`:''}<textarea data-o="plan.beats" data-id="${x.id}" data-f="t" placeholder="Plot point">${esc(x.t)}</textarea><button data-act="delbeat" data-id="${x.id}">✕</button></div>`;
return (P.bv||'chapter')=='list'?bs.map(x=>row(x,1)).join('')+`<button data-act="addbeat" data-id="${p.id}">+ Plot point</button>`
:[...cn(p.id),[{id:'',title:'Not linked to a chapter'},-1]].map(([c,i])=>(()=>{const k=p.id+':'+c.id,shut=(P.bcol||{})[k],mine=bs.filter(x=>(x.ch||'')==c.id||(!c.id&&x.ch&&cols[x.ch]==null));return`<div class="bch" data-bch="${c.id}" data-bpt2="${p.id}" style="--c:${p.color}"><b class="bh" data-act="bcol" data-k="${k}">${shut?'▸':'▾'} ${i<0?c.title:`Chapter ${i+1}: ${esc(c.title)}`} <small>(${mine.length})</small></b>${shut?'':mine.map(x=>row(x)).join('')+`<button data-act="addbeat" data-id="${p.id}" data-ch="${c.id}">+ Plot point</button>`}</div>`})()).join('')})()}</div>`:''}</div>`).join('')}
<div class="pt" data-ptdrop=""><b>Unassigned</b><div class="chips">${cn('').map(x=>chip(x,'#ddd')).join('')}</div></div></div><button data-act="addpt">+ Structure point</button>
<h3>Chapter descriptions</h3>${b.chapters.map((c,i)=>`<div class="chd"><b>${i+1}. ${esc(c.title)}</b><input placeholder="Add a description (shows in the chapter list)" data-o="chapters" data-id="${c.id}" data-f="desc" data-r value="${esc(c.desc)}"></div>`).join('')}
${has('timeline')?`<h3>Timeline</h3><div class="timeline">${P.points.map(p=>`<div class="tl" style="--c:${p.color}"><b>${esc(p.name)}</b><small>${cn(p.id).map(([c,i])=>'Ch '+(i+1)).join(', ')}</small><div>${esc(p.text).replace(/\n/g,'<br>')}</div></div>`).join('')}</div>`:''}
${has('stickies')?`<h3>Sticky notes <button data-act="addst">+ Note</button></h3><div class="board">${P.stickies.map(s=>`<div class="sticky" data-sid="${s.id}" style="left:${s.x}px;top:${s.y}px;background:${s.c}"><div class="sh">⠿<button data-act="delst" data-id="${s.id}">✕</button></div><textarea data-o="plan.stickies" data-id="${s.id}" data-f="t">${esc(s.t)}</textarea></div>`).join('')}</div>`:''}
<h3>Character cards <button data-act="addcc">+ Character</button></h3><div class="cards">${P.chars.map(c=>{const rest=CF.filter(([k])=>!(k in c));return`<div class="card">${CF.filter(([k])=>k in c).map(([k,n,ta])=>`<label>${n}${ta?`<textarea data-o="plan.chars" data-id="${c.id}" data-f="${k}">${esc(c[k])}</textarea>`:`<input data-o="plan.chars" data-id="${c.id}" data-f="${k}" value="${esc(c[k])}">`}</label>`).join('')}
${rest.length?`<select data-act="addf" data-id="${c.id}"><option value="">Add ▾</option>${opt(rest.map(([k,n])=>[k,n]))}</select>`:''} <button data-act="delcc" data-id="${c.id}">Delete</button></div>`}).join('')}</div></div>`}
function cite(r){const a=esc(r.author||'Author'),t=`<i>${esc(r.title||'Title')}</i>`,y=esc(r.year||'n.d.'),p=esc(r.pub),u=esc(r.url),ac=esc(r.acc);
return{APA:`${a} (${y}). ${t}. ${p}.${u?' '+u:''}`,MLA:`${a}. ${t}. ${p}, ${y}.${u?' '+u+'.':''}`,Chicago:`${a}. ${t}. ${p}, ${y}.${u?' '+u+'.':''}`,Harvard:`${a} (${y}) ${t}. ${p}.${u?` Available at: ${u}${ac?` (Accessed: ${ac})`:''}.`:''}`}[r.style||'APA']}
const notesV=b=>`<div class="notes"><h2>Notes</h2>${(()=>{const cc=b.chapters.find(x=>x.id==V.ch)||b.chapters[0],id=V.nch=='general'?null:V.nch||cc.id,c=b.chapters.find(x=>x.id==id)||cc;
return`<label>Notes for <select data-act="nch">${opt([['','Current chapter: '+esc(cc.title)],['general','General book notes'],...b.chapters.map((x,i)=>[x.id,`Chapter ${i+1}: ${esc(x.title)}`])],V.nch||'')}</select></label>`+(V.nch=='general'?`<div class="page" contenteditable="true" data-f="notes">${b.notes||'<p><br></p>'}</div>`:`<div class="page" contenteditable="true" data-o="chapters" data-id="${c.id}" data-f="notes">${c.notes||'<p><br></p>'}</div>`)})()}
<h2>References <button data-act="addref">+ Reference</button></h2>${b.refs.map(r=>`<div class="ref"><div class="rf">${RF.map(([k,n])=>`<input placeholder="${n}" data-o="refs" data-id="${r.id}" data-f="${k}" data-r value="${esc(r[k])}">`).join('')}</div>
<div class="cite"><select data-o="refs" data-id="${r.id}" data-f="style" data-r>${opt(['APA','MLA','Chicago','Harvard'],r.style)}</select> <span id="c${r.id}">${cite(r)}</span> <button data-act="copyref" data-id="${r.id}">Copy</button> <button data-act="delref" data-id="${r.id}">✕</button></div></div>`).join('')}</div>`;

/* ---------- helpers ---------- */
const sync=n=>n&&n.dispatchEvent(new Event('input',{bubbles:true}));
const topOf=(pg,n)=>{if(n===pg)return null;while(n&&n.parentNode!==pg)n=n.parentNode;return n};
function modal(h,ok){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="box">${h}<p><button class="ok">OK</button> <button class="x">Cancel</button></p></div>`;document.body.append(m);m.querySelector('.x').onclick=()=>m.remove();m.querySelector('.ok').onclick=()=>{ok(m);m.remove()};return m}
function pick(forCh,cb){const m=modal(`<h3>Move to…</h3><label>Book <select class="tb">${opt(S.books.map(x=>[x.id,esc(x.title)]),V.b)}</select></label><label>${forCh?'Place after':'Chapter'} <select class="tc"></select></label>${forCh?'':'<label>Position <select class="tp"><option value="end">End of chapter</option><option value="start">Start of chapter</option></select></label>'}`,
m=>cb(S.books.find(x=>x.id==m.querySelector('.tb').value),m.querySelector('.tc').value,m.querySelector('.tp')?.value));
const fill=()=>{const x=S.books.find(x=>x.id==m.querySelector('.tb').value);m.querySelector('.tc').innerHTML=(forCh?'<option value="">(at the start)</option>':'')+opt(x.chapters.map(c=>[c.id,esc(c.title)]))};m.querySelector('.tb').onchange=fill;fill()}
function wrap(cls,attr={}){const r=LR;if(!r||r.collapsed)return alert('Select some text first');const pg=E(r.commonAncestorContainer).closest('.page');const el=document.createElement('span');el.className=cls;for(const k in attr)el.setAttribute(k,attr[k]);el.append(r.extractContents());r.insertNode(el);LR=null;$('#pop').style.display='none';sync(pg)}
const dl=(n,d,t)=>{const a=document.createElement('a');a.href=URL.createObjectURL(d instanceof Blob?d:new Blob([d],{type:t}));a.download=n;a.click()};
const PBCSS='.pb{border:0;text-align:center;margin:1.5em 0}.pb-line{border-top:1px solid #999}.pb-stars:after{content:"* * *"}.pb-fleuron:after{content:"❦"}.pb-dinkus:after{content:"⁂"}.pb-space{height:3em}.pb-page{page-break-after:always}';
function exportBook(b,f){const n=b.title.replace(/[^\p{L}\p{N} _-]+/gu,'').trim()||'book',chs=b.chapters,body=chs.map(c=>`<h2>${esc(c.title)}</h2>${clean(c.html).innerHTML}`).join('');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(b.title)}</title><style>body{font:12pt 'Cormorant Garamond',Georgia,serif;max-width:40em;margin:auto}h2{page-break-before:always}${PBCSS}</style></head><body><h1>${esc(b.title)}</h1>${body}</body></html>`;
if(f=='html')dl(n+'.html',html,'text/html');else if(f=='doc')dl(n+'.doc',html,'application/msword');
else if(f=='txt')dl(n+'.txt',b.title+'\n\n'+chs.map(c=>c.title+'\n\n'+plain(c.html)).join('\n\n\n'),'text/plain');
else if(f=='md')dl(n+'.md','# '+b.title+'\n\n'+chs.map(c=>'## '+c.title+'\n\n'+plain(c.html).replace(/\n/g,'\n\n')).join('\n\n'),'text/markdown');
else if(f=='pdf'){const w=open('');if(!w)return alert('Allow pop-ups to print to PDF');w.document.write(html);w.document.close();w.print()}
else if(f=='epub'){if(!window.JSZip)return alert('EPUB library not loaded');const z=new JSZip(),xs=new XMLSerializer(),x=h=>[...clean(h).childNodes].map(c=>xs.serializeToString(c)).join(''),id='urn:uuid:'+b.id;
z.file('mimetype','application/epub+zip',{compression:'STORE'});z.file('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
const pg=(t,bd)=>`<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>${esc(t)}</title><style>${PBCSS}</style></head><body>${bd}</body></html>`;
chs.forEach((c,i)=>z.file(`OEBPS/c${i}.xhtml`,pg(c.title,`<h2>${esc(c.title)}</h2>${x(c.html)}`)));
z.file('OEBPS/nav.xhtml',pg('Contents',`<nav epub:type="toc"><h1>Contents</h1><ol>${chs.map((c,i)=>`<li><a href="c${i}.xhtml">${esc(c.title)}</a></li>`).join('')}</ol></nav>`));
z.file('OEBPS/content.opf',`<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="bid">${id}</dc:identifier><dc:title>${esc(b.title)}</dc:title><dc:language>${b.lang}</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0,19)}Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>${chs.map((c,i)=>`<item id="c${i}" href="c${i}.xhtml" media-type="application/xhtml+xml"/>`).join('')}</manifest><spine>${chs.map((c,i)=>`<itemref idref="c${i}"/>`).join('')}</spine></package>`);
z.generateAsync({type:'blob',mimeType:'application/epub+zip'}).then(bl=>dl(n+'.epub',bl))}}

/* ---------- actions ---------- */
const A={
home(){V={};render()},open(el){const b=S.books.find(x=>x.id==el.dataset.id);b.updated=Date.now();V={b:b.id,L:'manuscript',R:'',side:true,ch:b.chapters[0]?.id,nch:''};save();render()},
newbook(){const t=prompt('Book title','Untitled');if(t){const b=newBook(t);S.books.push(b);A.open({dataset:{id:b.id}})}},
delbook(el,e){e.stopPropagation();if(confirm('Delete this book?')){S.books=S.books.filter(x=>x.id!=el.dataset.id);save();render()}},
bgpick(){const b=cur(),m=modal(`<h3>Choose a background</h3><div class="bgs">${Object.entries(BG).map(([k,v])=>`<button data-k="${k}" class="${k==b.bg?'on':''}" style="background-image:url(${v.img})"><span>${v.n}</span></button>`).join('')}</div>`,()=>{});
m.querySelector('.bgs').onclick=e=>{const k=e.target.closest('[data-k]')?.dataset.k;if(!k)return;b.bg=k;b.plan.points.forEach((p,i)=>p.color=BG[k].pal[i%7]);save();m.remove();render()}},
async logout(){if(window.cloudFlush)await cloudFlush();if(window.sb)await sb.auth.signOut();localStorage.removeItem('wdesk');location.reload()},
bold(){document.execCommand('bold')},ital(){document.execCommand('italic')},undl(){document.execCommand('underline')},tcol(){S.tc=!S.tc;save();stats()},
addbeat(el){const id=uid();cur().plan.beats.push({id,pt:el.dataset.id,ch:el.dataset.ch||'',t:''});V.focus=id;save();render()},bcol(el){const P=cur().plan;P.bcol=P.bcol||{};P.bcol[el.dataset.k]=!P.bcol[el.dataset.k];save();render()},delbeat(el){const P=cur().plan;P.beats=P.beats.filter(x=>x.id!=el.dataset.id);save();render()},
resolve(){const m=MK;if(!m)return;const pg=m.closest('.page');m.replaceWith(...m.childNodes);MK=null;$('#mkpop').style.display='none';sync(pg)},editcmt(){const m=MK;if(!m)return;const t=prompt('Edit comment',m.title);if(t){m.title=t;sync(m.closest('.page'))}$('#mkpop').style.display='none'},
tab(el){V.L=el.dataset.k;render()},split(){V.R=V.R?'':V.L=='manuscript'?'plan':'manuscript';render()},R(el){V.R=el.value;render()},set(){V.set=!V.set;render()},side(){V.side=!V.side;render()},edit(){V.edit=!V.edit;render()},
cyc(el){const b=cur(),p=b.plan.points.find(x=>x.id==el.dataset.id),pal=BG[b.bg].pal;p.color=pal[(pal.indexOf(p.color)+1)%pal.length];save();render()},
addf(el){const c=cur().plan.chars.find(x=>x.id==el.dataset.id);if(el.value)c[el.value]='';save();render()},
addchs(el){const b=cur(),id=el.dataset.id;modal(`<h3>Add chapters</h3>${b.chapters.map((c,i)=>`<label><input type="checkbox" value="${c.id}" ${c.pt==id?'checked':''}> ${i+1}. ${esc(c.title)}</label>`).join('')}`,m=>{m.querySelectorAll('input').forEach(x=>{const c=chap(x.value);if(x.checked)c.pt=id;else if(c.pt==id)c.pt=''});save();render()})},
dict(){const b=cur(),m=modal(`<h3>📖 Dictionary</h3><p>Names and terms the grammar checker won't flag.<br>Type one and press Enter.</p><div style="display:flex;gap:6px"><input class="dw" placeholder="Add a term" style="flex:1"><button class="da">Add</button></div><ul class="dl"></ul>`,m=>add(m.querySelector('.dw'))),ul=m.querySelector('.dl'),add=inp=>{const v=inp.value.trim();if(v&&!b.dict.includes(v))b.dict.push(v);inp.value='';save();draw()},
draw=()=>ul.innerHTML=b.dict.map((w,i)=>`<li>${esc(w)} <button data-i="${i}">✕</button></li>`).join('');draw();const inp=m.querySelector('.dw');inp.focus();
inp.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();add(inp)}};m.querySelector('.da').onclick=()=>{add(inp);inp.focus()};ul.onclick=e=>{const i=e.target.dataset.i;if(i!=null){b.dict.splice(i,1);save();draw()}}},
exp(el){const f=el.value;el.value='';if(f)exportBook(cur(),f)},
addch(){const b=cur(),c=newCh(b.chapters.length+1);b.chapters.push(c);V.ch=c.id;save();render()},
delch(el){const b=cur();if(!confirm('Delete this chapter?'))return;b.chapters=b.chapters.filter(c=>c.id!=el.dataset.id);if(!b.chapters.length)b.chapters.push(newCh(1));save();render()},
goto(el){V.ch=el.dataset.id;render()},
top(){$('.ed').scrollTo({top:0,behavior:'smooth'})},bottom(){const e=$('.ed');e.scrollTo({top:e.scrollHeight,behavior:'smooth'})},
pb(el){const v=el.value;el.value='';const r=LR;if(!v)return;if(!r)return alert('Click in the text first');const pg=E(r.startContainer).closest('.page'),n=topOf(pg,r.startContainer),hr=document.createElement('hr'),p=document.createElement('p');hr.className='pb pb-'+v;p.innerHTML='<br>';n?n.after(hr,p):pg.append(hr,p);sync(pg)},
cmt(){if(!LR||LR.collapsed)return alert('Select some text first');const r=LR,t=prompt('Comment');LR=r;if(t)wrap('cmt',{title:t})},
mk(el){wrap('mk mk-'+el.dataset.k)},
unmark(){const n=LR&&E(LR.startContainer).closest('.mk,.cmt,.blk');if(!n)return alert('Put the cursor inside a mark, comment or block');const pg=n.closest('.page');n.querySelector(':scope>.blk-h')?.remove();n.replaceWith(...n.childNodes);sync(pg)},
blk(){const r=LR;if(!r||r.collapsed)return alert('Select some text first');const pg=E(r.commonAncestorContainer).closest('.page'),k=document.createElement('div');k.className='blk';k.innerHTML=HANDLE;k.append(r.extractContents());
if(r.startContainer===pg)r.insertNode(k);else{const t=topOf(pg,r.startContainer);t?t.after(k):pg.append(k)}sync(pg)},
up(el){const k=el.closest('.blk'),p=k.previousElementSibling;if(p)k.after(p);sync(k.closest('.page'))},down(el){const k=el.closest('.blk'),n=k.nextElementSibling;if(n)n.after(k);sync(k.closest('.page'))},
movesel(){const r=LR;if(!r||r.collapsed)return alert('Select some text first');const src=E(r.commonAncestorContainer).closest('.page');
pick(0,(tb,cid,pos)=>{const d=document.createElement('div');d.append(r.extractContents());sync(src);const c=tb.chapters.find(x=>x.id==cid);c.html=pos=='start'?d.innerHTML+c.html:c.html+d.innerHTML;save();render()})},
movech(el){const b=cur();pick(1,(tb,after)=>{const i=b.chapters.findIndex(c=>c.id==el.dataset.id),[c]=b.chapters.splice(i,1);tb.chapters.splice(after?tb.chapters.findIndex(x=>x.id==after)+1:0,0,c);if(!b.chapters.length)b.chapters.push(newCh(1));if(!tb.plan.points.some(p=>p.id==c.pt))c.pt='';if(tb!==b)V.ch=null;save();render()})},
split2(){const r=LR,pg=r&&E(r.startContainer).closest('.page[data-o=chapters][data-f=html]');if(!pg)return alert('Click in the chapter where it should split');const b=cur(),i=b.chapters.findIndex(c=>c.id==pg.dataset.id),c=b.chapters[i],x=r.cloneRange();
x.setEnd(pg,pg.childNodes.length);const d=document.createElement('div');d.append(x.extractContents());c.html=pg.innerHTML;const t=prompt('Title for the new chapter',c.title+' (part 2)');const nc={...newCh(0),title:t||c.title+' (part 2)',html:d.innerHTML||'<p><br></p>',pt:c.pt};b.chapters.splice(i+1,0,nc);V.ch=nc.id;save();render()},
newsess(){const b=cur();S.sess[b.id]={date:new Date().toDateString(),start:total(b),planted:false};save();stats()},
plant(){const b=cur();S.garden.push({f:b.flower,book:b.title,date:new Date().toLocaleDateString('en-GB')});sess(b).planted=true;save();stats();const t=document.createElement('div');t.className='toast';t.textContent='🌸 Session complete! Your flower is now on your bookshelf.';document.body.append(t);setTimeout(()=>t.remove(),4000)},
struct(el){const b=cur(),old=b.plan.points;setStruct(b,el.value);b.plan.points.forEach((p,i)=>p.text=old[i]?.text||'');b.chapters.forEach(c=>{const i=old.findIndex(p=>p.id==c.pt);c.pt=b.plan.points[i]?.id||''});save();render()},
fmt(el){const f=cur().plan.formats,k=el.dataset.k;f.includes(k)?f.splice(f.indexOf(k),1):f.push(k);save();render()},
addpt(){const b=cur(),p=b.plan.points,id=uid();p.push({id,name:'New point',color:BG[b.bg].pal[p.length%7],text:''});V.focus=id;save();render()},
delpt(el){const b=cur();b.plan.points=b.plan.points.filter(p=>p.id!=el.dataset.id);b.chapters.forEach(c=>{if(c.pt==el.dataset.id)c.pt=''});save();render()},
range(el){const s=prompt('Chapter numbers for this point (e.g. 1-5, 8)');if(!s)return;const b=cur();s.split(',').forEach(x=>{const[a,z]=x.split('-').map(Number);for(let i=a;i<=(z||a);i++)if(b.chapters[i-1])b.chapters[i-1].pt=el.dataset.id});save();render()},
addst(){const s=cur().plan.stickies;s.push({id:uid(),t:'',x:20+s.length*25%400,y:20+s.length*20%300,c:['#fff3a8','#ffd6e7','#d3f9d8','#d0ebff'][s.length%4]});save();render()},
delst(el){const P=cur().plan;P.stickies=P.stickies.filter(s=>s.id!=el.dataset.id);save();render()},
addcc(){cur().plan.chars.push({id:uid(),name:''});save();render()},delcc(el){const P=cur().plan;if(confirm('Delete character?')){P.chars=P.chars.filter(c=>c.id!=el.dataset.id);save();render()}},
addref(){cur().refs.push({id:uid(),style:'APA'});save();render()},delref(el){const b=cur();b.refs=b.refs.filter(r=>r.id!=el.dataset.id);save();render()},
copyref(el){navigator.clipboard?.writeText($('#c'+el.dataset.id).textContent)}};

/* ---------- events ---------- */
function onIn(e){const t=e.target,b=cur();if(t.dataset.act=='vol'){S.snd.vol=+t.value;if(AMB)AMB.m.gain.value=S.snd.vol*.7;save();return}if(e.type=='change'&&t.tagName=='SELECT'&&t.dataset.act)return A[t.dataset.act](t);const f=t.dataset.f,root=t.dataset.root?S:b;if(!f||!root)return;
if(e.type=='input'&&(t.tagName=='SELECT'||t.type=='checkbox'))return;if(e.type=='change'&&(t.tagName=='SELECT'||t.type=='checkbox'))snap();
const o=t.dataset.o?t.dataset.o.split('.').reduce((a,k)=>a[k],root).find(x=>x.id==t.dataset.id):root;
let v=t.isContentEditable?(t.querySelector('.gerr')?(()=>{const d=document.createElement('div');d.innerHTML=t.innerHTML;d.querySelectorAll('.gerr').forEach(n=>n.replaceWith(...n.childNodes));return d.innerHTML})():t.innerHTML):t.type=='checkbox'?t.checked:t.type=='number'?+t.value:t.value;if(f=='dict')v=v.split(',').map(s=>s.trim()).filter(Boolean);
const k=f.split('.'),last=k.pop();k.reduce((a,x)=>a[x],o)[last]=v;if(f=='bg')b.plan.points.forEach((p,i)=>p.color=BG[v].pal[i%7]);if(b)b.updated=Date.now();save();stats();if(e.type=='change'&&'r' in t.dataset)render()}
addEventListener('input',onIn);addEventListener('change',onIn);
addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(t&&t.tagName!='SELECT')A[t.dataset.act]?.(t,e)});
addEventListener('mousedown',e=>{if(e.target.closest('.tb button,.blk-h,#pop'))e.preventDefault()});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&s.anchorNode&&E(s.anchorNode)?.closest('.page'))LR=s.getRangeAt(0).cloneRange();const p=$('#pop');if(s.rangeCount&&!s.isCollapsed&&E(s.anchorNode)?.closest('.page')){const r=s.getRangeAt(0).getBoundingClientRect();p.style.cssText=`display:flex;left:${r.left}px;top:${Math.max(0,r.top-44)}px`}else p.style.display='none'});
addEventListener('dblclick',e=>{const c=e.target.closest('.cmt');if(!c)return;const t=prompt('Edit comment (leave empty to remove)',c.title);if(t===null)return;const pg=c.closest('.page');t?c.title=t:c.replaceWith(...c.childNodes);sync(pg)});
addEventListener('dragstart',e=>{const t=e.target;if(t.nodeType!=1)return;if(t.matches('.blk-h b'))D={blk:t.closest('.blk')};else if(t.dataset.chli)D={ch:t.dataset.chli};else if(t.dataset.chip)D={chip:t.dataset.chip};else if(t.dataset.bd)D={beat:t.dataset.bd};if(D)e.dataTransfer.setData('text/plain','')});
addEventListener('dragover',e=>{if(D)e.preventDefault()});addEventListener('dragend',()=>D=null);
addEventListener('drop',e=>{if(!D)return;e.preventDefault();snap();const b=cur(),t=e.target.nodeType==1?e.target:e.target.parentElement;
if(D.blk){const pg=t.closest('.page');if(pg){const cp=document.caretPositionFromPoint?.(e.clientX,e.clientY),r=cp?{n:cp.offsetNode}:{n:document.caretRangeFromPoint?.(e.clientX,e.clientY)?.startContainer},src=D.blk.closest('.page'),n=topOf(pg,r.n);n&&n!==D.blk?n.before(D.blk):pg.append(D.blk);sync(pg);if(src!==pg)sync(src)}}
else if(D.ch){const li=t.closest('[data-chli]');if(li&&li.dataset.chli!=D.ch){const a=b.chapters,[c]=a.splice(a.findIndex(x=>x.id==D.ch),1);a.splice(a.findIndex(x=>x.id==li.dataset.chli),0,c);save();render()}}
else if(D.beat){const a=b.plan.beats,row=t.closest('[data-beat]'),grp=t.closest('[data-bch]'),box=t.closest('[data-bpt]');if(row&&row.dataset.beat==D.beat||!box){D=null;return}const[x]=a.splice(a.findIndex(y=>y.id==D.beat),1);x.pt=box.dataset.bpt;if(grp)x.ch=grp.dataset.bch;const ti=row?a.findIndex(y=>y.id==row.dataset.beat):-1;ti<0?a.push(x):a.splice(ti,0,x);save();render()}
else if(D.chip){const p=t.closest('[data-ptdrop]');if(p){chap(D.chip).pt=p.dataset.ptdrop;save();render()}}D=null});
addEventListener('pointerdown',e=>{const d=e.target.closest('.divider');if(!d)return;e.preventDefault();const box=d.parentNode.getBoundingClientRect(),L=d.previousElementSibling,mv=v=>{V.sw=Math.min(70,Math.max(30,(v.clientX-box.left)/box.width*100));L.style.flex=`0 0 ${V.sw}%`},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&!e.altKey&&'biu'.includes(k)&&k.length==1&&e.target.closest?.('.page')){e.preventDefault();document.execCommand({b:'bold',i:'italic',u:'underline'}[k])}});
addEventListener('pointerdown',e=>{const el=e.target.closest('.sticky');if(!el||e.target.closest('textarea,button'))return;e.preventDefault();const s=cur().plan.stickies.find(x=>x.id==el.dataset.sid),ox=e.clientX-s.x,oy=e.clientY-s.y;
const mv=v=>{s.x=Math.max(0,v.clientX-ox);s.y=Math.max(0,v.clientY-oy);el.style.left=s.x+'px';el.style.top=s.y+'px'},up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);save()};addEventListener('pointermove',mv);addEventListener('pointerup',up)});
S.snd=S.snd||{type:false,amb:'',vol:.5,font:'garamond'};
let AC,AMB=null;const ac=()=>{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state=='suspended')AC.resume();return AC};
const noiseBuf=(a,sec,fn)=>{const b=a.createBuffer(1,a.sampleRate*sec,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=fn(w,l,i/d.length)}return b};
function tick(enter){const a=ac(),t=a.currentTime,v=S.snd.vol;
const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=noiseBuf(a,enter?.09:.035,(w,l,p)=>w*Math.pow(1-p,enter?3:7));f.type='bandpass';f.frequency.value=enter?900:1800+Math.random()*1600;f.Q.value=1.4;g.gain.value=v*1.4;s.connect(f).connect(g).connect(a.destination);s.start(t);
const o=a.createOscillator(),og=a.createGain();o.frequency.value=enter?90:140+Math.random()*40;og.gain.setValueAtTime(v*.35,t);og.gain.exponentialRampToValueAtTime(.001,t+.06);o.connect(og).connect(a.destination);o.start(t);o.stop(t+.07);
if(enter){const b=a.createOscillator(),bg=a.createGain();b.frequency.value=2093;bg.gain.setValueAtTime(.001,t+.12);bg.gain.exponentialRampToValueAtTime(v*.18,t+.13);bg.gain.exponentialRampToValueAtTime(.001,t+1.4);b.connect(bg).connect(a.destination);b.start(t+.12);b.stop(t+1.5)}}
function ambience(kind){if(AMB){AMB.stop();AMB=null}if(!kind)return;const a=ac(),m=a.createGain();m.gain.value=S.snd.vol*.7;m.connect(a.destination);const rain=kind=='rain';
const n=a.createBufferSource();n.buffer=noiseBuf(a,5,(w,l)=>rain?w*.5:l*3.5);n.loop=true;const f=a.createBiquadFilter();f.type=rain?'lowpass':'bandpass';f.frequency.value=rain?1600:420;const ng=a.createGain();ng.gain.value=rain?.3:.12;n.connect(f).connect(ng).connect(m);n.start();
let alive=true;const chirp=()=>{if(!alive)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain(),base=1700+Math.random()*2600,k=2+Math.floor(Math.random()*5),gap=.08+Math.random()*.08;g.gain.value=0;o.connect(g).connect(m);
for(let i=0;i<k;i++){const s=t+i*gap;o.frequency.setValueAtTime(base*(i%2?1.08:1),s);o.frequency.exponentialRampToValueAtTime(base*(1.15+Math.random()*.6),s+gap*.7);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(rain?.06:.1,s+.01);g.gain.linearRampToValueAtTime(0,s+gap*.85)}
o.start(t);o.stop(t+k*gap+.05);setTimeout(chirp,(rain?1800:700)+Math.random()*(rain?5000:2600))};chirp();
let ins=null;if(rain){ins=a.createOscillator();const ig=a.createGain(),lfo=a.createOscillator(),lg=a.createGain();ins.frequency.value=4300;ig.gain.value=.012;lfo.frequency.value=22;lg.gain.value=.012;lfo.connect(lg).connect(ig.gain);ins.connect(ig).connect(m);ins.start();lfo.start()}
AMB={m,stop(){alive=false;n.stop();ins&&ins.stop();m.disconnect()}}}
addEventListener('pointerdown',()=>{if(S.snd.amb&&!AMB)ambience(S.snd.amb)},{once:true});
addEventListener('keydown',e=>{if(S.snd.type&&e.target.closest?.('.page')&&(e.key.length==1||e.key=='Enter'||e.key=='Backspace'))tick(e.key=='Enter')});
const soundV=()=>`<div class="settings"><label>Writing font <select data-act="wfont">${opt([['garamond','Elegant (Garamond)'],['typewriter','Typewriter']],S.snd.font)}</select></label>
<label><input type="checkbox" data-act="tw" ${S.snd.type?'checked':''}> Typewriter sounds</label>
<label>Ambience <select data-act="amb">${opt([['','Off'],['birds','Birdsong'],['rain','Rainforest']],S.snd.amb)}</select></label>
<label>Volume <input type="range" min="0" max="1" step=".05" data-act="vol" value="${S.snd.vol}"></label></div>`;
Object.assign(A,{snd(){V.snd=!V.snd;render()},wfont(el){S.snd.font=el.value;save();document.body.classList.toggle('tw',el.value=='typewriter')},
tw(){S.snd.type=!S.snd.type;save()},amb(el){S.snd.amb=el.value;save();ambience(el.value)}});
document.body.classList.toggle('tw',S.snd.font=='typewriter');
let MK=null;const MKN={'mk-red':'Red pen edit','mk-fact':'Fact check needed','mk-re':'Restructure','mk-rw':'Rewrite'};
addEventListener('click',e=>{const p=$('#mkpop'),m=e.target.closest&&e.target.closest('.page .cmt,.page .mk,.page .gerr');if(e.target.closest&&e.target.closest('#mkpop'))return;if(!m){p.style.display='none';MK=null;return}
MK=m;const c=m.classList.contains('cmt'),r=m.getBoundingClientRect();p.innerHTML=m.classList.contains('gerr')?`<span>${esc(m.dataset.msg)}</span>${JSON.parse(m.dataset.rep||'[]').map(x=>`<button data-act="gfix" data-r="${esc(x)}">${esc(x)}</button>`).join('')}<button data-act="gdict">Add to dictionary</button><button data-act="gign">Ignore</button>`:c?`<i>“${esc(m.title)}”</i><button data-act="editcmt">Edit</button><button data-act="resolve">✓ Resolve</button>`:`<span>${MKN[[...m.classList].find(x=>MKN[x])]||'Marker'}</span><button data-act="resolve">Remove marker</button>`;
p.style.cssText=`display:flex;left:${Math.max(8,r.left)}px;top:${r.bottom+6}px`},true);
addEventListener('input',e=>{if(e.inputType!='insertText'||e.data!='-'||!e.target.closest||!e.target.closest('.page'))return;const s=getSelection();if(!s.rangeCount)return;const r=s.getRangeAt(0),n=r.startContainer,o=r.startOffset;if(n.nodeType!=3||o<2||n.data.slice(o-2,o)!='--')return;
n.data=n.data.slice(0,o-2)+'—'+n.data.slice(o);const nr=document.createRange();nr.setStart(n,o-1);nr.collapse(true);s.removeAllRanges();s.addRange(nr);sync(e.target.closest('.page'))});
const IDC=['#f3d9b1','#e8c3b9','#cfdcc0','#c9d7e8','#f0e2a8','#e3cfe6','#d8c7b0','#f6efe2'];
const WCDEFS=`<svg width="0" height="0" style="position:absolute"><defs>
<filter id="wcf" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7" result="d"/><feGaussianBlur in="d" stdDeviation="1.1" result="b"/>
<feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="2" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.55 1.12" result="ga"/><feComposite in="b" in2="ga" operator="in"/></filter>
<filter id="wcl"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.5"/></filter>
<radialGradient id="fur" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#d9bf9c"/><stop offset=".7" stop-color="#bf9c76"/><stop offset="1" stop-color="#a5805c"/></radialGradient>
<radialGradient id="ear" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#eab3ae"/><stop offset="1" stop-color="#d79b97" stop-opacity=".4"/></radialGradient></defs></svg>`;
const RI={lie:'rab-lie.png',grey:'rab-grey.png',fluffy:'rab-fluffy.png',patch:'rab-patch.png',liedown:'rab-liedown.png',leaf:'rab-leaf.png',black:'rab-black.png'},RIMG=(n,w)=>`<img class="rab" src="${RI[n]}" alt="" style="width:${w}px">`;
const RABBIT_OLD=(w,flip)=>{const sh=`<ellipse cx="60" cy="88" rx="34" ry="25"/><ellipse cx="28" cy="92" rx="9" ry="8"/><path d="M78 46 q-8 -34 3 -42 q11 5 4 42z"/><path d="M90 48 q8 -32 19 -36 q7 9 -9 40z"/><ellipse cx="88" cy="64" rx="21" ry="18"/><ellipse cx="74" cy="111" rx="11" ry="4"/><ellipse cx="50" cy="111" rx="11" ry="4"/>`;
return`<svg class="rab" viewBox="0 0 120 124" width="${w}" style="${flip?'transform:scaleX(-1)':''}"><ellipse cx="62" cy="117" rx="48" ry="6" fill="#9ab37a" opacity=".45" filter="url(#wcf)"/>
<g filter="url(#wcf)"><g fill="#9c7a58" stroke="#8a6848" stroke-width="2.6" stroke-linejoin="round" opacity=".55">${sh}</g><g fill="url(#fur)" opacity=".95">${sh}</g><ellipse cx="28" cy="92" rx="8" ry="7" fill="#fbf7ef"/><path d="M80 43 q-4 -26 1 -33 q6 4 2 33z M93 46 q6 -25 14 -29 q3 7 -8 30z" fill="url(#ear)"/>
<ellipse cx="97" cy="72" rx="9" ry="6" fill="#f1e6d6"/><ellipse cx="52" cy="80" rx="18" ry="10" fill="#e3cdb0" opacity=".6"/><ellipse cx="70" cy="100" rx="22" ry="6" fill="#8f6c4c" opacity=".35"/></g>

<circle cx="94" cy="59" r="2.6" fill="#2a1d14"/><circle cx="94.8" cy="58.2" r=".7" fill="#fff"/><path d="M107 66 l3 1.5 l-3 1.5z" fill="#c97a78"/><path d="M103 70 l12 -3 M103 72 l12 2" stroke="#6b5440" stroke-width=".5"/></svg>`};
const CARROT=`<svg viewBox="0 0 60 120" width="30"><g filter="url(#wcf)" stroke="#6b5440" stroke-width=".8" stroke-linejoin="round" opacity=".92"><path d="M22 40 L30 116 L38 40 Q30 32 22 40z" fill="#e8893a"/><path d="M26 60 h6 M27 78 h5 M28 95 h4" stroke-width="1"/><path d="M30 38 q-14 -20 -8 -34 q8 12 8 34 q2 -24 12 -32 q4 14 -12 32 q14 -16 22 -10 q-6 12 -22 10" fill="#7fa05a"/></g></svg>`;
const SPRIG=`<svg viewBox="0 0 80 60" width="60"><g filter="url(#wcf)" stroke="#6b5440" stroke-width=".7" fill="#9ab37a" opacity=".9"><path d="M4 56 Q40 40 76 8" fill="none"/>${[[18,48,-20],[30,40,25],[42,32,-25],[54,24,25],[66,15,-20]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4" transform="rotate(${r} ${x} ${y})"/>`).join('')}<circle cx="74" cy="8" r="4" fill="#f3e2b8"/></g></svg>`;
const idea=el=>S.ideas.find(i=>i.id==el.dataset.id);
function ideaV(x){const R=`data-root="S" data-o="ideas" data-id="${x.id}"`,plot=x.type=='plot';
return`<div class="idea" style="--ic:${x.color}"><i class="ear l"></i><i class="ear r"></i><div class="ih"><span class="itype">${plot?'Plot idea':'Character idea'}</span><span class="sw"><button class="dot sm cur" title="Change colour" data-act="icp" data-id="${x.id}" style="background:${x.color}"></button>${V.icp==x.id?`<span class="swpop">${IDC.map(c=>`<button class="dot sm" data-act="icol" data-id="${x.id}" data-c="${c}" style="background:${c}${c==x.color?';box-shadow:0 0 0 2px #5a4636':''}"></button>`).join('')}</span>`:''}</span></div>
<input class="ititle" ${R} data-f="title" placeholder="${plot?'Working title':'Character name'}" value="${esc(x.title)}">
${plot?`<label>Description<textarea class="big" ${R} data-f="desc" placeholder="What is this story about?">${esc(x.desc||'')}</textarea></label><label class="ist">Rough structure <select data-act="istruct" data-id="${x.id}"><option value="">None</option>${opt(SN,x.st)}</select></label>
${x.pts.map((p,i)=>`<div class="ipt"><input ${R} data-f="pts.${i}.name" value="${esc(p.name)}"><textarea ${R} data-f="pts.${i}.text" placeholder="What happens here?">${esc(p.text)}</textarea></div>`).join('')}${x.st=='custom'?`<button data-act="iaddpt" data-id="${x.id}">+ Point</button>`:''}
<label>Overall arc<textarea class="big" ${R} data-f="arc" placeholder="How does the story change from beginning to end?">${esc(x.arc||'')}</textarea></label>
<h4>Characters</h4>${(x.chars||[]).map((c,ci)=>`<div class="ichar"><div class="ibox"><input ${R} data-f="chars.${ci}.name" placeholder="Character name" value="${esc(c.name||'')}"><button data-act="idelch" data-id="${x.id}" data-i="${ci}" title="Remove character">✕</button></div>${CF.slice(1).filter(([k])=>k in c).map(([k,n,ta])=>`<label>${n}${ta?`<textarea ${R} data-f="chars.${ci}.${k}">${esc(c[k])}</textarea>`:`<input ${R} data-f="chars.${ci}.${k}" value="${esc(c[k])}">`}</label>`).join('')}${CF.slice(1).some(([k])=>!(k in c))?`<select data-act="iaddcf" data-id="${x.id}" data-i="${ci}"><option value="">Add ▾</option>${opt(CF.slice(1).filter(([k])=>!(k in c)).map(([k,n])=>[k,n]))}</select>`:''}</div>`).join('')}<button data-act="iaddch" data-id="${x.id}">+ Character</button>
<h4>Ideas</h4>${x.boxes.map((bx,i)=>`<div class="ibox"><span class="mv"><button data-act="boxmv" data-id="${x.id}" data-i="${i}" data-d="-1" title="Move up" ${i?'':'disabled'}>▲</button><button data-act="boxmv" data-id="${x.id}" data-i="${i}" data-d="1" title="Move down" ${i<x.boxes.length-1?'':'disabled'}>▼</button></span><textarea ${R} data-f="boxes.${i}.t" placeholder="A stray idea…">${esc(bx.t)}</textarea><button data-act="delbox" data-id="${x.id}" data-i="${i}" title="Remove box">✕</button></div>`).join('')}<button data-act="addbox" data-id="${x.id}">+ Idea box</button>`
:`${CF.slice(1).filter(([k])=>k in x.c).map(([k,n,ta])=>`<label>${n}${ta?`<textarea ${R} data-f="c.${k}">${esc(x.c[k])}</textarea>`:`<input ${R} data-f="c.${k}" value="${esc(x.c[k])}">`}</label>`).join('')}
${CF.slice(1).some(([k])=>!(k in x.c))?`<select data-act="iaddf" data-id="${x.id}"><option value="">Add ▾</option>${opt(CF.slice(1).filter(([k])=>!(k in x.c)).map(([k,n])=>[k,n]))}</select>`:''}`}
<div class="ifoot"><button data-act="startbook" data-id="${x.id}">Start book</button><button data-act="delidea" data-id="${x.id}">Delete</button></div></div>`}
const bunniesV=()=>`<header class="top"><button data-act="home">← Library</button><h1>Plot Bunnies</h1></header><section class="bunnies">${WCDEFS}
<div class="bhead">${RIMG('leaf',96)}<div><h2>Plot Bunnies</h2><p>Little ideas that might grow into books.</p><button data-act="addidea" data-k="plot">+ Plot idea</button> <button data-act="addidea" data-k="char">+ Character idea</button></div><span style="flex:1"></span>${SPRIG}${CARROT}${CARROT}${RIMG('patch',92)}${RIMG('lie',170)}</div>
<div class="ideas">${(S.ideas||[]).map(ideaV).join('')||`<p class="empty">${RIMG('black',150)}<br>No plot bunnies yet. Add one whenever an idea hops into your head.</p>`}</div></section>`;
Object.assign(A,{
addidea(el){(S.ideas=S.ideas||[]).unshift(el.dataset.k=='plot'?{id:uid(),type:'plot',title:'',color:IDC[0],st:'',pts:[],boxes:[{t:''}]}:{id:uid(),type:'char',title:'',color:IDC[2],c:{}});save();render()},
delidea(el){if(confirm('Delete this plot bunny?')){S.ideas=S.ideas.filter(x=>x.id!=el.dataset.id);save();render()}},
icol(el){idea(el).color=el.dataset.c;V.icp=null;save();render()},icp(el){V.icp=V.icp==el.dataset.id?null:el.dataset.id;render()},bunnies(){V={page:'bunnies'};render()},
istruct(el){const x=idea(el);x.pts=(el.value=='custom'?x.pts:(STRUCTS[el.value]||[]).map((n,i)=>({name:n,text:x.pts[i]?.text||''})));x.st=el.value;save();render()},
iaddpt(el){idea(el).pts.push({name:'New point',text:''});save();render()},
addbox(el){idea(el).boxes.push({t:''});save();render()},delbox(el){idea(el).boxes.splice(+el.dataset.i,1);save();render()},
iaddf(el){if(el.value)idea(el).c[el.value]='';save();render()},iaddch(el){const x=idea(el);(x.chars=x.chars||[]).push({name:''});save();render()},idelch(el){if(confirm('Remove this character?')){idea(el).chars.splice(+el.dataset.i,1);save();render()}},iaddcf(el){if(el.value)idea(el).chars[+el.dataset.i][el.value]='';save();render()},
boxmv(el){const a=idea(el).boxes,i=+el.dataset.i,j=i+ +el.dataset.d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];save();render()},
startbook(el){const x=idea(el),t=prompt('Title for your new book',x.type=='plot'?x.title:'');if(t===null)return;const nb=newBook(t.trim()||'Untitled');
if(x.type=='plot'){if(x.st&&x.pts.length){nb.plan.type=x.st;nb.plan.points=x.pts.map((p,i)=>({id:uid(),name:p.name,color:BG[nb.bg].pal[i%7],text:p.text}))}
nb.plan.desc=x.desc||'';nb.plan.arc=x.arc||'';nb.plan.chars=(x.chars||[]).map(c=>({...c,id:uid()}));const bx=x.boxes.filter(b=>b.t.trim());if(bx.length){nb.plan.stickies=bx.map((b,i)=>({id:uid(),t:b.t,x:20+(i%4)*190,y:20+Math.floor(i/4)*170,c:['#fff3a8','#ffd6e7','#d3f9d8','#d0ebff'][i%4]}));nb.plan.formats.push('stickies')}}
else nb.plan.chars=[{id:uid(),name:x.title,...x.c}];
S.ideas=S.ideas.filter(y=>y.id!=x.id);S.books.push(nb);save();A.open({dataset:{id:nb.id}})},
nch(el){V.nch=el.value;render()},
gfix(el){const m=MK;if(!m)return;const pg=m.closest('.page');m.replaceWith(document.createTextNode(el.dataset.r));$('#mkpop').style.display='none';sync(pg)},
gdict(){const m=MK,b=cur();if(!m)return;const w=m.textContent.trim(),pg=m.closest('.page');if(w&&!b.dict.some(d=>d.toLowerCase()==w.toLowerCase()))b.dict.push(w);
pg.querySelectorAll('.gerr').forEach(n=>{if(n.textContent.trim().toLowerCase()==w.toLowerCase())n.replaceWith(...n.childNodes)});$('#mkpop').style.display='none';save()},
gign(){const m=MK;if(!m)return;m.replaceWith(...m.childNodes);$('#mkpop').style.display='none'},
async gram(){const b=cur(),pg=$('.page[data-f=html]'),out=$('#gram');if(!pg||!out)return;pg.querySelectorAll('.gerr').forEach(n=>n.replaceWith(...n.childNodes));pg.normalize();
const map=[];let txt='',last=null,n;const w=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.blk-h')?2:1});
while(n=w.nextNode()){const blk=n.parentElement.closest('p,div,li,h1,h2,h3,blockquote')||pg;if(last&&blk!==last)txt+='\n\n';last=blk;map.push([txt.length,n]);txt+=n.data}
out.textContent='Checking this chapter…';
try{const j=await(await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text:txt.slice(0,20000),language:b.lang})})).json();
const ign=b.dict.map(w=>w.toLowerCase());let cnt=0;
for(const m of j.matches.slice().reverse()){const word=txt.substr(m.offset,m.length);if(ign.includes(word.toLowerCase()))continue;
const e=map.filter(([s])=>s<=m.offset).pop();if(!e)continue;const[s,node]=e;if(m.offset+m.length>s+node.data.length)continue;
const r=document.createRange();r.setStart(node,m.offset-s);r.setEnd(node,m.offset-s+m.length);const sp=document.createElement('span');sp.className='gerr'+(m.rule&&m.rule.issueType=='misspelling'?' sp':'');
sp.dataset.msg=m.message;sp.dataset.rep=JSON.stringify(m.replacements.slice(0,4).map(x=>x.value));r.surroundContents(sp);cnt++}
out.textContent=cnt?`${cnt} suggestion${cnt>1?'s':''} underlined in this chapter. Click an underlined word to fix it, ignore it, or add it to your dictionary.`:'No issues found in this chapter 🎉'}catch(e){out.textContent='Grammar service unreachable.'}}});
A.undo=()=>{const u=UNDO.pop();$('#undo')?.remove();if(!u)return;const o=JSON.parse(u);S=o.S;V=o.V;UNDO.pending=false;save();render();if(UNDO.length)undoToast()};
'iaddch idelch iaddcf boxmv addidea delidea icol istruct iaddpt addbox delbox iaddf startbook gfix gdict newbook delbook addch delch pb cmt mk unmark blk up down movesel movech split2 plant struct fmt addpt delpt addchs addst delst addcc delcc addf addref delref resolve editcmt addbeat delbeat cyc bgpick dict newsess'.split(' ').forEach(n=>{const f=A[n];if(f)A[n]=function(...a){snap();return f.apply(this,a)}});
render();
