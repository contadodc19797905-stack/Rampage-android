RP.scenes.gameover={music:'defeat',
enter:function(a){var G=RP.G;this.k=a.k;this.l=Math.floor(G.coins*.1);G.coins-=this.l;G.stats.deaths=(G.stats.deaths||0)+1;RP.Store.save();RP.In.mode='none';this.t=0},
update:function(dt){this.t+=dt},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,t=this.t||0,Sim=RP.Spr.im||{},im=Sim['bg/abismo'];c.fillStyle='#06030c';c.fillRect(0,0,W,H);
 if(im){c.save();c.imageSmoothingEnabled=false;c.globalAlpha=.62;c.drawImage(im,0,0,320,180,0,0,W,H);c.restore();
  var ov=c.createLinearGradient(0,0,0,H);ov.addColorStop(0,'rgba(6,3,12,.55)');ov.addColorStop(.55,'rgba(10,4,18,.32)');ov.addColorStop(1,'rgba(6,3,12,.9)');c.fillStyle=ov;c.fillRect(0,0,W,H);
  for(var i=0;i<22;i++){c.fillStyle='rgba(255,96,120,'+(.1+.24*Math.abs(Math.sin(t*1.3+i)))+')';c.fillRect((i*131+t*9*(i%3-1)+W*20)%W,H-((t*26+i*61)%(H*.86)),3,3)}
  c.fillStyle='rgba(4,2,10,.4)';c.beginPath();c.ellipse(W/2,392,34,7,0,0,7);c.fill();
  if(RP.G&&RP.G.hero)RP.Spr.hero(c,RP.G.hero,W/2,392,'dead',1,1,1.6,false);
 }
 U.text(c,'A escuridão venceu... por agora',W/2,110,32,'#ff8a9a','center');U.para(c,RP.T.poem[(this.k+7)%18],W/2,160,W-200,20,'#cbb8ff',26,'center');
 U.para(c,'Você perdeu '+this.l+' moedas. Confira seus equipamentos e gaste seus pontos de atributo.',W/2,240,W-200,15,'#aaa',20,'center');
 if(U.btn(c,'Tentar novamente',W/2-230,H-100,220,52))RP.SM.go('phase',{k:this.k});
 if(U.btn(c,'Voltar ao mapa',W/2+10,H-100,220,52))RP.SM.go('overworld')}};
