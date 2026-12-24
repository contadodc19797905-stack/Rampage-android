(function(){
var U=RP.UI;
RP.scenes.guild={music:'guild',
enter:function(a){RP.In.mode='none';this.t=0;this.fl=[];this.msg=null;this.kills=0;this.claimed=0},
resume:function(){RP.In.mode='none'},
update:function(dt){this.t+=dt;
 for(var i=this.fl.length-1;i>=0;i--){var f=this.fl[i];f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=120*dt;if(f.l<=0)this.fl.splice(i,1)}},
claim:function(id){var G=RP.G;if(RP.Guild.claim(id)){RP.Fx.flash('#ffe27a',.3);RP.Fx.shake(5);var b=null;RP.data.bounties.forEach(function(x){if(x.id===id)b=x});
  if(b)for(var i=0;i<18;i++)this.fl.push({x:RP.W/2+(Math.random()-.5)*500,y:170+Math.random()*60,vx:(Math.random()-.5)*180,vy:-120-Math.random()*120,l:1.1+Math.random()*.5,c:i%2?'#ffe27a':'#9fffa8'});
  return true}U.toast('Recompensa ainda não disponível');return false},
draw:function(c){var W=RP.W,H=RP.H,G=RP.G,t=this.t,me=this;
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120c24');g.addColorStop(.55,'#241a3e');g.addColorStop(1,'#0e0a1c');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='rgba(255,255,255,.04)';for(var i=0;i<12;i++)c.fillRect(0,i*34+((t*3)%34),W,1);
 // estandartes ao fundo
 [70,W-130].forEach(function(x,k){c.fillStyle='#3a2a5e';c.fillRect(x,70,60,130);c.fillStyle='#513a82';c.fillRect(x+5,75,50,4);c.fillStyle='#ffd27a';c.beginPath();c.arc(x+30,118,15,0,7);c.fill();c.fillStyle='#3a2a5e';c.beginPath();c.arc(x+30,118,10,0,7);c.fill();c.fillStyle='#2a1e48';c.beginPath();c.moveTo(x,200);c.lineTo(x+30,218);c.lineTo(x+60,200);c.closePath();c.fill();
  U.text(c,k?'GUILDA':'DOS RECOMEÇOS',x+30,186,8,'#e9dcff','center')});
 U.text(c,'Mural de Recompensas',W/2,44,26,'#ffd6f0','center');
 U.text(c,'Guilda dos Recomeços  ·  Moedas '+G.coins,W/2,66,13,'#ffe9a8','center');
 var x=110,y=86,w=W-220,ch=Math.min(116,Math.floor((H-176)/3));
 for(var j=0;j<RP.data.bounties.length;j++){var b=RP.data.bounties[j],prog=RP.Guild.progress(b),claimed=RP.Guild.claimed(b.id),ready=!claimed&&prog>=b.target,cy=y+j*(ch+8),on=ready;
  U.panel(c,x,cy,w,ch,.86,ready?'#ffd27a':claimed?'#6f8a78':'#7a6aa8');
  c.fillStyle=claimed?'#2f4a3a':ready?'#3a2f14':'#2a2048';c.fillRect(x+10,cy+10,8,ch-20);
  U.text(c,b.name,x+30,cy+28,18,claimed?'#9fffa8':ready?'#ffe27a':'#ffd6f0');
  U.text(c,RP.data.lore.regions[b.region].name.toUpperCase()+(claimed?'  ·  RESGATADA':''),x+w-18,cy+26,11,claimed?'#9fffa8':'#b9a9d9','right');
  U.para(c,b.desc,x+30,cy+48,w-290,12,'#d9cbe8',16);
  var bx=x+30,by=cy+ch-24,bw=w-330;
  U.bar(c,bx,by,bw,10,prog,b.target,ready||claimed?'#ffd27a':'#8a6ad0');
  U.text(c,'Progresso: '+prog+'/'+b.target+' abates na região',bx+bw+10,by+9,11,ready?'#ffe27a':'#b9a9d9');
  var r=b.reward,ps=[];if(r.coins)ps.push('+'+r.coins+' moedas');if(r.xp)ps.push('+'+r.xp+' XP');if(r.item){var it=RP.data.itemMap[r.item];if(it)ps.push(it.name+' x'+(r.n||1))}
  U.text(c,'Recompensa: '+ps.join('  ·  '),x+30,cy+ch-32,12,'#ffe9a8');
  var bwid=Math.min(190,w*.2),bxx=x+w-bwid-18,byy=cy+ch/2-22;
  if(claimed){U.text(c,'✓ Resgatada',bxx+bwid/2,byy+28,15,'#9fffa8','center')}
  else if(ready){if(U.btn(c,'Resgatar',bxx,byy,bwid,44))me.claim(b.id)}
  else{U.btn(c,'Em andamento',bxx,byy,bwid,44,false)}}
 var done=0;RP.data.bounties.forEach(function(b){if(RP.Guild.claimed(b.id))done++});
 U.text(c,'Pedidos resgatados: '+done+'/'+RP.data.bounties.length+'   ·   Abates: '+Object.keys(G.stats.regionKills||{}).reduce(function(a,k){return a+G.stats.regionKills[k]},0),W/2,H-70,12,'#b9a9d9','center');
 this.fl.forEach(function(f){c.globalAlpha=Math.max(0,Math.min(1,f.l));c.fillStyle=f.c;c.fillRect(f.x,f.y,4,4)});c.globalAlpha=1;
 if(U.btn(c,'Voltar',W/2-100,H-52,200,40))RP.SM.pop();
 U.vignette(c,.35)}};
})();
