// FLIPERAMA ESTELAR - minigame independente.
// Roda como uma cena empilhada sobre o mapa: não usa RP.G, RP.Fx nem a câmera do mapa.
// O recorde fica numa chave própria do localStorage ('rampage.arcade').
(function(){
var U=RP.UI,KEY='rampage.arcade';
function loadHi(){try{var o=JSON.parse(localStorage.getItem(KEY));return o&&o.hi?(o.hi|0):0}catch(e){return 0}}
function saveHi(v){try{localStorage.setItem(KEY,JSON.stringify({hi:v}))}catch(e){}}
function rnd(a,b){return a+Math.random()*(b-a)}
function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}

RP.scenes.arcade={music:'minigame',noPause:true,opaque:true,

enter:function(){
 this.mode='title';this.hi=loadHi();this.t=0;this.newRec=false;this.lock=.25;
 this.stars=[];for(var i=0;i<70;i++)this.stars.push({x:Math.random()*1400,y:Math.random()*540,z:1+(i%3)});
 this.fx=[];this.shake=0;this.flash=0;
 RP.In.mode='none'},

resume:function(){RP.In.mode=this.mode==='play'?'arcade':'none'},

start:function(){
 var H=RP.H;
 this.g={s:{x:90,y:H/2,hp:3,inv:1.2,cd:0,lvl:1,sh:0},b:[],e:[],eb:[],ob:[],pu:[],t:0,score:0,combo:0,comboT:0,tE:1.2,tO:3,bombs:2,kills:0,bestCombo:0};
 this.fx=[];this.shake=0;this.flash=0;this.mode='play';this.newRec=false;
 RP.In.mode='arcade';RP.Au.sfx('level')},

leave:function(){RP.In.mode='map'},

boom:function(x,y,col,n,sp){for(var i=0;i<(n||12);i++){var a=Math.random()*6.283,s=Math.random()*(sp||200);this.fx.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.35+Math.random()*.45,ml:.8,c:col,s:2+Math.random()*3})}},

over:function(){
 var g=this.g;this.mode='over';this.lock=.7;RP.In.mode='none';
 if(g.score>this.hi){this.hi=g.score;this.newRec=true;saveHi(this.hi);RP.Au.sfx('level')}else RP.Au.sfx('die')},

spawnEnemy:function(){
 var g=this.g,W=RP.W,H=RP.H,t=g.t,r=Math.random(),y=rnd(60,H-40),e={x:W+30,y:y,hp:1,t:0,cd:rnd(.8,1.8),r:14,sc:100};
 if(t>50&&r<.14){e.k='tank';e.hp=9;e.r=26;e.sc=600;e.vx=-45;e.cd=1.2}
 else if(t>22&&r<.34){e.k='shooter';e.hp=3;e.r=16;e.sc=250;e.vx=-80}
 else if(t>8&&r<.62){e.k='zig';e.hp=2;e.r=14;e.sc=150;e.vx=-120;e.vy=rnd(90,130)*(Math.random()<.5?-1:1)}
 else{e.k='drone';e.hp=1;e.vx=-(140+Math.min(120,t*2));e.y0=y;e.ph=Math.random()*6}
 g.e.push(e)},

spawnRock:function(){
 var g=this.g,W=RP.W,H=RP.H,big=Math.random()<.55;
 g.ob.push({x:W+40,y:rnd(60,H-40),vx:-rnd(70,150),vy:rnd(-30,30),r:big?26:12,hp:big?3:1,big:big,a:0,va:rnd(-2,2)})},

drop:function(x,y){
 var g=this.g,r=Math.random();if(r>.16)return;
 var k=r<.05?'w':r<.09?'h':r<.13?'s':'b';g.pu.push({x:x,y:y,k:k,t:0})},

kill:function(x,y,sc,col){
 var g=this.g;g.kills++;g.combo++;g.comboT=2.2;if(g.combo>g.bestCombo)g.bestCombo=g.combo;
 var mult=Math.min(5,1+Math.floor(g.combo/4));g.score+=sc*mult;
 this.boom(x,y,col||'#ffb84a',14,230);RP.Au.sfx('hit')},

hurt:function(){
 var g=this.g,s=g.s;if(s.inv>0)return;
 if(s.sh>0){s.sh=0;s.inv=1;this.flash=.3;RP.Au.sfx('pot');return}
 s.hp--;s.inv=1.6;g.combo=0;this.shake=10;this.flash=.4;RP.Au.sfx('hurt');RP.In.vib(60);this.boom(s.x,s.y,'#ff6a7a',18,260);
 if(s.hp<=0){this.boom(s.x,s.y,'#ffe27a',40,380);this.shake=18;this.over()}},

