// Interactive lesson drawings. Every scene is drawn in code on a 480x400 stage.
(() => {
const C={cob:'#4a6cf7',cor:'#ff7354',yel:'#ffd24a',sky:'#a5d8ff',crm:'#f3e6c4',wht:'#fff',grn:'#5cc98b',ink:'#141414',gry:'#c9c3b4',pnk:'#ffc2b3'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mix=(c,t,a)=>{const h=x=>[1,3,5].map(i=>parseInt((x.length<5?'#'+[...x.slice(1)].map(q=>q+q).join(''):x).slice(i,i+2),16)),p=h(c),q=h(t);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*a).toString(16).padStart(2,'0')).join('')};
const P=(pts,f,x='')=>`<polygon points="${pts.map(p=>p.map(n=>n.toFixed(1)).join()).join(' ')}" fill="${f}" ${x}/>`;
const X=.866,H=.5;
// isometric box: x,y is the front bottom corner; w goes right, d goes left, h goes up. l, r and t are drawings on its faces
function box(x,y,w,d,h,c,o={}){
  const R=[x+w*X,y-w*H],L=[x-d*X,y-d*H],K=[x+(w-d)*X,y-(w+d)*H],s=o.sh??14,up=p=>[p[0],p[1]-h];
  return (s?P([[x,y],R,[R[0]+s*X,R[1]+s*H],[x+s*X,y+s*H]],C.ink,'stroke="none"'):'')+
  P([L,[x,y],[x,y-h],up(L)],mix(c,'#fff',.18))+P([[x,y],R,up(R),[x,y-h]],mix(c,'#000',.16))+P([[x,y-h],up(R),up(K),up(L)],mix(c,'#fff',.45))+
  (o.l?`<g transform="matrix(${X} ${H} 0 1 ${L[0]} ${L[1]-h})">${o.l}</g>`:'')+(o.r?`<g transform="matrix(${X} -${H} 0 1 ${x} ${y-h})">${o.r}</g>`:'')}
const rc=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const ci=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const ln=(x1,y1,x2,y2,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${e}/>`;
const tx=(x,y,t,z=15,f=C.ink,e='')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${f}" ${e}>${esc(t)}</text>`;
// label card, sized to its text after drawing
const lb=(x,y,t,sub='',f=C.wht)=>`<g class="lb" data-x="${x}" data-y="${y}">${rc(0,0,9,9,C.ink,5,'class="s"')}${rc(0,0,9,9,f,5,'class="b"')}${tx(0,0,t,16)}${sub?tx(0,0,sub,13,'#4b473d','class="su"'):''}</g>`;
const mv=(a,b,t,f=C.yel,slow)=>`<g class="mv${slow?' sl':''}" style="--a:${a[0]}px,${a[1]}px;--b:${b[0]}px,${b[1]}px">${t?lb(0,0,t,'',f).replace('class="lb"','class="lb fr"'):ci(0,0,9,f)}</g>`;
const road=(a,b,on)=>ln(...a,...b,`stroke-width="13" stroke="${C.ink}" stroke-linecap="round"`)+ln(...a,...b,`stroke-width="8" stroke="${on?C.yel:C.crm}" stroke-linecap="round"`)+(on?ln(...a,...b,'class="flow" stroke-width="2"'):'');
const arr=(a,b,c=C.ink,e='')=>{const g=Math.atan2(b[1]-a[1],b[0]-a[0]),q=n=>[b[0]-13*Math.cos(g+n),b[1]-13*Math.sin(g+n)];return ln(...a,...b,`stroke="${c}" stroke-width="3.5" ${e}`)+P([b,q(.5),q(-.5)],c,`stroke="${c}"`)};
const lap=(x,y,scr=C.sky,z=1,on='')=>`<g transform="translate(${x} ${y}) scale(${z})">${box(0,0,84,58,7,C.crm,{l:''})}<g transform="translate(-50 -36)">${box(0,0,84,6,62,C.crm,{sh:0,r:rc(5,5,74,50,scr,3)+on})}</g></g>`;
const srv=(x,y,c=C.cob,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})">${box(0,0,54,54,96,c,{l:[12,36,60].map((v,i)=>rc(7,v,40,15,mix(c,'#fff',.7),3)+ci(39,v+7.5,3.5,[C.grn,C.yel,C.grn][i],'class="bk"')).join('')})}</g>`;
const db=(x,y,c=C.cor,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><ellipse cx="12" cy="4" rx="44" ry="19" fill="${C.ink}"/>${[0,-28,-56].map(v=>`<path d="M-42 ${v-26}v24a42 18 0 0 0 84 0v-24" fill="${mix(c,'#fff',.15)}"/><ellipse cx="0" cy="${v-26}" rx="42" ry="18" fill="${mix(c,'#fff',.5)}"/>`).join('')}</g>`;
const man=(x,y,c=C.cor,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-20 0v-20a20 20 0 0 1 40 0V0z" fill="${c}"/><circle cy="-50" r="14" fill="#fff"/></g>`;
const cloud=(x,y,c=C.sky,z=1)=>`<path transform="translate(${x} ${y}) scale(${z})" d="M-52 22a24 24 0 0 1 2-48 34 34 0 0 1 64-8 27 27 0 0 1 38 26 16 16 0 0 1-4 30z" fill="${c}"/>`;
const phone=(x,y,c=C.cob,scr='')=>box(x,y,58,9,112,c,{r:rc(5,7,48,92,'#fff',4)+scr});
const lock=(x,y,z=1,c=C.yel,open)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-10 0v-10a10 10 0 0 1 20 0${open?'':'v10'}" fill="none" stroke-width="5"/>${rc(-16,-2,32,25,c,4)}${ci(0,10,3.5,C.ink)}</g>`;
const spy=(x,y,z=1)=>`<g transform="translate(${x} ${y}) scale(${z})"><path d="M-24 0v-16a24 24 0 0 1 48 0V0z" fill="#3a3a3a"/><circle cy="-46" r="16" fill="#fff"/><path d="M-26-52h52l-9-6-4-18h-26l-4 18z" fill="#3a3a3a"/><path d="M-12-46h24" stroke-width="7"/></g>`;
const cat=(x,y,z=1,dog,blur)=>`<g transform="translate(${x} ${y}) scale(${z})">${dog?`<ellipse cx="-27" cy="0" rx="9" ry="21" fill="#a5714a"/><ellipse cx="27" cy="0" rx="9" ry="21" fill="#a5714a"/>`:P([[-25,-8],[-22,-34],[-6,-22]],C.cor)+P([[25,-8],[22,-34],[6,-22]],C.cor)}${ci(0,0,26,dog?'#d9a574':C.cor)}${blur?'':ci(-9,-4,3.4,C.ink)+ci(9,-4,3.4,C.ink)+`<path d="M-5 7h10l-5 5zM0 12v4" fill="${C.ink}"/>`+(dog?'':`<path d="M-14 9l-16-3M-14 12l-15 4M14 9l16-3M14 12l15 4" stroke-width="1.6"/>`)}</g>`;
const bar=(x,y,w,p,c,t,v)=>tx(x,y-8,t,14,C.ink,'text-anchor="start" style="direction:ltr"').replace('text-anchor="start"',`class="bt" data-w="${w}"`)+rc(x,y,w,20,'#fff',4)+rc(x,y,Math.max(1,w*p),20,c,4,'class="gw"')+tx(x+w+24,y+16,v,14);
const X5='<path d="M-15-15 15 15M15-15-15 15" stroke="#d6331a" stroke-width="8"/>';
const at=(x,y,z,s)=>`<g transform="translate(${x} ${y}) scale(${z})">${s}</g>`;
const ok='<circle r="17" fill="#5cc98b"/><path d="M-8 0l6 6 10-11" fill="none" stroke-width="4"/>',no='<circle r="17" fill="#ff7354"/><path d="M-6-6 6 6M6-6-6 6" stroke-width="4"/>';
const LAB={
'1.1':{
 say:['حرك المؤشر وشوف قانون مور: كل نقطة على الشريحة = 1000 ترانزستور',"Move the slider to see Moore's Law: each dot on the chip = 1,000 transistors"],
 steps:[['الحواسيب الإلكترونية','من الأربعينيات للستينيات. أجهزة زي ENIAC كانت بتاخد أوضة كاملة.','Electronic computers','1940s to 1960s. Machines such as ENIAC filled a whole room.'],
 ['الحواسيب الشخصية','السبعينيات والثمانينيات. الكمبيوتر بقى على مكتب في البيت والشغل.','Personal computers','1970s and 1980s. The computer moved onto a desk at home and at work.'],
 ['الإنترنت والويب','التسعينيات. الأجهزة اتوصلت ببعض، والمعلومة بقت بتوصل من أي مكان.','The Internet and Web','1990s. Computers were connected, and information could come from anywhere.'],
 ['الهواتف الذكية','من 2000 لـ 2009. الكمبيوتر والإنترنت بقوا في جيبك.','Smartphones','2000 to 2009. The computer and the Internet fit in your pocket.'],
 ['الحوسبة السحابية','من 2010. التخزين والمعالجة على خوادم بعيدة، وجهازك بيوصل لها بالإنترنت.','Cloud computing','From 2010. Storage and processing run on remote servers that your device reaches online.']],
 ctl:[{r:[0,20,2],v:8,l:['عدد السنين','Years'],f:(n,k)=>k?`${n} years`:`${n} سنة`}],
 stats:(s,v,k)=>[[['الفترة','Period'][k],['1940s','1970s','1990s','2000s','2010+'][s]],[['مرات التضاعف','Doublings'][k],v[0]/2],[['ترانزستور','Transistors'][k],(1000*2**(v[0]/2)).toLocaleString('en')]],
 draw(s,v,k){const n=2**(v[0]/2),c=Math.ceil(Math.sqrt(n)),z=66/c;let dots='';for(let i=0;i<n;i++)dots+=`<rect x="${(9+(i%c)*z).toFixed(1)}" y="${(9+(i/c|0)*z).toFixed(1)}" width="${(z*.68).toFixed(1)}" height="${(z*.68).toFixed(1)}" fill="${C.cor}" stroke="none"/>`;
  const pins=[0,1,2,3].map(i=>rc(12+i*17,-9,8,102,C.gry,2)+rc(-9,12+i*17,102,8,C.gry,2)).join('');
  const big=[()=>[3,2,1,0].map(i=>box(190+i*46,236-i*26.6,42,52,92,[C.gry,C.sky][i%2],{l:[0,1,2].map(r=>[0,1,2,3].map(q=>ci(9+q*11,13+r*14,3.4,(r+q+i)%3?C.yel:C.cor,'class="bk"')).join('')).join('')+rc(6,60,38,22,C.crm,2)})).join('')+man(92,240,C.cob,.9),
  ()=>box(250,260,130,96,12,C.yel)+box(262,232,66,52,14,C.crm)+box(262,216,60,46,56,C.crm,{l:rc(5,6,36,36,C.cob,3)+ln(11,16,30,16,'stroke="#fff" stroke-width="3"')+ln(11,25,24,25,'stroke="#fff" stroke-width="3"')})+man(118,262,C.cor),
  ()=>road([120,130],[240,180],1)+road([365,120],[250,180],1)+road([240,180],[180,250],1)+ci(243,150,46,C.sky)+`<path d="M197 150h92M243 104v92M243 104c-30 26-30 66 0 92M243 104c30 26 30 66 0 92" fill="none"/>`+lap(110,150,C.yel,.8)+lap(380,140,C.cor,.8)+lap(180,284,C.cob,.8),
  ()=>phone(210,262,C.cob,[0,1,2,3,4,5].map(i=>rc(10+(i%2)*21,14+(i/2|0)*24,16,16,[C.cor,C.yel,C.sky,C.grn,C.pnk,C.cob][i],4)).join(''))+man(330,252,C.yel)+man(120,252,C.cor),
  ()=>cloud(245,104,C.sky,1.75)+srv(245,152,C.cob,.62)+road([245,172],[130,232],1)+road([245,172],[365,228],1)+mv([245,172],[130,232],'',C.cor)+mv([365,228],[245,172],'',C.cor)+lap(135,276,C.yel,.75)+phone(350,280,C.cor)][s]();
  return `<g class="pop" transform="translate(0 -6)">${big}</g>`+at(196,300,1,`${pins}${rc(0,0,84,84,'#24305e',5)}${dots}`)+lb(92,342,`${n.toLocaleString('en')} × 1000`,['بعد '+v[0]+' سنة','after '+v[0]+' years'][k],C.yel)}},
'1.2':{
 say:['اختار الصورة اللي هتدخل للشبكة','Choose the picture that enters the network'],
 steps:[['بنجمع أمثلة','بندي الكمبيوتر صور كتير، وكل صورة معاها اسمها. هيتعلم منها بدل ما نكتبله القواعد.','Collect examples','We give the computer many pictures, each with its name. It learns from them instead of from written rules.'],
 ['الصورة بتبقى أرقام','الكمبيوتر مش بيشوف قطة. بيشوف قيم أرقام للنقاط، وهي اللي بتدخل أول طبقة.','The picture becomes numbers','The computer sees no cat. It sees number values for the pixels, and they enter the first layer.'],
 ['الطبقات بتستخرج الخصائص','كل طبقة بتاخد نتيجة اللي قبلها: خطوط، بعدها أجزاء زي الودان، بعدها الشكل كله. ده التعلم العميق.','Layers extract features','Each layer uses the result of the one before: lines, then parts such as ears, then the whole shape. This is deep learning.'],
 ['النتيجة احتمال','الشبكة بتطلع نسبة لكل اختيار، وبتختار الأعلى.','The result is a probability','The network gives a percentage to each choice and picks the highest.'],
 ['راجع النتيجة','النسبة العالية مش معناها إن الإجابة صح. جرب الصورة المهزوزة وشوف.','Check the result','A high percentage does not prove the answer is right. Try the blurry picture and see.']],
 ctl:[{c:[['قطة','Cat'],['كلب','Dog'],['صورة مهزوزة','Blurry picture']],v:0}],
 stats:(s,v,k)=>[[['المدخل','Input'][k],[['قطة','كلب','مهزوزة'],['Cat','Dog','Blurry']][k][v[0]]],[['الطبقة','Layer'][k],s<1?'-':Math.min(s,3)+'/3'],[['التوقع','Prediction'][k],s<3?'?':[['قطة 92%','كلب 88%','قطة 81%'],['Cat 92%','Dog 88%','Cat 81%']][k][v[0]]]],
 draw(s,v,k){const d=v[0]==1,b=v[0]==2;if(!s)return[0,1,2,3,4,5].map(i=>{const x=92+(i%3)*148,y=112+(i/3|0)*170,q=i%2;return rc(x-49,y-49,110,110,C.ink,6)+rc(x-55,y-55,110,110,[C.sky,C.crm][q],6)+cat(x,y+2,1.1,q)+lb(x,y+62,[['قطة','كلب'],['Cat','Dog']][k][q],'',q?C.yel:C.pnk)}).join('');
  const LY=[[180,[90,155,220,285]],[262,[122,187,252]],[344,[122,187,252]]],on=(i,j)=>i<s&&(i+j+v[0])%2==0;let g='';
  for(let i=0;i<2;i++)LY[i][1].forEach((y,j)=>LY[i+1][1].forEach((q,m)=>{const a=s>i+1&&on(i,j)&&on(i+1,m);g+=ln(LY[i][0],y,LY[i+1][0],q,a?`stroke="${C.cor}" stroke-width="5" class="flow2"`:'stroke-width="1.3" stroke="#8d8674"')}));
  const O=[[425,150],[425,235]],w=d?1:0;if(s>2)LY[2][1].forEach(y=>g+=ln(344,y,...O[w],`stroke="${C.cor}" stroke-width="4"`));
  LY.forEach(([x,ys],i)=>ys.forEach((y,j)=>g+=ci(x,y,17,i<s?(on(i,j)?C.yel:C.wht):C.gry,on(i,j)?'class="bt1"':'')));
  g+=rc(24,142,92,92,C.ink,5)+rc(18,136,92,92,d?C.crm:C.sky,5)+`<g ${b?'filter="url(#blur)"':''}>${cat(64,186,1,d,b)}</g>`;
  if(s==1)for(let i=0;i<9;i++)g+=tx(34+(i%3)*30,162+(i/3|0)*28,[12,240,87,199,34,156,220,65,143][i],13,C.ink,`stroke="#fff" stroke-width="4" paint-order="stroke"`);
  g+=arr([114,184],[154,184]);O.forEach((p,i)=>g+=rc(p[0]-34,p[1]-26,70,58,C.ink,5)+rc(p[0]-38,p[1]-30,70,58,s>2&&i==w?C.grn:C.wht,5)+tx(p[0]-3,p[1]-8,[['قطة','كلب'],['Cat','Dog']][k][i],15)+tx(p[0]-3,p[1]+15,s>2?[[92,8],[12,88],[81,19]][v[0]][i]+'%':'?',16));
  if(s>1)g+=[['خطوط','أجزاء','الشكل'],['Lines','Parts','Shape']][k].map((t,i)=>lb([180,262,344][i],i?i==2?318:318:336,t,'',C.sky)).join('');
  if(s==4)g+=lb(240,18,b?['واثق، بس ممكن يكون غلط','Confident, but it may be wrong'][k]:['راجعها من مصدر موثوق','Check it with a trusted source'][k],'',b?C.pnk:C.wht);
  return g+tx(240,384,['النسب للتوضيح','Percentages are illustrative'][k],13,'#5b5648')}},
'1.3':{
 say:['اختار المجال','Choose a field'],
 steps:[['البيانات بتدخل','كل تطبيق بيبدأ ببيانات من المجال بتاعه.','Data comes in','Every application starts with data from its own field.'],
 ['النموذج بيدور على نمط','بيقارن اللي داخل باللي اتعلمه قبل كده. دي أقوى حاجة في الذكاء الاصطناعي.','The model looks for a pattern','It compares the input with what it learned before. This is the main strength of AI.'],
 ['بيطلع توقع','النتيجة اقتراح أو احتمال، مش حقيقة مؤكدة.','It gives a prediction','The result is a suggestion or a probability, not a certain fact.'],
 ['الإنسان بيقرر','في القرارات المصيرية زي العلاج، لازم متخصص يراجع قبل التنفيذ.','A person decides','For critical decisions such as treatment, a specialist must review before anyone acts.']],
 ctl:[{c:[['يومي','Daily life'],['صحة','Health'],['زراعة','Farming'],['مصنع','Factory'],['توصيل','Delivery']],v:1}],
 D:[[['اللي بتتفرج عليه','What you watch'],['فيديو مقترح','Suggested video'],['إنت بتختار','You choose']],[['صورة أشعة','X-ray image'],['منطقة محتاجة فحص','Area to examine'],['الدكتور بيشخص','The doctor diagnoses']],[['صور النبات','Plant photos'],['مرض محتمل','Possible disease'],['المزارع بيتأكد','The farmer checks']],[['صور المنتج','Product photos'],['منتج فيه عيب','Faulty product'],['المفتش بيراجع','The inspector reviews']],[['الطرق والعناوين','Roads and addresses'],['أقصر مسار','Best route'],['السواق بيقرر','The driver decides']]],
 stats(s,v,k){const d=this.D[v[0]];return[[['المدخل','Input'][k],d[0][k]],[['الناتج','Output'][k],s>1?d[1][k]:'?'],[['القرار','Decision'][k],s>2?d[2][k]:'?']]},
 draw(s,v,k){const o=v[0],d=this.D[o];
  const pic=[()=>rc(-40,-28,80,56,C.cor,8)+P([[-10,-15],[16,0],[-10,15]],'#fff'),()=>rc(-38,-42,76,84,'#24305e',6)+`<path d="M0-32v62M-24-18q24-12 48 0M-26-3q26-12 52 0M-24 12q24-12 48 0" stroke="#cfe6ff" stroke-width="5" fill="none"/>`+(s>1?ci(14,2,13,'none','stroke="#ff7354" stroke-width="4"'):''),()=>`<path d="M0 40V-10" stroke="#2d7a4c" stroke-width="6"/><path d="M0 12c-34 4-40-20-38-30 24-2 38 8 38 30zM0-4c30 0 36-22 34-34-22 0-34 12-34 34z" fill="${C.grn}"/>`+(s>1?ci(-20,-2,6,'#8a5a2b')+ci(16,-22,5,'#8a5a2b'):''),()=>box(0,34,40,40,40,s>1?C.cor:C.yel,{l:s>1?'<path d="M8 6l10 12-6 8 12 10" fill="none"/>':''}),()=>box(-4,28,58,28,30,C.yel,{r:rc(36,6,16,12,C.sky,2),sh:8})+ci(10,28,8,C.ink)+ci(38,12,8,C.ink)][o]();
  const M=[240,190];return road([110,250],[205,205],s<2)+road([275,205],[370,250],s>1)+(s<2?mv([110,250],[205,205],'',C.cor):s==2?mv([275,205],[370,250],'',C.cor):'')+
  rc(56,190,104,104,C.ink,6)+rc(50,184,104,104,C.crm,6)+at(102,238,.95,pic)+
  `<g class="${s==1?'shk':''}">${box(240,240,80,80,86,C.cob,{l:ci(26,32,10,C.yel,'class="bk"')+ci(54,32,10,C.yel,'class="bk"')+rc(20,56,42,8,'#fff',3),r:[0,1,2].map(i=>rc(14,16+i*20,52,9,mix(C.cob,'#fff',.6),3)).join('')})}</g>`+
  (s>1?rc(334,190,104,104,C.ink,6)+rc(328,184,104,104,s>2?C.grn:C.yel,6)+at(380,238,.95,pic)+lb(380,300,d[1][k]):rc(328,184,104,104,'none',6,'stroke-dasharray="7 7"')+tx(380,246,'?',34))+
  lb(102,300,d[0][k])+lb(240,38,s==1?['بيدور على نمط...','Looking for a pattern...'][k]:['نموذج الذكاء الاصطناعي','AI model'][k],'',s==1?C.yel:C.wht)+(s>2?man(240,372,C.cor,1)+lb(355,362,d[2][k],'',C.grn)+at(150,346,1,ok):'')}},
'1.4':{
 say:['غيّر نسبة المجموعة أ في بيانات التدريب','Change the share of group A in the training data'],
 steps:[['بيانات التدريب','كل شخص هنا مثال اتعلم منه النظام. لو مجموعة قليلة في البيانات، النظام هيعرف عنها أقل.','Training data','Each person here is an example the system learned from. If a group is rare in the data, the system knows less about it.'],
 ['النظام بيتعلم','بيتعلم من اللي شافه بس. لو البيانات مايلة، هيتعلم الميل ده.','The system learns','It learns only from what it saw. If the data leans one way, it learns that lean.'],
 ['النتيجة مش عادلة','بص على الفرق بين المجموعتين. النظام بيغلط أكتر مع المجموعة القليلة. ده التحيز الخوارزمي.','The result is unfair','Look at the gap. The system makes more mistakes with the smaller group. This is algorithmic bias.'],
 ['إزاي نصلحها','رجّع المؤشر لـ 50% وشوف الفرق بيختفي. وبرضه لازم مراجعة بشرية وشفافية ومساءلة، لأن البيانات سبب واحد من أربعة.','How to fix it','Move the slider back to 50% and watch the gap close. Human review, transparency and accountability still matter: data is one of four causes.']],
 ctl:[{r:[50,95,5],v:85,l:['المجموعة أ','Group A'],f:n=>n+'%'}],
 q:v=>{const a=v[0]/100;return[Math.round(72+a*24),Math.round(72+(1-a)*24)]},
 stats(s,v,k){const[a,b]=this.q(v);return[[['بيانات أ / ب','Data A / B'][k],v[0]+' / '+(100-v[0])],[['دقة أ','Accuracy A'][k],s>1?a+'%':'?'],[['دقة ب','Accuracy B'][k],s>1?b+'%':'?']]},
 draw(s,v,k){let g='';const na=Math.round(v[0]/5),[a,b]=this.q(v);for(let i=0;i<20;i++)g+=at(40+(i%5)*37,96+(i/5|0)*54,.72,man(0,0,i<na?C.cob:C.cor));
  g=rc(20,46,196,222,C.ink,6)+rc(14,40,196,222,s?C.wht:C.crm,6)+g+road([222,170],[290,170],s>0)+(s?mv([222,170],[290,170],'',C.cor):'')+`<g class="${s==1?'shk':''}">${box(350,220,74,74,80,s?C.yel:C.gry,{l:ci(24,30,9,'#fff')+ci(50,30,9,'#fff')+rc(18,54,38,7,C.ink,2)})}</g>`+lb(112,280,['مجموعة أ','Group A'][k]+' '+v[0]+'%  ·  '+['ب','B'][k]+' '+(100-v[0])+'%')+lb(350,52,['النظام','The system'][k]);
  const gap=a-b;g+=s>1?bar(40,346,150,a/100,C.cob,['دقة المجموعة أ','Accuracy, group A'][k],a+'%')+bar(265,346,150,b/100,C.cor,['دقة المجموعة ب','Accuracy, group B'][k],b+'%')+lb(352,262,gap<4?['مفيش فرق تقريبًا','Almost no gap'][k]:['الفرق '+gap+'%','Gap '+gap+'%'][k],'',gap<4?C.grn:C.pnk):'';
  return g+tx(240,392,['أرقام للتوضيح','Illustrative numbers'][k],13,'#5b5648')}},
'2.1':{
 say:['جرب الموقع من غير حماية وبالحماية','Try the site without and with protection'],
 steps:v=>v[0]?[['كلمة السر بتطلع زي ما هي','من غير TLS، البيانات بتمشي في الشبكة نص عادي.','The password leaves as it is','Without TLS, data crosses the network as plain text.'],
 ['المتلصص قراها','أي حد في النص يقدر يقرا كلمة السر أو يغيرها. عشان كده ما تكتبش بياناتك في موقع HTTP.','The eavesdropper reads it','Anyone in the middle can read or change the password. Never enter your data on an HTTP site.']]
 :[['أهلا، عايز أتصل بأمان','المتصفح بيبدأ مصافحة TLS ويقول أنواع التشفير اللي يعرفها.','Hello, I want a secure connection','The browser starts the TLS handshake and lists the encryption types it supports.'],
 ['الخادم بيبعت شهادته','الشهادة الرقمية زي بطاقة هوية للموقع، وفيها مفتاحه العام.','The server sends its certificate','The digital certificate is like an ID card for the site, and it holds its public key.'],
 ['المتصفح بيتأكد','بيراجع إن الشهادة سليمة وإن التوقيع الرقمي صح. لو فيه مشكلة هيحذرك.','The browser checks it','It checks that the certificate is valid and its digital signature is correct. If not, it warns you.'],
 ['نفس المفتاح عند الاتنين','الطرفين بيتفقوا على سر مشترك ويشتقوا منه مفتاح الجلسة، من غير ما المفتاح نفسه يتبعت.','Both sides hold the same key','They agree on a shared secret and derive the session key from it. The key itself is never sent.'],
 ['البيانات بتمشي مشفرة','التشفير المتماثل بيحمي الجلسة لأنه أسرع. المتلصص شايف كلام ملوش معنى.','Data travels encrypted','Symmetric encryption protects the session because it is faster. The eavesdropper sees nonsense.']],
 ctl:[{c:[['HTTPS','HTTPS'],['HTTP','HTTP']],v:0,z:1}],
 stats:(s,v,k)=>[[['الاتصال','Connection'][k],['HTTPS','HTTP'][v[0]]],[['التشفير','Encryption'][k],v[0]?['مفيش','None'][k]:s<3?['بيتجهز','Setting up'][k]:['متماثل','Symmetric'][k]],[['المتلصص شايف','Eavesdropper sees'][k],v[0]?'1234':s<4?'...':'x9#kQ']],
 draw(s,v,k){const h=v[0],A=[150,205],Z=[335,205],e=!h&&s==4;let g=road(A,Z,1)+(e?ln(...A,...Z,`stroke="${C.grn}" stroke-width="24" opacity=".55"`):'')+lap(110,238,h?C.pnk:C.sky,1.1)+srv(375,250,C.cob,1);
  g+=lb(96,42,['المتصفح','Browser'][k],h?'http://':'https://',h?C.pnk:C.wht)+lb(385,50,['الخادم','Server'][k]);
  g+=h?mv(A,Z,'1234',C.pnk,1):[mv(A,Z,['أهلا','Hello'][k],C.yel,1),mv(Z,A,['شهادة','Certificate'][k],C.yel,1),at(150,150,1.1,ok)+lb(240,135,['الشهادة سليمة','Certificate is valid'][k],'',C.grn),lock(104,268,1.4)+lock(372,290,1.4)+lb(238,150,['مفتاح الجلسة','Session key'][k],'K = K',C.yel),mv(A,Z,'x9#kQ',C.grn,1)+lock(104,268,1.2)+lock(372,290,1.2)][s];
  const see=h?s:s==4;return g+spy(240,382,1.05)+(see?ln(240,300,240,222,'stroke-dasharray="6 6"')+lb(372,350,h?['كلمة السر: 1234','Password: 1234'][k]:'x9#kQ ?!',h?['قراها بسهولة','Read easily'][k]:['مش فاهم حاجة','Cannot read it'][k],h?C.pnk:C.grn):'')+lb(110,350,['متلصص','Eavesdropper'][k])}},
'2.2':{
 say:['مين اللي بيحاول يدخل؟','Who is trying to get in?'],
 steps:v=>[[['زائر عايز يفتح الموقع','الطلب جاي من الإنترنت على منفذ الويب 443.','A visitor opens the website','The request comes from the Internet to web port 443.'],['جدار الحماية بيراجع القواعد','القاعدة بتقول: طلبات الويب مسموحة، بس لحد منطقة DMZ.','The firewall checks its rules','The rule says web requests are allowed, but only as far as the DMZ.'],['وصل لخادم الويب','الخادم العام معزول في DMZ. لو اتخترق، الشبكة الداخلية لسه وراها جدار تاني.','It reaches the web server','The public server is isolated in the DMZ. If it is hacked, another wall still guards the internal network.']],
 [['مهاجم عايز قاعدة البيانات','بيحاول يوصل من الإنترنت للشبكة الداخلية على طول.','An attacker wants the database','They try to go from the Internet straight to the internal network.'],['جدار الحماية وقفه','مفيش قاعدة بتسمح باتصال من بره لقاعدة البيانات، فالطلب اتمنع.','The firewall stops them','No rule allows an outside connection to the database, so the request is blocked.'],['المحاولة اتسجلت','السجل بيساعد الفريق يكتشف الهجمات. ولو المهاجم عدى طبقة، هيلاقي طبقة بعدها. ده الدفاع في العمق.','The attempt is logged','The log helps the team detect attacks. If an attacker passes one layer, another is waiting. This is defense in depth.']],
 [['موظف بيشتغل من البيت','الإنترنت شبكة عامة، فمحتاج طريق خاص وآمن.','An employee works from home','The Internet is a public network, so they need a private, safe path.'],['نفق VPN','البيانات بتتشفر وتمشي جوه نفق، فاللي في النص مش هيقراها.','The VPN tunnel','Data is encrypted and travels in a tunnel, so nobody in between can read it.'],['بيتأكدوا منه الأول','الثقة الصفرية: مش هيدخل عشان معاه VPN وبس. لازم يثبت هويته وياخد صلاحياته بس.','They verify first','Zero trust: a VPN alone is not enough. They must prove who they are, and get only the access they need.']]][v[0]],
 ctl:[{c:[['زائر','Visitor'],['مهاجم','Attacker'],['موظف VPN','VPN employee']],v:0,z:1}],
 stats:(s,v,k)=>[[['الطلب','Request'][k],[['موقع','قاعدة بيانات','شبكة الشغل'],['Website','Database','Work network']][k][v[0]]],[['القرار','Decision'][k],s?[['مسموح','ممنوع','مشفر'],['Allowed','Blocked','Encrypted']][k][v[0]]:'?'],[['وصل لفين','Reached'][k],s<2?'...':[['DMZ','ولا مكان','الشبكة الداخلية'],['DMZ','Nowhere','Internal network']][k][v[0]]]],
 draw(s,v,k){const o=v[0],W=[160,225],col=[C.sky,C.pnk,C.yel][o];const wall=(x,y,c)=>box(x,y,96,18,82,c,{r:[0,1,2,3].map(r=>ln(0,r*20.5,96,r*20.5)+[0,1,2,3].map(q=>ln(q*26+(r%2)*13,r*20.5,q*26+(r%2)*13,r*20.5+20.5)).join('')).join('')});
  let g=P([[262,205],[362,147],[462,205],[362,263]],C.crm)+P([[232,312],[332,254],[452,324],[352,382]],mix(C.grn,'#fff',.6));
  g+=road([88,190],W,1)+road([200,225],[330,200],o==0&&s==2)+road([200,240],[318,316],o==2&&s==2)+(o==2&&s?ln(88,190,...W,`stroke="${C.cob}" stroke-width="26" opacity=".5"`)+(s==2?ln(200,240,318,316,`stroke="${C.cob}" stroke-width="26" opacity=".5"`):''):'');
  g+=srv(362,220,C.cob,.72)+db(370,344,C.cor,.7)+box(300,326,30,30,40,C.yel)+wall(150,272,o==1&&s?C.cor:C.yel);
  g+=o==1?spy(74,184,.95):man(74,184,[C.sky,0,C.yel][o],1.05);
  g+=[()=>s<2?mv([96,186],W,s?['443 مسموح','443 allowed'][k]:'443',C.sky,1):mv([210,224],[318,202],'443',C.sky,1),()=>!s?mv([96,186],W,'DB?',C.pnk,1):at(196,222,1.3,X5)+(s==2?lb(90,350,['السجل','Log'][k],['محاولة ممنوعة','Blocked attempt'][k],C.pnk):''),()=>!s?mv([96,186],W,['ملف','File'][k],C.yel,1):s==1?mv([96,186],W,'x9#k',C.grn,1):mv([210,246],[306,308],'x9#k',C.grn,1)+lock(82,262,1.1)+lb(82,322,['الهوية اتأكدت','Identity verified'][k],'2FA',C.grn)][o]();
  return g+lb(74,56,['الإنترنت','Internet'][k])+lb(208,84,['جدار الحماية','Firewall'][k])+lb(385,68,'DMZ',['خادم الويب','Web server'][k])+lb(392,362,['الشبكة الداخلية','Internal network'][k])}},
'2.3':{
 say:['احسب درجة الخطر: التأثير × الاحتمالية','Work out the risk: impact × likelihood'],
 steps:[['1. الاستعداد','قبل أي حادث: خطة، ونسخ احتياطية، وفريق كل واحد فيه عارف دوره.','1. Preparation','Before any incident: a plan, backups and a team where everyone knows their role.'],
 ['2. الاكتشاف','المراقبة لاحظت نشاط غريب على جهاز. بنتأكد إنه حادث فعلا.','2. Detection','Monitoring noticed strange activity on one computer. We confirm that it is an incident.'],
 ['3. الاحتواء','بنفصل الجهاز المصاب عن الشبكة الأول عشان الضرر ما ينتشرش.','3. Containment','We disconnect the infected computer first, so the damage does not spread.'],
 ['4. الإزالة','بعد ما وقفنا الانتشار، بنشيل البرنامج الضار ونقفل الثغرة اللي دخل منها.','4. Eradication','Once the spread has stopped, we remove the malware and close the hole it came through.'],
 ['5. الاستعادة','بنرجع البيانات من النسخة الاحتياطية ونشغل الجهاز ونراقبه.','5. Recovery','We restore the data from backup, bring the computer back and watch it.'],
 ['6. الدروس المستفادة','بنكتب حصل إيه وليه، ونحسن الخطة. وده بيرجعنا للاستعداد.','6. Lessons learned','We write down what happened and why, and improve the plan. That leads back to preparation.']],
 ctl:[{r:[1,3,1],v:3,l:['التأثير','Impact'],f:(n,k)=>[['قليل','متوسط','كبير'],['Low','Medium','High']][k][n-1]},{r:[1,3,1],v:2,l:['الاحتمالية','Likelihood'],f:(n,k)=>[['قليلة','متوسطة','كبيرة'],['Low','Medium','High']][k][n-1]}],
 stats:(s,v,k)=>[[['المرحلة','Phase'][k],s+1+' / 6'],[['الجهاز','Computer'][k],[['سليم','مصاب','معزول','بينضف','رجع يشتغل','سليم'],['Healthy','Infected','Isolated','Being cleaned','Running again','Healthy']][k][s]],[['درجة الخطر','Risk score'][k],v[0]*v[1]+' / 9']],
 draw(s,v,k){const bad=s>0&&s<4;let g=road([240,118],[100,188],1)+road([240,118],[380,188],1)+(s==2||s==3?road([240,118],[240,142],0):road([240,118],[240,200],1));
  g+=srv(240,140,C.cob,.75)+lap(90,238,C.sky,.8)+lap(384,238,C.sky,.8)+`<g class="${s==1?'shk':''}">${lap(240,254,bad?C.cor:s==4?C.yel:C.sky,.9)}</g>`;
  if(s==2||s==3)g+=at(240,146,1,X5);
  g+=[()=>lb(92,92,['نسخة احتياطية','Backup'][k],'',C.grn)+lb(385,92,['خطة وفريق','Plan and team'][k],'',C.grn),()=>lb(362,96,['نشاط غريب!','Strange activity!'][k],'',C.pnk),()=>lb(362,96,['الجهاز معزول','Computer isolated'][k],'',C.yel),()=>lb(362,96,['بنشيل البرنامج الضار','Removing the malware'][k],'',C.yel),()=>mv([110,110],[225,210],['نسخة احتياطية','Backup'][k],C.grn,1),()=>lb(362,96,['حصل إيه وليه؟','What happened, and why?'][k],'',C.yel)][s]();
  const cs=[C.grn,C.yel,C.cor],col=n=>n<3?cs[0]:n<6?cs[1]:cs[2];for(let y=3;y>0;y--)for(let x=1;x<4;x++){const h=x==v[1]&&y==v[0];g+=rc(168+x*46,270+(3-y)*36,44,34,col(x*y),3,h?'stroke-width="5"':'opacity=".55"')+tx(190+x*46,293+(3-y)*36,x*y,h?20:14)}
  return g+lb(104,308,v[0]+' × '+v[1]+' = '+v[0]*v[1],['التأثير × الاحتمالية','Impact × Likelihood'][k],col(v[0]*v[1]))+tx(278,394,['الاحتمالية','Likelihood'][k],13)}},
'3.1':{
 say:['دور على إيه في المتجر؟','What are you searching for?'],
 steps:[['كتبت ودوست بحث','الواجهة الأمامية هي اللي قدامك في المتصفح. أخدت الكلمة وبعتتها.','You type and press search','The frontend is what you see in the browser. It takes the word and sends it.'],
 ['الواجهة الخلفية استلمت','بتشتغل على الخادم. بتراجع الطلب وتقرر محتاجة إيه.','The backend receives it','It runs on the server. It checks the request and decides what it needs.'],
 ['بتسأل قاعدة البيانات','قاعدة البيانات مخزنة كل المنتجات، وبتدور على المطلوب بس.','It asks the database','The database stores every product and looks up only what was asked.'],
 ['النتيجة راجعة','من قاعدة البيانات للخلفية، والخلفية بتجهزها للعرض.','The result comes back','From the database to the backend, which prepares it for display.'],
 ['ظهرت على شاشتك','نفس الطريق بالعكس، والواجهة الأمامية رسمت النتيجة.','It appears on your screen','The same path in reverse, and the frontend draws the result.']],
 ctl:[{c:[['كتاب','Book'],['سماعة','Headset'],['ديناصور','Dinosaur']],v:0}],
 stats:(s,v,k)=>[[['البحث','Search'][k],[['كتاب','سماعة','ديناصور'],['Book','Headset','Dinosaur']][k][v[0]]],[['شغال دلوقتي','Working now'][k],[['الأمامية','الخلفية','قاعدة البيانات','الخلفية','الأمامية'],['Frontend','Backend','Database','Backend','Frontend']][k][s]],[['النتائج','Results'][k],s<3?'?':[2,1,0][v[0]]]],
 draw(s,v,k){const w=[['كتاب','سماعة','ديناصور'],['Book','Headset','Dinosaur']][k][v[0]],n=[2,1,0][v[0]],r=n?['لقينا '+n,n+' found'][k]:['مفيش نتائج','No results'][k],A=[150,250],M=[238,205],N=[272,188],Z=[358,150];
  const scr=s==4?(n?Array.from({length:n},(_,i)=>rc(10+i*33,14,28,34,[C.yel,C.cor][i],3)).join(''):tx(42,36,'0',24)):rc(10,14,64,13,'#fff',4)+rc(26,34,32,13,s?C.gry:C.cor,4);
  return road(A,M,s==0||s==4)+road(N,Z,s==2||s==3)+lap(106,300,C.sky,1.25,scr)+`<g class="${s==1?'shk':''}">${srv(256,246,s==1?C.yel:C.cob,1)}</g>`+db(388,178,C.cor,.95)+
  [mv(A,M,w,C.yel,1),'',mv(N,Z,w+'؟'.replace('؟',k?'?':'؟'),C.yel,1),mv(Z,N,r,n?C.grn:C.pnk,1),mv(M,A,r,n?C.grn:C.pnk,1)][s]+
  lb(100,338,['الواجهة الأمامية','Frontend'][k],['في المتصفح','in the browser'][k],s==0||s==4?C.yel:C.wht)+lb(262,274,['الواجهة الخلفية','Backend'][k],['على الخادم','on the server'][k],s==1?C.yel:C.wht)+lb(388,204,['قاعدة البيانات','Database'][k],'',s==2||s==3?C.yel:C.wht)}},
'3.2':{
 say:['اختار الطلب وشوف الخادم هيرد بإيه','Choose a request and see what the server answers'],
 steps:v=>{const o=v[0];return[[...(o==1?['العميل بيبعت بيانات','POST بيبعت بيانات للخادم عشان يعالجها، زي فورم التسجيل.']:['العميل بيطلب','GET معناه: عايز أقرا الحاجة دي. المتصفح بيبعت العنوان للخادم.']),...(o==1?['The client sends data','POST sends data for the server to process, such as a sign-up form.']:['The client asks','GET means: I want to read this. The browser sends the address to the server.'])],
 [...['الخادم بيعالج الطلب',['بيدور على الصفحة، ولقاها.','بيراجع البيانات ويخزنها.','بيدور على الصفحة، ومش لاقيها عنده.','بينفذ الطلب، وحصل عطل عنده هو.'][o]],'The server processes it',['It looks for the page and finds it.','It checks the data and saves it.','It looks for the page and cannot find it.','It runs the request, and something breaks on its side.'][o]],
 [['200: الطلب نجح','200: الطلب نجح','404: المورد مش موجود','500: خطأ داخلي في الخادم'][o],['الصفحة رجعت مع الاستجابة والمتصفح عرضها.','البيانات وصلت واتعالجت.','الخادم شغال، بس العنوان ده مفيهوش حاجة. راجع اللينك.','المشكلة مش عندك. استنى شوية وجرب تاني.'][o],['200: success','200: success','404: not found','500: internal server error'][o],['The page comes back with the response and the browser shows it.','The data arrived and was processed.','The server works, but nothing exists at that address. Check the link.','The problem is not on your side. Wait a little and try again.'][o]]]},
 ctl:[{c:[['صفحة موجودة','Existing page'],['إرسال فورم','Send a form'],['لينك غلط','Wrong link'],['عطل في الخادم','Server fault']],v:0,z:1}],
 stats:(s,v,k)=>[[['الطريقة','Method'][k],v[0]==1?'POST':'GET'],[['العنوان','Address'][k],['/lessons','/signup','/lesonz','/lessons'][v[0]]],[['كود الحالة','Status'][k],s<2?'...':[200,200,404,500][v[0]]]],
 draw(s,v,k){const o=v[0],A=[165,226],Z=[322,226],good=o<2,cd=[200,200,404,500][o],m=o==1?'POST':'GET';
  const scr=s<2?rc(9,10,66,9,'#fff',3)+rc(9,25,44,7,C.gry,2)+rc(9,37,56,7,C.gry,2):good?rc(9,10,66,16,C.cob,3)+rc(9,31,30,17,C.yel,3)+rc(44,31,31,17,C.cor,3):tx(42,38,cd,24,'#fff');
  return road(A,Z,s!=1)+lap(112,276,s<2?C.sky:good?C.wht:C.cor,1.3,scr)+`<g class="${s==1?'shk':''}">${srv(368,290,s&&o==3?C.cor:C.cob,1.25)}</g>`+
  (s==0?mv(A,Z,m,C.yel,1):s==2?mv(Z,A,String(cd),good?C.grn:C.pnk,1):at(424,154,1.1,good?ok:no))+
  lb(108,34,s<2?m+' '+['/lessons','/signup','/lesonz','/lessons'][o]:'HTTP '+cd,s<2?['الطلب','Request'][k]:['الاستجابة','Response'][k],s<2?C.yel:good?C.grn:C.pnk)+lb(108,328,['العميل','Client'][k],['المتصفح','browser'][k])+lb(376,328,['الخادم','Server'][k])+
  (o==1&&s==0?lb(240,284,['الاسم: سارة','name: Sara'][k],['بيانات الفورم','form data'][k]):'')}},
'3.3':{
 say:['شوف نفس الصفحة على الكمبيوتر والموبايل. ولما توصل لـ JavaScript، دوس على الزرار اللي في الصفحة','See the same page on a computer and a phone. At the JavaScript step, press the button in the page'],
 steps:[['HTML: الهيكل','العناصر موجودة بترتيبها: عنوان وقائمة وصورة وزرار. زي بيت حيطانه لسه من غير دهان.','HTML: the structure','The elements are there in order: heading, menu, picture, button. Like a house with bare walls.'],
 ['CSS: الشكل','ألوان وخطوط ومسافات وتخطيط. نفس العناصر، بس بقت مريحة للعين.','CSS: the look','Colors, fonts, spacing and layout. The same elements, now pleasant to look at.'],
 ['JavaScript: التفاعل','دلوقتي الصفحة بتستجيب. دوس على زرار الإعجاب في الرسمة.','JavaScript: the interaction','Now the page responds. Press the like button in the drawing.'],
 ['التصميم المتجاوب','بدّل بين الكمبيوتر والموبايل. نفس الصفحة بترتب نفسها على مقاس الشاشة.','Responsive design','Switch between computer and phone. The same page rearranges itself to fit the screen.']],
 ctl:[{c:[['كمبيوتر','Computer'],['موبايل','Phone']],v:0}],n:0,
 stats(s,v,k){return[['HTML',['شغال','On'][k]],['CSS',s?['شغال','On'][k]:'-'],['JavaScript',s>1?['إعجاب: '+this.n,'Likes: '+this.n][k]:'-']]},
 click(s){if(s>1)this.n++},
 draw(s,v,k){const m=v[0],c=s>0,x=m?168:44,w=m?150:290,y=42,h=292,f=(a,b)=>c?a:b;let g=rc(x+7,y+7,w,h,C.ink,c||m?14:5)+rc(x,y,w,h,'#fff',m?14:7);
  const t=(q,z,s2,f2=C.ink)=>tx(x+w/2,q,s2,z,f2);
  g+=m?'':`<path d="M${x} ${y+28}h${w}"/>`+[C.cor,C.yel,C.grn].map((q,i)=>ci(x+16+i*16,y+14,5,q)).join('');const T=y+(m?14:28);
  g+=c?rc(x+1.5,T,w-3,44,C.cob,0,'stroke="none"')+t(T+29,18,['موقع مدرستي','My School'][k],'#fff'):t(T+28,18,['موقع مدرستي','My School'][k]);
  const mn=[['الرئيسية','الجدول','اتصل'],['Home','Timetable','Contact']][k];
  g+=m?(c?rc(x+14,T+54,w-28,24,C.yel,5)+t(T+71,14,mn[0]+' ☰'):mn.map((q,i)=>t(T+58+i*17,13,q)).join('')):mn.map((q,i)=>(c?rc(x+14+i*90,T+54,80,26,C.yel,5):'')+tx(x+54+i*90,T+72,q,14,c?C.ink:'#2546dc',c?'':'text-decoration="underline"')).join('');
  const iy=T+(m&&!c?104:90),ih=m?70:84;g+=rc(x+14,iy,m||!c?w-28:140,ih,f(C.sky,'#eee'),f(8,0))+(c?P([[x+20,iy+ih-4],[x+58,iy+26],[x+82,iy+ih-22],[x+98,iy+ih-34],[x+(m?130:146),iy+ih-4]],C.grn)+ci(x+(m?112:128),iy+18,9,C.yel):t(iy+ih/2+5,13,['صورة','picture'][k]));
  const by=!c||m?iy+ih+12:iy+18,bx=!c||m?x+w/2-60:x+162,on=s>1;g+=`<g ${on?'class="press" role="button" tabindex="0" aria-label="'+['إعجاب','Like'][k]+'"':''}>${c?rc(bx+4,by+4,120,46,C.ink,8):''}${rc(bx,by,120,46,f(on?C.cor:C.gry,'#ddd'),f(8,0))}${tx(bx+60,by+29,['إعجاب','Like'][k]+(on?' '+this.n:''),17)}</g>`;
  if(!m&&c)g+=[0,1,2].map(i=>rc(x+14,iy+ih+16+i*18,w-28-i*46,9,C.gry,3,'stroke="none"')).join('');
  const hx=m?396:408,hy=292;g+=box(hx,hy,52,52,58,c?C.yel:'#e4e0d6',{l:rc(18,24,18,34,c?C.cor:'#fff')+(on?ci(31,42,2,C.ink):''),r:rc(16,14,22,20,on?'#fff4a8':'#fff',0,on?'class="bk"':'')});
  g+=P([[hx-45,hy-84],[hx,hy-58],[hx+0,hy-104]],c?C.cor:'#d3cec0')+P([[hx,hy-58],[hx+45,hy-84],[hx,hy-104]],c?mix(C.cor,'#000',.2):'#bbb5a5');
  return g+lb(hx-6,322,[['حيطان','دهان','كهربا','على مقاسك'],['Walls','Paint','Electricity','Your size']][k][s],['HTML','CSS','JavaScript','Responsive'][s],C.yel)+(on&&!this.n?lb(m?90:220,360,['دوس على الزرار','Press the button'][k],'',C.pnk):'')}},
'4.1':{
 say:['عايز رسالتك توصل لمين؟','Who should your message reach?'],
 steps:[['التلفزيون','اتجاه واحد لجمهور كبير جدا، بالصوت والصورة. بس المشاهد مش بيرد، والتكلفة عالية.','Television','One way, to a very large audience, with sound and picture. Viewers cannot answer, and it costs a lot.'],
 ['الراديو','اتجاه واحد وبالصوت بس. ميزته إنك بتسمعه وإنت سايق أو بتشتغل.','Radio','One way, sound only. You can listen while driving or working.'],
 ['الجريدة','اتجاه واحد. تتقري من غير إنترنت وتحتفظ بيها، بس ما تتحدثش بعد الطباعة.','Newspaper','One way. It is read without Internet and can be kept, but cannot change after printing.'],
 ['الموقع الإلكتروني','معلومات كتير وتحديث في أي وقت وتفاعل. بس محتاج اتصال، والمستخدم لازم يفتحه بنفسه.','Website','Lots of information, updates at any time, and interaction. It needs a connection, and users must open it themselves.'],
 ['وسائل التواصل','اتجاهين: الناس بترد وتشارك. الانتشار سريع، والمعلومة الغلط برضه بتنتشر بسرعة.','Social media','Two way: people reply and share. It spreads fast, and so does wrong information.']],
 ctl:[{c:[['جمهور ضخم','Huge audience'],['ناس سايقة','Drivers'],['من غير إنترنت','No Internet'],['تفاصيل بتتحدث','Changing details'],['رد ونقاش','Replies']],v:0,jump:1}],
 stats:(s,v,k)=>[[['الاتجاه','Direction'][k],s>3?['اتجاهين','Two way'][k]:s==3?['حسب التصميم','Depends on design'][k]:['اتجاه واحد','One way'][k]],[['محتاج إنترنت','Needs Internet'][k],s>2?['أيوة','Yes'][k]:['لا','No'][k]],[['ميزته','Strength'][k],[['الانتشار','السمع','الاحتفاظ','التحديث','التفاعل'],['Reach','Listening','Keeping','Updating','Interaction']][k][s]]],
 draw(s,v,k){const I=[()=>box(0,50,112,16,80,C.cob,{r:rc(8,8,96,60,C.sky,4)+P([[42,22],[70,38],[42,54]],C.cor)}),()=>box(0,46,104,26,58,C.cor,{r:ci(28,30,19,C.crm)+ci(28,30,8,C.ink)+rc(56,14,38,13,C.yel,3)+ci(66,42,5,'#fff')+ci(84,42,5,'#fff')})+ln(68,-52,92,-92,'stroke-width="4"'),()=>box(0,40,96,74,12,'#fff',{sh:12})+`<g transform="matrix(.866 -.5 .866 .5 -64 -9)">${rc(8,8,78,12,C.ink,1)}${rc(8,26,34,38,C.sky,1)}${[0,1,2,3].map(i=>ln(50,30+i*10,86,30+i*10)).join('')}</g>`,()=>lap(-6,46,'#fff',1.05,rc(9,9,66,11,C.cob,2)+rc(9,25,30,24,C.yel,2)+rc(44,25,31,24,C.cor,2)),()=>phone(-20,64,C.cor,rc(10,14,38,26,C.sky,4)+rc(10,46,38,13,C.yel,6)+rc(10,64,28,13,C.grn,6)+rc(10,82,34,11,C.yel,6))];
  const n=[9,4,4,6,7][s],two=s==4,P2=Array.from({length:n},(_,i)=>[294+(i%4)*50,160+(i/4|0)*62]);
  let g=at(96,176,1.1,I[s]())+arr([202,150],[262,150],C.ink,'class="flow3"')+(two||s==3?arr([262,196],[202,196],C.cor,s==3?'stroke-dasharray="6 6"':''):'');
  g+=P2.map(([x,y],i)=>man(x,y,[C.cob,C.cor,C.yel,C.grn][i%4],.85)+(s==1?`<path d="M${x-14} ${y-43}a14 14 0 0 1 28 0" fill="none" stroke-width="4"/>`:two&&i%2==0?at(x+20,y-62,.8,'<path d="M-13-10h26v16h-14l-7 7v-7h-5z" fill="#ffd24a" class="bk"/>'):'')).join('');
  return `<g class="pop">${g}</g>`+[0,1,2,3,4].map(i=>rc(20+i*90,318,80,66,C.ink,6)+rc(16+i*90,314,80,66,i==s?C.yel:'#fff',6)+at(49+i*90,349,.36,I[i]())+(i==s?'':'')).join('')+lb(96,22,[['التلفزيون','الراديو','الجريدة','الموقع','السوشيال'],['Television','Radio','Newspaper','Website','Social media']][k][s],'',C.yel)}},
'4.2':{
 say:['شوف التصميم قبل وبعد المبدأ','See the design before and after the principle'],
 steps:[['الأول: المخطط الهيكلي','Wireframe: رسمة بسيطة لمكان كل عنصر، قبل الألوان والخطوط. أسهل تتغير دلوقتي.','First: the wireframe','A simple drawing of where each element goes, before colors and fonts. Easy to change now.'],
 ['C: التباين','المهم لازم يبان مختلف وواضح، زي العنوان وزرار الحجز.','C: Contrast','What matters must look clearly different, such as the title and the booking button.'],
 ['R: التكرار','نفس الشكل للعناصر المتشابهة. العين بتفهم إنها من نفس النوع.','R: Repetition','Similar elements share one look, so the eye knows they belong to the same kind.'],
 ['A: المحاذاة','كل العناصر واقفة على خط واحد بدل ما تكون متبعترة.','A: Alignment','Elements stand on one line instead of being scattered.'],
 ['P: التقارب','المعلومات المرتبطة جنب بعض، وبينها وبين غيرها مسافة.','P: Proximity','Related information sits together, with space between it and the rest.']],
 ctl:[{c:[['قبل','Before'],['بعد','After']],v:1}],
 stats:(s,v,k)=>[[['المبدأ','Principle'][k],[['المخطط','التباين','التكرار','المحاذاة','التقارب'],['Wireframe','Contrast','Repetition','Alignment','Proximity']][k][s]],[['العرض','View'][k],[['قبل','بعد'],['Before','After']][k][v[0]]],[['الأسهل للمستخدم','Easier to use'][k],v[0]?['أيوة','Yes'][k]:['لا','No'][k]]],
 draw(s,v,k){const a=v[0],x=70,y=28,w=340,h=300;let g=rc(x+9,y+9,w,h,C.ink,8)+rc(x,y,w,h,'#fff',8);const t=(p,q,s2,z,f=C.ink)=>tx(p,q,s2,z,f);
  const T=['رحلة الأقصر','Luxor Trip'][k],D=['الجمعة 9 يناير','Friday 9 January'][k],L=['المعبد','Temple'][k],M=['المتحف','Museum'][k],N=['النيل','Nile'][k],R=['550 جنيه','550 EGP'][k],B=['احجز','Book'][k];
  if(!s){if(!a)return g+t(240,190,['لسه مفيش خطة','No plan yet'][k],20,'#777')+t(240,220,'?',34,'#777');const b=(p,q,ww,hh,l)=>rc(p,q,ww,hh,'#f1efe9',3,'stroke-dasharray="6 5"')+t(p+ww/2,q+hh/2+5,l,14,'#555');return g+b(100,52,280,48,['عنوان','Title'][k])+[0,1,2].map(i=>b(100+i*96,120,88,92,['صورة','Picture'][k])).join('')+b(100,232,180,56,['التفاصيل','Details'][k])+b(296,232,84,56,['زرار','Button'][k])}
  const card=(p,q,i,l,c,r)=>rc(p,q,88,92,c,r)+at(p+44,q+38,.8,[()=>P([[-34,22],[0,-26],[34,22]],C.yel),()=>rc(-28,-8,56,30,C.crm)+P([[-34,-8],[0,-26],[34,-8]],C.crm),()=>'<path d="M-30 4q10-10 20 0t20 0 20 0M-30 18q10-10 20 0t20 0 20 0" fill="none" stroke-width="4"/>'][i]())+t(p+44,q+82,l,15);
  const low=s==1&&!a,rep=s==2&&!a,al=s==3&&!a,pr=s==4&&!a;
  g+=rc(x+1.5,y+1.5,w-3,66,low?'#eee':C.cob,6,'stroke="none"')+t(al?170:240,y+43,T,low?17:27,low?'#bbb':'#fff');
  g+=[L,M,N].map((l,i)=>card(100+i*96+(al?[-14,10,2][i]:0),114+(al?[14,-6,24][i]:0),i,l,low?'#f2f2f2':rep?[C.sky,C.grn,C.cor][i]:C.sky,rep?[0,22,8][i]:6)).join('');
  g+=pr?t(130,232,D,14)+t(330,236,R,14)+t(240,316,['التجمع 7 صباحًا','Meet at 7 am'][k],13):t(al?140:190,al?262:244,D,16)+t(al?230:190,268,R,18)+t(al?160:190,290,['التجمع 7 صباحًا','Meet at 7 am'][k],14);
  g+=low?rc(296,240,84,42,'#eee',4,'stroke="#ccc"')+t(338,266,B,14,'#bbb'):(pr?rc(100,250,280,42,C.cor,6)+t(240,277,B,19):rc(al?316:297,al?280:243,88,46,C.ink,6)+rc(al?311:292,al?275:238,88,46,C.cor,6)+t(al?355:336,al?304:267,B,19));
  if(s==3&&a)g+=ln(100,100,100,320,'stroke="#d6331a" stroke-width="2.5" stroke-dasharray="6 5"')+ln(380,100,380,320,'stroke="#d6331a" stroke-width="2.5" stroke-dasharray="6 5"');
  if(s==4&&a)g+=rc(104,222,172,80,'none',8,'stroke="#d6331a" stroke-width="2.5" stroke-dasharray="6 5"');
  return g+at(406,34,1.2,a?ok:no)}},
'4.3':{
 say:['غيّر الأرقام وشوف النسبة','Change the numbers and watch the rate'],
 steps:[['معدل الارتداد','كل نقطة جلسة. البرتقالي دخل ومشي على طول. الارتداد ÷ كل الجلسات × 100.','Bounce rate','Each dot is a session. The orange ones left straight away. Bounces ÷ all sessions × 100.'],
 ['معدل التحويل CVR','كل نقطة مستخدمين اتنين. الأخضر حقق الهدف، زي التسجيل. اللي حققوا الهدف ÷ كل المستخدمين × 100.','Conversion rate (CVR)','Each dot is two users. Green reached the goal, such as signing up. Goals ÷ all users × 100.'],
 ['اختبار A/B','نص الزوار شافوا نسخة A والنص شاف B، والفرق حاجة واحدة بس: لون الزرار. بنقارن المعدلين.','A/B test','Half the visitors saw version A and half saw B, with only one difference: the button color. We compare the two rates.'],
 ['وليه ده حصل؟','الأرقام بتقول "كام". عشان نعرف "ليه" بنراقب مستخدم وهو بيستخدم الموقع ونسأله.','And why did it happen?','Numbers say "how many". To learn "why", we watch a user work with the site and ask them.']],
 ctl:[{r:[0,100,5],v:30,l:['جلسات الارتداد من 100','Bounces out of 100'],f:n=>n,at:[0]},{r:[0,200,10],v:40,l:['حققوا الهدف من 200','Goals out of 200'],f:n=>n,at:[1]},{r:[0,100,5],v:20,l:['تحويلات A من 100','A goals out of 100'],f:n=>n,at:[2]},{r:[0,100,5],v:35,l:['تحويلات B من 100','B goals out of 100'],f:n=>n,at:[2]}],
 stats:(s,v,k)=>s==0?[[['ارتداد','Bounces'][k],v[0]],[['الجلسات','Sessions'][k],100],[['المعدل','Rate'][k],v[0]+'%']]:s==1?[[['حققوا الهدف','Goals'][k],v[1]],[['المستخدمين','Users'][k],200],['CVR',v[1]/2+'%']]:s==2?[['A',v[2]+'%'],['B',v[3]+'%'],[['الأعلى','Higher'][k],v[2]==v[3]?['متساويين','Equal'][k]:v[2]>v[3]?'A':'B']]:[[['كمي','Quantitative'][k],['كام؟','How many?'][k]],[['نوعي','Qualitative'][k],['ليه؟','Why?'][k]],[['الأفضل','Best'][k],['الاتنين مع بعض','Both together'][k]]],
 draw(s,v,k){if(s<2){const n=s?v[1]/2:v[0];let g='';for(let i=0;i<100;i++)g+=ci(73+(i%10)*35,48+(i/10|0)*27,10,i<n?(s?C.grn:C.cor):'#fff');return rc(53,29,368,284,C.ink,8)+rc(46,22,368,284,C.crm,8)+g+lb(230,330,s?`${v[1]} ÷ 200 × 100 = ${n}%`:`${v[0]} ÷ 100 × 100 = ${n}%`,s?['معدل التحويل','Conversion rate'][k]:['معدل الارتداد','Bounce rate'][k],s?C.grn:C.pnk)}
  if(s==2)return[0,1].map(i=>{const x=40+i*222,q=v[2+i],w=q>v[3-i];return rc(x+7,41,180,160,C.ink,8)+rc(x,34,180,160,'#fff',8)+rc(x+16,52,148,18,C.gry,4)+rc(x+16,80,148,38,C.sky,4)+rc(x+45,134,90,40,[C.gry,C.cor][i],7)+tx(x+90,160,['سجل','Sign up'][k],17)+lb(x+90,206,(k?'Version ':'نسخة ')+'AB'[i],'',w?C.yel:C.wht)+box(x+78,374,40,40,8+q*.85,[C.cob,C.cor][i],{sh:10})+tx(x+150,350,q+'%',22)}).join('')+(v[2]!=v[3]?at(v[3]>v[2]?430:208,40,1.1,ok):'');
  return lap(150,250,C.wht,1.7,rc(9,9,66,12,C.cob,2)+rc(9,27,66,8,C.gry,2)+rc(22,40,38,12,'#e8e8e8',2))+man(330,292,C.yel,1.5)+man(424,310,C.cob,1.3)+lb(330,118,['الزرار فين؟','Where is the button?'][k],['المستخدم','the user'][k],C.yel)+lb(392,344,['بيسجل ملاحظات','taking notes'][k])+lb(130,322,['السبب: الزرار باهت','Cause: the button is pale'][k],'',C.pnk)}},
'4.4':{
 say:['قلل عدد حقول التسجيل وشوف النسبة','Cut the number of sign-up fields and watch the rate'],
 steps:[['Plan: خطط','المشكلة: 40% بس بيكملوا التسجيل، والهدف 50%. الفكرة: نقلل الحقول.','Plan','The problem: only 40% finish signing up, and the goal is 50%. The idea: fewer fields.'],
 ['Do: نفذ','بنغير حاجة واحدة بس عشان نعرف سبب النتيجة. حرك المؤشر وقلل الحقول.','Do','We change only one thing, so we know what caused the result. Move the slider to cut fields.'],
 ['Check: تحقق','بنقيس تاني ونقارن بالهدف. الخط الأحمر هو 50%.','Check','We measure again and compare with the goal. The red line is 50%.'],
 ['Act: تصرف','وصلنا للهدف؟ نثبت التغيير. لسه؟ نجرب فكرة تانية. وفي الحالتين بنبدأ لفة جديدة.','Act','Goal reached? Keep the change. Not yet? Try another idea. Either way, a new cycle begins.']],
 ctl:[{r:[3,8,1],v:8,l:['عدد الحقول','Number of fields'],f:n=>n}],
 stats:(s,v,k)=>{const r=40+(8-v[0])*3;return[[['الحقول','Fields'][k],v[0]],[['إكمال التسجيل','Completion'][k],r+'%'],[['الهدف 50%','Goal 50%'][k],r>=50?['وصلنا','Reached'][k]:['لسه','Not yet'][k]]]},
 draw(s,v,k){const r=40+(8-v[0])*3,q=[['Plan','خطط',C.sky,132,100],['Do','نفذ',C.yel,220,150],['Check','تحقق',C.grn,132,200],['Act','تصرف',C.cor,44,150]];
  let g=[[0,1],[1,2],[2,3],[3,0]].map(([a,b])=>road([q[a][3]+8,q[a][4]-8],[q[b][3]+8,q[b][4]-8],a==s)).join('')+[0,3,1,2].map(i=>box(q[i][3]+8,q[i][4]+22,46,46,i==s?46:16,i==s?q[i][2]:mix(q[i][2],'#fff',.45),{sh:10})).join('');
  g+=q.map((p,i)=>i==s?lb(p[3]+22,p[4]-(i==2?-34:66)+(i==2?0:-10),k?p[0]:p[0]+': '+p[1],'',C.wht):'').join('');
  g+=rc(309,37,150,42+v[0]*24,C.ink,8)+rc(302,30,150,42+v[0]*24,'#fff',8)+Array.from({length:v[0]},(_,i)=>rc(316,44+i*24,122,16,i<3?C.sky:C.crm,3)).join('')+rc(338,42+v[0]*24,78,22,C.cor,4);
  g+=rc(40,320,400,30,'#fff',5)+rc(40,320,400*r/100,30,r>=50?C.grn:C.cor,5,'class="gw"')+ln(240,308,240,362,'stroke="#d6331a" stroke-width="4"')+tx(240,302,['الهدف 50%','Goal 50%'][k],14)+tx(80,342,r+'%',18);
  return g+(s==3?lb(380,284,r>=50?['نثبت التغيير','Keep the change'][k]:['نجرب فكرة تانية','Try another idea'][k],'',r>=50?C.grn:C.pnk):'')+tx(240,386,['النسب بعد التغيير للتوضيح','Rates after the change are illustrative'][k],13,'#5b5648')}}};
const U=[['السابق','Back'],['التالي','Next'],['شغّل','Play'],['وقف','Stop'],['من الأول','Restart'],['جرب بنفسك','Try it yourself']];
let uid=0;
function start(el){const n=el.dataset.n,k=el.dataset.k=='en'?1:0,L=LAB[n],id='lab'+uid++;let s=0,timer=0;const v=L.ctl.map(c=>c.v),S=()=>typeof L.steps=='function'?L.steps(v):L.steps;
 el.innerHTML=`<div class="st"></div><div class="lg"><div class="stage"><svg viewBox="0 0 480 400" role="img" aria-labelledby="${id}t"></svg></div><div class="pan"><div class="dots"></div><div class="cap2" aria-live="polite"><h3 id="${id}t"></h3><p></p></div><div class="nav"><button class="pv">${U[0][k]}</button><button class="nx">${U[1][k]}</button><button class="pl"></button></div><div class="try"><h4>${U[5][k]}</h4><p>${L.say[k]}</p><div class="ct"></div></div></div></div>`;
 const q=c=>el.querySelector(c),svg=q('svg'),ct=q('.ct');
 ct.innerHTML=L.ctl.map((c,i)=>c.c?`<div class="ch" data-i="${i}">${c.c.map((o,j)=>`<button data-j="${j}">${o[k]}</button>`).join('')}</div>`:`<label data-i="${i}"><span>${c.l[k]}</span><output></output><input id="${id}r${i}" type="range" min="${c.r[0]}" max="${c.r[1]}" step="${c.r[2]}" value="${c.v}"></label>`).join('');
 function fit(){svg.querySelectorAll('.lb').forEach(g=>{const[a,b]=g.querySelectorAll('rect'),t=[...g.querySelectorAll('text')],fr=g.classList.contains('fr');const w=Math.max(...t.map(e=>e.getComputedTextLength()))+22,h=t.length>1?46:30;let x=+g.dataset.x,y=+g.dataset.y;if(!fr)x=Math.max(w/2+4,Math.min(474-w/2,x));y-=fr?15:0;for(const[e,o]of[[a,4],[b,0]]){e.setAttribute('x',x-w/2+o);e.setAttribute('y',y+o);e.setAttribute('width',w);e.setAttribute('height',h)}t.forEach((e,i)=>{e.setAttribute('x',x);e.setAttribute('y',y+21+i*17)})});
  svg.querySelectorAll('.bt').forEach(t=>t.setAttribute('x',+t.getAttribute('x')+t.dataset.w/2))}
 function draw(){const st=S();s=Math.min(s,st.length-1);const c=st[s];svg.innerHTML='<defs><filter id="blur"><feGaussianBlur stdDeviation="3"/></filter></defs>'+L.draw(s,v,k);fit();q('h3').textContent=c[k*2];q('.cap2 p').textContent=c[k*2+1];
  q('.st').innerHTML=L.stats(s,v,k).map(a=>`<div><small>${esc(a[0])}</small><b>${esc(a[1])}</b></div>`).join('');
  q('.dots').innerHTML=st.map((d,i)=>`<button data-s="${i}" ${i==s?'aria-current="step"':''} class="${i<s?'dn':''}" aria-label="${esc(d[k*2])}">${i+1}</button>`).join('');
  q('.pv').disabled=!s;q('.nx').textContent=s==st.length-1?U[4][k]:U[1][k];q('.pl').textContent=timer?U[3][k]:U[2][k];
  L.ctl.forEach((c,i)=>{const e=ct.querySelector(`[data-i="${i}"]`);if(c.at)e.hidden=!c.at.includes(s);if(c.c)e.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j==v[i]));else e.querySelector('output').textContent=c.f(v[i],k)});
  q('.try').hidden=L.ctl.every(c=>c.at&&!c.at.includes(s))}
 const stop=()=>{clearInterval(timer);timer=0},go=i=>{s=i;const j=L.ctl.findIndex(c=>c.jump);if(j>=0)v[j]=s;draw()};
 q('.pv').onclick=()=>{stop();go(Math.max(0,s-1))};q('.nx').onclick=()=>{stop();go(s==S().length-1?0:s+1)};
 q('.pl').onclick=()=>{if(timer){stop();return draw()}if(s==S().length-1)s=0;timer=setInterval(()=>{if(!el.isConnected)return stop();if(s>=S().length-1){stop();draw()}else go(s+1)},4500);go(s)};
 q('.dots').onclick=e=>{const b=e.target.closest('button');if(b){stop();go(+b.dataset.s);el.querySelector(`[data-s="${s}"]`).focus()}};
 ct.onclick=e=>{const b=e.target.closest('button');if(!b)return;stop();const i=+b.parentNode.dataset.i,c=L.ctl[i];v[i]=+b.dataset.j;if(c.z)s=0;if(c.jump)s=v[i];draw()};
 ct.oninput=e=>{const i=+e.target.closest('label').dataset.i;v[i]=+e.target.value;draw()};
 const hit=e=>{if(L.click&&e.target.closest('.press')){L.click(s);draw();svg.querySelector('.press')?.focus({preventScroll:true})}};svg.onclick=hit;svg.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();hit(e)}};
 draw();document.fonts?.ready.then(draw)}
