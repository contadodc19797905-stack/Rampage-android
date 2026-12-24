RP.scenes.charselect={music:'charselect',enter:function(){RP.In.mode='none';this.sel='laurinha';this.t=0;this.bgT=0},resume:function(){RP.In.mode='none'},update:function(dt){this.t+=dt},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,me=this,cw=(W-72)/2,Sim=RP.Spr.im||{},t=this.t,i,bgim=Sim['bg/floresta'];
 if(bgim){c.save();c.imageSmoothingEnabled=false;c.drawImage(bgim,0,0,320,180,0,0,W,H);c.restore();
  var g0=c.createLinearGradient(0,0,0,H);g0.addColorStop(0,'rgba(8,4,22,.82)');g0.addColorStop(.45,'rgba(12,6,30,.42)');g0.addColorStop(1,'rgba(8,4,20,.88)');c.fillStyle=g0;c.fillRect(0,0,W,H);
  for(i=0;i<18;i++){var fx=(((i*173+t*12*(i%2?1:-1))%W)+W)%W,fy=90+Math.sin(t*1.2+i*2.1)*40+(i*53)%330;c.fillStyle='rgba(200,255,170,'+(.18+.3*Math.abs(Math.sin(t*2+i)))+')';c.fillRect(fx,fy,2,2)}
 }else{c.fillStyle='#120a26';c.fillRect(0,0,W,H)}
 U.text(c,'Escolha quem parte na jornada',W/2+2,44,26,'rgba(6,3,16,.85)','center');
 U.text(c,'Escolha quem parte na jornada',W/2,42,26,'#ffd6f0','center');
 ['laurinha','dante'].forEach(function(id,i){var x=24+i*(cw+24),y=58,on=me.sel===id,d=RP.data.heroes[id],pim=Sim['ui/portrait-'+id];U.panel(c,x,y,cw,H-170,.9,on?'#ffd27a':'#6a4aa8');
  if(pim){c.save();c.imageSmoothingEnabled=false;c.drawImage(pim,x+14,y+12,68,68);c.restore()}
  else {c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x+14,y+12,68,68)}
  U.text(c,d.name,x+cw/2,y+38,24,'#fff');U.para(c,d.desc,x+cw/2,y+60,cw/2-14,13,'#cbb8ff',17);
  // sombra e herói em destaque no canto inferior esquerdo do cartão
  c.fillStyle='rgba(4,2,12,.42)';c.beginPath();c.ellipse(x+78,y+352,36,7,0,0,7);c.fill();
  RP.Spr.hero(c,id,x+78,y+350,'idle',me.t+i,1,2.25);
  RP.attrs.forEach(function(k,j){var yy=y+128+j*28,mx=(k==='hp'||k==='sta')?130:20;U.text(c,RP.attrName[k],x+cw/2,yy,13,'#ddd');U.bar(c,x+cw/2+104,yy-11,cw/2-130,12,d.base[k],mx,on?'#ffd27a':'#8a6ac8');U.text(c,String(d.base[k]),x+cw-12,yy,12,'#fff','right')});
  if(U.tap(x,y,cw,H-170))me.sel=id});
 U.para(c,RP.T.fill('#H parte em busca de #R, raptad#b por monstros.',me.sel),W/2,H-100,W-60,16,'#ffe9a8',20,'center');
 if(U.btn(c,'Voltar',24,H-66,160,48))RP.SM.go('title');
 if(U.btn(c,'Começar com '+RP.data.heroes[me.sel].name,W-324,H-66,300,48)){RP.Store.newGame(me.sel);RP.SM.go('intro')}}};
