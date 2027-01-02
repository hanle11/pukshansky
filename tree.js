(function(){
const p=(id,lines,kids=[])=>({id,names:Array.isArray(lines[0])?lines[0].length:1,lines:lines.flat().map(l=>l.replace('~','')),kids});
const leaf=(...lines)=>p('',lines);
const n=(href,node)=>(node.href=href+'.html',node);
const lea=n('lea',p('leadaughter',[['Lea','Shubin~'],'1949 to now','+ Menachem','Mendel (Mikhail)','Shubin'],[n('hani',p('hana',[['Hana Kuna','Shubin~'],'1988 to now'],[leaf('2 children','(kept private)')]))]));
const family=n('david-and-hana',p('dh',[['David and Hana','Pukshansky'],'died 1930 to 1939'],[
 n('fruma',p('fruma',[['Fruma','Kvaktun~'],'1877 to 1940','+ Haim','Kvaktun'],[
  n('roza-fruma',p('roza',[['Roza','Passova'],'1908 to 1984','+ Shimshon','Passov'],[n('roma',p('roma',[['Roma','Passov'],'1928/1929 to 2021'],[leaf('2 children','(kept private)')])),n('dora',p('dora',[['Dora','Kalzhanova~'],'1934 to 2014 or later'],[leaf('1 son','(kept private)')]))])),
  n('salomon',p('salomon',[['Solomon','Kvaktun'],'1910 to 1972','+ Mira','Kvaktun,','then Nusya'],[n('marik',p('marik',[['Mark (Marik)','Kvaktun']])),n('nella',p('nella',[['Nella','Kvaktun~'],'1940 to 2013'],[p('irina',[['Irina','Kvaktun~']],[leaf('1 daughter','(kept private)')]),leaf(['Vova']),leaf('4 other children','(names unknown)')])),n('rima',p('rima',[['Rima','Kvaktun~'],'+ Misha','Rybakov'],[n('olga',leaf(['Olga','Rybakov~'])),p('orit',[['Orit Kogan','Ribakov~']],[leaf('2 children','(kept private)')])]))])),
  n('fanya',p('fanya',[['Fanya','Kvaktun~']],[n('marina',p('marina',[['Marina','Lifshits~'],'+ Eliya'],[leaf('Yaakov'),leaf('1 daughter','(name unknown)')])),leaf('Eliya'),n('galina',p('galina',[['Galina','Libenson~']],[p('katerina',[['Katerina','Ilina Khaitov~']],[leaf('1 daughter','(kept private)')])]))]))
 ])),
 n('berta',p('berta',[['Berta','Pukshansky~'],'died after the war','+ husband,','name unknown'])),
 n('efraim',p('efraim',[['Efraim','(Afroim)','Pukshansky'],'1884 to 1942','+ Genia','Pukshansky~'],[
  n('sonia',leaf(['Sonia (Sofia)','Pukshansky~'],'1920 to 1942')),n('moshe-pukshansky',leaf(['Mikhail','Pukshansky'],'1921/1922 to 1941')),
  n('boris-pukshansky',p('boris',[['Boris','Pukshansky'],'1924 to 2007','+ Sara','Sheikhet'],[n('mikhail',p('mikhail',[['Mikhail','Pukshansky'],'born 1952'],[leaf(['Alexander','Pukshansky'],'born 1982'),leaf(['Anna','Pukshansky~'],'born 1990')]))])),
  n('yaakov-pukshansky',p('yaakov',[['Yakov','Pukshansky'],'1928 to 2016'],[leaf(['Genye','Pukshansky~'])]))
 ])),
 n('rachel',p('rachel',[['Rachel (Rokhl)','Shalit~'],'murdered 1941','+ Moshe','Shalit'],[n('mulya',leaf(['Samuil (Mulya)','Shalit'],'(stepson)','1921 to 1945'))])),
 n('zusya',p('zusya',[['Zusya','Pukshansky'],'died 1941','+ Gitl','Prupis'],[
  n('roza-zusya',p('rozaz',[['Roza','Pukshansky~'],'murdered 1941'],[n('roza-baby',leaf('Baby','killed 1941'))])),
  n('tema',p('tema',[['Tesya (Tema)','Pukshansky~']],[p('galya',['Galya'],[p('annak',[['Anna','Kolomeytseva']],[leaf('2 children','(kept private)')])])])),
  n('iser',p('iser',[['Iser','Pukshansky'],'(Yissachar)','born 1924'],[n('leonid',p('leonid',[['Leonid','Pukshansky']])),n('sasha',p('sasha',[['Sasha','Pukshansky']]))]))
 ])),
 n('shifra',p('shifra',[['Shifra','Tsyvin~'],'1891 to 1969','+ Shokhor','Tsyvin'],[n('kuna',p('kuna',[['Kuna (Kanya)','Epshtein~'],'1928 to 1986','+ Zalman','Epshtein']))])),
 n('leah',p('leah',[['Leah','Epshtein~'],'1896 to 1941','+ Mendel','Epshtein'],[
  n('zalman',p('zalman',[['Zalman','Epshtein'],'1923 to 2011','+ Kuna','Epshtein~'])),
  n('boris-epshtein',leaf(['Boris','Epshtein'],'1921 to 1942')),n('yitzhak',leaf(['Yitzhak','Epshtein'],'1927 to 1941')),n('david-epshtein',leaf(['David','Epshtein'],'1937 to 1941'))
 ]))
]));
const before=[['Nota Pukshansky','Zusya’s father'],['Zusya Pukshansky','about 1773 to 1835'],['Afroim Pukshansky','born about 1808']].map(l=>[...l,'(very likely)']);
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
const link=(href,inner)=>href?`<a href="eng/${href}">${inner}</a>`:inner;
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
 const SP={fruma:['haim',2,3],roza:['pasov',3,4],berta:['berta-husband',2,3],efraim:['genia',2,3],boris:['sara',2,3],rachel:['moshe-shalit',2,3],zusya:['gitl',2,3],leah:['mendel',3,4],zalman:['kuna',3,4],shifra:['shokhor',3,4],kuna:['zalman',3,4],leadaughter:['https://hanle11.github.io/shubin/eng/menachem-mendel',3,4]};
 const spouse=(node,j)=>{const id=node.id;if(id==='salomon')return j===3||j===4?'mira':j===5?'nusya':'';if(!SP[id])return '';const k=node.lines.findIndex((l,i)=>i>=node.names&&/^\+/.test(l));return k>=0&&j>=k&&j<=k+(id==='leadaughter'?2:1)?SP[id][0]:'';};
 for(const {node,x,y,w,h} of boxes){
  const exp=node.id!=='dh'&&(node.kids.length||node.id==='zalman'||node.id==='kuna');
  const bg=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${node.id==='dh'?'#17181c':'#fff'}" stroke="${node.id==='dh'?'#17181c':'#e0e0da'}"/>`;
  s+=exp?`<g data-flip="${keyOf(node)}" style="cursor:pointer">${bg}</g>`:link(node.href,bg);
  const f=facesOf(node),dark=node.id==='dh';
  if(!f.length&&!/^(\d|Children)/.test(node.lines[0]))s+=link(node.href,`<circle cx="${x+w/2}" cy="${y+27}" r="19" fill="#e9ecf8"/>${text(x+w/2,y+32,node.lines[0][0],14,600,'#2546c7')}`);
  f.forEach((name,i)=>{
   const fx=x+w/2-(f.length*42-4)/2+(RTL?f.length-1-i:i)*42,fy=y+8;
   s+=link(node.href,`<clipPath id="c-${name}"><circle cx="${fx+19}" cy="${fy+19}" r="19"/></clipPath><image href="photos/face-${name}.jpg?v=38287584" x="${fx}" y="${fy}" width="38" height="38" clip-path="url(#c-${name})"/><circle cx="${fx+19}" cy="${fy+19}" r="19" fill="none" stroke="#e0e0da"/>`);
  });
  node.lines.forEach((l,j)=>{
   const sp=spouse(node,j),name=j<node.names,href=sp?sp+'.html':node.href,blue=href&&(sp||name);
   let el=text(x+w/2,y+18+F+j*15,l,name?12.5:11,name?600:400,dark?(name?'#fff':'#c5c7d0'):blue?'#2546c7':name?'#17181c':'#5d606b');
   s+=/^https:/.test(href)?outside(href,el):blue||!exp?link(href,el):`<g data-flip="${keyOf(node)}" style="cursor:pointer">${el}</g>`;
  });
  if(node.id!=='dh'&&(node.kids.length||node.id==='zalman'||node.id==='kuna'))s+=button(keyOf(node),open.has(keyOf(node))?'Collapse':'Expand',x+w/2,y+h-26);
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