shoot:function(){
 var g=this.g,s=g.s,l=s.lvl;s.cd=.17;RP.Au.sfx('blip');
 function B(dy,vy){g.b.push({x:s.x+20,y:s.y+dy,vx:640,vy:vy||0})}
 if(l===1)B(0);else if(l===2){B(-7);B(7)}else{B(0);B(-9,-70);B(9,70)}},

bomb:function(){
 var g=this.g;if(g.bombs<=0)return;g.bombs--;this.flash=.6;this.shake=12;RP.Au.sfx('spec');
 var me=this;
 g.e.forEach(function(e){me.kill(e.x,e.y,e.sc,'#9fe6ff')});g.e=[];
 g.ob.forEach(function(o){me.kill(o.x,o.y,60,'#c8b8a0')});g.ob=[];g.eb=[]},

update:function(dt){
 var In=RP.In;this.t+=dt;if(this.lock>0)this.lock-=dt;
 var i,W=RP.W,H=RP.H;
 for(i=0;i<this.fx.length;i++){var f=this.fx[i];f.x+=f.vx*dt;f.y+=f.vy*dt;f.l-=dt}
 this.fx=this.fx.filter(function(q){return q.l>0});
 if(this.shake>0)this.shake=Math.max(0,this.shake-dt*30);if(this.flash>0)this.flash-=dt;
 if(this.mode==='play'){
  if(In.p('pause')){this.mode='pause';In.mode='none';return}
  this.play(dt,W,H)}
 else if(this.mode==='pause'){if(In.p('pause')){this.mode='play';In.mode='arcade'}}
 else if(this.mode==='title'||this.mode==='over'){if(In.p('pause')&&this.lock<=0)RP.SM.pop()}
},

