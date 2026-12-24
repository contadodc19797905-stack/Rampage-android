(function(){
var S=RP.Spr={im:{},
 load:function(l){l.forEach(function(k){var i=new Image();i.onload=function(){S.im[k]=i};i.src='assets/'+k+'.png'})},
 hex:function(h){h=(h||'#888888').replace('#','');if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];return[parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0]},
 dark:function(h,f){var c=this.hex(h);return 'rgb('+Math.round(c[0]*f)+','+Math.round(c[1]*f)+','+Math.round(c[2]*f)+')'},
 light:function(h,f){var c=this.hex(h);return 'rgb('+Math.min(255,Math.round(c[0]+(255-c[0])*f))+','+Math.min(255,Math.round(c[1]+(255-c[1])*f))+','+Math.min(255,Math.round(c[2]+(255-c[2])*f))+')'},
 hero:function(c,id,x,y,st,t,f,sc,fl){if(RP.Sheet&&RP.Sheet.hero(c,id,x,y,st,t,f,sc,fl))return;var im=S.im['heroi-'+id];c.save();c.translate(x,y);c.scale(f*sc,sc);
  if(im){c.drawImage(im,-32,-64,64,64);c.restore();return}
  var L=id==='laurinha',sk=L?'#f6d2b8':'#f0c8a0',hr=L?'#8a3a52':'#2a2233',cl=L?'#8a4fb0':'#3d5a99',ac=L?'#ffd1f0':'#9fc2ff',pn=L?'#43285e':'#232a44',bl=L?'#ffe6f6':'#cfe4ff',u=3;
  function P(col,a,b,w,h){c.fillStyle=fl?'#fff':col;c.fillRect(a*u,b*u,w*u,h*u)}
  if(st==='dead'){c.rotate(-1.5);c.translate(0,-9)}if(st==='dash')c.scale(1.25,.85);
  var w=st==='walk'?Math.sin(t*14)*2:0,b=st==='idle'?Math.sin(t*3)*.45:0;
  if(L)P(hr,-5,-17+b,3,10);
  if(st==='jump'){P(pn,-4,-5,3,4);P(pn,1,-5,3,4)}else{P(pn,-3+w*.4,-5,3,5);P(pn,-w*.4,-5,3,5)}
  P(cl,-4,-12+b,8,7);P(ac,-4,-8+b,8,1);if(!L)P('#c9484f',-4,-13+b,8,1);P(cl,-6,-11+b,2,5);
  P(sk,-3,-18+b,6,6);P(hr,-3,-19+b,6,2);P(hr,-4,-18+b,1,3);P('#161616',1,-16+b,1,1);
  if(L){P(ac,-4,-13+b,8,1);P('#ff7ab0',-3,-19+b,2,1)}
  c.translate(4*u,-9*u+b*u);c.rotate(st==='atk'?-1.7+t*3:(st==='hurt'||st==='dead')?1.2:.6);
  c.fillStyle=fl?'#fff':cl;c.fillRect(0,-u*.8,3*u,u*1.6);c.fillStyle=fl?'#fff':bl;c.fillRect(3*u,-u*.5,9*u,u);c.fillStyle='#caa24a';c.fillRect(2.5*u,-u,u*.6,u*2);c.restore()},
 mon:function(c,key,lk,x,y,w,h,t,f,fl,boss,ent){if(RP.Sheet&&RP.Sheet.mon(c,key,lk,x,y,w,h,t,f,fl,boss,ent))return;var im=S.im[key];c.save();c.translate(x,y);c.scale(f,1);
  if(im){c.drawImage(im,-w/2,-h,w,h);c.restore();return}
  var u=Math.max(3,Math.round(w/16)),cs=Math.max(4,Math.round(w/u)),rs=Math.max(4,Math.round(h/u)),a=fl?'#fff':lk.a,b=fl?'#fff':lk.b,fy=(lk.s==='ghost'||lk.s==='eye')?Math.sin(t*3+x*.02)*3:0;
  if(boss&&!fl){c.globalAlpha=.18;c.fillStyle=lk.a;c.beginPath();c.ellipse(0,-h*.48,w*.78,h*.62+Math.sin(t*2)*4,0,0,7);c.fill();c.globalAlpha=1}
  for(var r=0;r<rs;r++){var q=(r+.5)/rs,hw;
   if(lk.s==='spike')hw=q*cs/2;else if(lk.s==='tall')hw=q<.28?cs*.22:cs*.4;else if(lk.s==='ghost')hw=q<.5?Math.sqrt(1-Math.pow((q-.5)*2,2))*cs/2:cs/2;else hw=Math.sqrt(Math.max(0,1-Math.pow((q-.5)*2,2)))*cs/2;
   hw=Math.max(1,Math.round(hw));c.fillStyle=q>.7?b:a;var yy=-rs*u+r*u+fy;
   if(lk.s==='ghost'&&r===rs-1){for(var j=-hw;j<hw;j++)if(((j+Math.floor(t*5))&1)===0)c.fillRect(j*u,yy,u,u)}else c.fillRect(-hw*u,yy,hw*2*u,u)}
  var ey=(lk.s==='tall'?-rs*u+u*2:-rs*u+rs*u*.35)+fy,eye=fl?'#fff':boss?'#ff3355':'#fff';
  if(lk.s==='eye'){c.fillStyle=eye;c.fillRect(-3*u,ey,6*u,5*u);c.fillStyle='#111';c.fillRect(-u,ey+u,2*u,3*u);if(boss){c.fillStyle='#fff';c.fillRect(-u+u*.4,ey+u*1.2,u*.6,u*.8)}}
  else{c.fillStyle=eye;c.fillRect(-3*u,ey,2*u,2*u);c.fillRect(u,ey,2*u,2*u);c.fillStyle='#111';c.fillRect(-2*u,ey+u,u,u);c.fillRect(2*u,ey+u,u,u)}
  if(boss){c.fillStyle=b;for(var i=0;i<4;i++){c.fillRect(-w*.3-i*u*.5,-rs*u-i*u+fy,u*1.5,u);c.fillRect(w*.3+i*u*.5-u*1.5,-rs*u-i*u+fy,u*1.5,u)}
   c.fillStyle=lk.a;for(var k=0;k<5;k++){c.fillRect((-2+k)*u,-rs*u-4*u-(k%2?u:0),u*1.4,u*2)}}
  c.restore()},
 npcLook:function(c,look,x,y,t,sc,face,fl){look=look||{};var u=1.5,st=look.style||'traveler',skin=look.skin||'#e0b088',hair=look.hair||'#3a2a2a',cloth=look.cloth||'#4a4a7a',accent=look.accent||'#ffd27a',legs=st==='scholar'||st==='elder'||st==='ghostking'||st==='hermit'?cloth:st==='cat'?cloth:S.dark(cloth,.45),hat=st==='elder'||st==='smith'||st==='traveler'||st==='merchant'||st==='scholar'||st==='sailor'||st==='guard'||st==='bard'||st==='herbalist'||st==='hermit'||st==='ghostking'||st==='child'||st==='spirit'||st==='wanderer'||st==='shadow'||st==='cook';
  c.save();c.translate(x,y);c.scale((face||1)*sc,sc);if(fl){c.globalAlpha=1}
  function P(col,a,b,w,h){c.fillStyle=fl?'#fff':col;c.fillRect(a*u,b*u,w*u,h*u)}
  if(st==='cat'){
   c.fillStyle=fl?'#fff':cloth;var sw=Math.sin(t*3)*3;
   P(cloth,-6,-10,12,7);P(cloth,-4,-13,8,5);P(cloth,3,-19,8,7);P(cloth,4,-22,2,4);P(cloth,8,-22,2,4);P(cloth,9,-13+0,2,4);
   c.fillStyle=fl?'#fff':cloth;c.fillRect(10*u,(-14+sw*.4)*u,2*u,5*u);P(S.dark(accent,.7),11,-18+sw,2,4);
   P(accent||'#ffe27a',7,-18,2,1);P(accent||'#ffe27a',0,-15,2,1);P(RP.Spr.light(cloth,.3),4,-21,3,1);
   c.restore();return}
  var ghost=st==='ghostking'||st==='shadow'||st==='spirit';
  if(st==='ghostking'||st==='shadow'){c.globalAlpha=fl?1:.88;c.fillStyle=S.dark(cloth,.4);c.beginPath();c.ellipse(0,-8*u,10*u,10*u+Math.sin(t*2)*2,0,0,7);c.fill()}
  if(st==='ghostking'){P(accent,-5,-37,10,3);P(accent,-4,-40,2,4);P(accent,-1,-42,2,6);P(accent,2,-40,2,4)}
  // pernas
  if(st==='spirit'){P(S.dark(cloth,.5),-5,-8,3,9);P(S.dark(cloth,.5),2,-8,3,9);P(S.dark(cloth,.4),-7,-3,4,2);P(S.dark(cloth,.4),3,-3,4,2)}
  else if(st!=='ghostking'&&st!=='hermit'&&st!=='scholar'){P(legs,-4,-9,3,9);P(legs,1,-9,3,9);P(S.dark(legs,.7),-5,-2,4,2);P(S.dark(legs,.7),1,-2,4,2)}
  // manto/corpo
  if(st==='scholar'||st==='elder'||st==='hermit'||st==='ghostking'){P(cloth,-7,-24,14,22);P(S.dark(cloth,.7),-7,-8,14,5)}
  else P(cloth,-6,-22,12,14);
  if(st==='guard'){P(accent,-6,-20,12,7);P(S.dark(accent,.6),-6,-14,12,1)}
  if(st==='smith'){P('#4a3426',-5,-19,10,12);P(S.dark('#4a3426',.7),-5,-9,10,1)}
  if(st==='cook'){P('#f0e8e0',-5,-21,10,12);P(S.dark(cloth,.7),-7,-12,14,2)}
  if(st==='merchant'){P(S.dark(cloth,.7),-6,-19,12,7);P(accent,-1,-19,2,7)}
  if(st==='sailor'){P(S.light(cloth,.25),-6,-17,12,2);P('#f0e8e0',-5,-20,10,3)}
  if(st==='traveler'||st==='wanderer'){P(accent,-6,-22,12,2);P(S.dark('#4a3020',.9),6,-16,4,6);P(accent,6,-13,4,1)}
  if(st==='bard'){P(accent,-6,-13,12,2);P(S.dark(cloth,.6),-7,-21,14,2)}
  if(st==='herbalist'){P(S.dark(cloth,.65),-5,-19,10,11);P(accent,-5,-9,10,1)}
  if(st==='spirit'){P(S.dark(cloth,.65),-6,-20,12,13);P(accent,-6,-10,12,1);P(accent,-2,-23,4,4)}
  if(st==='ghostking'){P(accent,-6,-21,12,5);P(S.light(accent,.3),-1,-21,2,5);P(S.dark(cloth,.5),-8,-13,16,3)}
  if(st==='shadow'){P(S.dark(cloth,.55),-7,-21,14,16);P(accent,-4,-27,2,2);P(accent,2,-27,2,2)}
  // braços
  if(st==='ghostking'){P(S.light(cloth,.2),-9,-20,3,12);P(S.light(cloth,.2),6,-20,3,12)}
  else if(st!=='hermit'){P(cloth,-8,-21,2,10);P(cloth,6,-21,2,10);P(skin,-8,-12,2,2);P(skin,6,-12,2,2)}
  // cabeça
  P(skin,-4,-31,8,9);P(S.dark(skin,.75),-1,-23,2,2);
  if(st==='child'){P(skin,-5,-32,10,9);P(skin,-5,-25,1,2)}
  // cabelo base
  if(st!=='smith'&&st!=='herbalist'&&st!=='ghostking'&&st!=='spirit'){P(hair,-5,-33,10,4);P(hair,-5,-31,1,5)}
  if(st==='elder'){P(hair,-5,-36,10,4);P(hair,-2,-39,4,4);P(accent,-8,-22,16,3)}
  if(st==='smith'){P(accent,-5,-33,10,3);P(hair,-5,-31,1,4);P(accent,-6,-32,2,2)}
  if(st==='cook'){P(accent,-6,-34,12,4);P('#f0e8e0',-6,-30,2,3);P(accent,-6,-31,12,1)}
  if(st==='traveler'||st==='merchant'||st==='wanderer'){P(accent,-8,-34,16,2);P(accent,-4,-38,8,4);P(S.dark(accent,.6),-4,-35,8,1)}
  if(st==='scholar'){P(accent,-9,-35,18,2);P(accent,-4,-42,8,7);P(S.dark(accent,.65),-4,-36,8,1);P(hair,-3,-26,6,10);P(hair,-3,-28,6,2)}
  if(st==='sailor'){P(accent,-5,-34,10,3);P(accent,4,-33,3,2)}
  if(st==='guard'){P('#9a9ab0',-5,-34,10,5);P(accent,-1,-35,2,10);P('#9a9ab0',-6,-31,12,1)}
  if(st==='bard'){P(accent,-7,-34,14,2);P(accent,-4,-39,8,5);P(S.light(accent,.4),1,-40,4,2)}
  if(st==='herbalist'){P(cloth,-6,-34,12,5);P(hair,-5,-29,2,4);P(accent,-5,-30,10,1)}
  if(st==='hermit'){P(cloth,-6,-34,12,5);P(hair,-4,-27,8,11);P(hair,-4,-31,8,3)}
  if(st==='child'){P(accent,-6,-34,12,3);P(accent,-4,-37,8,3)}
  if(st==='ghostking'){P(hair,-5,-33,10,3);P(skin,-4,-31,8,8)}
  if(st==='spirit'){P(S.dark(cloth,.7),-6,-33,12,4);P(accent,-3,-38,2,6);P(accent,1,-38,2,6);P(accent,-6,-36,2,5);P(accent,4,-36,2,5);P(hair,-5,-30,10,2)}
  // olhos
  if(st==='shadow'){P(accent,-3,-28,2,2);P(accent,1,-28,2,2)}
  else if(st==='spirit'||st==='ghostking'){P('#dff',-3,-28,2,2);P('#dff',1,-28,2,2);P(accent,-3,-28,1,1);P(accent,1,-28,1,1)}
  else{P('#17141e',-2,-28,1,2);P('#17141e',2,-28,1,2);if(st==='child'){P(RP.Spr.light(skin,.25),-4,-25,2,1);P(RP.Spr.light(skin,.25),2,-25,2,1)}}
  // acessórios
  if(st==='smith'||st==='hermit'||st==='elder'||st==='scholar'){var sx=st==='scholar'?9:9;P('#6a4a2a',sx,-44,2,44);if(st==='scholar'||st==='elder'){c.fillStyle='rgba(159,230,255,'+(.5+.3*Math.sin(t*4))+')';c.beginPath();c.arc((sx+1)*u,-45*u,2.2*u,0,7);c.fill();P('#bff',sx,-46,2,2)}}
  if(st==='bard'){P('#7a4a20',-11,-19,4,7);P('#caa24a',-11,-13,4,1);P('#caa24a',-12,-26,2,8);P('#7a4a20',-12,-28,3,2)}
  if(st==='traveler'||st==='herbalist'||st==='wanderer'){P(S.dark(cloth,.5),-8,-18,3,8);P(accent,-8,-14,3,1)}
  if(st==='ghostking'||st==='spirit'){c.strokeStyle='rgba(159,230,255,'+(.25+.2*Math.sin(t*3))+')';c.lineWidth=2;c.beginPath();c.ellipse(0,-18*u,10*u,22*u,0,0,7);c.stroke()}
  c.restore()},
 npc:function(c,id,x,y,t){var look=RP.data.npcMap&&RP.data.npcMap[id]?RP.data.npcMap[id].look:null;if(look){this.npcLook(c,look,x,y,t,.9,1);return}
  var im=S.im['npc-'+id];c.save();c.translate(x,y);if(im){c.drawImage(im,-32,-64,64,64);c.restore();return}
  var u=3,b=Math.sin(t*2)*.4;function P(col,a,bb,w,h){c.fillStyle=col;c.fillRect(a*u,bb*u,w*u,h*u)}
  P('#2f4a8a',-5,-12+b,10,12);P('#3d5fae',-5,-12+b,10,2);P('#f0c8a0',-3,-18+b,6,6);P('#e8e8f0',-3,-14+b,6,4);P('#e8e8f0',-4,-19+b,8,2);P('#161616',-2,-16+b,1,1);P('#161616',1,-16+b,1,1);P('#7a5230',7,-20,1,20);
  c.fillStyle='rgba(160,230,255,'+(.6+.4*Math.sin(t*4))+')';c.beginPath();c.arc(7.5*u,-21*u,2.2*u,0,7);c.fill();c.restore()},
 portrait:function(c,look,x,y,t,sc,isHero){if(!look)return;sc=sc||1.9;
  if(isHero||look.hero){var pid=look.hero||'dante',pim=S.im['ui/portrait-'+pid];if(pim&&!look.keepSprite){var ps=sc*.92;c.save();c.imageSmoothingEnabled=false;c.drawImage(pim,Math.round(x-32*ps),Math.round(y-64*ps),Math.round(64*ps),Math.round(64*ps));c.restore();return}this.hero(c,pid,x,y,t,'idle',1,1.75);return}
  if(look.style==='cat'){this.npcLook(c,look,x,y-18,t,2.6,1);return}
  this.npcLook(c,look,x,y,t,sc,1)}
};
})();
