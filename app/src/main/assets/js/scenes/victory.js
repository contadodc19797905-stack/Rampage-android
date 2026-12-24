RP.scenes.victory={music:'victory',
enter:function(a){var G=RP.G,ph=RP.data.phases[a.k-1];this.k=a.k;this.ph=ph;RP.In.mode='none';this.t=0;this.mem=null;this.xp=0;this.g=0;this.replay=false;
 if(!G||!ph){RP.SM.go('title');return}
 var first=!G.done[a.k];G.done[a.k]=true;
 if(first){
  this.g=ph.reward.gold;G.coins+=this.g;this.xp=RP.Prog.addXp(ph.reward.xp);
  var mi=(a.k-1)%15,got=RP.Story.giveMemory(mi,true);if(got>=0)this.mem=got;
  RP.Story.phaseClear(a.k);
 }else{this.replay=true;RP.Store.save()}
},
resume:function(){RP.In.mode='none'},
update:function(dt){this.t+=dt;RP.Fx.update(dt)},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,k=this.k,G=RP.G,ph=this.ph;if(!G||!ph)return;
 var Sim=RP.Spr.im||{},rg=(RP.data.world&&RP.data.world.regionOfPhase)?RP.data.world.regionOfPhase(k):'vila',bgim=Sim['bg/'+rg];
 if(bgim){c.save();c.imageSmoothingEnabled=false;c.drawImage(bgim,0,0,320,180,0,0,W,H);c.restore();
  var ov=c.createLinearGradient(0,0,0,H);ov.addColorStop(0,'rgba(12,7,28,.86)');ov.addColorStop(.5,'rgba(24,14,46,.6)');ov.addColorStop(1,'rgba(34,18,58,.88)');c.fillStyle=ov;c.fillRect(0,0,W,H)}
 else{var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a0f33');g.addColorStop(.6,'#2c1a52');g.addColorStop(1,'#3a1f5a');c.fillStyle=g;c.fillRect(0,0,W,H)}
 for(var i=0;i<40;i++){c.fillStyle='rgba(255,235,200,'+(.1+.3*Math.abs(Math.sin(this.t*.9+i*1.3)))+')';c.fillRect((i*151+this.t*12)%W,(i*67)%H,2,2)}
 for(var d=this.rays||0;d<10;d++){c.fillStyle='rgba(255,214,150,.04)';c.beginPath();c.moveTo(W/2,140);c.lineTo(W/2-320+d*70+Math.sin(this.t*.4+d)*20,H);c.lineTo(W/2-270+d*70+Math.sin(this.t*.4+d)*20,H);c.closePath();c.fill()}
 c.fillStyle='rgba(4,2,12,.38)';c.beginPath();c.ellipse(W/2-190,H-104,32,6,0,0,7);c.fill();c.beginPath();c.ellipse(W/2+190,H-104,32,6,0,0,7);c.fill();
 RP.Spr.hero(c,G.hero,W/2-190,H-110,'victory',this.t,1,2.1);
 RP.Spr.hero(c,G.hero==='dante'?'laurinha':'dante',W/2+190,H-110,'victory',this.t+1,-1,2.1);
 U.text(c,'Fase concluída',W/2,76,40,'#ffd6f0','center');U.text(c,k+'/30  ·  '+ph.name,W/2,110,20,'#cbb8ff','center');
 U.panel(c,W/2-230,138,460,this.mem!==null?214:166,.78,'#ffd27a');
 if(this.replay){
  U.text(c,'Você já havia vencido esta fase.',W/2,190,20,'#ffe27a','center');
  U.text(c,'A estrada continua aberta. Siga em frente!',W/2,228,15,'#e9dcff','center');
 }else{
  U.text(c,'+'+this.xp+' XP',W/2,186,24,'#8fd0ff','center');U.text(c,'+'+this.g+' moedas',W/2,222,22,'#ffe27a','center');
  if(this.mem!==null){U.text(c,'Memória: '+RP.T.mem[this.mem][0],W/2,262,18,'#ffb3d9','center');U.para(c,RP.T.fill(RP.T.mem[this.mem][1]),W/2,288,420,13,'#e9dcff',18,'center')}
  else U.text(c,'Todas as memórias desta fase já eram suas.',W/2,262,14,'#9a8fb5','center');
 }
 if(U.btn(c,'Continuar',W/2-110,H-82,220,50)){
  if(k===30)RP.SM.go('ending');
  else if(RP.scenes.quiz&&!G.quiz[k])RP.SM.go('quiz',{k:k});
  else RP.SM.go('overworld',{k:k});
 }
 if(G.questTrack&&k<30)U.text(c,'Próxima missão em destaque no Diário',W/2,H-24,11,'rgba(220,210,240,.5)','center');
}};
