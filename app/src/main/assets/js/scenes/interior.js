(function(){
var U=RP.UI;
function rr(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function glow(c,x,y,r,rgb,a){if(RP.WorldArt)RP.WorldArt.glow(c,x,y,r,rgb,a)}
function promptForMark(m){var Q=RP.Q;
 if(m.kind==='board')return 'Abrir '+(m.name||'Mural');
 if(m.kind==='bell')return (Q.active('sino')&&Q.step('sino')===0)?'Tocar o sino':'Examinar '+m.name;
 return 'Examinar '+m.name}
function drawItem(c,o,t,int){var k=o.t||o.kind,x=o.x,y=o.y,ac=int.accent||'#ffd27a',D=RP.Spr.dark,L=RP.Spr.light;
 c.save();c.translate(x,y);
 switch(k){
  case 'bar':{var w=o.w||300,h=o.h||42;rr(c,-w/2,-h,w,h,'#4a2c18');rr(c,-w/2,-h,w,8,'#7a4c28');rr(c,-w/2+4,-h+14,w-8,4,'#3a2010');rr(c,-w/2,0,w,4,'#2a170c');
   for(var i=0;i<Math.floor(w/46);i++){var bx=-w/2+26+i*46;rr(c,bx,-h-14,10,14,i%3?'#7a9a6a':'#8a5a8a');rr(c,bx+1,-h-18,8,4,'#d9c8a0');if(i%2)rr(c,bx-8,-h-8,8,8,'#caa24a')}
   break}
  case 'table':{var tw=o.w||84,th=o.h||54;rr(c,-tw/2,-22,4,24,'#3a2010');rr(c,tw/2-4,-22,4,24,'#3a2010');rr(c,-tw/2+6,-36,6,38,'#3a2010');rr(c,-tw/2,-44,tw,12,'#8a5a32');rr(c,-tw/2+4,-46,tw-8,4,'#b98452');rr(c,-tw/2+10,-34,tw-20,3,'#5c381c');
   for(var m=0;m<2;m++){var mx=-tw/2+18+m*(tw-40);rr(c,mx,-52,8,8,m?'#caa24a':'#c9c2b0');if(m)rr(c,mx-4,-20,22,4,'#4a2c18')}break}
  case 'barrel':{rr(c,-19,-48,38,48,'#6a4326');rr(c,-19,-48,6,48,'#8a5e38');rr(c,11,-48,8,48,'#4a2c18');rr(c,-21,-42,42,5,'#3a3a44');rr(c,-21,-14,42,5,'#3a3a44');rr(c,-8,-55,16,8,'#8a5e38');rr(c,-2,-46,4,10,'#3a2010');break}
  case 'candles':{for(var q=0;q<3;q++){var cx=-14+q*14,ch=18+(q%2)*8;rr(c,cx-3,-ch,6,ch,q%2?'#c9c0a8':'#e0d8c0');var fl=Math.sin(t*9+q+x)*1.6;rr(c,cx-2,-ch-10-fl,4,8,'#ffd27a');rr(c,cx-1,-ch-7-fl,2,4,'#fff6d0')}glow(c,0,-24,52,'255,200,110',.25);rr(c,-20,0,40,4,'#3a2414');break}
  case 'window':{var ww=o.w||86,hh=64;rr(c,-ww/2-5,-hh-5,ww+10,hh+10,'#3a2a22');var wg=c.createLinearGradient(0,-hh,0,0);wg.addColorStop(0,'#1a2450');wg.addColorStop(1,int.style==='abyss'||int.style==='refuge'?'#5a1a3a':'#4a6a9a');c.fillStyle=wg;c.fillRect(-ww/2,-hh,ww,hh);rr(c,-2,-hh,4,hh,'#3a2a22');rr(c,-ww/2,-hh/2,ww,3,'#3a2a22');
   for(var s=0;s<5;s++){var sx=-ww/2+8+((s*23+t*4)%(ww-16)),sy=-hh+8+((s*19)%(hh-20));rr(c,sx,sy,2,2,'rgba(255,255,255,.5)')}
   if(int.style==='tavern'||int.style==='hut'){rr(c,-ww/2-10,-hh-9,ww+20,6,'#5a3a24');c.fillStyle='rgba(140,200,255,'+(.33+.08*Math.sin(t*2+x))+')';c.beginPath();c.moveTo(-ww/2,-hh);c.lineTo(ww/2,-hh);c.lineTo(ww/2+30,26);c.lineTo(-ww/2+20,26);c.closePath();c.fill()}break}
  case 'fireplace':{rr(c,-86,-10,172,40,'#5a5566');rr(c,-80,-136,160,132,'#6e697c');for(var b=0;b<14;b++){rr(c,-78+((b*37)%150),-132+((b*53)%120),22,14,b%2?'#7d788c':'#635e72')}
   rr(c,-86,-142,172,10,'#4a4558');rr(c,-52,-84,104,104,'#1e1620');rr(c,-56,18,112,8,'#3a3444');
   for(var l=0;l<3;l++){rr(c,-34+l*24,-26,28,10,'#4a2a16')}
   var f1=Math.sin(t*7+x)*4,f2=Math.sin(t*9+1)*5;c.fillStyle='#ff9a3c';c.beginPath();c.moveTo(-30,10);c.quadraticCurveTo(-24,-28-f1,-6,-50-f2);c.quadraticCurveTo(6,-22,20,-46-f1);c.quadraticCurveTo(26,-16,32,10);c.closePath();c.fill();
   c.fillStyle='#ffe27a';c.beginPath();c.moveTo(-14,10);c.quadraticCurveTo(-8,-18-f2,-2,-30-f1);c.quadraticCurveTo(8,-12,14,10);c.closePath();c.fill();
   c.fillStyle='#fff6d0';c.beginPath();c.moveTo(-5,10);c.quadraticCurveTo(-2,-6,-1,-14);c.quadraticCurveTo(5,0,7,10);c.closePath();c.fill();
   glow(c,0,-20,190,'255,150,70',.32*(.86+.14*Math.sin(t*6)));
   // manto/lenha decorativa
   if(o.text)for(var h=0;h<4;h++)rr(c,-70+h*38,-146,22,6,h%2?'#b88452':'#8a5a32');break}
  case 'shelf':{var sw=o.w||150;rr(c,-sw/2,-74,sw,86,'#3a2616');rr(c,-sw/2+5,-69,sw-10,76,'#26170e');rr(c,-sw/2,-38,sw,5,'#5a3a22');rr(c,-sw/2,-8,sw,5,'#5a3a22');
   for(var b2=0;b2<Math.floor(sw/24);b2++){var bx2=-sw/2+12+b2*24;var cc=['#8a5a3a','#c9a45a','#6a8a5a','#9a5a7a','#7a8aa8'][b2%5];rr(c,bx2,-66,10,26,cc);rr(c,bx2,-73,10,7,'#d9c8a0');rr(c,bx2+1,-34,12,20,b2%2?'#c9b088':'#8a6a4a');if(b2%3===0)rr(c,bx2+2,-6+8,18,6,'#a8763c')}
   for(var p=0;p<Math.floor(sw/34);p++){rr(c,-sw/2+16+p*34,-34,14,20,p%2?'#caa24a':'#b98452')}break}
  case 'board':{var bw=o.w||176;rr(c,-bw/2-8,-76,bw+16,156,'#4a2e18');rr(c,-bw/2,-68,bw,138,'#7a5230');for(var j=0;j<6;j++)rr(c,-bw/2+6+((j*53)%(bw-26)),-60+((j*37)%110),30+((j*7)%18),26+((j*11)%14),j%3===0?'#e9dcb8':j%3===1?'#d9c8a0':'#c9b48a');
   for(var pin=0;pin<6;pin++)rr(c,-bw/2+16+((pin*53)%(bw-40)),-54+((pin*37)%110),4,4,'#c94a4a');
   rr(c,-bw/2+10,-86,26,14,'#e0c070');rr(c,bw/2-40,-86,26,14,'#e0c070');glow(c,0,-20,150,'255,200,120',.12);break}
  case 'plaque':{rr(c,-44,-26,88,52,'#3a3448');rr(c,-40,-22,80,44,'#8a84a0');rr(c,-36,-18,72,36,'#a8a2bc');for(var r=0;r<3;r++)rr(c,-26,-10+r*11,52-(r===2?18:0),3,'#5a5670');rr(c,-4,-32,8,8,'#ffd27a');break}
  case 'rack':{var rw=o.w||116;rr(c,-rw/2,-10,rw,10,'#3a2a1e');rr(c,-rw/2+6,-72,6,64,'#5a3e28');rr(c,rw/2-12,-72,6,64,'#5a3e28');rr(c,-rw/2,-76,rw,8,'#6a4a30');
   for(var w2=0;w2<3;w2++){var wx=-rw/2+24+w2*(rw-48)/2;rr(c,wx,-68,5,42,'#b8c2d0');rr(c,wx-6,-28,17,5,'#8a7a5a');if(w2===1){rr(c,wx-8,-74,21,7,'#9a8a6a');rr(c,wx+10,-22,4,20,'#6a4a30')}}
   rr(c,-rw/2+12,-64,26,34,'#5a4a7a');rr(c,rw/2-40,-62,28,30,'#4a5a7a');break}
  case 'chestdecor':{rr(c,-24,-26,48,26,'#5a3418');rr(c,-24,-38,48,16,'#8a5528');rr(c,-24,-28,48,4,'#d9b050');rr(c,-4,-30,8,10,'#ffd27a');glow(c,0,-16,50,'255,220,130',.15);break}
  case 'banner':{var sw2=Math.sin(t*2+x*.1)*3;c.fillStyle='#5a3a26';c.fillRect(-4,-104,8,8);c.fillStyle=o.col||'#4a2a66';c.beginPath();c.moveTo(-30,-98);c.lineTo(30,-98);c.lineTo(30+sw2,-8);c.lineTo(sw2*.5,-22);c.lineTo(-30+sw2,-8);c.closePath();c.fill();
   c.fillStyle='rgba(255,255,255,.1)';c.fillRect(-26,-94,8,74);c.fillStyle=ac;c.beginPath();c.arc(0,-62,12,0,7);c.fill();c.fillStyle=o.col||'#4a2a66';c.beginPath();c.arc(0,-62,7,0,7);c.fill();c.fillStyle=ac;c.fillRect(-3,-48,6,20);break}
  case 'throne':{rr(c,-56,6,112,14,'#4a445e');rr(c,-46,-10,92,18,'#5d5678');rr(c,-34,-12,68,8,'#a84a6a');rr(c,-40,-112,80,104,'#5d5678');rr(c,-32,-104,64,88,'#3a3450');rr(c,-26,-98,52,76,'#241e3a');
   var gg=Math.sin(t*2)*3;rr(c,-48,-104,10,98,'#8a6a3a');rr(c,38,-104,10,98,'#8a6a3a');for(var t2=0;t2<4;t2++){rr(c,-44+t2*28,-126,8,16,'#ffd27a');rr(c,-44+t2*28,-126-gg*(t2%2?1:-1)*.2,8,3,'#fff0b0')}
   rr(c,-30,-40,60,4,'#ffd27a');glow(c,0,-60,130,'150,130,255',.14);break}
  case 'pillar':{var ph=o.h||210;rr(c,-22,-ph,44,ph,'#5a5670');rr(c,-16,-ph+6,10,ph-10,'#736f89');rr(c,-28,-ph-8,56,14,'#7a7690');rr(c,-28,-10,56,12,'#6a6680');rr(c,-20,-ph+18,40,6,'#4a4660');rr(c,-20,-ph*.5,40,6,'#4a4660');rr(c,6,-ph+70,10,34,'rgba(120,220,160,.25)');break}
  case 'stainedglass':{var sw3=o.w||150;c.fillStyle='#241c34';c.beginPath();c.moveTo(-sw3/2,70);c.lineTo(-sw3/2,-50);c.quadraticCurveTo(0,-150,sw3/2,-50);c.lineTo(sw3/2,70);c.closePath();c.fill();
   var cols=['#ff8a6a','#ffd27a','#8fd0ff','#c08cff','#9fffa8'];for(var sg=0;sg<9;sg++){c.fillStyle=cols[sg%5];c.globalAlpha=.6+.2*Math.sin(t*1.5+sg);var sx2=-sw3/2+14+(sg%3)*(sw3-28)/3,sy2=-34+Math.floor(sg/3)*34;c.fillRect(sx2,sy2,(sw3-28)/3-4,28)}c.globalAlpha=1;
   c.fillStyle='rgba(190,210,255,.45)';c.beginPath();c.arc(0,-58,14,0,7);c.fill();rr(c,-4,-44,8,74,'rgba(190,210,255,.3)');
   c.strokeStyle='#3a3450';c.lineWidth=4;c.beginPath();c.moveTo(0,70);c.lineTo(0,-120);c.moveTo(-sw3/2,-30);c.lineTo(sw3/2,-30);c.stroke();
   if(o.kind==='stainedglass'&&int.style==='castle'){var lg=c.createLinearGradient(0,70,0,190);lg.addColorStop(0,'rgba(200,190,255,.3)');lg.addColorStop(1,'rgba(200,190,255,0)');c.fillStyle=lg;c.beginPath();c.moveTo(-sw3/2,70);c.lineTo(sw3/2,70);c.lineTo(sw3/2+30,190);c.lineTo(-sw3/2+16,190);c.closePath();c.fill()}break}
  case 'bell':{rr(c,-70,-128,140,12,'#3a2c22');rr(c,-64,-116,10,10,'#5a4632');rr(c,54,-116,10,10,'#5a4632');var sw3=Math.sin(t*1.7)*.06;c.save();c.translate(0,-116);c.rotate(sw3);
   rr(c,-2,0,4,32,'#8a6a4a');rr(c,-8,30,16,8,'#a8763c');var bg=c.createLinearGradient(-30,38,30,96);bg.addColorStop(0,'#8a6a2a');bg.addColorStop(.4,'#f0c85a');bg.addColorStop(1,'#8a5a22');c.fillStyle=bg;c.beginPath();c.moveTo(-12,36);c.quadraticCurveTo(-16,76,-38,94);c.lineTo(38,94);c.quadraticCurveTo(16,76,12,36);c.closePath();c.fill();rr(c,-40,92,80,8,'#6a4a1c');rr(c,0,100,14,14,'#5a3a14');rr(c,-4,40,5,48,'rgba(255,255,255,.3)');c.restore();
   glow(c,0,-30,120,'255,210,120',.13);break}
  case 'cauldron':{for(var f=0;f<4;f++){rr(c,-28+f*15,14,10,10,f%2?'#3a2c22':'#2a1e16')}rr(c,-38,-36,76,42,'#1a1620');c.fillStyle='#26202c';c.beginPath();c.ellipse(0,-32,38,14,0,0,7);c.fill();c.fillStyle='#5ad98a';c.beginPath();c.ellipse(0,-32,30,10,0,0,7);c.fill();
   for(var b3=0;b3<5;b3++){var ph2=(t*.7+b3*.2)%1;c.fillStyle='rgba(160,255,190,'+(1-ph2)*.7+')';c.beginPath();c.arc(-22+b3*11+Math.sin(t*3+b3)*3,-34-ph2*36,4+ph2*4,0,7);c.fill()}
   rr(c,-42,-24,8,6,'#3a3444');rr(c,34,-24,8,6,'#3a3444');glow(c,0,-28,100,'120,255,170',.26);for(var l3=0;l3<3;l3++){c.fillStyle='rgba(255,150,60,'+(.5+.3*Math.sin(t*8+l3))+')';c.fillRect(-18+l3*15,16,9,10)}break}
  case 'bed':{var bw3=o.w||140;rr(c,-bw3/2,-14,bw3,26,'#5a3a24');rr(c,-bw3/2+4,-26,bw3-8,16,'#d9c8b0');rr(c,-bw3/2+4,-34,bw3*.55,20,'#8a5a9a');rr(c,-bw3/2+4,-28,bw3*.55,6,'#a876c0');rr(c,-bw3/2+8,-40,34,16,'#f0e8dc');rr(c,-bw3/2-4,-46,8,62,'#4a2e1c');rr(c,-bw3/2+12,-30,8,8,'#ffd27a');break}
  case 'herbs':{rr(c,-46,-98,92,8,'#4a3424');for(var h2=0;h2<7;h2++){var hx=-36+h2*12,hy=-90,sw4=Math.sin(t*1.6+h2)*.08;c.save();c.translate(hx,hy);c.rotate(sw4);rr(c,-1,0,2,26+(h2%3)*6,'#8a7a5a');for(var lf=0;lf<3;lf++){rr(c,-6+lf*4,22+(h2%3)*6+lf*5,10,8,['#5a9a5a','#7ab86a','#4a8a6a','#b8a84a'][(h2+lf)%4])}rr(c,-3,18+(h2%3)*6,6,6,['#ffd27a','#c98ac8','#e9e0c8'][h2%3]);c.restore()}glow(c,0,-50,90,'150,230,170',.1);break}
  case 'campfire':{for(var st=0;st<7;st++){var a=st/7*6.28;c.fillStyle=st%2?'#555066':'#3f3a4e';c.beginPath();c.ellipse(Math.cos(a)*32,Math.sin(a)*9+10,8,5,0,0,7);c.fill()}rr(c,-24,0,48,9,'#3a2416');rr(c,-10,-4,30,8,'#4a2e1a');
   var cf=Math.sin(t*7)*3;c.fillStyle='#ff8a3c';c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(-10,-24-cf,-2,-38);c.quadraticCurveTo(4,-16,10,-30-cf);c.quadraticCurveTo(16,-8,14,2);c.closePath();c.fill();c.fillStyle='#ffe27a';c.beginPath();c.moveTo(-6,2);c.quadraticCurveTo(-3,-10,0,-20);c.quadraticCurveTo(5,-6,6,2);c.closePath();c.fill();glow(c,0,-8,150,'255,150,80',.3*(.85+.15*Math.sin(t*5)));break}
  case 'bedroll':{var bw4=o.w||150;rr(c,-bw4/2,-2,bw4,20,'#3a3348');rr(c,-bw4/2+4,-10,bw4-8,14,'#6a5a8a');rr(c,-bw4/2+4,-12,bw4-8,5,'#8a7ab0');rr(c,bw4/2-32,-18,28,16,'#c9b8a0');rr(c,-bw4/2+8,-12,6,14,'#4a3f66');break}
  case 'crystalcluster':{for(var cr=0;cr<5;cr++){var cx3=-30+cr*15,ch3=36+(cr%3)*16;c.fillStyle='#2a1028';c.beginPath();c.moveTo(cx3-9,6);c.lineTo(cx3-2,-ch3);c.lineTo(cx3+4,-ch3*.7);c.lineTo(cx3+9,6);c.closePath();c.fill();c.fillStyle='#8a2454';c.beginPath();c.moveTo(cx3-4,4);c.lineTo(cx3-1,-ch3+8);c.lineTo(cx3+3,4);c.closePath();c.fill();c.fillStyle='rgba(255,120,160,'+(.45+.3*Math.sin(t*2.2+cr))+')';c.fillRect(cx3-1,-ch3*.7,3,ch3*.4)}glow(c,0,-20,110,'255,90,130',.2);break}
  case 'notes':{rr(c,-30,-8,60,22,'#e9dcb8');rr(c,-26,-4,52,14,'#f4ead0');for(var n=0;n<4;n++){rr(c,-20,-2+n*4,40-(n%2)*12,2,'#5a4a3a')}rr(c,18,-16,16,16,'#3a3448');rr(c,20,-22,10,8,'#d9c8a0');rr(c,-34,-12,6,26,'#caa24a');break}
  case 'lantern':{var sw5=Math.sin(t*1.8+x)*.07;rr(c,-3,-96,6,6,'#3a3030');c.save();c.translate(0,-90);c.rotate(sw5);rr(c,-1,0,2,18,'#3a3030');rr(c,-10,16,20,6,'#3a3030');rr(c,-8,22,16,24,'#ffd27a');rr(c,-5,26,10,16,'#fff6d0');rr(c,-10,46,20,6,'#3a3030');c.restore();glow(c,0,-50,90,int.style==='hut'?'170,240,210':'255,210,130',.2);break}
  default:{rr(c,-20,-24,40,26,'#55506a');rr(c,-14,-18,28,14,'#77728c')}
 }
 c.restore()}

RP.scenes.interior={music:null,int:null,id:null,
enter:function(a){var id=a&&a.id,ints=RP.data.interiors,int=ints&&ints[id];if(!int){RP.SM.pop();return}
 RP.In.mode='map';RP.Fx.clear();this.id=id;this.int=int;this.music=int.music;this.t=0;this.exitCd=.4;this.near=null;
 this.pl={x:int.exit.x,y:int.exit.y-38,f:1,mv:false};
 this.solids=int.solids||[];
 this.npcs=RP.NPC.make(id);
 RP.Au.play(int.music);RP.Au.amb(int.amb||'hall');
 RP.Store.save()},
resume:function(){RP.In.mode='map';if(this.int){RP.Au.play(this.int.music);RP.Au.amb(this.int.amb||'hall')}this.exitCd=.25},
leave:function(){this.int=null},
hit:function(x,y){var r={x:x-9,y:y-14,w:18,h:14};for(var i=0;i<this.solids.length;i++)if(RP.U.hit(r,this.solids[i]))return true;return false},
update:function(dt){var int=this.int,pl=this.pl,In=RP.In,U=RP.U;if(!int)return;
 this.t+=dt;RP.Fx.update(dt);if(this.exitCd>0)this.exitCd-=dt;
 var dx=In.dx,dy=In.dy,m=Math.hypot(dx,dy);pl.mv=m>.12;
 if(pl.mv){var mm=Math.min(1,m),vx=dx/mm*185*mm,vy=dy/mm*185*mm,nx=pl.x+vx*dt,ny=pl.y+vy*dt;
  nx=U.clamp(nx,26,int.w-26);ny=U.clamp(ny,74,int.h-22);
  if(!this.hit(nx,pl.y))pl.x=nx;if(!this.hit(pl.x,ny))pl.y=ny;if(Math.abs(dx)>.15)pl.f=dx>0?1:-1}
 var me=this,solids=this.solids,area={minX:44,maxX:int.w-44,minY:100,maxY:int.h-46,solid:function(nx,ny){var r={x:nx-9,y:ny-14,w:18,h:14};for(var i=0;i<solids.length;i++)if(RP.U.hit(r,solids[i]))return true;return false}};
 this.npcs.forEach(function(n){RP.NPC.update(n,dt,pl,area)});
 var best=null,bd=1e9;
 if(this.exitCd<=0){var dd=Math.hypot(int.exit.x-pl.x,int.exit.y-pl.y);if(dd<82){bd=dd;best={type:'exit',label:int.exit.name}}}
 this.npcs.forEach(function(n){var d=Math.hypot(n.x-pl.x,n.y-pl.y);if(d<86&&d<bd){bd=d;best={type:'npc',o:n,label:n.shop?'Abrir loja de '+n.name:'Conversar com '+n.name}}});
 (int.marks||[]).forEach(function(mk){var d=Math.hypot(mk.x-pl.x,mk.y-pl.y),rr2=(mk.r||68)+18;if(d<rr2&&d<bd){bd=d;best={type:'mark',o:mk,label:promptForMark(mk)}}});
 this.near=best;
 if(best&&In.p('act'))this.act(best);
 var W=RP.W,H=RP.H;this.camX=int.w<=W?-(W-int.w)/2:U.clamp(pl.x-W/2,0,int.w-W);this.camY=int.h<=H?-(H-int.h)/2:U.clamp(pl.y-H/2,0,int.h-H)},
act:function(near){var int=this.int,G=RP.G;
 if(near.type==='exit'){RP.Au.sfx('door');RP.Store.save();var st=RP.SM.st;if(st.length>=2&&st[st.length-2]===RP.scenes.overworld)RP.SM.pop();else RP.SM.go('overworld');return}
 if(near.type==='npc'){RP.Au.sfx('ui');RP.NPC.talk(near.o);return}
 var m=near.o;if(!m)return;
 if(m.kind==='board'){RP.Au.sfx('ui');if(RP.scenes.guild){RP.SM.push('guild')}else RP.UI.toast('O mural está vazio por enquanto');return}
 if(m.kind==='bell'){
  if(RP.Q.active('sino')&&RP.Q.step('sino')===0&&!G.flags.sino){G.flags.sino=1;RP.Au.sfx('bell');RP.Fx.ring(m.x,m.y-30,'#ffe27a',20,190,.8);RP.Fx.flash('#ffe9a8',.35);RP.Fx.shake(7);RP.Store.save();RP.Q.event('flag',{id:'sino'});
   RP.SM.push('dialog',{lines:[{who:'Sino do Reino',text:'O bronze treme. Um som grave atravessa o salão e sobe pelas pedras como se tivesse esperado anos para sair.'},{who:'Sino do Reino',text:'No trono, o Rei Aldric abre os olhos.'}]});return}
  var btxt=G.flags.sino?'O sino já tocou. O som ainda vive nas paredes.':'O sino está mudo. Algo o prende ao silêncio.';
  RP.SM.push('dialog',{lines:[{who:m.name,text:btxt}]});return}
 RP.Au.sfx('open');
 RP.SM.push('dialog',{lines:[{who:m.name,text:RP.T.fill(m.text||'...')}]})},
drawRoom:function(c,int,t,G){var W=RP.W,H=RP.H,style=int.style||'tavern';
 var wallH=int.wallH||(style==='castle'?196:style==='hut'?144:style==='refuge'?156:182);
 // parede
 c.fillStyle=int.wall;c.fillRect(0,0,int.w,wallH);
 if(style==='tavern'||style==='hut'){for(var y=24;y<wallH;y+=26){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y,int.w,2);c.fillStyle='rgba(255,255,255,.03)';c.fillRect(0,y+2,int.w,2)}for(var x=40;x<int.w;x+=90){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x,0,3,wallH)}}
 else if(style==='guild'||style==='castle'){for(var yy=0;yy<wallH;yy+=34){for(var xx=(Math.floor(yy/34)%2)*38;xx<int.w;xx+=76){c.fillStyle='rgba(255,255,255,.035)';c.fillRect(xx+2,yy+2,72,30);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(xx,yy,2,34);c.fillRect(xx,yy,76,2)}}}
 else{for(var k=0;k<40;k++){var hx=((k*137)%int.w),hy=((k*71)%wallH);c.fillStyle=k%2?'rgba(255,255,255,.035)':'rgba(0,0,0,.22)';c.fillRect(hx,hy,30+(k%3)*20,8+(k%2)*6)}for(var s=0;s<10;s++){c.fillStyle='rgba(255,90,130,'+(.1+.06*Math.sin(t*1.5+s))+')';c.fillRect((s*173)%int.w,20+(s*57)%(wallH-30),3,14)}}
 // rodapé e piso
 c.fillStyle=RP.Spr.dark(int.wall,.7);c.fillRect(0,wallH-18,int.w,26);c.fillStyle=int.accent;c.globalAlpha=.35;c.fillRect(0,wallH+4,int.w,3);c.globalAlpha=1;
 c.fillStyle=int.floor;c.fillRect(0,wallH+7,int.w,int.h-wallH);
 if(style==='castle'||style==='guild'||style==='refuge'){var fh=42;
  for(var fy=wallH+7;fy<int.h;fy+=fh){for(var fx=((Math.floor((fy-wallH)/fh)%2)*46);fx<int.w;fx+=92){c.fillStyle='rgba(255,255,255,.035)';c.fillRect(fx+2,fy+2,88,fh-4);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(fx,fy,2,fh);c.fillRect(fx,fy,92,2)}}
 }else{for(var fy2=wallH+18;fy2<int.h;fy2+=30){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,fy2,int.w,2);c.fillStyle='rgba(255,255,255,.025)';c.fillRect(0,fy2+2,int.w,2)}for(var fx2=0;fx2<int.w;fx2+=140){c.fillStyle='rgba(0,0,0,.13)';c.fillRect(fx2,wallH+7,2,int.h-wallH)}}
 // tapete
 if(style==='tavern'||style==='guild'||style==='castle'){var rw=style==='tavern'?230:180,rx=style==='tavern'?int.w*.54-int.w*.2:Math.round(int.w/2-rw/2);if(style==='tavern'){rx=150}var ry2=wallH+56,rh2=int.h-wallH-86;
  c.fillStyle=style==='castle'?'rgba(120,60,90,.45)':'rgba(140,60,60,.35)';c.fillRect(rx,ry2,rw,rh2);c.strokeStyle=int.accent;c.globalAlpha=.32;c.lineWidth=3;c.strokeRect(rx+8,ry2+8,rw-16,rh2-16);c.globalAlpha=1}
 // teto/sombra
 var sg=c.createLinearGradient(0,0,0,120);sg.addColorStop(0,'rgba(0,0,0,.55)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.fillRect(0,0,int.w,120);
 // tochas nas paredes
 var nT=Math.max(2,Math.floor(int.w/260));for(var j=0;j<nT;j++){var tx=80+j*((int.w-160)/(nT-1||1)),ty=wallH-64;c.fillStyle='#3a2c22';c.fillRect(tx-3,ty,6,22);c.fillStyle='#ffb45a';c.beginPath();c.moveTo(tx-6,ty);c.quadraticCurveTo(tx+Math.sin(t*8+j)*2,ty-18,tx+6,ty);c.closePath();c.fill();glow(c,tx,ty-8,100,style==='refuge'?'255,90,130':style==='hut'?'150,230,180':'255,170,90',.17)}
 // saída
 var ex=int.exit;var ep=.6+.4*Math.sin(t*3);
 c.fillStyle='#0a0610';c.beginPath();c.moveTo(ex.x-34,int.h);c.lineTo(ex.x-34,ex.y-52);c.quadraticCurveTo(ex.x,ex.y-96,ex.x+34,ex.y-52);c.lineTo(ex.x+34,int.h);c.closePath();c.fill();
 c.strokeStyle=int.accent;c.lineWidth=3;c.globalAlpha=.45+.2*ep;c.beginPath();c.moveTo(ex.x-34,int.h);c.lineTo(ex.x-34,ex.y-52);c.quadraticCurveTo(ex.x,ex.y-96,ex.x+34,ex.y-52);c.lineTo(ex.x+34,int.h);c.stroke();c.globalAlpha=1;
 glow(c,ex.x,ex.y-30,120,'255,220,160',.16+.06*ep);
 c.fillStyle=int.accent;c.globalAlpha=.7;c.beginPath();c.moveTo(ex.x,ex.y-2);c.lineTo(ex.x-8,ex.y-14);c.lineTo(ex.x+8,ex.y-14);c.closePath();c.fill();c.globalAlpha=1},
draw:function(c){var W=RP.W,H=RP.H,int=this.int;if(!int){c.fillStyle='#07040d';c.fillRect(0,0,W,H);return}
 var G=RP.G,pl=this.pl,t=this.t,cx=this.camX,cy=this.camY,me=this,ac=int.accent||'#ffd27a';
 c.fillStyle='#06030b';c.fillRect(0,0,W,H);
 c.save();c.translate(Math.round(cx),Math.round(cy));
 this.drawRoom(c,int,t,G);
 // itens e marcas
 var markKinds={};(int.marks||[]).forEach(function(m){markKinds[m.kind]=1});
 var items=[];
 (int.props||[]).forEach(function(p){if(markKinds[p.t])return;items.push({t:p.t,x:p.x,y:p.y,w:p.w,h:p.h,kind:p.t})});
 (int.marks||[]).forEach(function(m){items.push({t:m.kind,kind:m.kind,x:m.x,y:m.y,w:m.w,h:m.h,r:m.r})});
 items.sort(function(a,b){return (a.t==='window'||a.t==='banner'||a.t==='stainedglass'||a.t==='herbs'||a.t==='bell'?0:1)-(b.t==='window'||b.t==='banner'||b.t==='stainedglass'||b.t==='herbs'||b.t==='bell'?0:1)||a.y-b.y});
 items.forEach(function(it){drawItem(c,it,t,int);
  if(it.kind==='board'){c.fillStyle='rgba(255,220,140,'+(.2+.12*Math.sin(t*3))+')';c.fillRect(it.x-86,it.y+82,172,3)}
  if(it.kind==='bell'&&RP.Q.active('sino')&&RP.Q.step('sino')===0&&G&&!G.flags.sino){glow(c,it.x,it.y-30,90,'255,225,130',.28+.14*Math.sin(t*4));RP.UI.text(c,'!',it.x,it.y-140+Math.sin(t*4)*3,22,'#ffe27a','center')}});
 // nspcs
 var list=this.npcs.slice().sort(function(a,b){return a.y-b.y});
 list.forEach(function(n){RP.NPC.draw(c,n)});
 // jogador
 var st=pl.mv?'walk':'idle';
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(pl.x,pl.y+2,17,6,0,0,7);c.fill();
 RP.Spr.hero(c,G.hero,pl.x,pl.y,st,t,pl.f,.86);
 RP.Fx.draw(c);
 c.restore();
 // iluminação da sala
 U.vignette(c,.42);
 // HUD
 U.panel(c,8,8,268,52,.72);U.text(c,int.name,18,28,15,'#ffd6f0');
 var Sim=RP.Spr.im||{};
 if(Sim['ui/icon-coin']){U.text(c,'Nv '+G.lv,18,46,11,'#ffe9a8');c.save();c.imageSmoothingEnabled=false;c.drawImage(Sim['ui/icon-coin'],74,34,14,14);c.restore();U.text(c,''+G.coins,91,46,11,'#ffe27a');U.text(c,'Laço '+G.bond,266,46,11,'#e9dcff','right')}
 else U.text(c,'Nv '+G.lv+'   Moedas '+G.coins+'   Laço '+G.bond,18,46,11,'#ffe9a8');
 if(this.near){var U2=RP.UI,pw=Math.min(W-60,Math.max(280,this.near.label.length*11+130)),px=(W-pw)/2,py=H-58;
  U2.panel(c,px,py,pw,40,.86);U2.text(c,'AGIR',px+18,py+26,13,'#9fffa8');U2.text(c,this.near.label,px+70,py+26,16,'#ffe9a8')}
 U.text(c,'Pausa: botão II ou Esc',W-16,H-14,11,'rgba(200,190,230,.55)','right');
}};
})();