play:function(dt,W,H){
 var g=this.g,s=g.s,In=RP.In,me=this,i,j;
 g.t+=dt;
 // nave
 var m=Math.hypot(In.dx,In.dy),mm=Math.max(1,m);
 s.x=RP.U.clamp(s.x+In.dx/mm*Math.min(1,m)*330*dt,24,W-24);s.y=RP.U.clamp(s.y+In.dy/mm*Math.min(1,m)*330*dt,52,H-22);
 if(s.inv>0)s.inv-=dt;if(s.cd>0)s.cd-=dt;
 if((In.held.fire||In.held.atk||In.held.jump)&&s.cd<=0)this.shoot();
 if(In.p('bomb')||In.p('spec'))this.bomb();
 if(g.comboT>0){g.comboT-=dt;if(g.comboT<=0)g.combo=0}
 // geração (dificuldade cresce com o tempo)
 var d=Math.min(2.6,1+g.t/45);
 g.tE-=dt;if(g.tE<=0){g.tE=Math.max(.35,1.15/d)*rnd(.8,1.2);this.spawnEnemy()}
 g.tO-=dt;if(g.tO<=0){g.tO=Math.max(.8,2.8/d)*rnd(.8,1.3);this.spawnRock()}
 // tiros do jogador
 g.b.forEach(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt});
 g.b=g.b.filter(function(b){return b.x<W+20&&b.y>0&&b.y<H});
 // inimigos
 g.e.forEach(function(e){
  e.t+=dt;
  if(e.k==='drone'){e.x+=e.vx*dt;e.y=e.y0+Math.sin(e.t*3+e.ph)*46}
  else if(e.k==='zig'){e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.y<50||e.y>H-30)e.vy=-e.vy}
  else{e.x+=(e.x>W*(e.k==='tank'?.74:.8)?e.vx:0)*dt;e.y+=Math.sin(e.t*1.5)*40*dt;
   e.cd-=dt;if(e.cd<=0){e.cd=e.k==='tank'?1.5:1.7;var a=Math.atan2(s.y-e.y,s.x-e.x);
    if(e.k==='tank'){[-.3,0,.3].forEach(function(o){g.eb.push({x:e.x-20,y:e.y,vx:Math.cos(a+o)*210,vy:Math.sin(a+o)*210})})}
    else g.eb.push({x:e.x-16,y:e.y,vx:Math.cos(a)*230,vy:Math.sin(a)*230});RP.Au.sfx('blip')}}
 });
 // asteroides
 g.ob.forEach(function(o){o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt;if(o.y<44||o.y>H-10)o.vy=-o.vy});
 // tiros inimigos
 g.eb.forEach(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt});
 g.eb=g.eb.filter(function(b){return b.x>-20&&b.x<W+20&&b.y>0&&b.y<H});
 // colisões: tiros x inimigos/asteroides
 g.b.forEach(function(b){
  if(b.dead)return;
  g.e.forEach(function(e){if(!b.dead&&!e.dead&&Math.hypot(b.x-e.x,b.y-e.y)<e.r+5){b.dead=1;e.hp--;me.boom(b.x,b.y,'#fff',3,100);
    if(e.hp<=0){e.dead=1;me.kill(e.x,e.y,e.sc,e.k==='tank'?'#ff8a5a':e.k==='shooter'?'#c08cff':'#ffb84a');me.drop(e.x,e.y);if(e.k==='tank'){me.shake=8}}}});
  g.ob.forEach(function(o){if(!b.dead&&!o.dead&&Math.hypot(b.x-o.x,b.y-o.y)<o.r+5){b.dead=1;o.hp--;me.boom(b.x,b.y,'#ddd',3,90);
    if(o.hp<=0){o.dead=1;me.kill(o.x,o.y,o.big?80:40,'#c8b8a0');
     if(o.big){for(j=0;j<2;j++)g.ob.push({x:o.x,y:o.y,vx:o.vx-rnd(0,50),vy:rnd(-110,110),r:12,hp:1,big:false,a:0,va:rnd(-3,3)})}}}});
 });
 // colisões: nave x tudo
 g.e.forEach(function(e){if(!e.dead&&dist(e,s)<e.r+12){e.dead=1;me.boom(e.x,e.y,'#ffb84a',12,200);me.hurt()}});
 g.ob.forEach(function(o){if(!o.dead&&dist(o,s)<o.r+11){o.dead=1;me.boom(o.x,o.y,'#c8b8a0',10,180);me.hurt()}});
 g.eb.forEach(function(b){if(!b.dead&&dist(b,s)<14){b.dead=1;me.hurt()}});
 // power-ups
 g.pu.forEach(function(p){p.t+=dt;p.x-=70*dt;if(dist(p,s)<24){p.dead=1;RP.Au.sfx('coin');g.score+=50;
   if(p.k==='w')s.lvl=Math.min(3,s.lvl+1);else if(p.k==='h')s.hp=Math.min(5,s.hp+1);else if(p.k==='s')s.sh=1;else g.bombs=Math.min(5,g.bombs+1);
   me.boom(p.x,p.y,'#9fffa8',10,160)}});
 g.b=g.b.filter(function(b){return !b.dead});g.eb=g.eb.filter(function(b){return !b.dead});
 g.e=g.e.filter(function(e){return !e.dead&&e.x>-50});g.ob=g.ob.filter(function(o){return !o.dead&&o.x>-60});g.pu=g.pu.filter(function(p){return !p.dead&&p.x>-20});
},

drawShip:function(c,s,t){
 c.save();c.translate(s.x,s.y);if(s.inv>0&&((t*16)|0)%2)c.globalAlpha=.35;
 c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(-13,-4);c.lineTo(-24-Math.random()*7,0);c.lineTo(-13,4);c.closePath();c.fill();
 c.fillStyle='#ffe27a';c.beginPath();c.moveTo(-13,-2);c.lineTo(-18-Math.random()*4,0);c.lineTo(-13,2);c.closePath();c.fill();
 c.fillStyle='#6a8aff';c.beginPath();c.moveTo(-4,-8);c.lineTo(-16,-18);c.lineTo(-14,-6);c.closePath();c.fill();c.beginPath();c.moveTo(-4,8);c.lineTo(-16,18);c.lineTo(-14,6);c.closePath();c.fill();
 c.fillStyle='#d8e2ff';c.beginPath();c.moveTo(22,0);c.lineTo(-6,-9);c.lineTo(-14,-6);c.lineTo(-14,6);c.lineTo(-6,9);c.closePath();c.fill();
 c.fillStyle='#7ad8ff';c.beginPath();c.ellipse(4,0,6,3.5,0,0,7);c.fill();
 if(s.sh>0){c.strokeStyle='rgba(120,200,255,'+(.5+.3*Math.sin(t*10))+')';c.lineWidth=2;c.beginPath();c.arc(0,0,22,0,7);c.stroke()}
 c.restore()},

