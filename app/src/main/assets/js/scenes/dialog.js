(function(){
function lookOf(l){if(!l)return null;if(typeof l==='string'){var G=RP.G,h=G?G.hero:'dante';if(l==='#H')return{hero:h};if(l==='#R')return{hero:h==='dante'?'laurinha':'dante'};return null}return l}
RP.scenes.dialog={
 enter:function(a){a=a||{};if(RP.SM.top()===this&&this.lines){this._stk=this._stk||[];this._stk.push({lines:this.lines,i:this.i,n:this.n,d:this.d,t:this.t,onEnd:this.onEnd,bg:this.bg,title:this.title,done:this.done,lastBlip:this.lastBlip})}
  this.lines=a.lines||[];this.i=0;this.n=0;this.d=0;this.t=0;this.onEnd=a.onEnd;this.bg=a.bg||null;this.title=a.title||null;this.done=false;this.lastBlip=0;RP.In.mode='none'},
 resume:function(){if(this._stk&&this._stk.length){var s=this._stk.pop();this.lines=s.lines;this.i=s.i;this.n=s.n;this.d=s.d;this.t=s.t;this.onEnd=s.onEnd;this.bg=s.bg;this.title=s.title;this.done=s.done;this.lastBlip=s.lastBlip}RP.In.mode='none'},
 close:function(){if(this.done)return;this.done=true;RP.SM.pop();if(this.onEnd){var f=this.onEnd;this.onEnd=null;f()}},
 update:function(dt){this.t+=dt;this.d+=dt;if(!this.lines.length){if(this.d>.2)this.close();return}
  var ln=this.lines[Math.min(this.i,this.lines.length-1)],txt=RP.T.fill(String(ln.text||'')),L=txt.length,prev=this.n|0;
  this.n=Math.min(L,this.n+dt*52);
  if(((this.n|0)!==prev)&&((this.n|0)%5===0)&&this.t-this.lastBlip>.045){this.lastBlip=this.t;RP.Au.sfx('blip')}
  if(this.d<.14)return;
  if(RP.In.p('act')||RP.In.p('jump')||RP.In.taps.length){
   if(this.n<L){this.n=L;this.d=.1;RP.In.taps=[]}
   else{RP.Au.sfx('ui');this.i++;this.n=0;this.d=.1;RP.In.taps=[];if(this.i>=this.lines.length)this.close()}}},
 drawBg:function(c){var W=RP.W,H=RP.H;
  if(this.bg==='memory'){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,6,26,.92)');g.addColorStop(.55,'rgba(44,24,54,.9)');g.addColorStop(1,'rgba(18,10,26,.96)');c.fillStyle=g;c.fillRect(0,0,W,H);
   var mim=RP.Spr.im?RP.Spr.im['bg/floresta']:null;if(mim){c.save();c.globalAlpha=.38;c.imageSmoothingEnabled=false;c.drawImage(mim,0,0,320,180,0,0,W,H);c.restore()}
   var rg=c.createRadialGradient(W/2,H*.3,20,W/2,H*.3,W*.45);rg.addColorStop(0,'rgba(255,196,120,.34)');rg.addColorStop(1,'rgba(255,196,120,0)');c.fillStyle=rg;c.fillRect(0,0,W,H);
   RP.Spr.hero(c,RP.G&&RP.G.hero==='laurinha'?'laurinha':'dante',W*.3,H*.72,'idle',this.t,1,1.55,false);
   RP.Spr.hero(c,RP.G&&RP.G.hero==='laurinha'?'dante':'laurinha',W*.7,H*.72,'idle',this.t+1,1,-1.55,false);
   for(var i=0;i<26;i++){c.fillStyle='rgba(255,220,150,'+(.15+.25*Math.abs(Math.sin(this.t*.7+i)))+')';c.fillRect((i*137+this.t*14)%W,H*.2+Math.sin(i+this.t*.4)*70,2,2)}}
  else if(this.bg==='letter'){c.fillStyle='rgba(6,4,12,.86)';c.fillRect(0,0,W,H)}},
 draw:function(c){if(!this.lines.length)return;var W=RP.W,H=RP.H,U=RP.UI,ln=this.lines[Math.min(this.i,this.lines.length-1)],raw=RP.T.fill(String(ln.text||'')),txt=this.n<raw.length?raw.slice(0,this.n|0):raw;
  var G=RP.G,hero=G?G.hero:'dante';
  if(this.bg)this.drawBg(c);
  if(this.bg==='letter'){
   var pw=Math.min(W-120,780),px=(W-pw)/2,py=42,ph=H-64;
   c.fillStyle='#e9d8b0';c.fillRect(px,py,pw,ph);c.strokeStyle='#8a6a3a';c.lineWidth=3;c.strokeRect(px+2,py+2,pw-4,ph-4);
   c.fillStyle='rgba(120,86,40,.18)';for(var l=0;l<7;l++)c.fillRect(px+26,py+82+l*56,pw-52,1);
   c.fillStyle='#7a5a30';c.fillRect(px+30,py+26,pw-60,2);
   U.text(c,this.title||'Carta',W/2,py+56,24,'#4a2f18','center');
   U.para(c,txt,px+54,py+124,pw-108,18,'#33241a',29);
   U.text(c,(this.i+1)+'/'+this.lines.length+'  toque para continuar',W-40,py+ph-22,12,'#7a5a30','right');
   return}
  if(this.title)U.text(c,this.title,W/2,82,26,'#ffd6f0','center');
  var g=c.createLinearGradient(0,H-230,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.62)');c.fillStyle=g;c.fillRect(0,H-230,W,230);
  var look=lookOf(ln.look),bx=16,by=H-178,bw=W-32,bh=164,portW=look?126:0;
  if(look){U.panel(c,bx+10,by+10,118,118,.95,'#ffd27a');c.save();c.beginPath();c.rect(bx+12,by+12,114,114);c.clip();RP.Spr.portrait(c,look,bx+69,by+126,this.t,1.9,!!look.hero);c.restore()}
  U.panel(c,bx,by,bw,bh,.93);
  var tx=bx+28+portW,tw=bw-52-portW,who=RP.T.fill(String(ln.who||'')),ty=by+34;
  if(who){c.fillStyle=who==='A Depressão'?'#ff5a7a':'#ffd27a';c.fillRect(tx,ty-18,Math.min(tw-40,who.length*12+16),24);U.text(c,who,tx+8,ty,18,who==='A Depressão'?'#2a0810':'#241428');ty+=18}
  U.para(c,txt,tx,ty+6,tw,18,'#fff',27);
  if(this.n>=raw.length&&(this.t*2|0)%2)U.text(c,(this.i+1)+'/'+this.lines.length+'  >',bx+bw-24,by+bh-16,15,'#ffd27a','right')}
};
})();
