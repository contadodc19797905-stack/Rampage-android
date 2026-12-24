RP.scenes.title={music:'title',enter:function(){RP.In.mode='none';this.t=0},update:function(dt){this.t+=dt},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,t=this.t,Sim=RP.Spr.im||{},bg=Sim['bg/vila'],i,x;
 if(bg){c.save();c.imageSmoothingEnabled=false;c.drawImage(bg,0,0,320,180,0,0,W,H);c.restore();
  var g0=c.createLinearGradient(0,0,0,H);g0.addColorStop(0,'rgba(7,4,24,.8)');g0.addColorStop(.42,'rgba(10,5,28,.26)');g0.addColorStop(.72,'rgba(7,4,22,.5)');g0.addColorStop(1,'rgba(5,3,16,.92)');c.fillStyle=g0;c.fillRect(0,0,W,H);
  for(i=0;i<26;i++){x=(((i*149+t*(i%3?10:-12))%W)+W)%W;var fy=40+((i*61+t*(6+i%4))%300);c.fillStyle='rgba(255,214,140,'+(.18+.36*Math.abs(Math.sin(t*1.3+i*1.7)))+')';c.fillRect(x,fy,2,2);if(i%5===0)RP.WorldArt.glow(c,x+1,fy+1,18,'255,200,110',.1)}
 }else{
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#07041a');g.addColorStop(1,'#2a1346');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+(.3+.7*Math.abs(Math.sin(t*.8+i)))+')';c.fillRect((i*97)%W,(i*53)%(H*.65),2,2)}
  c.fillStyle='#f3e9c9';c.beginPath();c.arc(W*.78,90,36,0,7);c.fill();
  c.fillStyle='#120a26';c.beginPath();c.moveTo(0,H);for(x=0;x<=W;x+=20)c.lineTo(x,H-90-Math.sin(x*.011)*30-Math.sin(x*.027)*12);c.lineTo(W,H);c.fill()}
 var logo=Sim['ui/logo'];
 if(logo){c.save();c.imageSmoothingEnabled=false;var lw=264*2.15,lh=72*2.15;c.drawImage(logo,(W-lw)/2,8,lw,lh);c.restore()}
 else{U.text(c,'RAMPAGE',W/2+3,123,84,'#2a0d4a','center');U.text(c,'RAMPAGE',W/2,120,84,'#ffd6f0','center')}
 U.para(c,RP.T.title,W/2+2,198,W-240,20,'rgba(8,4,20,.9)',26,'center');
 U.para(c,RP.T.title,W/2,196,W-240,20,'#f2e6ff',26,'center');
 // sombras no chao + herois
 c.fillStyle='rgba(4,2,12,.4)';c.beginPath();c.ellipse(W*.23,H-92,34,7,0,0,7);c.fill();c.beginPath();c.ellipse(W*.77,H-92,34,7,0,0,7);c.fill();
 RP.Spr.hero(c,'dante',W*.23,H-92,'idle',t,1,2.0);RP.Spr.hero(c,'laurinha',W*.77,H-92,'idle',t+1,-1,2.0);
 var bw=180,x0=(W-4*bw-36)/2,y=H-66,has=RP.Store.has();
 if(U.btn(c,'Novo Jogo',x0,y,bw,48))RP.SM.go('charselect');
 if(U.btn(c,'Continuar',x0+bw+12,y,bw,48,has)){if(RP.Store.load())RP.SM.go('overworld');else U.toast('Falha ao carregar')}
 if(U.btn(c,'Opções',x0+2*(bw+12),y,bw,48))RP.SM.push('options');
 if(U.btn(c,'Créditos',x0+3*(bw+12),y,bw,48))RP.SM.go('credits')}};