drawEnemy:function(c,e,t){
 c.save();c.translate(e.x,e.y);
 if(e.k==='drone'){c.fillStyle='#ff8a5a';c.beginPath();c.moveTo(-16,0);c.lineTo(8,-12);c.lineTo(14,0);c.lineTo(8,12);c.closePath();c.fill();c.fillStyle='#5a1a1a';c.fillRect(-2,-3,8,6)}
 else if(e.k==='zig'){c.fillStyle='#ffd24a';c.beginPath();c.moveTo(-14,0);c.lineTo(0,-14);c.lineTo(14,0);c.lineTo(0,14);c.closePath();c.fill();c.fillStyle='#6a4a00';c.fillRect(-4,-4,8,8)}
 else if(e.k==='shooter'){c.fillStyle='#8a5ad8';c.fillRect(-16,-10,30,20);c.fillStyle='#c8a0ff';c.fillRect(-20,-4,8,8);c.fillStyle='#ff5a7a';c.fillRect(2,-3,6,6)}
 else{c.fillStyle='#5a3a4a';c.fillRect(-26,-18,52,36);c.fillStyle='#8a4a5a';c.fillRect(-30,-8,12,16);c.fillStyle='#ff5a5a';c.fillRect(-4,-5,12,10);c.fillStyle='#3a2230';c.fillRect(-26,-22,18,6);c.fillRect(-26,16,18,6)}
 c.restore()},

drawBg:function(c,W,H,t){
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04020e');g.addColorStop(1,'#1a0c34');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(120,90,200,.18)';c.beginPath();c.arc(W*.78,H*.72,70,0,7);c.fill();c.fillStyle='rgba(180,150,255,.12)';c.beginPath();c.arc(W*.78-14,H*.72-10,52,0,7);c.fill();
 var sp=this.mode==='play'?1:.3;
 this.stars.forEach(function(s){var x=(((s.x-t*s.z*38*sp)%W)+W)%W;c.fillStyle='rgba(255,255,255,'+(.25+s.z*.2)+')';c.fillRect(x,s.y%H,s.z,s.z)})},

