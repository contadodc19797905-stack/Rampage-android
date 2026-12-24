(function(){
var U=RP.U,UI=RP.UI;
function hexRgb(h,def){h=(h&&h[0]==='#'?h.slice(1):h)||'';if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];if(h.length!==6)return def||'255,150,170';var n=parseInt(h,16);if(isNaN(n))return def||'255,150,170';return Math.round(n/65536)+','+Math.round(n/256%256)+','+(n%256)}
var AMB={vila:'village',floresta:'forest',reino:'ruins',ilhas:'wind',abismo:'abyss'};
var GP={vila:['#2f6338','#3a7442'],floresta:['#174234','#236050'],reino:['#343044','#4a4560'],ilhas:['#2f6a62','#4a9088'],abismo:['#170f20','#2c1c3a']};
RP.scenes.phase={
enter:function(a){var k=a.k,ph=RP.data.phases[k-1],S=RP.S;this.mus='fase-'+(k<10?'0':'')+k;this.k=k;RP.In.mode='combat';RP.Fx.clear();this.bn=3.5;
 var G0=RP.G,vi=(k-1)%RP.T.poem.length,isNew=!!(G0&&G0.verses&&!G0.verses[vi]);if(isNew){G0.verses[vi]=k;this.bn=6.5;RP.Store.save()}
 var rg=(RP.data.world&&RP.data.world.regionOfPhase)?RP.data.world.regionOfPhase(k):'vila';
 var W=this.W={k:k,ph:ph,len:ph.len,rg:rg,pl:{x:80,y:RP.GY,w:26,h:48,vx:0,vy:0,face:1,onG:true,hp:S.maxHp,mp:S.maxMp,st:S.maxSt,inv:0,hurtT:0,atkCd:0,atkA:0,dashT:0,dashCd:0,cmbT:0,combo:0,kx:0,jumps:0,drop:0,spCd:0,useCd:0,dead:false,dt:0,dId:0},en:[],pr:[],pf:[],hz:[],beams:[],camX:0,minX:20,maxX:ph.len-20,locked:false,fin:0,t:0,boss:null};
 W.say=function(t,who){RP.SM.push('dialog',{lines:[{who:who||'',text:t}]})};
 for(var x=520;x<ph.len-RP.W-100;x+=380)W.pf.push({x:x+U.rnd(0,80),y:Math.random()<.5?340:262,w:U.rnd(120,200)});
 var n=8+Math.floor(k/3),span=ph.len-RP.W-700;
 for(var i=0;i<n;i++)W.en.push(RP.E.mkEnemy(RP.data.enemyMap[ph.en[i%3]],k,560+i*Math.max(60,span)/n+U.rnd(0,120)));
 W.verse=vi;W.newVerse=isNew;W.vfx=false;
 if(G0&&k===1&&!G0.flags.placa_intro){G0.flags.placa_intro=1;RP.Store.save();RP.SM.push('dialog',{title:'As Placas do Poema',lines:RP.T.placaIntro.map(function(t){return{who:'',text:t}})})}
 RP.Au.play(this.mus);RP.Au.amb(AMB[rg]||'ruins')},
resume:function(){RP.In.mode='combat';if(this.W&&this.W.rg)RP.Au.amb(AMB[this.W.rg]||'ruins')},
lock:function(){var W=this.W,ph=W.ph,bd=ph.boss&&RP.data.bossMap[ph.boss],b,d0=RP.data.enemyMap[ph.en[0]],G=RP.G;
 W.locked=true;W.minX=W.len-RP.W+30;
 if(bd){b=RP.E.mkBoss(bd,W.k,W.len-200);
  if(bd.id==='depressao'&&G&&G.flags.luz_interior){b.atk*=.86;b.lit=true}
  this.mus='chefe-'+bd.id;RP.Au.play(this.mus);RP.Au.sfx('boss');RP.Au.amb(bd.id==='depressao'?'abyss':'hall')}
 else{b=RP.E.mkEnemy(d0,W.k,W.len-200,{sc:1.7,hpx:6,atkx:1.3,xpx:8,gx:10,name:'Guardião: '+d0.name});b.isG=true;b.ph=0;b.pats=[['slam']];RP.Au.sfx('boss')}
 b.x=Math.max(b.x,W.minX+90);
 W.boss=b;W.en.push(b);W.say(bd?bd.lines[0]:(d0.line||'...'),b.name)},
update:function(dt){var W=this.W;if(!W)return;var p=W.pl,C=RP.Cmb;
 if(RP.In.p('pause')){RP.SM.push('pause',{ph:1});return}
 if(RP.Fx.freeze>0){RP.Fx.update(dt);return}
 W.t+=dt;if(this.bn>0)this.bn-=dt;
 if(W.newVerse&&!W.vfx){W.vfx=true;var Gv=RP.G,nv=Object.keys(Gv.verses).length,tot=RP.T.poem.length;RP.Au.sfx('memory');RP.Fx.ring(RP.W/2,200,'#ffe9a8',20,200,.8);RP.UI.toast('Nova estrofe guardada no Diário ('+nv+'/'+tot+')');
  if(nv>=tot&&!Gv.flags.poem_done){Gv.flags.poem_done=1;Gv.coins+=200;Gv.bond+=1;RP.Prog.addXp(150);RP.UI.toast('Poema completo! +200 moedas, +1 laço, +150 XP');RP.Au.sfx('level');RP.Store.save()}}
 C.updP(W,dt);for(var i=0;i<W.en.length;i++)C.updE(W,W.en[i],dt);
 W.en=W.en.filter(function(e){return !(e.dead&&e.dt>.6)});
 if(W.fin<=0)C.updHz(W,dt);
 C.updPr(W,dt);RP.Fx.update(dt);
 if(!W.locked&&p.x>W.len-RP.W+120)this.lock();
 var tx=W.locked?W.len-RP.W:U.clamp(p.x-RP.W*.4,0,W.len-RP.W);W.camX+=(tx-W.camX)*Math.min(1,dt*6);
 if(W.fin>0){W.fin-=dt;if(W.fin<=0){RP.SM.go('victory',{k:W.k});return}}
 if(p.dead&&p.dt>1.5)RP.SM.go(RP.scenes.gameover?'gameover':'overworld',{k:W.k})},
drawBgImg:function(c,cx,W,H,rg,t,GY,img){
  var z=3.25,VW=320*z,VH=180*z,oy=GY-150*z,ox=-(10+((cx*.035)%40)),i,x,y;
  c.save();c.imageSmoothingEnabled=false;c.drawImage(img,0,0,320,180,ox,oy,VW,VH);
  if(rg==='vila'){
   for(i=0;i<22;i++){x=(((i*151+t*14*(1+i%3)+30)%W)+W)%W;y=120+((i*67)%250)+Math.sin(t*1.1+i*1.7)*14;c.fillStyle='rgba(255,214,130,'+(.18+.32*Math.abs(Math.sin(t*1.4+i)))+')';c.fillRect(x,y,2,2);if(i%4===0)RP.WorldArt.glow(c,x+1,y+1,20,'255,200,110',.1)}
  }else if(rg==='floresta'){
   for(i=0;i<26;i++){x=(((i*173+t*20*(i%2?1:-1)-cx*.1)%W)+W)%W;y=130+Math.sin(t*1.3+i*2.1)*46+(i*53)%230;c.fillStyle='rgba(200,255,170,'+(.25+.3*Math.sin(t*3+i))+')';c.fillRect(x,y,3,3);RP.WorldArt.glow(c,x+1,y+1,16,'170,255,190',.12)}
   var g2=c.createLinearGradient(0,60,0,GY+20);g2.addColorStop(0,'rgba(140,255,200,.07)');g2.addColorStop(1,'rgba(10,40,36,0)');c.fillStyle=g2;c.fillRect(0,60,W,GY-40);
  }else if(rg==='reino'){
   for(i=0;i<24;i++){x=(((i*131+t*9*(i%2?1:-1))%W)+W)%W;y=90+((i*71)%300)+Math.sin(t*.9+i)*10;c.fillStyle='rgba(190,220,255,'+(.16+.34*Math.abs(Math.sin(t*1.2+i*1.3)))+')';c.fillRect(x,y,2,2)}
   var g3=c.createRadialGradient(W*.78-cx*.02,80,10,W*.78-cx*.02,80,230);g3.addColorStop(0,'rgba(216,204,255,.2)');g3.addColorStop(1,'rgba(216,204,255,0)');c.fillStyle=g3;c.fillRect(0,0,W,H);
  }else if(rg==='ilhas'){
   for(i=0;i<16;i++){x=(((i*211+t*24)%(W+100))+W+100)%(W+100)-50;y=GY-30-((i*47+t*8)%130);c.fillStyle='rgba(255,246,216,'+(.1+.25*Math.abs(Math.sin(t*1.8+i)))+')';c.fillRect(x,y,4,1)}
   var g4=c.createLinearGradient(0,GY-140,0,GY+10);g4.addColorStop(0,'rgba(255,230,170,0)');g4.addColorStop(1,'rgba(255,220,150,.12)');c.fillStyle=g4;c.fillRect(0,GY-140,W,150);
  }else if(rg==='abismo'){
   for(i=0;i<26;i++){x=(((i*131-cx*.15+t*10*(i%3-1))%W)+W)%W;y=H-((t*22+i*61)%(H*.86));c.fillStyle='rgba(255,96,120,'+(.14+.24*Math.abs(Math.sin(t+i)))+')';c.fillRect(x,y,3,3);if(i%5===0)RP.WorldArt.glow(c,x+1,y+1,18,'255,90,120',.12)}
   var g5=c.createLinearGradient(0,GY-150,0,GY+30);g5.addColorStop(0,'rgba(40,10,44,0)');g5.addColorStop(1,'rgba(60,12,40,.28)');c.fillStyle=g5;c.fillRect(0,GY-150,W,180);
  }
  var gd=c.createLinearGradient(0,0,0,130);gd.addColorStop(0,'rgba(4,2,12,.55)');gd.addColorStop(1,'rgba(4,2,12,0)');c.fillStyle=gd;c.fillRect(0,0,W,130);
  c.restore();
 },
 drawBg:function(c,cx,W,H,rg,t,GY,ph){
 var bgim=(RP.Spr&&RP.Spr.im)?RP.Spr.im['bg/'+rg]:null;
 if(bgim){this.drawBgImg(c,cx,W,H,rg,t,GY,bgim);return}
 var pal={vila:['#132a4a','#4a3f78','#e09a6a'],floresta:['#071a1c','#123632','#3a6b58'],reino:['#0d0a1c','#242040','#5a4a86'],ilhas:['#0e3350','#2a6a8e','#e8c890'],abismo:['#07040c','#1c0c24','#42122c']}[rg]||['#132a4a','#3a3058','#7a5a8a'];
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,pal[0]);g.addColorStop(.55,pal[1]);g.addColorStop(1,pal[2]);c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40);
 var i,x;
 if(rg==='vila'||rg==='reino'){
  for(i=0;i<46;i++){x=(((i*197-cx*.04)%W)+W)%W;var sy=(i*47)%Math.floor(GY-160);c.fillStyle='rgba(255,245,230,'+(.3+.55*Math.abs(Math.sin(t*.9+i)))+')';c.fillRect(x,sy,2,2)}
  c.fillStyle=rg==='reino'?'rgba(230,220,255,.8)':'rgba(255,230,190,.75)';c.beginPath();c.arc(W*.78-cx*.02,84,26,0,7);c.fill();
  c.fillStyle=pal[0];c.beginPath();c.arc(W*.78-cx*.02-10,78,24,0,7);c.fill();
 }
 if(rg==='ilhas'){for(i=0;i<5;i++){x=(((i*260+80-cx*.12-t*12)%(W+300))+W+300)%(W+300)-150;var cy=54+(i*37)%120;c.fillStyle='rgba(240,250,255,.3)';c.beginPath();c.ellipse(x,cy,70+i*14,16,0,0,7);c.ellipse(x+40,cy-8,40,13,0,0,7);c.fill()}}
 if(rg==='floresta'){for(i=0;i<22;i++){x=(((i*173+t*22*(i%2?1:-1)-cx*.1)%W)+W)%W;var fy=120+Math.sin(t*1.3+i*2.1)*50+(i*53)%240;c.fillStyle='rgba(190,255,180,'+(.25+.3*Math.sin(t*3+i))+')';c.fillRect(x,fy,3,3);RP.WorldArt.glow(c,x+1,fy+1,16,'170,255,190',.12)}}
 if(rg==='abismo'){for(i=0;i<20;i++){x=(((i*131-cx*.15)%W)+W)%W;var ay=H-((t*18+i*67)%(H*.8));c.fillStyle='rgba(255,90,120,'+(.12+.2*Math.abs(Math.sin(t+i)))+')';c.fillRect(x,ay,3,3)}}
 var px=-cx*.18;
 if(rg==='vila'){
  c.fillStyle='#1d2a44';c.beginPath();c.moveTo(0,H);for(x=0;x<=W+20;x+=32)c.lineTo(x,GY-40-Math.sin((x+px)*.006)*46-Math.sin((x+px)*.013)*18);c.lineTo(W,H);c.fill();
  for(i=0;i<7;i++){var hx=(((i*190+px*.5)%(W+200))+W+200)%(W+200)-100,hy=GY-56+Math.sin((hx-px)*.006)*22;c.fillStyle='#162036';c.fillRect(hx,hy-26,26,30);c.beginPath();c.moveTo(hx-5,hy-26);c.lineTo(hx+13,hy-56);c.lineTo(hx+31,hy-26);c.closePath();c.fill();c.fillStyle='rgba(255,214,130,.65)';c.fillRect(hx+9,hy-17,8,9)}
 }else if(rg==='floresta'){
  for(i=0;i<2;i++){c.globalAlpha=i?.42:.25;c.fillStyle=i?'#0d2c26':'#16423a';var par=i?.42:.2;for(x=-80;x<W+120;x+=86){var tx=((x+(-cx*par))%(W+200)+W+200)%(W+200)-100,hh=180+((x*37)%120);c.fillRect(tx,GY-hh,18,hh);c.beginPath();c.ellipse(tx+9,GY-hh-18,52,42,0,0,7);c.fill();c.beginPath();c.ellipse(tx-24,GY-hh+4,34,26,0,0,7);c.fill();c.beginPath();c.ellipse(tx+44,GY-hh+8,34,24,0,0,7);c.fill()}c.globalAlpha=1}
 }else if(rg==='reino'){
  for(i=0;i<8;i++){var rx=(((i*210+px*.6)%(W+220))+W+220)%(W+220)-110,rh=110+(i*53)%120;c.fillStyle='#161228';c.fillRect(rx,GY-rh,26,rh+8);c.fillRect(rx-8,GY-rh-8,42,12);c.fillRect(rx-6,GY-rh+34,38,8);if(i%2)c.fillRect(rx+26,GY-rh+6,54,9);c.fillStyle='rgba(150,220,180,.16)';c.fillRect(rx+4,GY-rh+50,18,8)}
 }else if(rg==='ilhas'){
  c.fillStyle='rgba(170,230,245,.22)';c.fillRect(0,GY-92,W,8);c.fillStyle='rgba(120,200,220,.14)';c.fillRect(0,GY-78,W,4);
  for(i=0;i<4;i++){var fxx=(((i*270+px*1.2-t*8)%(W+300))+W+300)%(W+300)-150,fy2=170+((i*79)%170)+Math.sin(t*.8+i)*10;c.fillStyle='#1a3c48';c.beginPath();c.moveTo(fxx-56,fy2+6);c.lineTo(fxx-34,fy2-12);c.lineTo(fxx+18,fy2-16);c.lineTo(fxx+54,fy2);c.lineTo(fxx+26,fy2+20);c.lineTo(fxx-22,fy2+18);c.closePath();c.fill();c.fillStyle='#2b6a62';c.beginPath();c.moveTo(fxx-34,fy2-12);c.lineTo(fxx+18,fy2-16);c.lineTo(fxx+40,fy2-2);c.lineTo(fxx-14,fy2-2);c.closePath();c.fill();c.fillStyle='#ffd27a';c.fillRect(fxx+4,fy2-30,4,16);c.fillRect(fxx-2,fy2-34,16,4)}
 }else{
  c.fillStyle='#0d0714';c.beginPath();c.moveTo(0,H);for(x=0;x<=W+20;x+=24){var ax=(x-cx*.2)*.01;c.lineTo(x,GY-30-Math.abs(Math.sin(ax))*90-Math.abs(Math.sin(ax*2.7))*40)}c.lineTo(W,H);c.fill();
  for(i=0;i<7;i++){var spx=(((i*190-cx*.32)%(W+200))+W+200)%(W+200)-100,sh=90+((i*67)%140);c.fillStyle='#1a0c24';c.beginPath();c.moveTo(spx-26,GY+40);c.lineTo(spx-4,GY-sh);c.lineTo(spx+10,GY-sh*.55);c.lineTo(spx+20,GY-sh*.85);c.lineTo(spx+38,GY+40);c.closePath();c.fill()}
  for(i=0;i<4;i++){var ex=(((i*310-cx*.25+70)%(W+200))+W+200)%(W+200)-100,ey=130+((i*61)%110),blink=(Math.sin(t*.7+i*2)>.92)?.15:1;c.fillStyle='rgba(255,80,110,'+(.22*blink)+')';c.beginPath();c.ellipse(ex,ey,26,9*blink,0,0,7);c.fill();c.fillStyle='rgba(255,190,180,'+(.5*blink)+')';c.fillRect(ex-2,ey-2,4,4*blink)}
 }
},
drawHz:function(c,W,t,GY,cx){
 var me=this;
 (W.hz||[]).forEach(function(h){
  if(h.t<h.warn){var a=Math.min(1,h.t/h.warn);c.fillStyle='rgba(255,80,110,'+(.1+.2*a)+')';c.fillRect(h.x,GY-230*a-40,h.w,230*a+40);
   c.fillStyle='rgba(255,200,200,'+(.3+.35*Math.sin(t*20))+')';c.fillRect(h.x-3,GY-6,h.w+6,5);
   c.strokeStyle='rgba(255,150,170,'+(.5+.4*a)+')';c.lineWidth=2;c.strokeRect(h.x+1,GY-200*a-20,h.w-2,200*a+20)}
  else{var k=Math.max(0,Math.min(1,h.active/.2)),rgb=hexRgb(h.col);var g=c.createLinearGradient(0,GY-310,0,GY);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,h.col||'#ff8aa0');g.addColorStop(1,'#fff');
   c.globalAlpha=.35+.65*k;c.fillStyle=g;c.fillRect(h.x+Math.sin(t*50+h.x)*2,GY-310,h.w,310);
   c.fillStyle='rgba(255,255,255,.8)';c.fillRect(h.x+h.w*.34,GY-300,h.w*.32,300);
   RP.WorldArt.glow(c,h.x+h.w/2,GY-36,110,rgb,.36);c.globalAlpha=1;RP.Fx.shake(1.2)}
 });
 (W.beams||[]).forEach(function(bm){
  var x0=cx-50,x1=cx+RP.W+50;
  if(bm.t<bm.warn){var a=Math.min(1,bm.t/bm.warn);c.fillStyle='rgba(255,90,120,'+(.06+.13*a)+')';c.fillRect(x0,bm.y-4,x1-x0,8);
   c.strokeStyle='rgba(255,170,190,'+(.35+.55*Math.abs(Math.sin(bm.t*18)))+')';c.lineWidth=2;c.beginPath();c.moveTo(x0,bm.y);c.lineTo(x1,bm.y);c.stroke();
   if(Math.floor(bm.t*12)%2===0)UI.text(c,'!',cx+RP.W/2,bm.y-14,22,'#ff9ab0','center')}
  else{var k=Math.max(.2,Math.min(1,bm.active/.24));c.fillStyle='rgba(255,80,120,.22)';c.fillRect(x0,bm.y-34,x1-x0,68);
   c.fillStyle=bm.col||'#ff8aa0';c.fillRect(x0,bm.y-16,x1-x0,32);c.fillStyle='rgba(255,255,255,.92)';c.fillRect(x0,bm.y-6+Math.sin(t*52)*1.5,x1-x0,12);
   RP.WorldArt.glow(c,cx+RP.W/2,bm.y,180,hexRgb(bm.col),.22);c.globalAlpha=1;RP.Fx.shake(1.5)}
 });
},
draw:function(c){var W=this.W;if(!W)return;var p=W.pl,ph=W.ph,w=RP.W,h=RP.H,cx=W.camX,GY=RP.GY,hue=ph.hue,t=W.t,G=RP.G,S=RP.S,rg=W.rg,gp=GP[rg]||GP.vila,b=W.boss;
 c.save();c.translate(RP.Fx.ox(),RP.Fx.ox());
 this.drawBg(c,cx,w,h,rg,t,GY,ph);
 // chão e plataformas
 c.save();c.translate(-Math.round(cx),0);
 var gtile=(RP.Spr&&RP.Spr.im)?RP.Spr.im['bg/ground-'+rg]:null;
 if(gtile){c.save();c.imageSmoothingEnabled=false;for(var gx=Math.floor((cx-60)/96)*96;gx<cx+w+60;gx+=96)c.drawImage(gtile,0,0,96,100,gx,GY,96,100);c.fillStyle='rgba(4,2,12,.35)';c.fillRect(cx-60,GY-2,w+120,2);c.restore()}
 else{c.fillStyle=gp[0];c.fillRect(cx-60,GY,w+120,h-GY+20);
 c.fillStyle=gp[1];c.fillRect(cx-60,GY,w+120,4);
 for(var gx=Math.floor((cx-60)/46)*46;gx<cx+w+60;gx+=46){var hs=((gx*2654435761)>>>0)%3;c.fillStyle='rgba(255,255,255,.045)';c.fillRect(gx+(hs*11)%20,GY+10+(hs*17)%Math.max(12,h-GY-18),22,3)}}
 W.pf.forEach(function(q){
  if(gtile){c.save();c.beginPath();c.rect(q.x,q.y,q.w,23);c.clip();c.imageSmoothingEnabled=false;for(var px2=Math.floor((q.x-96)/96)*96;px2<q.x+q.w;px2+=96)c.drawImage(gtile,0,0,96,23,px2,q.y,96,23);c.restore();c.fillStyle='rgba(0,0,0,.32)';c.fillRect(q.x+6,q.y+22,q.w-12,4)}
  else{c.fillStyle=U.hsl(hue,25,14);c.fillRect(q.x+3,q.y+9,q.w,8);c.fillStyle=gp[0];c.fillRect(q.x,q.y,q.w,12);c.fillStyle=gp[1];c.fillRect(q.x,q.y,q.w,3);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(q.x+8,q.y+6,q.w-16,2)}});
 // hazards / raios
 this.drawHz(c,W,t,GY,cx);
 // ligação de dreno
 if(b&&!b.dead&&b.drain>0&&!p.dead){c.strokeStyle='rgba(200,140,255,'+(.35+.25*Math.sin(t*20))+')';c.lineWidth=3;c.beginPath();c.moveTo(b.x,b.y-b.h*.5);for(var q2=1;q2<6;q2++){var f=q2/6;c.lineTo(b.x+(p.x-b.x)*f,b.y-b.h*.5+(p.y-p.h*.5-(b.y-b.h*.5))*f+Math.sin(t*14+q2*1.7)*10)}c.lineTo(p.x,p.y-p.h*.5);c.stroke()}
 // entidades
 W.en.forEach(function(e){var al=e.dead?Math.max(0,1-e.dt/.6):e.tp?.25:1,warn=!e.dead&&(e.isB?e.tele>0:e.st===1&&(e.ai==='ranged'||e.ai==='charger'||e.ai==='summoner'));
  if(e.isB&&!e.dead){if(e._wasSlam&&!e.slam&&e.onG)e._slamFxT=t;e._wasSlam=!!e.slam}
  c.globalAlpha=al;RP.Spr.mon(c,e.key,e.look,e.x,e.y,e.w,e.h,t,e.face,e.hurt>0||(warn&&Math.floor(t*14)%2===0),e.isB||e.isG,e);c.globalAlpha=1;
  if(warn&&!e.isB)UI.text(c,'!',e.x,e.y-e.h-8,28,'#ff4455','center');
  if(e.isB&&e.tele>0&&!e.dead){UI.text(c,'!',e.x,e.y-e.h-14,26,'#ffe27a','center')}
  if(e.drain>0&&!e.dead){RP.WorldArt.glow(c,e.x,e.y-e.h*.5,130,'170,90,230',.28+.08*Math.sin(t*8))}
  if(!e.dead&&!e.mini&&!e.isB&&!e.clone&&e.hp<e.max)UI.bar(c,e.x-20,e.y-e.h-14,40,5,e.hp,e.max,'#e0505f')});
 var st=p.dead?'dead':p.hurtT>0?'hurt':p.dashT>0?'dash':p.atkA>0?'atk':!p.onG?'jump':Math.abs(p.vx)>20?'walk':'idle';
 if(!(p.inv>0&&p.hurtT<=0&&Math.floor(t*20)%2===0))RP.Spr.hero(c,G.hero,p.x,p.y,st,st==='atk'?1-p.atkA/.22:t,p.face,.85,p.hurtT>0);
 if(W.k===30&&G.flags.luz_interior&&!p.dead){RP.WorldArt.glow(c,p.x,p.y-26,78,'255,228,150',.2+.05*Math.sin(t*4))}
 if(p.atkA>0&&!p.dead){var prog=Math.max(0,Math.min(1,1-p.atkA/.22)),sfx=false;
  if(RP.Sheet)sfx=RP.Sheet.fx(c,'slash-hit','slash-hit',prog*RP.Sheet.fxDur('slash-hit','slash-hit'),p.x+p.face*28,p.y-p.h*.56,{scale:1.45,flip:p.face<0,center:true,alpha:Math.min(1,prog*5+.3)});
  if(!sfx){c.strokeStyle='rgba(255,255,255,'+(p.atkA/.22)+')';c.lineWidth=6;c.beginPath();var ax=p.x+p.face*18,ay=p.y-p.h*.5;if(p.face>0)c.arc(ax,ay,48,-1.1,1.1);else c.arc(ax,ay,48,Math.PI-1.1,Math.PI+1.1);c.stroke()}}
 if(b&&b._slamFxT!=null&&!b.dead&&t-b._slamFxT<.95&&RP.Sheet)RP.Sheet.fx(c,'ground-slam','ground-slam',(t-b._slamFxT)*1000,Math.max(cx+40,Math.min(cx+w-40,b.x)),GY+6,{scale:2,anchor:[48,42],alpha:Math.max(0,Math.min(1,(.95-(t-b._slamFxT))*4))});
 W.pr.forEach(function(q){if(q.own==='e')RP.WorldArt.glow(c,q.x,q.y,q.r*2.2,hexRgb(q.col),.28);c.fillStyle=q.col;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(q.x,q.y,q.r*.5,0,7);c.fill()});
 RP.Fx.draw(c);c.restore();
 // overlay de escuridão do chefe / abismo
 if(b&&b.dark&&!b.dead){var dk=b.ph>=1?.35:.18;if(b.ph>=2)dk=.82;else if(b.ph>=1)dk=.45;
  if(b.id==='depressao'&&G.flags.luz_interior)dk*=.72;
  var sx=p.x-cx,sy=p.y-30,rg2=c.createRadialGradient(sx,sy,b.id==='depressao'&&G.flags.luz_interior?150:90,sx,sy,460);rg2.addColorStop(0,'rgba(0,0,0,0)');rg2.addColorStop(1,'rgba(6,0,10,'+dk+')');c.fillStyle=rg2;c.fillRect(0,0,w,h)}
 if(W.k===30&&G.flags.luz_interior&&!p.dead){var sx2=p.x-cx,sy2=p.y-28,lg=c.createRadialGradient(sx2,sy2,10,sx2,sy2,230);lg.addColorStop(0,'rgba(255,228,150,'+(.2+.04*Math.sin(t*4))+')');lg.addColorStop(1,'rgba(255,228,150,0)');c.fillStyle=lg;c.fillRect(0,0,w,h)}
 c.restore();
 UI.vignette(c,.3);
 // HUD
 var Sim=RP.Spr.im||{};
 UI.panel(c,8,8,260,96,.74);var ht='Nv '+G.lv+' · Fase '+W.k+'/30';UI.text(c,ht,18,28,14,'#ffe9a8');
 var hn=ph.name,hm=258-(18+c.measureText(ht).width+10);c.font='bold 11px monospace';if(c.measureText(hn).width>hm){while(hn.length>1&&c.measureText(hn+'…').width>hm)hn=hn.slice(0,-1);hn+='…'}UI.text(c,hn,258,28,11,'#cbb8ff','right');
 if(Sim['ui/icon-heart']){c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-heart'],40,35,17,17);c.restore();UI.bar(c,60,36,196,16,p.hp,S.maxHp,'#d9455a');UI.text(c,Math.ceil(Math.max(0,p.hp))+'/'+S.maxHp,158,49,12,'#fff','center')}
 else{UI.bar(c,64,36,184,16,p.hp,S.maxHp,'#d9455a');UI.text(c,Math.ceil(Math.max(0,p.hp))+'/'+S.maxHp,156,49,12,'#fff','center')}
 if(Sim['ui/icon-mana']){c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-mana'],24,56,13,13);c.restore();UI.bar(c,40,58,216,10,p.mp,S.maxMp,'#4a8ae0')}else UI.bar(c,18,58,230,10,p.mp,S.maxMp,'#4a8ae0');
 if(Sim['ui/icon-stamina']){c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-stamina'],24,69,13,13);c.restore();UI.bar(c,40,72,216,8,p.st,S.maxSt,'#e0c04a')}else UI.bar(c,18,72,230,8,p.st,S.maxSt,'#e0c04a');
 UI.bar(c,Sim['ui/icon-stamina']?40:18,85,Sim['ui/icon-stamina']?216:230,5,G.xp,RP.Prog.need(G.lv),'#8fd0ff');
 if(Sim['ui/icon-coin']){c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-coin'],w-158,99,15,15);c.restore();UI.text(c,''+G.coins,w-140,112,13,'#ffe27a');if(Sim['ui/icon-potion']){c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-potion'],w-72,99,15,15);c.restore();UI.text(c,'x'+RP.Inv.potCount(),w-54,112,13,'#ffd0e6')}else UI.text(c,'Poções '+RP.Inv.potCount(),w-16,112,13,'rgba(255,235,190,.75)','right')}
 else UI.text(c,'Moedas '+G.coins+'   Poções '+RP.Inv.potCount(),w-16,112,11,'rgba(255,235,190,.7)','right');
 if(b&&!b.dead&&W.locked){var bw2=Math.min(380,w-300),bx2=(w-bw2)/2;UI.panel(c,bx2-14,58,bw2+28,42,.6,'#b03ad0');
  UI.text(c,b.name,w/2,78,16,'#ffd6f0','center');UI.text(c,b.isG?'Guardião':'Fase '+(b.ph+1)+'/'+b.pats.length,w/2+ (bw2/2)-4,78,10,'#cbb8ff','right');
  UI.bar(c,bx2,84,bw2,12,b.hp,b.max,'#b03ad0')}
 if(p.cmbT>0&&p.combo>0&&!p.dead)UI.text(c,'Combo x'+(p.combo+1),W-20,158,13,'#ffe27a','right');
 if(this.bn>0){var ba=Math.min(1,this.bn),bar=24*ba;c.fillStyle='rgba(4,2,10,'+(.8*ba)+')';c.fillRect(0,0,w,bar);c.fillRect(0,h-bar,w,bar);
  c.globalAlpha=Math.min(1,this.bn);UI.text(c,'FASE '+W.k+'  ·  '+rg.toUpperCase(),w/2,150,12,'#ffd27a','center');UI.text(c,ph.name,w/2,182,28,'#ffd6f0','center');
  var pw2=Math.min(w-160,720),ls=UI.wrap(c,ph.line,pw2-48,16),ph2=ls.length*22+50,px2=(w-pw2)/2,py2=216,nw=W.newVerse;
  UI.panel(c,px2,py2,pw2,ph2,.8,nw?'#ffe27a':'#8a6ac8');
  UI.text(c,'PLACA  ·  ESTROFE '+(W.verse+1)+'/'+RP.T.poem.length,w/2,py2+20,11,nw?'#ffe27a':'#b9a9d9','center');
  for(var li=0;li<ls.length;li++)UI.text(c,ls[li],w/2,py2+44+li*22,16,'#fff2d0','center');
  if(nw){var pl2=.55+.45*Math.sin(t*6);UI.text(c,'✦ NOVA ESTROFE ✦',w/2,py2-8,13,'rgba(255,226,122,'+pl2+')','center');
   if(Object.keys(G.verses).length<=1)UI.text(c,'Guardada no Diário (Pausa > Diário > Poema)',w/2,py2+ph2+20,12,'#cbb8ff','center')}
  c.globalAlpha=1}
 RP.Fx.screen(c)}};
})();