// home page picture: one small scene for each unit, drawn on a tile. u goes right, v goes left, z goes up
let cid=0;
function city(el){const T=JSON.parse(el.dataset.t),id='c'+cid++;
 const F=(u,v,z=0)=>[130+(u-v)*X,222-(u+v)*H-z],poly=(p,f,e='')=>P(p.map(q=>F(...q)),f,e);
 // box with light falling on each face, plus the drawings on its left (l) and right (r) face
 const B=(u,v,z,w,d,h,c,o={})=>{const[x,y]=F(u,v,z),R=F(u+w,v,z),L=F(u,v+d,z),K=F(u+w,v+d,z),up=p=>[p[0],p[1]-h],ed='stroke-width="1.5"';
  const f=[[[L,[x,y],[x,y-h],up(L)],mix(c,'#fff',.12),'l'],[[[x,y],R,up(R),[x,y-h]],mix(c,'#000',.24),'r'],[[[x,y-h],up(R),up(K),up(L)],mix(c,'#fff',.42),'t']];
  return f.map(q=>P(q[0],q[1],'stroke="none"')+P(q[0],`url(#${id}${q[2]})`,ed)).join('')+(o.l?`<g transform="matrix(${X} ${H} 0 1 ${L[0]} ${L[1]-h})">${o.l}</g>`:'')+(o.r?`<g transform="matrix(${X} -${H} 0 1 ${x} ${y-h})">${o.r}</g>`:'')};
 const sh=(u,v,w,d,o=.3)=>poly([[u,v],[u+w,v],[u+w,v+d],[u,v+d]],`rgba(20,20,20,${o})`,`stroke="none" filter="url(#${id}b)"`);
 const nl='stroke="none"',leg=(u,v,h)=>B(u,v,0,4,4,h,'#8a5a34');
 const defs=`<defs><linearGradient id="${id}l" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".38"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient><linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2c57d8"/><stop offset=".6" stop-color="#ff9d6b"/><stop offset="1" stop-color="#ffd88a"/></linearGradient><linearGradient id="${id}c" x1="0" x2="1"><stop stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient><radialGradient id="${id}m" cx=".35" cy=".3"><stop stop-color="#fff"/><stop offset="1" stop-color="#8e99ab"/></radialGradient><filter id="${id}b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
 const tile=(c,n)=>{const[x,y]=F(0,0,-14);return box(x,y,118,118,14,c,{sh:12})+Array.from({length:3},(_,i)=>{const q=(i+1)*29.5,l=(a,b)=>ln(...F(...a),...F(...b),`stroke="${C.ink}" stroke-opacity=".13" stroke-width="1.2"`);return l([q,0],[q,118])+l([0,q],[118,q])}).join('')};
 const S1=()=>{const net=[[12,10],[12,22],[12,34],[31,14],[31,30],[50,22]],E=[[0,3],[0,4],[1,3],[1,4],[2,3],[2,4],[3,5],[4,5]];
  return sh(50,10,62,96)+leg(106,102,34)+leg(56,102,34)+leg(106,12,34)+
  B(52,10,34,58,96,5,'#d99a5b')+leg(52,10,34)+
  sh(0,0,0,0)+B(88,46,39,10,20,3,'#3b4256')+B(91,54,42,3,5,10,'#3b4256')+
  B(90,24,50,5,66,44,'#262c3d',{l:rc(3,3,60,38,'#101a3c',2,nl)+E.map((q,i)=>ln(...net[q[0]],...net[q[1]],`stroke="#5fd0ff" stroke-width="1.3" class="wire" style="--i:${i}"`)).join('')+net.map((q,i)=>ci(...q,3.6,[C.yel,'#5fd0ff',C.cor][i%3],`${nl} class="node" style="--i:${i}"`)).join('')+`<path d="M3 3h26L12 41H3z" fill="#fff" opacity=".1" ${nl}/>`})+
  B(60,38,39,14,42,2,'#e9ebf2',{})+[0,1,2].map(i=>[0,1,2,3,4,5].map(j=>poly([[62+i*4,41+j*6.4,41.2],[65+i*4,41+j*6.4,41.2],[65+i*4,45.4+j*6.4,41.2],[62+i*4,45.4+j*6.4,41.2]],'#aab1c4',nl)).join('')).join('')+
  B(62,18,39,8,8,10,C.cor)+
  sh(10,46,36,44,.35)+`<g class="bot">`+B(20,78,0,14,9,10,'#5b6478')+B(20,60,0,14,9,10,'#5b6478')+B(16,56,10,22,34,28,'#f1f3f8',{l:rc(8,7,18,11,'#17223f',2)+rc(10,14,3,2,C.grn,0,nl)+rc(15,11,3,5,C.yel,0,nl)+rc(20,9,3,7,C.cor,0,nl)})+B(22,90,14,10,6,20,'#c9cfdd')+
  `<g class="arm">${B(22,48,24,10,6,8,'#c9cfdd')}${B(12,48,24,10,6,7,'#c9cfdd')}${B(8,47,31,8,8,8,C.cob)}</g>`+B(24,69,38,6,8,4,'#5b6478')+B(14,55,42,26,36,25,'#fbfcfe',{l:rc(4,5,28,14,'#17223f',6)+`<g class="eyes">${ci(12,12,3,'#5fe3ff',nl)+ci(24,12,3,'#5fe3ff',nl)}</g>`})+(()=>{const[x,y]=F(27,73,67);return ln(x,y,x,y-11,'stroke-width="2.5"')+ci(x,y-14,4.5,C.cor,'class="ant"')})()+'</g>'};
 const S2=()=>sh(28,18,84,84,.4)+B(34,26,0,8,8,4,'#444c5c')+B(34,86,0,8,8,4,'#444c5c')+B(94,26,0,8,8,4,'#444c5c')+
  B(32,24,4,72,72,86,'#8796ad',{l:rc(5,6,62,74,'#a9b5c7',4)+rc(9,10,54,66,'#7484 9d'.replace(' ',''),3)+rc(66,16,4,12,'#5b6780',1)+rc(66,56,4,12,'#5b6780',1)+[[13,14],[59,14],[13,72],[59,72]].map(q=>ci(...q,1.8,'#dfe5ee',nl)).join('')+
   ci(36,48,18,'#5d6a82')+`<g class="wheel">${[0,60,120].map(q=>`<g transform="rotate(${q} 36 48)">${ln(36,33,36,63,'stroke="#e9edf4" stroke-width="4"')+ci(36,32,3.2,`url(#${id}m)`)+ci(36,64,3.2,`url(#${id}m)`)}</g>`).join('')}${ci(36,48,7,`url(#${id}m)`)}</g>`+rc(22,15,28,11,'#13203a',2)+`<g class="code">${[0,1,2,3].map(i=>ci(27+i*6,20.5,1.9,'#5cf0a0',`${nl} style="--i:${i}"`)).join('')}</g>`+rc(9,10,54,3,'#7cf5b8',1,`${nl} class="scan"`),
   r:`<g class="shield"><path d="M36 20c8 6 15 7 21 7 0 21-7 32-21 39-14-7-21-18-21-39 6 0 13-1 21-7z" fill="${C.grn}"/><path d="M36 20c8 6 15 7 21 7 0 21-7 32-21 39z" fill="#000" opacity=".14" ${nl}/><path d="M26 43l8 8 13-16" fill="none" stroke="#fff" stroke-width="5"/></g>`})+
  B(56,44,90,26,30,6,'#5b6780')+(()=>{const[x,y]=F(8,82,0);return sh(0,70,26,26,.35)+`<g class="lk" transform="translate(${x} ${y-32})"><path class="shk1" d="M-12 2v-13a12 12 0 0 1 24 0V2" fill="none" stroke="${C.ink}" stroke-width="9"/><path class="shk1" d="M-12 2v-13a12 12 0 0 1 24 0V2" fill="none" stroke="#c3ccd9" stroke-width="5.500"/>${rc(-20,0,40,31,C.yel,5)}${rc(-20,0,40,31,`url(#${id}c)`,5)}${ci(0,13,4.5,C.ink)}<path d="M-2 14h4l2 9h-8z" fill="${C.ink}" ${nl}/></g>`})();
 const S3=()=>{const cyl=(x,y,i)=>`<g class="dk" style="--i:${i}"><path d="M${x-27} ${y-16}v13a27 13.500 0 0 0 54 0v-13" fill="${C.cor}" stroke="none"/><path d="M${x-27} ${y-16}v13a27 13.500 0 0 0 54 0v-13" fill="url(#${id}c)" stroke-width="1.5"/><ellipse cx="${x}" cy="${y-16}" rx="27" ry="13.500" fill="#ffb09c" stroke-width="1.5"/><ellipse cx="${x-4}" cy="${y-18}" rx="15" ry="6" fill="#fff" opacity=".35" ${nl}/>${ci(x-17,y+2,2,'#5cf0a0',`${nl} class="led"`)}</g>`;
  const unit=(i)=>rc(4,6+i*15,46,12,'#59637f',1.5)+[0,1,2,3,4].map(j=>rc(8+j*5,9+i*15,3,6,'#1b2236',.5,nl)).join('')+[0,1].map(j=>ci(38+j*6,12+i*15,1.9,[C.grn,C.yel,'#5fd0ff'][(i+j)%3],`${nl} class="led" style="--i:${(i*3+j*2)%7}"`)).join('');
  const D=F(24,80,0),q=F(50,60,30);
  return sh(48,10,58,64,.4)+B(56,16,0,48,54,122,'#39425e',{l:[0,1,2,3,4,5,6].map(unit).join(''),r:[0,1,2,3,4,5,6,7,8].map(i=>rc(8,14+i*11,32,4,'#161c2c',2,nl)).join('')})+B(66,26,122,28,34,4,'#59637f')+
  `<path d="M${F(56,40,6).join(' ')}Q${F(40,40,-4).join(' ')} ${F(40,66,4).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="6"/><path class="cab" d="M${F(56,40,6).join(' ')}Q${F(40,40,-4).join(' ')} ${F(40,66,4).join(' ')}" fill="none" stroke="#5fd0ff" stroke-width="3"/>`+sh(4,58,46,46,.35)+[0,1,2].map(i=>cyl(D[0],D[1]-2-i*17,i)).join('')+
  [0,1,2].map(i=>`<g class="pkt" style="--i:${i};--x:${(D[0]-q[0]).toFixed(1)}px;--y:${(D[1]-52-q[1]).toFixed(1)}px"><g transform="translate(${q[0]-130} ${q[1]-222})">${B(0,0,0,9,9,9,[C.yel,C.grn,'#5fd0ff'][i])}</g></g>`).join('')};
 const S4=()=>{let k='';for(let i=0;i<4;i++)for(let j=0;j<9;j++)k+=poly([[54+i*6.6,23+j*8.2,6.2],[59+i*6.6,23+j*8.2,6.2],[59+i*6.6,29.4+j*8.2,6.2],[54+i*6.6,29.4+j*8.2,6.2]],'#3a4258',nl);
  return sh(26,8,78,96,.4)+B(32,14,0,62,88,5,'#cdd4e0')+k+poly([[37,44,5.4],[50,44,5.4],[50,72,5.4],[37,72,5.4]],'#aeb7c7','stroke-width="1"')+
  B(92,14,5,4,88,64,'#2a3042',{l:rc(4,4,80,54,'#fff',2,nl)+`<svg x="4" y="4" width="80" height="54" viewBox="0 0 80 54">${rc(0,0,80,54,`url(#${id}s)`,0,nl)}<g class="sun">${ci(58,17,7,'#fff3b8',nl)}</g><g class="cl"><path d="M8 16a5 5 0 0 1 9-3 6 6 0 0 1 11 3z" fill="#fff" opacity=".85" ${nl}/></g><path d="M0 40L18 20 32 34 46 16 80 44V54H0z" fill="#3b3f78" ${nl}/><path d="M0 46Q20 36 40 44T80 42V54H0z" fill="#1f7a58" ${nl}/>${rc(0,46,80,8,'rgba(15,18,30,.75)',0,nl)}${rc(5,49,70,2.4,'#7c849c',1,nl)}<g class="tl2">${rc(5,49,70,2.4,C.cor,1,nl)}</g></svg><g class="play">${ci(44,29,10,'#fff')}<path d="M41 24l8 5-8 5z" fill="${C.cor}" ${nl}/></g>`})+
  sh(2,20,22,80,.25)+[C.cor,C.yel,C.grn,C.cob].map((c,i)=>`<g class="sw" style="--i:${3-i}">${B(6,84-i*20,0,14,14,9,c)}</g>`).join('')+
  (()=>{const[x,y]=F(26,36,12);return`<g class="pen"><path d="M${x} ${y}l5-13 30-34 8 7-30 34z" fill="${C.yel}"/><path d="M${x} ${y}l5-13 8 7z" fill="#f3d9b5"/><path d="M${x} ${y}l2-5 3 2.600z" fill="${C.ink}"/><path d="M${x+31} ${y-43}l4-4 8 7-4 4z" fill="${C.cor}"/></g>`})()};
 const cs=['#b9c6ff','#ffc2b3','#ffe59a','#c5e6ff'];
 el.innerHTML='<svg class="roads" viewBox="0 0 640 672" aria-hidden="true">'+[[[320,175],[140,330]],[[320,175],[500,330]],[[140,330],[320,490]],[[500,330],[320,490]]].map(q=>road(...q,1)).join('')+'</svg>'+[S1,S2,S3,S4].map((f,i)=>`<a href="#u${i+1}" class="s${i+1}"><svg viewBox="0 0 260 250" aria-hidden="true">${i?'':defs}${tile(cs[i])}<g class="obj">${f()}</g></svg><b>${esc(T[i])}</b></a>`).join('');
 // touch screens have no pointer to hover with, so the scenes take turns
 clearInterval(el.t);if(matchMedia('(hover:none)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let i=0;const L=el.querySelectorAll('a'),n=()=>{L.forEach((a,j)=>a.classList.toggle('live',j==i%4));i++};n();el.t=setInterval(n,3200)}}
// one shared message bubble for every element that has data-tip
const tip=document.createElement('div');tip.id='tip';tip.setAttribute('role','tooltip');let cur=null,top0=0;
const hide=()=>{cur?.removeAttribute('aria-describedby');cur=null;tip.classList.remove('on')};
const show=a=>{if(a==cur)return;hide();cur=a;if(!tip.isConnected)document.body.append(tip);tip.textContent=a.dataset.tip;a.setAttribute('aria-describedby','tip');
 const r=a.getBoundingClientRect();top0=r.top;const w=tip.offsetWidth,h=tip.offsetHeight,W=document.documentElement.clientWidth,c=r.left+r.width/2,x=Math.max(8,Math.min(W-w-8,c-w/2)),bar=(document.querySelector('.bar')||document.querySelector('header')).getBoundingClientRect().bottom,dn=r.top-h-12<Math.max(8,Math.min(bar,170));
 tip.style.left=x+'px';tip.style.top=(dn?r.bottom+12:r.top-h-12)+'px';tip.style.setProperty('--p',Math.max(14,Math.min(w-14,c-x))+'px');tip.classList.toggle('dn',dn);tip.classList.add('on')};
document.addEventListener('pointerover',e=>{if(e.pointerType=='touch')return;const a=e.target.closest('[data-tip]');a?show(a):hide()});
document.addEventListener('focusin',e=>{const a=e.target.closest('[data-tip]');a&&a.matches(':focus-visible')?show(a):hide()});document.addEventListener('focusout',e=>{if(e.target==cur)hide()});
document.addEventListener('keydown',e=>{if(e.key=='Escape')hide()});addEventListener('scroll',()=>{if(cur&&Math.abs(cur.getBoundingClientRect().top-top0)>6)hide()},{passive:true});document.addEventListener('click',hide);
window.Labs={start,city,all:()=>document.querySelectorAll('.lab').forEach(start)};
})();
