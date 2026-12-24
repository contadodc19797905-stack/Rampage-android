(function(){var U=RP.U,C=RP.Cmb={};
C.proj=function(W,o){W.pr.push(Object.assign({x:0,y:0,vx:0,vy:0,r:8,dmg:1,own:'e',life:4,col:'#c8a0ff',pierce:0,hits:[]},o))};
C.rect=function(p){return{x:p.x-p.w/2,y:p.y-p.h,w:p.w,h:p.h}};
C.dmgE=function(W,e,d,kx,cr){if(e.dead)return;e.hp-=d;e.hurt=.12;e.kx=(kx||0)*(e.isB?.1:1);
 RP.Fx.num(e.x,e.y-e.h-6,Math.round(d)+'',cr?'#ffd23c':'#fff',cr);RP.Fx.burst(e.x,e.y-e.h/2,(e.look&&e.look.a)||'#fff',cr?10:5,160);if(cr||e.isB)RP.Fx.stop(cr?.035:.02);
 RP.Au.sfx(cr?'crit':'hit');if(e.hp<=0)C.kill(W,e)};
C.kill=function(W,e){if(e.dead)return;e.dead=true;e.dt=0;var G=RP.G,k=W.k;
 if(!e.mini&&!e.clone){RP.Prog.addXp(Math.round(e.xp*Math.pow(k,.9)));var g=Math.round((e.g||0)*(1+k*.3));G.coins+=g;G.kills++;if(g>0)RP.Fx.num(e.x,e.y-e.h-24,'+'+g,'#ffe27a');RP.Au.sfx('coin');
  if(RP.Guild)RP.Guild.kill(RP.data.world.regionOfPhase(k))}
 RP.Fx.burst(e.x,e.y-e.h/2,(e.look&&e.look.a)||'#fff',18,260);RP.Au.sfx('die');
 if(!e.mini&&!e.clone&&!e.isB&&RP.Story)RP.Story.markBeast(e.id);
 if(!e.mini&&!e.clone&&Math.random()<.12){RP.Inv.add('pocao_pequena',1);RP.Fx.num(e.x,e.y-e.h-44,'Poção!','#9fffa8')}
 if(e===W.boss){W.fin=e.id==='depressao'?2.4:1.8;W.hz=[];W.beams=[];W.en.forEach(function(q){if(q!==e&&!q.dead){q.dead=true;q.dt=0}});W.pr=[];
  RP.Fx.flash('#fff',.7);RP.Fx.shake(e.id==='depressao'?22:16);RP.Fx.stop(e.id==='depressao'?.28:.1);RP.Fx.ring(e.x,e.y-e.h*.5,(e.look&&e.look.a)||'#fff',18,340,1.1);
  if(e.id==='depressao'&&W.k===30){RP.Au.sfx('whisper');RP.SM.push('dialog',{title:'O Último Silêncio',bg:'memory',lines:[
    {who:e.name,text:e.lines[e.lines.length-1]},
    {who:'',text:'A voz não some. Apenas para de lutar — como quem, pela primeira vez, foi ouvida.'},
    {who:'#R',text:'... Eu sabia que você vinha.',look:'#R'},
    {who:'#H',text:'Eu vim. E trouxe luz suficiente para nós dois.',look:'#H'},
    {who:e.name,text:'Então... escolha. E me deixe ver no que dá.'}
   ],onEnd:function(){RP.Fx.flash('#ffe9b0',.45);RP.Fx.ring(W.pl.x,W.pl.y-24,'#ffe9b0',20,260,1);RP.Au.sfx('memory');RP.Store.save()}})}
  else if(e.isB&&e.lines&&e.lines.length)W.say(e.lines[e.lines.length-1],e.name)}};
C.hurtP=function(W,raw,sx){var p=W.pl;if(p.inv>0||p.dead||p.dashT>0||W.fin>0)return false;var d=Math.max(1,raw*100/(100+RP.S.def));
 p.hp-=d;p.inv=1;p.hurtT=.3;p.kx=(p.x<sx?-1:1)*300;p.vy=-260;p.onG=false;RP.Fx.stop(.05);
 RP.Fx.num(p.x,p.y-p.h-8,Math.round(d)+'','#ff6a7a');RP.Fx.shake(8);RP.Fx.flash('#a00',.3);RP.Au.sfx('hurt');RP.In.vib(60);
 if(p.hp<=0){p.hp=0;p.dead=true;p.dt=0;p.vy=-300;RP.Au.sfx('die')}return true};
C.attack=function(W){var p=W.pl,S=RP.S;p.combo=p.cmbT>0?(p.combo+1)%3:0;p.cmbT=.7;var big=p.combo===2,bw=big?90:68;
 p.atkCd=S.cd*(big?1.4:1);p.atkA=.22;RP.Au.sfx('swing');
 var hb={x:p.face>0?p.x+4:p.x-4-bw,y:p.y-p.h-6,w:bw,h:p.h+14};
 W.en.forEach(function(e){if(e.dead||e.tp)return;if(U.hit(hb,C.rect(e))){var cr=Math.random()*100<S.crit;C.dmgE(W,e,S.dmg*(.9+Math.random()*.2)*(big?1.6:1)*(cr?2:1),p.face*(big?320:190),cr)}});
 W.pr.forEach(function(q){if(q.own==='e'&&U.hit(hb,{x:q.x-q.r,y:q.y-q.r,w:q.r*2,h:q.r*2}))q.dead=true})};
C.updP=function(W,dt){var p=W.pl,S=RP.S,In=RP.In;
 if(p.dead){p.dt+=dt;p.vy+=1900*dt;p.y=Math.min(RP.GY,p.y+p.vy*dt);return}
 p.st=Math.min(S.maxSt,p.st+S.rgS*dt);p.mp=Math.min(S.maxMp,p.mp+S.rgM*dt);
 ['inv','hurtT','atkCd','atkA','dashCd','cmbT','drop','spCd','useCd'].forEach(function(k){if(p[k]>0)p[k]-=dt});
 if(p.dashT>0){p.dashT-=dt;p.vx=p.face*640;p.vy=0;RP.Fx.p.push({x:p.x,y:p.y-p.h/2,vx:0,vy:0,l:.25,c:'rgba(255,255,255,.5)',s:10,g:0});
  W.en.forEach(function(e){if(!e.dead&&e.dh!==p.dId&&U.hit(C.rect(p),C.rect(e))){e.dh=p.dId;C.dmgE(W,e,S.dmg*.8,p.face*220,false)}})}
 else{var mx=W.fin>0?0:In.dx;p.vx=p.hurtT>0?0:mx*S.spd;if(Math.abs(mx)>.25&&p.hurtT<=0)p.face=mx>0?1:-1;
  if(W.fin<=0&&In.p('jump')&&p.hurtT<=0){if(p.onG){p.vy=-650;p.jumps=1;RP.Au.sfx('jump')}else if(p.jumps<2&&p.st>=12){p.vy=-570;p.jumps=2;p.st-=12;RP.Au.sfx('jump');RP.Fx.burst(p.x,p.y,'#fff',6,90)}}
  p.vy+=1900*dt;
  if(W.fin<=0&&In.p('dash')&&p.st>=S.dCost&&p.dashCd<=0&&p.hurtT<=0){p.dashT=.18;p.inv=Math.max(p.inv,.3);p.st-=S.dCost;p.dashCd=.45;p.dId++;RP.Au.sfx('dash')}
  if(W.fin<=0&&In.p('atk')&&p.atkCd<=0&&p.hurtT<=0)C.attack(W);
  if(W.fin<=0&&In.p('spec')&&p.mp>=S.spCost&&p.spCd<=0&&p.hurtT<=0){p.mp-=S.spCost;p.spCd=.5;p.atkA=.22;C.proj(W,{x:p.x+p.face*24,y:p.y-p.h*.55,vx:p.face*560,r:22,dmg:S.dmg*S.spm,own:'p',pierce:1,life:1.4,col:RP.G.hero==='dante'?'#8fc4ff':'#ff8fd0'});RP.Au.sfx('spec');RP.Fx.shake(3)}
  if(W.fin<=0&&In.p('act')&&p.useCd<=0){p.useCd=.4;if(!RP.Inv.useBest(p))RP.UI.toast('Nada para usar agora')}}
 p.x+=(p.vx+p.kx)*dt;p.kx*=Math.pow(.01,dt);p.x=U.clamp(p.x,W.minX,W.maxX);
 var py=p.y,onP=false;p.y+=p.vy*dt;p.onG=false;
 if(p.y>=RP.GY){p.y=RP.GY;p.vy=0;p.onG=true}
 else if(p.vy>=0&&p.drop<=0){W.pf.forEach(function(q){if(py<=q.y&&p.y>=q.y&&p.x>q.x-8&&p.x<q.x+q.w+8){p.y=q.y;p.vy=0;p.onG=true;onP=true}})}
 if(p.onG)p.jumps=0;if(onP&&In.dy>.75)p.drop=.3};
C.updE=function(W,e,dt){if(e.dead){e.dt+=dt;return}var p=W.pl;e.t+=dt;if(e.hurt>0)e.hurt-=dt;
 var dx=p.x-e.x,ad=Math.abs(dx),f=dx>0?1:-1;e.kx*=Math.pow(.02,dt);
 if(e.isB){C.updB(W,e,dt,dx,ad,f);return}
 e.face=f;e.tm-=dt;e.jt-=dt;
 switch(e.ai){
  case'melee':e.vx=ad>34?f*e.spd:0;if(e.onG&&e.jt<=0&&p.y<e.y-90&&ad<200){e.vy=-640;e.jt=2}break;
  case'ranged':e.vx=(ad>340?1:ad<210?-1:0)*f*e.spd;
   if(e.st===0&&e.tm<=0){e.st=1;e.tm=.55}else if(e.st===1){e.vx=0;if(e.tm<=0){C.proj(W,{x:e.x+f*20,y:e.y-e.h*.6,vx:f*270,dmg:e.atk,r:9,col:e.look.a});e.st=0;e.tm=2+Math.random()}}break;
  case'charger':if(e.st===0){e.vx=ad>50?f*e.spd*.6:0;if(e.tm<=0){e.st=1;e.tm=.7;e.dir=f}}else if(e.st===1){e.vx=0;if(e.tm<=0){e.st=2;e.tm=.6}}else{e.vx=e.dir*e.spd*5;e.cdm=1.4;if(e.tm<=0){e.st=0;e.tm=2+Math.random()*1.2;e.cdm=1}}break;
  case'teleporter':if(e.st===0){e.vx=ad>34?f*e.spd:0;if(e.tm<=0){e.st=1;e.tm=.35}}else{e.vx=0;e.tp=1;if(e.tm<=0){e.x=U.clamp(p.x+(Math.random()<.5?-1:1)*(110+Math.random()*80),W.minX,W.maxX);e.st=0;e.tp=0;e.tm=2.2+Math.random()*1.5;RP.Fx.burst(e.x,e.y-e.h/2,e.look.a,10,150)}}break;
  case'summoner':e.vx=ad<300?-f*e.spd*.6:ad>420?f*e.spd*.6:0;
   if(e.st===0&&e.tm<=0){e.st=1;e.tm=.7}else if(e.st===1&&e.tm<=0){e.st=0;e.tm=4+Math.random()*2;if(W.en.length<22)[-1,1].forEach(function(s){W.en.push(RP.E.mkEnemy(RP.data.enemyMap.eco,W.k,e.x+s*40))});RP.Fx.burst(e.x,e.y-e.h/2,e.look.b,12,160)}break}
 e.x+=(e.vx+e.kx)*dt;
 if(e.fly){e.y+=((RP.GY-34+Math.sin(e.t*2)*9)-e.y)*Math.min(1,dt*2)}else{e.vy+=1900*dt;e.y+=e.vy*dt;if(e.y>=RP.GY){e.y=RP.GY;e.vy=0;e.onG=true}else e.onG=false}
 e.x=U.clamp(e.x,W.minX,W.maxX);
 if(!e.dead&&!e.tp&&p.inv<=0&&!p.dead&&U.hit(C.rect(e),C.rect(p)))C.hurtP(W,e.atk*(e.cdm||1),e.x)};
C.updB=function(W,b,dt,dx,ad,f){var p=W.pl,np=b.pats.length,nph=Math.min(np-1,Math.floor((1-Math.max(0,b.hp)/b.max)*np));
 if(nph>b.ph){b.ph=nph;b.wait=.9;b.tele=0;b.chg=0;b.rain=0;b.slam=false;b.drain=0;W.hz=[];W.beams=[];RP.Fx.shake(14);RP.Fx.flash('#fff',.45);RP.Fx.stop(.09);RP.Au.sfx('boss');
  W.say(b.lines[Math.min(b.ph,b.lines.length-1)],b.name)}
 b.face=f;b.cdm=1;
 if(b.drain>0){b.drain-=dt;b.vx=0;b.dt2=(b.dt2||0)+dt;
  if(!p.dead){var dir=b.x>p.x?-1:1;if(p.dashT<=0&&p.hurtT<=0){p.x=U.clamp(p.x+dir*145*dt,W.minX,W.maxX)}
   if(b.dt2>=.3){b.dt2=0;if(Math.abs(p.x-b.x)<270){var dm=p.mp>0?Math.min(p.mp,10):0,ds=p.st>0?Math.min(p.st,14):0;p.mp-=dm;p.st-=ds;
     if(dm||ds){RP.Fx.num(p.x,p.y-p.h-10,'-'+(dm||ds)+(dm?' MP':' ST'),'#c8a0ff');RP.Fx.burst(b.x+(p.x-b.x)*.5,b.y-b.h*.5,b.look.a,6,100);RP.Au.sfx('whisper');if(b.hp<b.max)b.hp=Math.min(b.max,b.hp+b.max*.012)}else RP.Fx.num(b.x,b.y-b.h-20,'...','#8a80a5')}
    else RP.Fx.num(b.x,b.y-b.h-20,'...','#8a80a5')}}
  if(b.drain<=0)b.wait=.8;return}
 if(b.chg>0){b.chg-=dt;b.vx=b.dir*520;b.cdm=1.45;if(b.chg<=0)b.vx=0;return}
 if(b.rain>0){b.rain-=dt;b.rt-=dt;b.vx=0;if(b.rt<=0){b.rt=Math.max(.07,.17-b.ph*.015);C.proj(W,{x:W.camX-20+Math.random()*(RP.W+40),y:-20,vy:330+b.ph*22,dmg:b.atk*.65,r:11,col:b.look.a,rain:1})}return}
 if(b.slam){if(!b.onG)b.air=true;else if(b.air||b.vy>=0){b.slam=false;b.air=false;RP.Fx.shake(15);RP.Fx.stop(.05);[-1,1].forEach(function(s){C.proj(W,{x:b.x,y:RP.GY-16,vx:s*330,dmg:b.atk,r:18,col:b.look.a,life:3})});RP.Fx.burst(b.x,RP.GY,b.look.a,18,260)}b.vx=f*130;return}
 if(b.tele>0){b.vx=0;b.tele-=dt;if(b.tele<=0)C.exec(W,b,b.cur,f);return}
 b.vx=ad>130?f*b.spd*.45:0;b.wait-=dt;
 if(b.wait<=0){var L=b.pats[b.ph];b.cur=L[Math.floor(Math.random()*L.length)];b.tele=Math.max(.38,.82-b.ph*.07);b.wait=Math.max(.55,1.45-b.ph*.17)}};
C.exec=function(W,b,pat,f){var p=W.pl,col=b.look.a||'#c8a0ff';
 if(pat==='slam'){b.vy=-760;b.slam=true;b.air=false;RP.Fx.shake(4)}
 else if(pat==='shoot'){var n=3+b.ph*2;for(var i=0;i<n;i++){var a=Math.atan2(p.y-p.h/2-(b.y-b.h*.6),p.x-b.x)+(i-(n-1)/2)*.22;C.proj(W,{x:b.x,y:b.y-b.h*.6,vx:Math.cos(a)*300,vy:Math.sin(a)*300,dmg:b.atk*.8,r:10,col:col})}RP.Au.sfx('spec')}
 else if(pat==='fan'){var fn=5+b.ph*2,base=Math.atan2(p.y-p.h*.5-(b.y-b.h*.55),p.x-b.x);for(var j=0;j<fn;j++){var fa=base+(j-(fn-1)/2)*.165;C.proj(W,{x:b.x,y:b.y-b.h*.55,vx:Math.cos(fa)*255,vy:Math.sin(fa)*255,dmg:b.atk*.72,r:9,col:col,fan:1,life:2.8})}RP.Fx.ring(b.x,b.y-b.h*.55,col,10,120,.45);RP.Au.sfx('spec')}
 else if(pat==='charge'){b.chg=.92;b.dir=f;RP.Au.sfx('bossstep')}
 else if(pat==='summon'){if(W.en.length<22)[-1,1].forEach(function(s){W.en.push(RP.E.mkEnemy(RP.data.enemyMap.eco,W.k,U.clamp(b.x+s*90,W.minX,W.maxX)))});RP.Fx.burst(b.x,b.y-b.h/2,b.look.b||'#443',18,220);RP.Au.sfx('bossstep')}
 else if(pat==='rain'){b.rain=2.4;b.rt=0;RP.Fx.ring(b.x,b.y-b.h*.6,col,24,200,.5);RP.Au.sfx('bossstep')}
 else if(pat==='teleport'){RP.Fx.burst(b.x,b.y-b.h/2,col,16,240);b.x=U.clamp(p.x-p.face*(160+Math.random()*60),W.minX+40,W.maxX-40);RP.Fx.burst(b.x,b.y-b.h/2,col,16,240);b.wait=.4;RP.Au.sfx('dash')}
 else if(pat==='pillars'){W.hz=W.hz||[];[0,-175,175].forEach(function(o,i){var px=U.clamp(p.x+o,W.minX+34,W.maxX-34);W.hz.push({x:px-26,w:52,t:0,warn:.72+i*.13,active:.2,hit:0,col:col,dmg:b.atk*.85})});RP.Au.sfx('bossstep')}
 else if(pat==='beam'){W.beams=W.beams||[];var ys=[p.y-p.h*.42];if(b.ph>=2)ys.push(RP.GY-36);ys.forEach(function(yy,i){W.beams.push({y:U.clamp(yy,90,RP.GY-24),t:0,warn:.78+i*.22,active:.24,hit:0,col:col,dmg:b.atk*.95})});RP.Au.sfx('bossstep')}
 else if(pat==='clones'){if(W.en.length<20)[-1,1].forEach(function(s){var cd={id:'clone_'+b.id,name:'Eco de '+b.name,look:b.look,ai:'ranged',hp:10,atk:10,spd:120,xp:0,g:0,w:Math.round(b.w*.55),h:Math.round(b.h*.55),line:''};
    var cl=RP.E.mkEnemy(cd,W.k,U.clamp(b.x+s*170,W.minX+40,W.maxX-40));cl.mini=false;cl.clone=1;cl.max=cl.hp=Math.max(12,Math.round(b.max*.045));cl.atk=Math.max(5,b.atk*.5);cl.spd=124;cl.xp=0;cl.g=0;cl.tm=1+Math.random();cl.face=-s;cl.key='clone';W.en.push(cl)});RP.Fx.burst(b.x,b.y-b.h*.5,b.look.b||'#221',22,240);RP.Fx.flash('#fff',.14);RP.Au.sfx('bossstep')}
 else if(pat==='drain'){b.drain=1.35;b.dt2=0;RP.Fx.ring(b.x,b.y-b.h*.5,col,20,190,.7);RP.Au.sfx('whisper')}};
C.updHz=function(W,dt){var p=W.pl;W.hz=W.hz||[];W.beams=W.beams||[];
 W.hz.forEach(function(h){h.t+=dt;if(h.t>=h.warn&&h.active>0){h.active-=dt;if(!h.hit&&!p.dead&&p.x>h.x-7&&p.x<h.x+h.w+7){if(C.hurtP(W,h.dmg,h.x+h.w/2))h.hit=1}}});
 W.hz=W.hz.filter(function(h){return h.t<h.warn+h.active+.06});
 W.beams.forEach(function(bm){bm.t+=dt;if(bm.t>=bm.warn&&bm.active>0){bm.active-=dt;var py=p.y-p.h*.5;if(!bm.hit&&!p.dead&&Math.abs(py-bm.y)<32){if(C.hurtP(W,bm.dmg,p.x+p.face*40))bm.hit=1}}});
 W.beams=W.beams.filter(function(bm){return bm.t<bm.warn+bm.active+.06})};
C.updPr=function(W,dt){var p=W.pl;
 W.pr.forEach(function(q){q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
  if(q.life<=0||q.x<W.camX-90||q.x>W.camX+RP.W+90||q.y>RP.GY+30)q.dead=true;
  if(q.rain&&q.y>=RP.GY-4){q.dead=true;RP.Fx.burst(q.x,RP.GY,q.col,5,100)}
  if(q.dead)return;var R={x:q.x-q.r,y:q.y-q.r,w:q.r*2,h:q.r*2};
  if(q.own==='e'){if(!p.dead&&U.hit(R,C.rect(p))&&C.hurtP(W,q.dmg,q.x))q.dead=!q.pierce}
  else W.en.forEach(function(e){if(e.dead||q.dead||e.tp)return;if(U.hit(R,C.rect(e))&&q.hits.indexOf(e)<0){q.hits.push(e);var cr=Math.random()*100<RP.S.crit;C.dmgE(W,e,q.dmg*(cr?2:1),q.vx>0?200:-200,cr);if(!q.pierce)q.dead=true}})});
 W.pr=W.pr.filter(function(q){return !q.dead})};
})();
