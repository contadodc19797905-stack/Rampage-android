(function(){
var U=RP.UI;
var TABS=[['quests','Missões'],['mem','Memórias'],['letters','Cartas'],['best','Bestiário'],['ach','Conquistas'],['poem','Poema']];
function statusOf(id){var Q=RP.Q;if(Q.isDone(id))return 'done';if(Q.active(id))return 'active';if(Q.available(id))return 'avail';return 'locked'}
function tagOf(st){return st==='done'?['CONCLUÍDA','#9fffa8']:st==='active'?['EM CURSO','#ffe27a']:st==='avail'?['DISPONÍVEL','#9fd4ff']:['SELADA','#9a90b5']}
function reqText(q){var r=q.req||{},a=[];if(!q.req)return 'Continue a jornada para descobrir.';
 if(r.phase)a.push(q.id==='sino'?'Derrote o guardião da fase '+r.phase:'Conclua a fase '+r.phase);
 if(r.quest){var qq=RP.data.questById[r.quest];a.push('Complete "'+(qq?qq.title:r.quest)+'"')}
 if(r.memMin)a.push('Reúna '+r.memMin+' memória'+(r.memMin>1?'s':''));
 if(r.flag)a.push('Descubra um segredo do continente');if(r.level)a.push('Alcance o nível '+r.level);
 return a.join(' · ')||'Continue a jornada para descobrir.'}
function sortedQuests(){var Q=RP.Q,arr=RP.data.quests.map(function(q){return{q:q,st:statusOf(q.id)}});
 var w={active:0,avail:1,done:2,locked:3};arr.sort(function(a,b){return w[a.st]-w[b.st]});
 return arr}
function scrollList(c,sc,x,y,w,h,rows,rh,sel,onTap,hideBar){var total=rows*rh;sc.max=Math.max(0,total-h);U.sc(sc,x,y,w,h);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 for(var i=0;i<rows;i++){var ry=y+i*rh-sc.y;if(ry+rh<y||ry>y+h)continue;var on=i===sel;
  if(!hideBar){c.fillStyle=on?'rgba(185,140,255,.26)':'rgba(255,255,255,.035)';c.fillRect(x+4,ry,w-8,rh-3);
   if(on){c.strokeStyle='#d9b8ff';c.lineWidth=2;c.strokeRect(x+5,ry+1,w-10,rh-5)}}
  if(onTap)onTap(c,i,ry,x,w,rh-3,on)}
 c.restore();
 if(sc.max>0){var th=Math.max(18,h*h/total);c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x+w-4,y,3,h);c.fillStyle='#b98cff';c.fillRect(x+w-4,y+(h-th)*sc.y/sc.max,3,th)}}
function hitRow(c,sc,x,y,w,h,rows,rh,i,onTap){var ry=y+i*rh-sc.y;if(i<0||i>=rows||ry+rh<y||ry>y+h)return false;
 var r0=Math.max(ry,y),r1=Math.min(ry+rh-3,y+h);
 if(r1>r0&&U.tap(x+4,r0,w-8,r1-r0)){onTap(i);RP.Au.sfx('ui');return true}return false}

RP.scenes.journal={music:'menu',
enter:function(a){RP.In.mode='none';this.tab=(a&&a.tab)||'quests';this.sel=0;this.sc={y:0,max:0};this.t=0;
  var tr=RP.Q.tracked();if(this.tab==='quests'){var L=sortedQuests();for(var i=0;i<L.length;i++)if(L[i].q.id===tr)this.sel=i}},
resume:function(){RP.In.mode='none'},
update:function(dt){this.t+=dt},
setTab:function(t){this.tab=t;this.sel=0;this.sc.y=0;this.sc.max=0;RP.Au.sfx('ui')},
draw:function(c){var W=RP.W,H=RP.H,G=RP.G,me=this,t=this.t;
 if(!G){RP.SM.pop();return}
 var bg=c.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#0d0820');bg.addColorStop(.55,'#1c1036');bg.addColorStop(1,'#2a1548');c.fillStyle=bg;c.fillRect(0,0,W,H);
 for(var i=0;i<34;i++){c.fillStyle='rgba(255,230,190,'+(.04+.07*Math.abs(Math.sin(t*.7+i)))+')';c.fillRect((i*149+7)%W,(i*61)%H,2,2)}
 U.text(c,'Diário de Viagem',22,36,24,'#ffd6f0');
 U.text(c,'Nv '+G.lv+'   Moedas '+G.coins+'   Laço '+G.bond,W-22,36,14,'#ffe9a8','right');
 var tw=(W-44-(TABS.length-1)*6)/TABS.length;
 for(var k=0;k<TABS.length;k++){var tb=TABS[k],on=me.tab===tb[0],bx=22+k*(tw+6),by=52;
  c.fillStyle=on?'#4b2f8a':'#1c1434';c.fillRect(bx,by,tw,36);c.strokeStyle=on?'#ffd27a':'#4a3a70';c.lineWidth=2;c.strokeRect(bx+1,by+1,tw-2,34);
  U.text(c,tb[1],bx+tw/2,by+24,16,on?'#fff':'#b9a9e0','center');
  if(U.tap(bx,by,tw,36))me.setTab(tb[0])}
 var x=22,y=98,w=W-44,h=H-160;
 U.panel(c,x,y,w,h,.72);
 var lx=x+8,ly=y+8,lw=Math.max(230,Math.min(310,Math.round(w*.34))),lh=h-16,rx=lx+lw+12,rw=x+w-12-rx,ry=ly+4,rh=lh-8;
 me['draw_'+me.tab](c,lx,ly,lw,lh,rx,ry,rw,rh,t);
 if(U.btn(c,'Voltar',W/2-100,H-54,200,42))RP.SM.pop()},
draw_quests:function(c,lx,ly,lw,lh,rx,ry,rw,rh,t){var Q=RP.Q,G=RP.G,L=sortedQuests();if(this.sel>=L.length)this.sel=L.length-1;if(this.sel<0)this.sel=0;
  var rowH=52,item=L[this.sel],sc=this.sc;scrollList(c,sc,lx,ly,lw,lh,L.length,rowH,this.sel);
  c.save();c.beginPath();c.rect(lx,ly,lw,lh);c.clip();
  for(var i=0;i<L.length;i++){var yy0=ly+i*rowH-sc.y;if(yy0+rowH<ly||yy0>ly+lh)continue;var e=L[i],tg=tagOf(e.st),on=i===this.sel;
   U.text(c,e.st==='locked'?'Eco Adormecido':e.q.title,lx+16,yy0+21,14,e.st==='locked'?'#8a80a5':on?'#fff':e.st==='done'?'#b8f0c0':'#e9dcff');
   U.text(c,tg[0]+(e.st==='active'?'  '+Math.min(Q.step(e.q.id)+1,e.q.steps.length)+'/'+e.q.steps.length:''),lx+16,yy0+38,10,tg[1]);
   if(G.questTrack===e.q.id&&e.st==='active')U.text(c,'★',lx+lw-20,yy0+30,16,'#ffe27a','right');
   if(U.tap(lx+14,yy0,lw-26,rowH-3)){this.sel=i;RP.Au.sfx('ui')}}
  c.restore();
  if(!item)return;var q=item.q,st=item.st,yy=ry+22;
  U.text(c,st==='locked'?'???':q.title,rx,yy,20,st==='locked'?'#9a90b5':st==='done'?'#9fffa8':'#ffd6f0');yy+=24;
  U.text(c,'Dada por '+(st==='locked'?'???':q.giverName)+'   ·   '+RP.data.lore.regions[q.region].name,rx,yy,12,'#b9a9d9');yy+=22;
  c.fillStyle='rgba(185,140,255,.3)';c.fillRect(rx,yy,rw,1);yy+=24;
  if(st==='locked'){U.para(c,'Esta missão ainda dorme. Para despertá-la: '+reqText(q)+'.',rx,yy,rw-10,15,'#cbb8ff',23);return}
  yy+=U.para(c,q.desc,rx,yy,rw-10,14,'#e4d8f5',20)*20+12;
  U.text(c,'Passos',rx,yy,13,'#ffd27a');yy+=22;
  var sq=Q.state(q.id),cur=st==='active'?sq.step:q.steps.length;
  for(var s=0;s<q.steps.length;s++){var done=st==='done'||s<cur,now=(s===cur&&st==='active');
   c.fillStyle=done?'#7ad89a':now?'#ffe27a':'#55506e';c.fillRect(rx,yy-11,10,10);
   if(done){c.fillStyle='#14101e';c.fillRect(rx+2,yy-7,6,2);c.fillRect(rx+2,yy-5,6,2)}else if(now){c.fillStyle='#14101e';c.fillRect(rx+3,yy-8,4,6)}
   var txt=now?(Q.hint(q.id)||q.steps[s].text):q.steps[s].text;
   var nl=U.para(c,txt,rx+20,yy,rw-30,13,now?'#fff':done?'#a8e8b8':'#9a90b5',19);
   yy+=Math.max(1,nl)*19+7}
  yy+=4;c.fillStyle='rgba(185,140,255,.3)';c.fillRect(rx,yy,rw,1);yy+=24;
  U.text(c,'Recompensas',rx,yy,13,'#ffd27a');yy+=22;
  var r=q.reward||{},parts=[];if(r.xp)parts.push('+'+r.xp+' XP');if(r.coins)parts.push('+'+r.coins+' moedas');if(r.bond)parts.push('+'+r.bond+' laço');
  if(r.item){var it=RP.data.itemMap[r.item];if(it)parts.push(it.name+(r.n>1?' x'+r.n:''))}
  yy+=U.para(c,parts.join('   ·   '),rx,yy,rw-10,13,st==='done'?'#9fffa8':'#ffe9a8',19)*19+12;
  if(st==='active'){var tr=G.questTrack===q.id;if(U.btn(c,tr?'Missão em destaque':'Acompanhar no mapa',rx,ry+rh-46,Math.min(260,rw),40,!tr)){if(!tr)RP.Q.track(q.id)}}
  else if(st==='done')U.text(c,'Missão concluída.',rx,Math.min(ry+rh-20,yy+8),13,'#9fffa8');
  else if(st==='avail')U.text(c,'Fale com '+q.giverName+' para começar.',rx,Math.min(ry+rh-20,yy+8),13,'#9fd4ff');},
draw_mem:function(c,lx,ly,lw,lh,rx,ry,rw,rh,t){var G=RP.G,mems=RP.T.mem,n=mems.length;if(this.sel>=n)this.sel=n-1;
  var rowH=44;scrollList(c,this.sc,lx,ly,lw,lh,n,rowH,this.sel);
  for(var i=0;i<n;i++){var yy=ly+i*rowH-this.sc.y;if(yy+rowH<ly||yy>ly+lh)continue;var has=G.mem.indexOf(i)>=0,on=i===this.sel;
   U.text(c,(has?'✓ ':'')+(String(i+1).padStart(2,'0'))+'  '+(has?mems[i][0]:'Memória adormecida'),lx+16,yy+27,13,has?(on?'#fff':'#e9dcff'):'#7e749a');
   if(U.tap(lx+14,yy,lw-26,rowH-3)){this.sel=i;RP.Au.sfx('ui')}}
  var idx=Math.max(0,Math.min(n-1,this.sel)),got=G.mem.indexOf(idx)>=0;
  U.text(c,'Memórias '+G.mem.length+'/'+n,rx,ry+22,14,'#b9a9d9');
  U.text(c,'Capítulo '+(idx+1),rx,ry+62,13,'#ffd27a');
  U.text(c,got?mems[idx][0]:'???',rx,ry+94,24,got?'#ffd6f0':'#8a80a5');
  if(got){U.para(c,RP.T.fill(mems[idx][1]),rx,ry+130,rw-20,17,'#f0e6ff',27);
   c.fillStyle='rgba(255,180,230,'+(.18+.12*Math.sin(t*2))+')';c.fillRect(rx,ry+rh-58,4,38)}
  else U.para(c,'Esta memória ainda não voltou para você. Procure baús antigos, altares esquecidos e guardiões pelo continente. As lembranças gostam de lugares onde alguém parou para olhar duas vezes.',rx,ry+130,rw-20,15,'#b9a9d9',23)},
draw_letters:function(c,lx,ly,lw,lh,rx,ry,rw,rh,t){var G=RP.G,L=RP.data.lore.letters,n=L.length;if(this.sel>=n)this.sel=n-1;
  var rowH=54;scrollList(c,this.sc,lx,ly,lw,lh,n,rowH,this.sel);
  for(var i=0;i<n;i++){var yy=ly+i*rowH-this.sc.y;if(yy+rowH<ly||yy>ly+lh)continue;var L2=L[i],has=G.letters.indexOf(L2.id)>=0,on=i===this.sel;
   U.text(c,has?RP.T.fill(L2.title):'Carta ainda perdida',lx+16,yy+23,14,has?(on?'#fff':'#ffe9c8'):'#8a80a5');
   U.text(c,has?'Guardada no diário':'Pista: '+L2.where,lx+16,yy+41,10,has?'#9fffa8':'#b9a9d9');
   if(U.tap(lx+14,yy,lw-26,rowH-3)){this.sel=i;RP.Au.sfx('ui')}}
  var sel=L[Math.max(0,Math.min(n-1,this.sel))],got=G.letters.indexOf(sel.id)>=0;
  U.text(c,'Cartas '+G.letters.length+'/'+n,rx,ry+22,14,'#b9a9d9');
  if(!got){U.text(c,'???',rx,ry+66,24,'#8a80a5');
   U.para(c,'Uma carta perdida em '+sel.where+'. Explore o continente, abra baús e descubra passagens secretas.',rx,ry+100,rw-20,15,'#b9a9d9',23);return}
  U.text(c,RP.T.fill(sel.title),rx,ry+66,24,'#ffd6f0');
  U.text(c,'De: '+RP.T.fill(sel.from)+'   ·   Encontrada em: '+sel.where,rx,ry+92,12,'#b9a9d9');
  c.fillStyle='rgba(255,214,150,.16)';c.fillRect(rx,ry+110,rw-10,2);
  var p=sel.paras[Math.min(1,sel.paras.length-1)];
  U.para(c,'"'+RP.T.fill(p)+'"',rx,ry+142,rw-24,16,'#f0e6ff',25);
  if(U.btn(c,'Ler a carta inteira',rx,ry+rh-50,260,42)){var d=RP.Story.letterDialog(sel.id);if(d)RP.SM.push('dialog',d)}},
draw_best:function(c,lx,ly,lw,lh,rx,ry,rw,rh,t){var G=RP.G,list=[];RP.data.enemies.forEach(function(e){list.push({id:e.id,kind:'Criatura',name:e.name,look:e.look,desc:e.desc,line:e.line,w:e.w,h:e.h,key:'inimigo-'+e.id})});
  RP.data.bosses.forEach(function(b){var lo=RP.data.lore.bossLore[b.id]||{};list.push({id:b.id,kind:'Chefe',name:b.name,look:b.look,desc:(lo.epithet||'')+(lo.arena?' · '+lo.arena:''),line:(b.lines&&b.lines[0])||'',w:b.w,h:b.h,key:'chefe-'+b.id,boss:true})});
  if(this.sel>=list.length)this.sel=list.length-1;var rowH=36;scrollList(c,this.sc,lx,ly,lw,lh,list.length,rowH,this.sel);
  var reg=0;list.forEach(function(e){if(G.stats.bestiary[e.id])reg++});
  U.text(c,'Registradas '+reg+'/'+list.length,lx+16,ly+lh-10,11,'#9a8fb5');
  for(var i=0;i<list.length;i++){var yy=ly+i*rowH-this.sc.y;if(yy+rowH<ly||yy>ly+lh)continue;var e=list[i],has=!!G.stats.bestiary[e.id],on=i===this.sel;
   U.text(c,(has?e.name:'???')+(has?'  x'+(G.stats.bestiary[e.id]||1):''),lx+16,yy+23,13,has?(on?'#fff':e.boss?'#ffb0c0':'#e9dcff'):'#6f6688');
   if(has)U.text(c,e.kind==='Chefe'?'CHEFE':'CRIATURA',lx+lw-16,yy+22,9,e.boss?'#ff8a9a':'#9fd4ff','right');
   if(U.tap(lx+14,yy,lw-26,rowH-3)){this.sel=i;RP.Au.sfx('ui')}}
  var sel=list[Math.max(0,Math.min(list.length-1,this.sel))],got=!!G.stats.bestiary[sel.id];
  if(!got){U.text(c,'???',rx,ry+50,24,'#8a80a5');U.para(c,'Esta criatura ainda não foi registrada. Enfrente-a pelo continente para preencher o bestiário.',rx,ry+88,rw-20,15,'#b9a9d9',23);return}
  U.text(c,sel.name,rx,ry+34,22,sel.boss?'#ffb3c0':'#ffd6f0');
  U.text(c,sel.kind+(sel.boss?'  ·  '+sel.desc:''),rx,ry+56,12,'#b9a9d9');
  var s=sel.boss?1.25:1.7;RP.Spr.mon(c,sel.key,sel.look,rx+rw-130,ry+190,sel.w*s,sel.h*s,t,1,false,!!sel.boss);
  c.fillStyle='rgba(185,140,255,.18)';c.beginPath();c.ellipse(rx+rw-130,ry+194,sel.w*s*.5,12,0,0,7);c.fill();
  if(!sel.boss)U.text(c,sel.desc||'',rx,ry+90,15,'#e9dcff');
  U.para(c,'"'+(sel.line||'...')+'"',rx,ry+124,rw-280,14,'#cbb8ff',21);
  U.text(c,'Encontros: '+(G.stats.bestiary[sel.id]||0),rx,ry+rh-24,12,'#9a8fb5')},
draw_poem:function(c,lx,ly,lw,lh,rx,ry,rw,rh,t){var G=RP.G,P=RP.T.poem,x=lx+6,w=rx+rw-lx-12,sc=this.sc,n=Object.keys(G.verses||{}).length,hh=lh-34;
  U.text(c,'Estrofes guardadas das placas: '+n+'/'+P.length,x,ly+20,15,'#ffe9a8');
  var rows=[],i;for(i=0;i<P.length;i++){var has=!!(G.verses&&G.verses[i]);rows.push({has:has,i:i,ls:has?U.wrap(c,P[i],w-70,14):['...  (placa da fase '+(i+1)+')']})}
  var total=0;rows.forEach(function(r){r.h=r.ls.length*19+12;total+=r.h});sc.max=Math.max(0,total-hh);U.sc(sc,x,ly+30,w,hh);
  c.save();c.beginPath();c.rect(x,ly+30,w,hh);c.clip();var yy=ly+30-sc.y;
  rows.forEach(function(r){if(yy+r.h>=ly+30&&yy<=ly+30+hh){c.fillStyle=r.has?'rgba(185,140,255,.14)':'rgba(255,255,255,.03)';c.fillRect(x,yy,w-8,r.h-4);
    U.text(c,String(r.i+1),x+16,yy+19,13,r.has?'#ffd27a':'#5a4f78','center');
    for(var j=0;j<r.ls.length;j++)U.text(c,r.ls[j],x+36,yy+19+j*19,14,r.has?'#fff2d0':'#6e6585')}
   yy+=r.h});
  c.restore();
  if(sc.max>0){var th=Math.max(18,hh*hh/total);c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x+w-4,ly+30,3,hh);c.fillStyle='#b98cff';c.fillRect(x+w-4,ly+30+(hh-th)*sc.y/sc.max,3,th)}},
draw_ach:function(c,lx,ly,lw,lh,rx,ry,rw,rh,t){var A=RP.Ach.all(),got=RP.Ach.count();this.sel=0;
  U.text(c,'Conquistas',rx,ry+20,16,'#ffd27a');
  U.text(c,got+'/'+A.length+' desbloqueadas',rx+rw,ry+20,13,'#b9a9d9','right');
  c.fillStyle='rgba(185,140,255,.3)';c.fillRect(rx,ry+32,rw,1);
  var y0=ry+44,hh=rh-54,rowH=44,sc=this.sc;sc.max=Math.max(0,A.length*rowH-hh);U.sc(sc,rx,y0,rw,hh);
  c.save();c.beginPath();c.rect(rx,y0,rw,hh);c.clip();
  for(var i=0;i<A.length;i++){var yy=y0+i*rowH-sc.y;if(yy+rowH<y0||yy>y0+hh)continue;var e=A[i],on=!!e.has;
   c.fillStyle=on?'rgba(255,226,122,.08)':'rgba(255,255,255,.025)';c.fillRect(rx+4,yy,rw-8,rowH-4);
   c.fillStyle=on?'#ffe27a':'#4a4360';c.fillRect(rx+12,yy+12,20,20);
   U.text(c,on?'★':'',rx+22,yy+28,15,'#2a1c10','center');
   U.text(c,e.a.name,rx+44,yy+19,14,on?'#fff':'#8a80a5');
   U.text(c,e.a.desc,rx+44,yy+35,11,on?'#e9dcff':'#6f6688');
   if(on)U.text(c,'✓',rx+rw-16,yy+26,15,'#9fffa8','right')}
  c.restore();
  if(sc.max>0){var th=Math.max(18,hh*hh/(A.length*rowH));c.fillStyle='rgba(255,255,255,.1)';c.fillRect(rx+rw-4,y0,3,hh);c.fillStyle='#b98cff';c.fillRect(rx+rw-4,y0+(hh-th)*sc.y/sc.max,3,th)}
}};
})();
