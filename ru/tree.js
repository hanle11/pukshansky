(function(){
const p=(id,lines,kids=[])=>({id,names:Array.isArray(lines[0])?lines[0].length:1,lines:lines.flat().map(l=>l.replace('~','')),kids});
const leaf=(...lines)=>p('',lines);
const n=(href,node)=>(node.href=href+'.html',node);
const lea=n('lea',p('leadaughter',[['Лея','Шубина'],'1949 – н. в.','+ Менахем-','Мендель (Михаил)','Шубин'],[n('hani',p('hana',[['Хана Куна','Шубина'],'1988 – н. в.'],[leaf('2 ребёнка','(не публикуются)')]))]));
const family=n('david-and-hana',p('dh',[['Давид и Хана','Пукшанский'],'ум. 1930–1939'],[
 n('fruma',p('fruma',[['Фрума','Квактун'],'1877–1940','+ Хаим','Квактун'],[
  n('roza-fruma',p('roza',[['Роза','Пассова'],'1908–1984','+ Шимшон','Пассов'],[n('roma',p('roma',[['Рома','Пассов'],'1928/1929–2021'],[leaf('2 ребёнка','(не публикуются)')])),n('dora',p('dora',[['Дора','Кальжанова'],'1934–2014+'],[leaf('1 сын','(не публикуется)')]))])),
  n('salomon',p('salomon',[['Соломон','Квактун'],'1910–1972','+ Мира','Квактун,','затем Нуся'],[n('marik',p('marik',[['Марк (Марик)','Квактун']])),n('nella',p('nella',[['Нелла','Квактун'],'1940–2013'],[p('irina',[['Ирина','Квактун']],[leaf('1 дочь','(не публикуется)')]),leaf(['Вова']),leaf('Ещё 4 детей','(имена неизвестны)')])),n('rima',p('rima',[['Римма','Квактун'],'+ Миша','Рыбаков'],[n('olga',leaf(['Ольга','Рыбакова'])),p('orit',[['Орит Коган-','Рыбакова']],[leaf('2 ребёнка','(не публикуются)')])]))])),
  n('fanya',p('fanya',[['Фаня','Квактун']],[n('marina',p('marina',[['Марина','Лившиц'],'+ Илья'],[leaf('Яков'),leaf('1 дочь','(имя неизвестно)')])),leaf('Илья'),n('galina',p('galina',[['Галина','Либенсон']],[p('katerina',[['Катерина','Ильина Хаитова']],[leaf('1 дочь','(не публикуется)')])]))]))
 ])),
 n('berta',p('berta',[['Берта','Пукшанская'],'ум. после войны','+ муж,','имя неизвестно'])),
 n('efraim',p('efraim',[['Эфраим','(Афроим)','Пукшанский'],'1884–1942','+ Геня','Пукшанская'],[
  n('sonia',leaf(['Соня (Софья)','Пукшанская'],'1920–1942')),n('moshe-pukshansky',leaf(['Михаил','Пукшанский'],'1921/1922–1941')),
  n('boris-pukshansky',p('boris',[['Борис','Пукшанский'],'1924–2007','+ Сара','Шейхет'],[n('mikhail',p('mikhail',[['Михаил','Пукшанский'],'род. 1952'],[leaf(['Александр','Пукшанский'],'род. 1982'),leaf(['Анна','Пукшанская'],'род. 1990')]))])),
  n('yaakov-pukshansky',p('yaakov',[['Яков','Пукшанский'],'1928–2016'],[leaf(['Геня','Пукшанская'])]))
 ])),
 n('rachel',p('rachel',[['Рахиль (Рохл)','Шалит'],'убита в 1941','+ Моисей','Шалит'],[n('mulya',leaf(['Самуил (Муля)','Шалит'],'(пасынок)','1921–1945'))])),
 n('zusya',p('zusya',[['Зуся','Пукшанский'],'ум. 1941','+ Гитл','Прупис'],[
  n('roza-zusya',p('rozaz',[['Роза','Пукшанская'],'убита в 1941'],[n('roza-baby',leaf('Младенец','убит в 1941'))])),
  n('tema',p('tema',[['Теся (Тема)','Пукшанская']],[p('galya',['Галя'],[p('annak',[['Анна','Коломейцева']],[leaf('2 ребёнка','(не публикуются)')])])])),
  n('iser',p('iser',[['Исер','Пукшанский'],'(Иссахар)','род. 1924'],[n('leonid',p('leonid',[['Леонид','Пукшанский']])),n('sasha',p('sasha',[['Саша','Пукшанский']]))]))
 ])),
 n('shifra',p('shifra',[['Шифра','Цывина'],'1891–1969','+ Шохор','Цывин'],[n('kuna',p('kuna',[['Куна (Каня)','Эпштейн'],'1928–1986','+ Залман','Эпштейн']))])),
 n('leah',p('leah',[['Лея','Эпштейн'],'1896–1941','+ Мендель','Эпштейн'],[
  n('zalman',p('zalman',[['Залман','Эпштейн'],'1923–2011','+ Куна','Эпштейн'])),
  n('boris-epshtein',leaf(['Борис','Эпштейн'],'1921–1942')),n('yitzhak',leaf(['Ицхак','Эпштейн'],'1927–1941')),n('david-epshtein',leaf(['Давид','Эпштейн'],'1937–1941'))
 ]))
]));
const before=[['Нота Пукшанский','отец Зуси'],['Зуся Пукшанский','около 1773–1835'],['Афроим Пукшанский','родился около 1808']].map(l=>[...l,'(весьма вероятно)']);
const FACES={efraim:['efraim'],mikhail:['mikhail'],galina:['galina'],marina:['marina'],irina:['irina'],dora:['dora'],leonid:['leonid'],sasha:['sasha'],marik:['marik'],rima:['rima'],dh:['david','hana'],leah:['leah','mendel'],zalman:['zalman'],kuna:['kuna'],shifra:['shifra','shokhor'],rozaz:['roza'],leadaughter:['lea'],hana:['hani']};
const BY_PAGE={'boris-epshtein.html':['boris'],'yitzhak.html':['yitzhak'],'david-epshtein.html':['dodik'],'berta.html':['berta'],'nella.html':['nella'],'roza-fruma.html':['rozaf'],'salomon.html':['salomon'],'fanya.html':['fanya'],'mulya.html':['mulya'],'boris-pukshansky.html':['borisp'],'moshe-pukshansky.html':['moshe'],'roma.html':['roma'],'iser.html':['iser'],'sonia.html':['sonia'],'tema.html':['tema'],'yaakov-pukshansky.html':['yaakov']};
const facesOf=d=>FACES[d.id]||BY_PAGE[d.href]||[];
const F=44,W=112,S=122,box=document.getElementById('treebox');
const open=new Set(['dh']);
const keyOf=d=>(d.id==='zalman'||d.id==='kuna')?'lea':(d.id==='leah'||d.id==='shifra')?'couple':d.id;
const shownKids=d=>open.has(keyOf(d))?d.kids:[];
const padOf=d=>d.id==='leah'&&open.has('couple')?40:0;
const widthOf=d=>{const k=shownKids(d);return k.length?k.reduce((s,x)=>s+widthOf(x),padOf(d)):S;};
const text=(x,y,t,size=11,weight=400,fill='#666')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;
const link=(href,inner)=>href?`<a href="${href}">${inner}</a>`:inner;
const outside=(href,inner)=>`<a href="${href}">${inner}</a>`; // full addresses, on another site
const button=(key,label,cx,y)=>`<g class="btn" role="button" tabindex="0" aria-label="${label}" data-key="${key}"><rect x="${cx-44}" y="${y}" width="88" height="20" rx="10" fill="#fff" stroke="#2546c7"/>${text(cx,y+14,label,11,600,'#2546c7')}</g>`;
const RTL=document.documentElement.dir==='rtl'; // Hebrew reads right to left, so the whole tree is mirrored: the eldest child is on the right
let rootX=0;
function render(){
 const AH=60,AG=24,offset=16+before.length*(AH+AG);
 const rowY=d=>offset+(d===0?0:d===1?128+F:280+2*F+(d-2)*(160+F));
 const boxes=[],lines=[];let bottom=0;
 function walk(node,left,depth){
  const span=widthOf(node),w=depth===0?170:W,h=(depth?128:98)+F,cx=left+(span+padOf(node))/2,y=rowY(depth);
  boxes.push({node,x:cx-w/2,y,w,h});bottom=Math.max(bottom,y+h);
  let at=left+padOf(node);
  const c=shownKids(node).map(k=>{const r=walk(k,at,depth+1);at+=widthOf(k);return r;});
  if(c.length){const cy=rowY(depth+1),mid=cy-12;
   lines.push(`M${cx} ${y+h}V${mid}M${Math.min(cx,...c)} ${mid}H${Math.max(cx,...c)}`);
   c.forEach(x=>lines.push(`M${x} ${mid}V${cy}`));}
  return cx;
 }
 rootX=walk(family,16,0);
 const z=boxes.find(b=>b.node.id==='zalman'),k=boxes.find(b=>b.node.id==='kuna');
 if(z&&k){const L=z.x<k.x?z:k,Rb=z.x<k.x?k:z,from=L.x+L.w,mid=(from+Rb.x)/2,level=z.y+40+F;
  lines.push(`M${from} ${level}H${Rb.x}`);
  if(open.has('lea')){lines.push(`M${mid} ${level}V${rowY(3)}`);walk(lea,mid-widthOf(lea)/2,3);}}
 const right=Math.max(...boxes.map(b=>b.x+b.w));
 const width=Math.max(widthOf(family)+32,right+16),height=bottom+16;
 if(RTL){boxes.forEach(b=>{b.x=width-b.x-b.w;});rootX=width-rootX;}
 let s=`<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="display:block;margin:auto;max-width:none" font-size="11" text-anchor="middle"><path d="${lines.join('')}"${RTL?` transform="translate(${width} 0) scale(-1 1)"`:''} fill="none" stroke="#c9cac4" stroke-width="1.5"/>`;
 // The generations before David, found in the revision lists; dashed because the link is very likely, not proven.
 before.forEach((l,i)=>{const y=16+i*(AH+AG);
  s+=link('david-and-hana.html#family-before-david',`<rect x="${rootX-85}" y="${y}" width="170" height="${AH}" rx="14" fill="#fff" stroke="#9a9ca6" stroke-dasharray="5 4"/>${text(rootX,y+20,l[0],12.5,600,'#2546c7')}${text(rootX,y+36,l[1],11,400,'#5d606b')}${text(rootX,y+50,l[2],11,400,'#5d606b')}`)+`<path d="M${rootX} ${y+AH}V${y+AH+AG}" fill="none" stroke="#9a9ca6" stroke-width="1.5" stroke-dasharray="5 4"/>`;});
 const SP={fruma:['haim',2,3],roza:['pasov',3,4],berta:['berta-husband',2,3],efraim:['genia',2,3],boris:['sara',2,3],rachel:['moshe-shalit',2,3],zusya:['gitl',2,3],leah:['mendel',3,4],zalman:['kuna',3,4],shifra:['shokhor',3,4],kuna:['zalman',3,4],leadaughter:['https://hanle11.github.io/shubin/ru/menachem-mendel',3,4]};
 const spouse=(node,j)=>{const id=node.id;if(id==='salomon')return j===3||j===4?'mira':j===5?'nusya':'';if(!SP[id])return '';const k=node.lines.findIndex((l,i)=>i>=node.names&&/^\+/.test(l));return k>=0&&j>=k&&j<=k+(id==='leadaughter'?2:1)?SP[id][0]:'';};
 for(const {node,x,y,w,h} of boxes){
  const exp=node.id!=='dh'&&(node.kids.length||node.id==='zalman'||node.id==='kuna');
  const bg=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${node.id==='dh'?'#17181c':'#fff'}" stroke="${node.id==='dh'?'#17181c':'#e0e0da'}"/>`;
  s+=exp?`<g data-flip="${keyOf(node)}" style="cursor:pointer">${bg}</g>`:link(node.href,bg);
  const f=facesOf(node),dark=node.id==='dh';
  if(!f.length&&!/^(\d|Дети|1 дочь|1 сын|Ещё 4 детей)/.test(node.lines[0]))s+=link(node.href,`<circle cx="${x+w/2}" cy="${y+27}" r="19" fill="#e9ecf8"/>${text(x+w/2,y+32,node.lines[0][0],14,600,'#2546c7')}`);
  f.forEach((name,i)=>{
   const fx=x+w/2-(f.length*42-4)/2+(RTL?f.length-1-i:i)*42,fy=y+8;
   s+=link(node.href,`<clipPath id="c-${name}"><circle cx="${fx+19}" cy="${fy+19}" r="19"/></clipPath><image href="../photos/face-${name}.jpg?v=38287584" x="${fx}" y="${fy}" width="38" height="38" clip-path="url(#c-${name})"/><circle cx="${fx+19}" cy="${fy+19}" r="19" fill="none" stroke="#e0e0da"/>`);
  });
  node.lines.forEach((l,j)=>{
   const sp=spouse(node,j),name=j<node.names,href=sp?sp+'.html':node.href,blue=href&&(sp||name);
   let el=text(x+w/2,y+18+F+j*15,l,name?12.5:11,name?600:400,dark?(name?'#fff':'#c5c7d0'):blue?'#2546c7':name?'#17181c':'#5d606b');
   s+=/^https:/.test(href)?outside(href,el):blue||!exp?link(href,el):`<g data-flip="${keyOf(node)}" style="cursor:pointer">${el}</g>`;
  });
  if(node.id!=='dh'&&(node.kids.length||node.id==='zalman'||node.id==='kuna'))s+=button(keyOf(node),open.has(keyOf(node))?'Свернуть':'Раскрыть',x+w/2,y+h-26);
 }
 box.innerHTML=s+'</svg>';
}
// Everything under a button: how many boxes, and which buttons would open them.
function below(key){
 const keys=new Set();let count=0;
 const visit=d=>{
  if(d.id==='zalman'||d.id==='kuna'){
   if(!keys.has('lea')){keys.add('lea');count++;visit(lea);}return;}
  if(d.kids.length)keys.add(keyOf(d));
  d.kids.forEach(k=>{count++;visit(k);});
 };
 const starts=[];
 const find=d=>{if(keyOf(d)===key)starts.push(d);d.kids.forEach(find);};
 find(family);find(lea);
 if(key==='lea'){count=1;keys.add('lea');visit(lea);}else starts.forEach(visit);
 return{count,keys};
}
function flip(key){
 const anchor=()=>box.querySelector(`[data-key="${key}"]`);
 const before=anchor()?anchor().getBoundingClientRect().left:null;
 if(open.has(key))open.delete(key);else{open.add(key);const b=below(key);if(b.count<10)b.keys.forEach(k=>open.add(k));}
 render();
 if(anchor()&&before!==null){box.scrollLeft+=anchor().getBoundingClientRect().left-before;anchor().focus({preventScroll:true});}
}
box.addEventListener('click',e=>{if(e.target.closest('a'))return;const b=e.target.closest('[data-key],[data-flip]');if(b)flip(b.dataset.key||b.dataset.flip);});
box.addEventListener('keydown',e=>{const b=e.target.closest('[data-key]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(b.dataset.key);}});
render();box.scrollLeft=rootX-box.clientWidth/2;
})();
