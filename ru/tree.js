(function(){
const p=(id,lines,kids=[])=>({id,lines,kids});
const leaf=(...lines)=>p('',lines);
const n=(href,node)=>(node.href=href+'.html',node);
const lea=n('lea',p('leadaughter',['Лея (Лилия)','Шубина','+ Михаил Шубин'],[n('hani',p('hana',['Хана Куна','Шубина'],[leaf('2 ребёнка','(имена не','записаны)')]))]));
const family=n('david-and-hana',p('dh',['Давид и Хана','Пукшанский','ум. 1930–1939'],[
 n('fruma',p('fruma',['Фрума','+ Хаим','Квактун'],[
  n('roza-fruma',p('roza',['Роза','+ Пасов'],[p('roma',['Рома'],[leaf('2 ребёнка','(имена не','записаны)')]),p('dora',['Дора'],[leaf('1 сын','(имя не','записаны)')])])),
  n('salomon',p('salomon',['Соломон','+ Мира,','затем Нуся'],[leaf('Марик'),p('nella',['Нелла'],[leaf('Дети','(имена не','записаны)')]),p('rima',['Рима','+ Миша','Рыбаков'],[n('olga',leaf('Ольга')),p('orit',['Орит Коган-','Рыбаков'],[leaf('2 ребёнка','(имена не','записаны)')])])])),
  n('fanya',p('fanya',['Фаня'],[p('marina',['Марина','+ Элия'],[leaf('Ирина','Квактун'),leaf('Яков')]),leaf('Элия'),p('galina',['Галина','Либенсон'],[p('katerina',['Катерина','Ильина-Хаитов'],[leaf('1 дочь','(имя не','записаны)')])])]))
 ])),
 n('berta',p('berta',['Берта','+ муж,','имя неизвестно'])),
 n('efraim',p('efraim',['Эфраим','+ Геня'],[
  n('sonia',leaf('Соня')),n('moshe-pukshansky',leaf('Моисей')),
  n('boris-pukshansky',p('boris',['Борис','+ Сара','Шейхет'],[p('mikhail',['Михаил'],[leaf('Александр'),leaf('Анна')])])),
  n('yaakov-pukshansky',p('yaakov',['Яков'],[leaf('Геня')]))
 ])),
 n('rachel',p('rachel',['Рахиль','+ Моше','Шалит'],[n('mulya',leaf('Муля','(пасынок)')),n('pila',leaf('Пиля','(падчерица)'))])),
 n('zusya',p('zusya',['Зуся','+ Гитл','Прупис'],[
  n('roza-zusya',p('rozaz',['Роза','убиты в 1941'],[n('roza-baby',leaf('Младенец','убиты в 1941'))])),
  n('tema',p('tema',['Тема'],[p('galya',['Галя'],[p('annak',['Анна','Коломейцева'],[leaf('2 ребёнка','(имена не','записаны)')])])])),
  n('iser',p('iser',['Исер','(Иссахар)'],[leaf('Леонид','Пукшанский'),leaf('Саша')]))
 ])),
 n('leah',p('leah',['Лея','1896–1941','+ М. Эпштейн,','сын Карпола'],[
  n('boris-epshtein',leaf('Борис')),n('yitzhak',leaf('Ицхак')),n('david-epshtein',leaf('Давид')),
  n('zalman',p('zalman',['Залман','1923–2011','+ Куна']))
 ])),
 n('shifra',p('shifra',['Шифра','ок. 1892–1969','+ Шохор Цывин,','сын Афроима'],[n('kuna',p('kuna',['Куна','1928–1986','+ Залман']))]))
]));
const FACES={dh:['david','hana'],leah:['leah','mendel'],zalman:['zalman'],kuna:['kuna'],shifra:['shifra'],rozaz:['roza'],leadaughter:['lea'],hana:['hani']};
const BY_PAGE={'boris-epshtein.html':['boris'],'yitzhak.html':['yitzhak'],'david-epshtein.html':['dodik']};
const facesOf=d=>FACES[d.id]||BY_PAGE[d.href]||[];
const F=44,W=112,S=122,box=document.getElementById('treebox');
const open=new Set(['dh']);
const keyOf=d=>(d.id==='zalman'||d.id==='kuna')?'lea':(d.id==='leah'||d.id==='shifra')?'couple':d.id;
const shownKids=d=>open.has(keyOf(d))?d.kids:[];
const padOf=d=>d.id==='shifra'&&open.has('couple')?40:0;
const widthOf=d=>{const k=shownKids(d);return k.length?k.reduce((s,x)=>s+widthOf(x),padOf(d)):S;};
const text=(x,y,t,size=11,weight=400,fill='#666')=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;
const link=(href,inner)=>href?`<a href="${href}">${inner}</a>`:inner;
const button=(key,label,cx,y)=>`<g class="btn" role="button" tabindex="0" aria-label="${label}" data-key="${key}"><rect x="${cx-44}" y="${y}" width="88" height="20" rx="10" fill="#fff" stroke="#2546c7"/>${text(cx,y+14,label,11,600,'#2546c7')}</g>`;
let rootX=0;
function render(){
 const offset=16;
 const rowY=d=>offset+(d===0?0:d===1?128+F:280+2*F+(d-2)*(130+F));
 const boxes=[],lines=[];let bottom=0;
 function walk(node,left,depth){
  const span=widthOf(node),w=depth===0?170:W,h=(depth===1?118:98)+F,cx=left+(span+padOf(node))/2,y=rowY(depth);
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
 if(z&&k){const from=z.x+z.w,mid=(from+k.x)/2,level=z.y+40+F;
  lines.push(`M${from} ${level}H${k.x}`);
  if(open.has('lea')){lines.push(`M${mid} ${level}V${rowY(3)}`);walk(lea,mid-widthOf(lea)/2,3);}}
 const right=Math.max(...boxes.map(b=>b.x+b.w));
 const width=Math.max(widthOf(family)+32,right+16),height=bottom+16;
 let s=`<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" style="display:block;margin:auto;max-width:none" font-size="11" text-anchor="middle"><path d="${lines.join('')}" fill="none" stroke="#c9cac4" stroke-width="1.5"/>`;
 const SP={fruma:{1:'haim',2:'haim'},roza:{1:'pasov'},salomon:{1:'mira',2:'nusya'},berta:{1:'berta-husband',2:'berta-husband'},efraim:{1:'genia'},boris:{1:'sara',2:'sara'},rachel:{1:'moshe-shalit',2:'moshe-shalit'},zusya:{1:'gitl',2:'gitl'},leah:{2:'mendel',3:'mendel'},zalman:{2:'kuna'},shifra:{2:'shokhor',3:'shokhor'},kuna:{2:'zalman'}};
 for(const {node,x,y,w,h} of boxes){
  s+=link(node.href,`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${node.id==='dh'?'#17181c':'#fff'}" stroke="${node.id==='dh'?'#17181c':'#e0e0da'}"/>`);
  const f=facesOf(node),dark=node.id==='dh';
  if(!f.length&&!/^(\d|Дети)/.test(node.lines[0]))s+=link(node.href,`<circle cx="${x+w/2}" cy="${y+27}" r="19" fill="#e9ecf8"/>${text(x+w/2,y+32,node.lines[0][0],14,600,'#2546c7')}`);
  f.forEach((name,i)=>{
   const fx=x+w/2-(f.length*42-4)/2+i*42,fy=y+8;
   s+=link(node.href,`<clipPath id="c-${name}"><circle cx="${fx+19}" cy="${fy+19}" r="19"/></clipPath><image href="../face-${name}.jpg?v=83ff984d" x="${fx}" y="${fy}" width="38" height="38" clip-path="url(#c-${name})"/><circle cx="${fx+19}" cy="${fy+19}" r="19" fill="none" stroke="#e0e0da"/>`);
  });
  node.lines.forEach((l,j)=>{
   const sp=(SP[node.id]||{})[j],href=sp?sp+'.html':node.href,blue=href&&(sp||!j);
   let el=text(x+w/2,y+18+F+j*15,l,j?11:12.5,j?400:600,dark?(j?'#c5c7d0':'#fff'):blue?'#2546c7':j?'#5d606b':'#17181c');
   s+=link(href,el);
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
box.addEventListener('click',e=>{const b=e.target.closest('[data-key]');if(b)flip(b.dataset.key);});
box.addEventListener('keydown',e=>{const b=e.target.closest('[data-key]');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();flip(b.dataset.key);}});
render();box.scrollLeft=rootX-box.clientWidth/2;
})();
