(function(){
var U=RP.UI;
var PROMPT={portal:function(o,G){var lock=o.k>1&&!G.done[o.k-1];if(lock)return 'Pedra de Eco selada — conclua "'+RP.data.phases[o.k-2].name+'"';return (G.done[o.k]?'Revisitar fase ':'Entrar na fase ')+o.k+' — '+o.name},
 npc:function(o){return (o.shop?'Abrir loja de ':'Conversar com ')+o.name},
 chest:function(){return 'Abrir baú'},secret:function(o){return 'Examinar '+o.name},
 beacon:function(o,G){return (G.flags['beacon_'+o.id]?'Ver ':'Acender ')+o.name},
 mark:function(o){return o.kind==='arcade'?'Jogar no '+o.name:(o.altar?'Meditar em ':'Examinar ')+o.name},
 door:function(o){return 'Entrar: '+o.name},fishing:function(o){return 'Pescar em '+o.name}};
var RAD={portal:80,npc:84,chest:70,secret:76,beacon:76,mark:74,door:84,fishing:74};
function buildTrees(D){var out=[],seed=20260719;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 var objs=[];D.portals.forEach(function(p){objs.push(p)});D.chests.forEach(function(p){objs.push(p)});D.secrets.forEach(function(p){objs.push(p)});D.beacons.forEach(function(p){objs.push(p)});D.altars.forEach(function(p){objs.push(p)});D.marks.forEach(function(p){objs.push(p)});
 function bad(x,y){if(x<52||x>D.W-52||y<84||y>D.H-46)return true;
  for(var i=0;i<D.solids.length;i++){var s=D.solids[i];if(x>s.x-20&&x<s.x+s.w+20&&y>s.y-14&&y<s.y+s.h+14)return true}
  for(var p=0;p<D.plazas.length;p++){var pl=D.plazas[p];if(Math.hypot(pl.x-x,pl.y-y)<pl.r+18)return true}
  for(var r=0;r<D.roads.length;r++){var rd=D.roads[r];for(var j=1;j<rd.pts.length;j++){if(RP.U.seg(x,y,rd.pts[j-1][0],rd.pts[j-1][1],rd.pts[j][0],rd.pts[j][1])<rd.w/2+22)return true}}
  for(var k=0;k<objs.length;k++){if(Math.hypot(objs[k].x-x,objs[k].y-y)<52)return true}
  return false}
 D.regions.forEach(function(reg){var want=reg.trees,got=0,tries=0;while(got<want&&tries<want*18){tries++;var x=44+rnd()*(D.W-88),y=70+rnd()*(D.H-110);if(D.regionAt(x,y)!==reg.id)continue;if(bad(x,y))continue;
   out.push({x:x,y:y,reg:reg.id,v:Math.floor(rnd()*7),s:.78+rnd()*.45});got++}});
 return out}
function trackerInfo(){var G=RP.G,Q=RP.Q;
 if(!G)return null;
 if(G.done[30])return{title:'Jornada concluída',hint:G.flags.luz_interior?'A luz interior venceu. Explore o continente ou volte ao título.':'Explore o continente e colecione memórias e cartas.',color:'#9fffa8'};
 var tid=Q.tracked();
 if(tid){var q=RP.data.questById[tid];return{title:q.title,hint:Q.hint(tid)||((q.steps[Q.step(tid)]||{}).text||''),color:'#ffe27a',id:tid}}
 var all=Q.all();for(var i=0;i<all.length;i++)if(all[i].avail){var a=all[i];return{title:'Próxima missão: '+a.q.title,hint:'Fale com '+a.q.giverName+' em '+RP.data.lore.regions[a.q.region].name+'.',color:'#9fd4ff',id:a.q.id}}
 return{title:'Explorar o continente',hint:'Procure baús, altares e passagens secretas.',color:'#b9a9d9'}}

RP.scenes.overworld={music:null,
enter:function(){var G=RP.G,D=RP.data.world;if(!G){RP.SM.go('title');return}
 RP.In.mode='map';RP.Fx.clear();this.D=D;this.t=0;this.rtitle=0;this.rtitleData=null;this.doorCd=.45;this.near=null;this.region=null;this.cx=0;this.cy=0;this.camInit=false;
 this.pl={x:RP.U.clamp(typeof G.px==='number'?G.px:D.spawn.x,30,D.W-30),y:RP.U.clamp(typeof G.py==='number'?G.py:D.spawn.y,80,D.H-28),f:1,mv:false};
 if(!this.trees)this.trees=buildTrees(D);
 this.npcs=RP.NPC.make('vila').concat(RP.NPC.make('floresta'),RP.NPC.make('ilhas'));
 this.spawnCrystal();
 this.rebuild();
 RP.Q.sync('recomeco');RP.Q.sync('carta');RP.Q.sync('luzes');RP.Q.sync('sino');RP.Q.sync('ponte');RP.Q.sync('abismo');RP.Q.sync('segredos');RP.Q.sync('raizes');
 this.resolveRegion(true);
 RP.In.mode='map';RP.Store.save()},
spawnCrystal:function(){var G=RP.G;if(!G||!G.secrets||!G.secrets.sec_abismo||!this.npcs)return;if(this.npcs.some(function(n){return n.id==='voz_cristal'}))return;var vd=RP.data.npcMap.voz_cristal;if(!vd)return;
 var vn=Object.assign({},vd);vn.type='npc';vn.hx=vd.x;vn.hy=vd.y;vn.tx=vd.x;vn.ty=vd.y;vn.t=Math.random()*4;vn.wait=.5;vn.face=1;vn.moving=false;vn.emote=null;vn.near=false;this.npcs.push(vn)},
resume:function(){RP.In.mode='map';this.doorCd=.45;this.syncMusic()},
syncMusic:function(){if(!this.region||!this.D)return;var r=this.D.region(this.region);RP.Au.play(r.music);RP.Au.amb(r.amb)},
leave:function(){this.near=null},
rebuild:function(){var D=this.D||RP.data.world,G=RP.G,sol=[];
 D.solids.forEach(function(s){if(s.id==='chasm_ilhas')return;sol.push(s)});
 if(G.flags.ponte_reparada){sol.push({x:3350,y:40,w:70,h:770,water:1});sol.push({x:3350,y:850,w:70,h:100,water:1})}
 else sol.push({x:3350,y:40,w:70,h:910,water:1});
 this.solids=sol;
 var st=[];
 D.portals.forEach(function(p){st.push({type:'portal',id:'portal_'+p.k,k:p.k,x:p.x,y:p.y,name:p.name,region:p.region,final:!!p.final})});
 D.chests.forEach(function(o){st.push({type:'chest',id:o.id,x:o.x,y:o.y,name:'Baú',loot:o.loot,hidden:o.hidden,region:o.region})});
 D.secrets.forEach(function(o){st.push({type:'secret',id:o.id,x:o.x,y:o.y,name:o.name,text:o.text,region:o.region})});
 D.beacons.forEach(function(o){st.push({type:'beacon',id:o.id,x:o.x,y:o.y,name:o.name,kind:o.kind,region:o.region})});
 D.marks.forEach(function(m){st.push({type:'mark',x:m.x,y:m.y,name:m.name,text:m.text,kind:m.kind,altar:m.altar,region:m.region})});
 D.altars.forEach(function(a){st.push({type:'mark',x:a.x,y:a.y,name:a.name,kind:'altar',altar:a.id,region:a.region})});
 D.doors.forEach(function(d){st.push({type:'door',x:d.x,y:d.y,id:d.id,interior:d.interior,name:d.name,region:d.region})});
 if(D.fishing)st.push({type:'fishing',x:D.fishing.x,y:D.fishing.y,name:D.fishing.name,region:D.fishing.region});
 this.staticObjs=st},
hit:function(x,y){var r={x:x-9,y:y-14,w:18,h:14};for(var i=0;i<this.solids.length;i++)if(RP.U.hit(r,this.solids[i]))return true;return false},
resolveRegion:function(initial){var D=this.D,G=RP.G,rg=D.regionAt(this.pl.x,this.pl.y),changed=rg!==this.region;
 if(!changed){this.syncMusic();return false}
 this.region=rg;var r=D.region(rg);
 RP.Au.play(r.music);RP.Au.amb(r.amb);
 var first=RP.Story.regionEnter(rg);
 if(first||initial){this.rtitle=4.8;this.rtitleData=rg}
 if(first){var lines=RP.Story.regionLines(rg);
  if(lines&&lines.length)RP.SM.push('dialog',{lines:lines.map(function(l){return{who:l.who||'',text:RP.T.fill(l.text),look:l.look}})});
  RP.Store.save()}
 return true},
visible:function(o){var G=RP.G;if(o.type==='chest'&&o.hidden)return !!G.secrets[o.hidden];if(o.type==='secret')return !G.secrets[o.id];return true},
update:function(dt){var In=RP.In,D=this.D,G=RP.G,pl=this.pl,me=this;if(!G||!D)return;
 this.t+=dt;RP.Fx.update(dt);if(this.rtitle>0)this.rtitle-=dt;if(this.doorCd>0)this.doorCd-=dt;
 if(In.p('pause')){RP.SM.push('pause');return}
 var dx=In.dx,dy=In.dy,m=Math.hypot(dx,dy);pl.mv=m>.12;
 if(pl.mv){var mm=Math.max(1,m),sp=232*dt,nx=pl.x+dx/mm*sp,ny=pl.y+dy/mm*sp;
  nx=RP.U.clamp(nx,26,D.W-26);ny=RP.U.clamp(ny,76,D.H-24);
  if(!this.hit(nx,pl.y))pl.x=nx;if(!this.hit(pl.x,ny))pl.y=ny;if(Math.abs(dx)>.15)pl.f=dx>0?1:-1}
 var rg=D.regionAt(pl.x,pl.y),regCh=rg!==this.region;if(regCh)this.resolveRegion(false);
 if(G.flags.ponte_reparada&&!G.flags.ponte_cruzada&&pl.x>3424&&pl.y<940){G.flags.ponte_cruzada=1;RP.Au.sfx('secret');RP.Fx.flash('#bfe8ff',.22);RP.UI.toast('Você atravessou a Ponte do Impossível.');RP.Q.event('flag',{id:'ponte_cruzada'});RP.Store.save()}
 var solids=this.solids,area={minX:60,maxX:D.W-60,minY:92,maxY:D.H-40,solid:function(nx,ny){var r={x:nx-9,y:ny-14,w:18,h:14};for(var i=0;i<solids.length;i++)if(RP.U.hit(r,solids[i]))return true;return false}};
 this.npcs.forEach(function(n){RP.NPC.update(n,dt,pl,area)});
 var near=null,nd=1e9;
 for(var i=0;i<this.staticObjs.length;i++){var o=this.staticObjs[i];if(!this.visible(o))continue;var d=Math.hypot(o.x-pl.x,o.y-pl.y),rr2=RAD[o.type]||72;if(d<rr2&&d<nd){nd=d;near=o}}
 for(var j=0;j<this.npcs.length;j++){var n=this.npcs[j],dn=Math.hypot(n.x-pl.x,n.y-pl.y);if(dn<(RAD.npc||84)&&dn<nd){nd=dn;near=n}}
 this.near=near;
 if(near&&In.p('act')&&!regCh)this.act(near);
 var tcx=RP.U.clamp(pl.x-RP.W/2,0,Math.max(0,D.W-RP.W)),tcy=RP.U.clamp(pl.y-RP.H/2,0,Math.max(0,D.H-RP.H));
 if(!this.camInit||Math.abs(tcx-this.cx)>520||Math.abs(tcy-this.cy)>420){this.cx=tcx;this.cy=tcy;this.camInit=true}
 else{var kf=Math.min(1,dt*10);this.cx+=(tcx-this.cx)*kf;this.cy+=(tcy-this.cy)*kf;if(Math.abs(tcx-this.cx)<.3)this.cx=tcx;if(Math.abs(tcy-this.cy)<.3)this.cy=tcy}},
act:function(o){var G=RP.G,D=this.D,pl=this.pl,U=RP.UI;
 if(o.type==='portal'){
  if(o.k>1&&!G.done[o.k-1]){RP.SM.push('dialog',{lines:[{who:'Pedra de Eco',text:'O portal está selado. Conclua "'+RP.data.phases[o.k-2].name+'" primeiro para despertar esta passagem.'}]});return}
  RP.Au.sfx('door');G.px=pl.x;G.py=pl.y;G.region=this.region;RP.Store.save();
  RP.SM.go('phase',{k:o.k});return}
 if(o.type==='chest'){
  if(G.chests[o.id]){U.toast('Este baú já está vazio');RP.Au.sfx('ui');return}
  RP.Loot.open({id:o.id,x:o.x,y:o.y,loot:o.loot});return}
 if(o.type==='secret'){
  G.secrets[o.id]=1;G.stats.secrets=(G.stats.secrets||0)+1;
  RP.Au.sfx('secret');RP.Fx.flash('#fff',.22);RP.Fx.ring(o.x,o.y-20,'#c8f0ff',10,96,.6);RP.Fx.burst(o.x,o.y-20,'#c8f0ff',18,230);
  U.toast('Passagem secreta descoberta: '+o.name);
  if(o.id==='sec_abismo')this.spawnCrystal();
  RP.Q.event('secret',{id:o.id});RP.Ach.event('secret',{});RP.Store.save();
  RP.SM.push('dialog',{lines:[{who:o.name,text:RP.T.fill(o.text)}]});return}
 if(o.type==='beacon'){
  if(G.flags['beacon_'+o.id]){RP.SM.push('dialog',{lines:[{who:o.name,text:o.kind==='abyss'?'A chama ainda arde. O escuro ao redor parece menor do que antes.':'A luz do santuário continua acesa, morna como pão saído do forno.'}]});return}
  G.flags['beacon_'+o.id]=1;
  RP.Au.sfx('beacon');RP.Fx.ring(o.x,o.y-30,o.kind==='abyss'?'#ffe0b0':'#b8ffd8',14,150,.8);RP.Fx.burst(o.x,o.y-30,o.kind==='abyss'?'#ffd9a8':'#b8ffd8',26,270);RP.Fx.flash('#fff',.2);
  U.toast((o.kind==='abyss'?'Chama acesa: ':'Santuário aceso: ')+o.name);
  var allAb=['abismo1','abismo2','abismo3'].every(function(id){return G.flags['beacon_'+id]});
  if(allAb&&!G.flags.luz_interior){G.flags.luz_interior=1;U.toast('Luz Interior desperta: as três chamas ardem juntas.');RP.Fx.flash('#ffe9a8',.35)}
  RP.Store.save();
  RP.SM.push('dialog',{lines:[{who:o.name,text:o.kind==='abyss'?'A Chama da Memória acende. Mesmo no fundo do Abismo, alguma coisa escolheu ficar acesa.':'O santuário desperta. Uma luz verde e morna se espalha entre as raízes.'}],onEnd:function(){RP.Q.event('beacon',{id:o.id});RP.Ach.event('beacon',{});RP.Store.save()}});return}
 if(o.type==='npc'){RP.Au.sfx('ui');RP.NPC.talk(o);return}
 if(o.type==='mark'){
  if(o.altar){var d=RP.Story.vignetteDialog(o.altar);if(d){RP.Au.sfx('shrine');RP.Fx.ring(o.x,o.y-34,'#ffe9a8',12,100,.7);RP.Fx.burst(o.x,o.y-34,'#ffe9a8',14,170);RP.SM.push('dialog',d);return}}
  if(o.kind==='arcade'){RP.Au.sfx('open');RP.SM.push('arcade');return}
  if(o.kind==='sign'){RP.Au.sfx('ui');if(!G.flags.placa_lida){G.flags.placa_lida=1;RP.Fx.ring(o.x,o.y-40,'#ffe9a8',10,90,.7);RP.Fx.burst(o.x,o.y-40,'#ffe9a8',12,150);U.toast('Você leu uma placa antiga. Placas guardam palavras importantes.');RP.Store.save()}}
  RP.SM.push('dialog',{lines:[{who:o.name,text:RP.T.fill(o.text||'...')}]});return}
 if(o.type==='door'){
  if(this.doorCd>0)return;RP.Au.sfx('door');G.px=pl.x;G.py=pl.y;RP.Store.save();this.doorCd=1;
  RP.SM.push('interior',{id:o.interior});return}
 if(o.type==='fishing'){
  var L=['O anzol balança. Nada morde, mas o reflexo do céu na água parece respirar.','Você pesca uma bota velha e uma lembrança boa. Joga a bota de volta.','Um peixe prateado passa por baixo do barco e some como uma ideia.','A linha estica de leve. Talvez seja o vento. Talvez não.'];
  RP.SM.push('dialog',{lines:[{who:o.name,text:RP.U.pick(L)}]});return}},
drawStatic:function(c,o,t,G){var A=RP.WorldArt;
 if(o.type==='portal'){
  A.portal(c,o,G,t);
  var lock=o.k>1&&!G.done[o.k-1],done=!!G.done[o.k],fin=!!o.final,oy=o.y-(fin?110:90);
  var bc=lock?'#3a344c':done?'#2f5a44':fin?'#5a1a2a':'#2a2040',tc=lock?'#8a80a0':done?'#9fffa8':fin?'#ff9ab0':'#ffe9a8';
  c.fillStyle=bc;c.globalAlpha=.88;c.fillRect(o.x-13,oy-24,26,15);c.globalAlpha=1;c.strokeStyle=tc;c.lineWidth=1;c.strokeRect(o.x-12.5,oy-23.5,25,14);
  U.text(c,String(o.k),o.x,oy-12,11,tc,'center');
  if(!lock){A.glow(c,o.x,oy-8,fin?46:28,fin?'255,90,122':done?'150,235,170':'255,226,138',.2+.08*Math.sin(t*3+o.x))}}
 else if(o.type==='door'){
  A.glow(c,o.x,o.y-6,54,'255,214,130',.3+.12*Math.sin(t*3+o.x));
  c.fillStyle='#ffe27a';c.beginPath();c.moveTo(o.x,o.y+4);c.lineTo(o.x-7,o.y-7);c.lineTo(o.x+7,o.y-7);c.closePath();c.fill();
  c.fillStyle='rgba(255,226,122,.35)';c.fillRect(o.x-22,o.y+2,44,3)}
 else if(o.type==='chest')A.chest(c,o,G,t);
 else if(o.type==='secret')A.secret(c,o,G,t);
 else if(o.type==='beacon')A.beacon(c,o,G,t);
 else if(o.type==='mark'){
  A.mark(c,o,t,G);
  if(o.altar&&!G.flags['vig_'+o.altar]){U.text(c,'✦',o.x,o.y-84+Math.sin(t*3)*3,16,'rgba(255,233,168,'+(.55+.35*Math.sin(t*4))+')','center')}}},
draw:function(c){var W=RP.W,H=RP.H,D=this.D,G=RP.G,me=this,t=this.t,pl=this.pl,cx=this.cx,cy=this.cy,rg=this.region||'vila',A=RP.WorldArt;
 c.save();c.translate(-Math.round(cx),-Math.round(cy));c._cx=cx;c._cy=cy;
 A.ground(c,cx,cy,W,H,D,t);
 A.plazas(c,t,D);
 A.water(c,t,D);
 A.chasm(c,t,D);
 A.roads(c,D);
 A.bridges(c,t,D,G);
 A.decor(c,t,D,D.decor,cx,cy,W,H,G);
 A.trees(c,t,D,this.trees,cx,cy,W,H);
 A.buildings(c,t,G,D);
 var list=[];
 for(var i=0;i<this.staticObjs.length;i++){var o=this.staticObjs[i];if(!this.visible(o))continue;list.push({y:o.y,f:(function(oo){return function(cc){me.drawStatic(cc,oo,t,G)}})(o)})}
 for(var j=0;j<this.npcs.length;j++){var n=this.npcs[j];list.push({y:n.y,f:(function(nn){return function(cc){RP.NPC.draw(cc,nn)}})(n)})}
 list.push({y:pl.y,f:function(cc){cc.fillStyle='rgba(0,0,0,.28)';cc.beginPath();cc.ellipse(pl.x,pl.y+2,17,6,0,0,7);cc.fill();RP.Spr.hero(cc,G.hero,pl.x,pl.y,pl.mv?'walk':'idle',t,pl.f,.86)}});
 list.sort(function(a,b){return a.y-b.y});
 for(var k=0;k<list.length;k++)list[k].f(c);
 RP.Fx.draw(c);
 c.restore();
 A.weather(c,rg,t,cx,cy,W,H);
 A.overlay(c,rg,t);
 RP.Fx.screen(c);
 U.vignette(c,.3);
 A.minimap(c,D,G,rg,pl,t,W);
 this.drawHud(c,W,H,G,t,rg);
 // overlay do título da região
 if(this.rtitle>0&&this.rtitleData){var L=RP.data.lore.regions[this.rtitleData],a=Math.min(1,(4.8-this.rtitle)*1.8,this.rtitle*.85);
  if(a>0){a=Math.max(0,Math.min(1,a));var gy=H*.3;c.globalAlpha=a*.72;var lg=c.createLinearGradient(0,gy-46,0,gy+78);lg.addColorStop(0,'rgba(8,4,18,0)');lg.addColorStop(.22,'rgba(8,4,18,.85)');lg.addColorStop(.8,'rgba(8,4,18,.85)');lg.addColorStop(1,'rgba(8,4,18,0)');c.fillStyle=lg;c.fillRect(0,gy-46,W,124);
   c.globalAlpha=a;c.fillStyle='#ffd27a';c.fillRect(W/2-34,gy-20,68,2);U.text(c,L.name,W/2,gy+16,34,'#ffe6fa','center');U.text(c,L.sub,W/2,gy+40,14,'#ffd9b0','center');U.text(c,L.epigraph,W/2,gy+62,12,'#cbb8ff','center');c.globalAlpha=1}}
 // prompt
 var near=this.near;
 if(near){var txt=PROMPT[near.type]?PROMPT[near.type](near,G):near.name;var pw=Math.min(W-190,Math.max(320,txt.length*8.6+112)),px=(W-pw)/2,py=H-56;
  U.panel(c,px,py,pw,40,.88);U.text(c,'AGIR',px+18,py+26,13,'#9fffa8');U.text(c,txt,px+70,py+26,15,'#ffe9a8')}
 if(this.doorCd<=0&&!near&&pl.mv&&Math.random()<.02)RP.Fx.burst(pl.x,pl.y,'rgba(220,210,180,.6)',1,30,40);
},
drawHud:function(c,W,H,G,t,rg){var S=RP.S,U=RP.UI,Sim=RP.Spr.im||{};
 // painel de status
 U.panel(c,8,8,272,82,.76);
 if(Sim['ui/icon-coin']){U.text(c,'Nv '+G.lv,18,29,12,'#ffe9a8');c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-coin'],76,15,15,15);c.restore();U.text(c,''+G.coins,94,29,12,'#ffe27a');
  if(Sim['ui/icon-potion']){c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-potion'],136,15,15,15);c.restore();U.text(c,'x'+RP.Inv.potCount(),154,29,12,'#ffd0e6')}else U.text(c,'Poções '+RP.Inv.potCount(),136,29,12,'#ffe9a8');
  U.text(c,'Laço '+G.bond,270,29,11,'#e9dcff','right')}
 else U.text(c,'Nv '+G.lv+'   Moedas '+G.coins+'   Laço '+G.bond+'   Poções '+RP.Inv.potCount(),18,29,12,'#ffe9a8');
 U.bar(c,18,38,252,10,S.maxHp,S.maxHp,'#d9455a');
 U.bar(c,18,52,252,8,Math.round(Math.min(S.maxMp,S.maxMp)),S.maxMp,'#4a8ae0');
 U.bar(c,18,64,252,7,S.maxSt,S.maxSt,'#e0c04a');
 U.bar(c,18,75,252,6,G.xp,RP.Prog.need(G.lv),'#8fd0ff');
 U.text(c,'Vida',264,47,8,'rgba(255,255,255,.65)','right');U.text(c,'Mana',264,60,8,'rgba(255,255,255,.65)','right');
 // rastreador de missão
 var tr=trackerInfo();
 if(tr){var ty=98,th=78;U.panel(c,8,ty,272,th,.7);
  U.text(c,G.questTrack&&tr.id===G.questTrack?'MISSÃO EM DESTAQUE':'OBJETIVO',18,ty+20,9,tr.color);
  U.text(c,tr.title,18,ty+38,13,'#ffd6f0');
  var lines=U.wrap(c,tr.hint,U.w-26,11);for(var i=0;i<Math.min(2,lines.length);i++)U.text(c,lines[i],18,ty+54+i*13,11,'#e4d8f5');
  if(RP.Q.tracked())U.text(c,'★',268,ty+22,13,'#ffe27a','right')}
 // dica de controles
 U.text(c,'Mover: analógico   AGIR: botão   Pausa/Diário: II',12,H-12,10,'rgba(220,210,240,.45)');},
};
})();
