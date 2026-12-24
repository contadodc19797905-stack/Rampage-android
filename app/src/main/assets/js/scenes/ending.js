(function(){var U=RP.UI,BG='#0b0718';
function bg(c,t){var W=RP.W,H=RP.H,im=RP.Spr&&RP.Spr.im?RP.Spr.im['bg/vila']:null,i;
 if(im){c.save();c.imageSmoothingEnabled=false;c.drawImage(im,0,0,320,180,0,0,W,H);c.restore();
  var ov=c.createLinearGradient(0,0,0,H);ov.addColorStop(0,'rgba(7,4,22,.72)');ov.addColorStop(.5,'rgba(16,9,36,.52)');ov.addColorStop(1,'rgba(10,6,26,.86)');c.fillStyle=ov;c.fillRect(0,0,W,H);
  for(i=0;i<60;i++){c.fillStyle='rgba(255,244,220,'+(.18+.55*Math.abs(Math.sin(t*.8+i*1.7)))+')';c.fillRect((i*97)%W,(i*53)%(H*.7),2,2)}
  for(i=0;i<20;i++){c.fillStyle='rgba(255,214,140,'+(.12+.28*Math.abs(Math.sin(t*1.2+i*1.3)))+')';c.fillRect((i*149+t*12*(i%3?1:-1)+W*20)%W,100+((i*67)%240)+Math.sin(t+i)*12,2,2)}
  return}
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a0620');g.addColorStop(.6,'#241243');g.addColorStop(1,'#3a1d5c');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(var i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+(.2+.6*Math.abs(Math.sin(t*.8+i*1.7)))+')';c.fillRect((i*97)%W,(i*53)%(H*.7),2,2)}
 c.fillStyle='#f3e9c9';c.beginPath();c.arc(W-90,74,30,0,7);c.fill();
 c.fillStyle='#150c2c';c.beginPath();c.moveTo(0,H);for(var x=0;x<=W;x+=20)c.lineTo(x,H-70-Math.sin(x*.011)*24-Math.sin(x*.027)*10);c.lineTo(W,H);c.fill()}
function rollLines(extra){var L=RP.T.credits.slice();if(extra&&RP.G){var G=RP.G,Ld=RP.data.lore.epilogue;L=L.concat(['','Sua jornada','Herói: '+RP.data.heroes[G.hero].name,'Nível '+G.lv+'   Laço '+G.bond+'   Memórias '+G.mem.length+'/15','Fases '+Object.keys(G.done).filter(function(k){return G.done[k]}).length+'/30   Cartas '+G.letters.length+'/4',G.mem.length>=12?Ld.all:G.mem.length>=5?Ld.few:Ld.alone,'Obrigado por chegar até aqui.']);var vs=Object.keys(G.verses||{}).map(Number).sort(function(a,b){return a-b});if(vs.length){L=L.concat(['','O poema que você reuniu']);RP.T.poem.forEach(function(v,i){if(G.verses[i])L.push(v)})}}return L}
function newRoll(extra){return{y:0,max:0,lh:30,pad:0,lines:rollLines(extra)}}
function updRoll(o,dt){if(RP.In.drag)return;if(o.y<o.max)o.y=Math.min(o.max,o.y+30*dt)}
function drawRoll(c,o,x,y,w,h){o.pad=Math.round(h*.6);o.max=Math.max(0,o.pad+(o.lines.length-1)*o.lh+40-(h-30));
 U.sc(o,x,y,w,h);
 c.fillStyle=BG;c.fillRect(x,y,w,h);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 for(var i=0;i<o.lines.length;i++){var s=o.lines[i],yy=y+o.pad+i*o.lh-o.y;if(yy<y-34||yy>y+h+24||!s)continue;
  if(i===0)U.text(c,s,x+w/2,yy+8,34,'#ffd6f0','center');
  else if(s==='Sua jornada')U.text(c,s,x+w/2,yy+4,19,'#ffd27a','center');
  else if(s.indexOf('Herói:')===0)U.text(c,s,x+w/2,yy,16,'#cbb8ff','center');
  else U.text(c,s,x+w/2,yy,18,'#e9dcff','center')}
 c.restore();
 var ft=c.createLinearGradient(0,y,0,y+38);ft.addColorStop(0,'rgba(11,7,24,1)');ft.addColorStop(1,'rgba(11,7,24,0)');c.fillStyle=ft;c.fillRect(x,y,w,38);
 var fb=c.createLinearGradient(0,y+h-42,0,y+h);fb.addColorStop(0,'rgba(11,7,24,0)');fb.addColorStop(1,'rgba(11,7,24,1)');c.fillStyle=fb;c.fillRect(x,y+h-42,w,42);
 c.strokeStyle='#b98cff';c.lineWidth=2;c.strokeRect(x+1,y+1,w-2,h-2)}
function endingParas(){var G=RP.G,arr=RP.Story.endingText(),EP=RP.data.lore.epilogue;if(G){var ep=G.mem.length>=12?EP.all:G.mem.length>=5?EP.few:EP.alone;arr.push(ep)}return arr}
function layoutParas(c,paras,mw,sz,lh){var rows=[];paras.forEach(function(p,i){U.wrap(c,p,mw,sz).forEach(function(l){rows.push({s:l,h:lh})});if(i<paras.length-1)rows.push({s:'',h:Math.round(lh*.5)})});var h=0;rows.forEach(function(r){h+=r.h});return{rows:rows,h:h}}
RP.scenes.ending={music:'ending',
enter:function(){RP.In.mode='none';this.st=0;this.t=0;this.roll=newRoll(true);var G=RP.G;
 if(G){if(!G.done[30]){G.done[30]=true;RP.Story.phaseClear(30)}else RP.Store.save()}},
resume:function(){RP.In.mode='none'},
update:function(dt){this.t+=dt;if(this.st===1)updRoll(this.roll,dt)},
draw:function(c){var W=RP.W,H=RP.H,t=this.t,G=RP.G;bg(c,t);
 if(this.st===0){
  U.text(c,'Fim',W/2,48,36,'#ffd6f0','center');
  U.text(c,'"'+(RP.data.lore.ending.title||'O que Fica')+'"',W/2,74,13,'#ffd27a','center');
  c.fillStyle='rgba(255,214,240,.28)';c.fillRect(W/2-70,82,140,2);
  var paras=endingParas(),tw=Math.min(W-150,900),lay=layoutParas(c,paras,tw,15,21),y0=100,maxH=222;
  if(lay.h>maxH){lay=layoutParas(c,paras,tw,13,18)}if(lay.h>maxH){lay=layoutParas(c,paras,tw,12,16)}
  var yy=y0;lay.rows.forEach(function(r){if(r.s)U.text(c,r.s,W/2,yy+12,Math.round(r.h*.62)||13,'#f4e8ff','center');yy+=r.h});
  var by=H-104;RP.Spr.hero(c,'dante',W*.075,by,'idle',t,1,1.6);RP.Spr.hero(c,'laurinha',W*.925,by,'idle',t+1,-1,1.6);
  var pw=Math.min(440,W-230),px=W/2-pw/2,py=H-206;U.panel(c,px,py,pw,104,.8,'#ffd27a');
  if(G){var nm=RP.T.names();U.text(c,nm[0]+' e '+nm[1]+' venceram a Depressão',W/2,py+26,15,'#ffd27a','center');
   U.text(c,'Nível '+G.lv+'   Laço '+G.bond+'   Memórias '+G.mem.length+'/15',W/2,py+50,12,'#e9dcff','center');
   var dn=0;Object.keys(G.done).forEach(function(k){if(G.done[k])dn++});
   U.text(c,'Cartas '+G.letters.length+'/4   Fases '+dn+'/30   Moedas '+G.coins,W/2,py+70,12,'#e9dcff','center');
   U.text(c,'Obrigado por jogar.',W/2,py+91,12,'#b9a9d9','center')}
  if(U.btn(c,'Ver créditos',W/2-220,H-76,210,46)){this.st=1;this.roll=newRoll(true);RP.Au.play('credits');RP.Au.sfx('ui')}
  if(U.btn(c,'Voltar ao título',W/2+10,H-76,210,46))RP.SM.go('title');
 }else{
  U.text(c,'Créditos',W/2,50,26,'#ffd6f0','center');
  drawRoll(c,this.roll,60,68,W-120,H-140);
  if(U.btn(c,'Ver texto final',60,H-62,200,44)){this.st=0;this.roll=newRoll(true);RP.Au.play('ending')}
  if(U.btn(c,'Voltar ao título',W-260,H-62,200,44))RP.SM.go('title')
 }
}};
RP.scenes.credits={music:'credits',
enter:function(){RP.In.mode='none';this.t=0;this.roll=newRoll(false)},
resume:function(){RP.In.mode='none'},
update:function(dt){this.t+=dt;updRoll(this.roll,dt)},
draw:function(c){var W=RP.W,H=RP.H;bg(c,this.t);
 U.text(c,'Créditos',W/2,56,30,'#ffd6f0','center');
 U.text(c,'Uma história de Dante e Laurinha',W/2,80,14,'#b9a9d9','center');
 drawRoll(c,this.roll,60,98,W-120,H-184);
 if(U.btn(c,'Voltar ao título',W/2-110,H-64,220,46))RP.SM.go('title')
}}})();
