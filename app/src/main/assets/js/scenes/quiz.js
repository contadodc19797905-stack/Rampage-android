(function(){function opt(c,s,x,y,w,h,mode){var U=RP.UI;
 var col=mode===2?'#1f6a3a':mode===3?'#7a2434':mode===1?'#5a3a9a':'#2f2450',bd=mode===2?'#8dffb0':mode===3?'#ff8a9a':mode===1?'#ffd27a':'#8a6ac8',tc=mode===2||mode===3||mode===1?'#fff':'#d9c8ff';
 c.fillStyle=col;c.fillRect(x,y,w,h);c.strokeStyle=bd;c.lineWidth=2;c.strokeRect(x+1,y+1,w-2,h-2);
 U.text(c,s,x+w/2,y+h/2+6,17,tc,'center');
 if(mode===0&&U.tap(x,y,w,h)){RP.Au.sfx('ui');return true}return false}
RP.scenes.quiz={music:'quiz',
enter:function(a){RP.In.mode='none';this.k=(a&&a.k)||1;this.qi=RP.data.quizFor(this.k);this.q=this.view(RP.data.quiz[this.qi],this.k);this.vi=RP.data.quizVerse[this.qi];if(this.vi===undefined)this.vi=-1;this.pick=-1;this.st=0;this.got=null;this.t=0;this.rw={xp:30+this.k*10,coins:20+this.k*5,bond:1}},
resume:function(){RP.In.mode='none'},
view:function(base,k){var T=RP.T,cap=function(x){x=T.fill(x);return x.charAt(0).toUpperCase()+x.slice(1)},o=base[1].map(function(x,i){return{t:cap(x),ok:i===base[2]}});
 if(RP.data.quizShuffle!==false){var sd=k*9301+49297;for(var i=o.length-1;i>0;i--){sd=(sd*9301+49297)%233280;var j=Math.floor(sd/233280*(i+1)),tmp=o[i];o[i]=o[j];o[j]=tmp}}
 var ci=0;o.forEach(function(x,i){if(x.ok)ci=i});return[cap(base[0]),o.map(function(x){return x.t}),ci]},
update:function(dt){this.t+=dt},
answer:function(i){var G=RP.G;if(this.st!==0||!G)return;this.pick=i;
 if(i===this.q[2]){this.st=1;if(!G.quiz[this.k]){var xp=RP.Prog.addXp(this.rw.xp);G.coins+=this.rw.coins;G.bond+=this.rw.bond;G.quiz[this.k]=1;this.got={xp:xp,coins:this.rw.coins,bond:this.rw.bond};RP.Au.sfx('level');RP.Store.save()}else this.got=null}
 else{this.st=2;RP.Au.sfx('hurt');RP.In.vib(50)}},
retry:function(){this.pick=-1;this.st=0;this.got=null},
skip:function(){var G=RP.G;if(G){G.quiz[this.k]=G.quiz[this.k]||2;RP.Store.save()}RP.SM.go('overworld')},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,G=RP.G,me=this,q=this.q;
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0d0822');g.addColorStop(1,'#2a1650');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(var i=0;i<50;i++){c.fillStyle='rgba(255,255,255,'+(.12+.26*Math.abs(Math.sin(me.t*1.2+i)))+')';c.fillRect((i*131)%W,(i*71)%H,2,2)}
 var pw=Math.min(W-80,860),px=(W-pw)/2,py=30,ph=H-52;
 U.panel(c,px,py,pw,ph,.9);
 U.text(c,'Enigma da Estrada',W/2,py+36,24,'#ffd6f0','center');
 U.text(c,'Fase '+me.k+'   -   responda para ganhar XP, moedas e laço',W/2,py+58,13,'#b9a9d9','center');
 if(G)U.text(c,'Moedas '+G.coins+'   Laço '+G.bond,px+pw-18,py+36,13,'#ffe27a','right');
 var qy=py+96,qn=U.para(c,q[0],W/2,qy,pw-110,20,'#e9dcff',26,'center');
 var oy=qy+qn*26+14,oh=46,ow=Math.min(pw-120,700),ox=(W-ow)/2;
 for(var j=0;j<q[1].length;j++){var mode=0;if(me.st===1)mode=j===me.pick?2:4;else if(me.st===2)mode=j===q[2]?2:j===me.pick?3:4;
  if(opt(c,q[1][j],ox,oy+j*(oh+8),ow,oh,mode))me.answer(j)}
 var fy=oy+q[1].length*(oh+8)+10;
 if(me.st===0){U.text(c,me.vi>=0?'Lembre da placa: a resposta está numa estrofe do poema.':'Toque na resposta que combinar com a história.',W/2,fy+24,14,'#9a8fb5','center');
  if(me.vi>=0&&U.btn(c,'Reler o poema no Diário',W/2-130,H-78,260,46))RP.SM.push('journal',{tab:'poem'})}
 else if(me.st===1){U.text(c,'Resposta certa!',W/2,fy+24,20,'#9fffa8','center');
  if(me.got)U.text(c,'+'+me.got.xp+' XP   +'+me.got.coins+' moedas   +'+me.got.bond+' de laço',W/2,fy+50,16,'#ffe27a','center');
  else U.text(c,'Você já havia resolvido este enigma. Sem nova recompensa.',W/2,fy+50,14,'#b9a9d9','center');
  if(U.btn(c,'Continuar',W/2-110,H-78,220,46))RP.SM.go('overworld')}
 else{U.text(c,'Resposta errada.',W/2,fy+24,20,'#ff8a9a','center');
  U.text(c,'A certa era: '+q[1][q[2]],W/2,fy+50,15,'#e9dcff','center');
  if(U.btn(c,'Tentar de novo',W/2-230,H-78,220,46))me.retry();
  if(U.btn(c,'Seguir viagem',W/2+10,H-78,220,46))me.skip()}
}}})();