draw:function(c){
 var W=RP.W,H=RP.H,t=this.t,g=this.g;
 c.fillStyle='#000';c.fillRect(0,0,W,H);
 c.save();if(this.shake>0)c.translate((Math.random()-.5)*this.shake,(Math.random()-.5)*this.shake);
 this.drawBg(c,W,H,t);
 if(g&&(this.mode==='play'||this.mode==='pause'||this.mode==='over')){
  var me=this;
  g.pu.forEach(function(p){var col=p.k==='w'?'#ffe27a':p.k==='h'?'#7dff9a':p.k==='s'?'#7fc4ff':'#ff8aa0';c.fillStyle=col;c.globalAlpha=.9;c.fillRect(p.x-10,p.y-10+Math.sin(p.t*5)*3,20,20);c.globalAlpha=1;U.text(c,p.k.toUpperCase(),p.x,p.y+5+Math.sin(p.t*5)*3,13,'#1a0f30','center')});
  g.ob.forEach(function(o){c.save();c.translate(o.x,o.y);c.rotate(o.a);c.fillStyle='#6a5a6a';c.beginPath();for(var i=0;i<8;i++){var a=i/8*6.283,rr=o.r*(.82+.18*((i*7)%3)/2);c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();c.fill();c.fillStyle='#8a7a8a';c.fillRect(-o.r*.4,-o.r*.4,o.r*.35,o.r*.3);c.restore()});
  g.e.forEach(function(e){me.drawEnemy(c,e,t)});
  g.eb.forEach(function(b){c.fillStyle='#ff5a7a';c.beginPath();c.arc(b.x,b.y,5,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(b.x,b.y,2,0,7);c.fill()});
  g.b.forEach(function(b){c.fillStyle='#9fe6ff';c.fillRect(b.x-8,b.y-2,16,4);c.fillStyle='#fff';c.fillRect(b.x-2,b.y-1,8,2)});
  if(this.mode!=='over'||g.s.hp>0)this.drawShip(c,g.s,g.t);
 }
 this.fx.forEach(function(q){c.globalAlpha=Math.max(0,Math.min(1,q.l*2.2));c.fillStyle=q.c;c.fillRect(q.x,q.y,q.s,q.s)});c.globalAlpha=1;
 c.restore();
 // linhas de varredura (visual de fliperama)
 c.fillStyle='rgba(0,0,0,.12)';for(var y=0;y<H;y+=4)c.fillRect(0,y,W,1);
 if(this.flash>0){c.fillStyle='rgba(255,255,255,'+Math.min(.5,this.flash)+')';c.fillRect(0,0,W,H)}
 if(this.mode==='play'||this.mode==='pause')this.drawHud(c,W,H);
 if(this.mode==='title')this.drawTitle(c,W,H);
 else if(this.mode==='pause')this.drawPause(c,W,H);
 else if(this.mode==='over')this.drawOver(c,W,H)},

drawHud:function(c,W,H){
 var g=this.g,s=g.s,i;
 c.fillStyle='rgba(8,4,20,.7)';c.fillRect(0,0,W,36);
 U.text(c,'PONTOS '+g.score,14,24,16,'#ffe9a8');U.text(c,'RECORDE '+Math.max(this.hi,g.score),W/2,24,14,'#cbb8ff','center');
 for(i=0;i<s.hp;i++){c.fillStyle='#ff5a7a';c.fillRect(W-150+i*20,10,14,14);c.fillStyle='#ffb3c0';c.fillRect(W-148+i*20,12,4,4)}
 U.text(c,'BOMBAS '+g.bombs+'   ARMA '+s.lvl,W-160,H-12,12,'rgba(220,210,240,.75)','right');
 if(g.combo>1)U.text(c,'COMBO x'+Math.min(5,1+Math.floor(g.combo/4))+'  ('+g.combo+')',14,H-12,13,'#ffe27a');
 if(g.t<5)U.text(c,'Mova e atire! Esc/II pausa',W/2,H-30,13,'rgba(255,255,255,'+Math.max(0,1-g.t/5)+')','center')},

drawTitle:function(c,W,H){
 var t=this.t;
 U.text(c,'FLIPERAMA ESTELAR',W/2+3,120,50,'#2a0d4a','center');U.text(c,'FLIPERAMA ESTELAR',W/2,117,50,((t*3)|0)%2?'#ffd6f0':'#9fe6ff','center');
 U.text(c,'Destrua as naves, desvie dos asteroides e bata o recorde.',W/2,160,16,'#d9c8ff','center');
 U.text(c,'RECORDE: '+this.hi,W/2,200,24,'#ffe27a','center');
 U.text(c,'Mover: analógico ou WASD/setas   ·   Tiro: TIRO, J ou Espaço   ·   Bomba: BOMBA ou U',W/2,236,13,'#b9a9d9','center');
 U.text(c,'Itens: W arma  ·  H vida  ·  S escudo  ·  B bomba',W/2,258,13,'#b9a9d9','center');
 U.text(c,'Este jogo é à parte: nada aqui altera a sua jornada.',W/2,282,12,'#8a7aac','center');
 if(U.btn(c,'Jogar',W/2-230,H-110,220,52)&&this.lock<=0)this.start();
 if(U.btn(c,'Sair',W/2+10,H-110,220,52)&&this.lock<=0)RP.SM.pop()},

drawPause:function(c,W,H){
 c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,0,W,H);U.panel(c,W/2-170,H/2-130,340,260,.95);
 U.text(c,'Pausado',W/2,H/2-86,26,'#ffd6f0','center');
 if(U.btn(c,'Continuar',W/2-110,H/2-60,220,46)){this.mode='play';RP.In.mode='arcade'}
 if(U.btn(c,'Recomeçar',W/2-110,H/2-4,220,46))this.start();
 if(U.btn(c,'Sair para o mapa',W/2-110,H/2+52,220,46))RP.SM.pop()},

drawOver:function(c,W,H){
 var g=this.g;c.fillStyle='rgba(6,2,14,.72)';c.fillRect(0,0,W,H);
 U.text(c,'FIM DE JOGO',W/2,110,46,'#ff8a9a','center');
 U.text(c,'Pontos: '+g.score,W/2,166,26,'#ffe9a8','center');
 U.text(c,this.newRec?'NOVO RECORDE!':'Recorde: '+this.hi,W/2,204,22,this.newRec?'#9fffa8':'#cbb8ff','center');
 U.text(c,'Inimigos: '+g.kills+'   ·   Maior combo: '+g.bestCombo+'   ·   Tempo: '+Math.floor(g.t)+'s',W/2,238,14,'#b9a9d9','center');
 if(U.btn(c,'Jogar novamente',W/2-230,H-110,220,52)&&this.lock<=0)this.start();
 if(U.btn(c,'Sair para o mapa',W/2+10,H-110,220,52)&&this.lock<=0)RP.SM.pop()}
};
})();
