(function(){
var FLAGNAME={plank1:'Tábua de Aurora',plank2:'Tábua de Aurora',plank3:'Tábua de Aurora',sino:'Sino do Reino',ponte_reparada:'Ponte do Impossível',ponte_cruzada:'Ilhota do Impossível'};
RP.NPC={
 questFor:function(n){if(!RP.G)return null;for(var i=0;i<RP.data.quests.length;i++){var q=RP.data.quests[i];if(q.giver!==n.id)continue;
   if(RP.Q.active(q.id))return{id:q.id,state:'active'};if(RP.Q.available(q.id))return{id:q.id,state:'available'}}return null},
 make:function(area,extra){var list=(RP.data.npcs||[]).filter(function(n){return n.region===area&&!n.hiddenNpc}).map(function(d){
   var n=Object.assign({},d);n.type='npc';n.hx=d.x;n.hy=d.y;n.tx=d.x;n.ty=d.y;n.t=Math.random()*4;n.wait=.4+Math.random()*2;n.face=1;n.moving=false;n.emote=null;n.near=false;return n});
  return list.concat(extra||[])},
 update:function(n,dt,pl,area){var w=n.wander||{r:0,sp:0};n.t+=dt;
  var dx=pl.x-n.x,dy=pl.y-n.y,d=Math.hypot(dx,dy);n.near=d<82;
  if(n.near){if(Math.abs(dx)>6)n.face=dx>0?1:-1;n.moving=false;n.emote=this.emote(n);return}
  n.emote=null;
  if(!w.r||!w.sp){n.moving=false;if(Math.abs(dx)>8)n.face=dx>0?1:-1;return}
  if(n.wait>0){n.wait-=dt;n.moving=false;return}
  var tx=n.tx-n.x,ty=n.ty-n.y,td=Math.hypot(tx,ty);
  if(td<6||n.stuck>0){if(n.stuck>0)n.stuck-=dt;var a=Math.random()*6.283,rr=Math.sqrt(Math.random())*w.r;n.tx=n.hx+Math.cos(a)*rr;n.ty=n.hy+Math.sin(a)*rr;n.wait=.5+Math.random()*2.4;return}
  var sp=w.sp*dt;var nx=n.x+tx/td*sp,ny=n.y+ty/td*sp;
  if(area){nx=RP.U.clamp(nx,area.minX,area.maxX);ny=RP.U.clamp(ny,area.minY,area.maxY);
   if(area.solid&&area.solid(nx,ny,n)){n.stuck=.5;return}}
  n.x=nx;n.y=ny;n.moving=true;if(Math.abs(tx)>2)n.face=tx>0?1:-1},
 emote:function(n){var q=this.questFor(n),G=RP.G;
  if(q&&q.state==='available')return{ch:'!',c:'#ffe27a'};
  if(q&&q.state==='active')return{ch:'?',c:'#ffd27a'};
  if(n.shop)return{ch:'$',c:'#9fffa8'};
  if(!G.seen['npc_'+n.id])return{ch:'?',c:'#e9dcff'};
  return null},
 draw:function(c,n){var S=RP.Spr,U=RP.UI;
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(n.x,n.y+2,16,6,0,0,7);c.fill();
  var bob=n.moving?Math.abs(Math.sin(n.t*8))*2:0;
  S.npcLook(c,n.look,n.x,n.y-bob,n.t,n.moving?.92:.9,n.face);
  if(n.emote){var ey=n.y-64+Math.sin(n.t*4)*3;
   c.fillStyle='rgba(12,8,24,.85)';c.strokeStyle=n.emote.c;c.lineWidth=2;c.beginPath();c.arc(n.x,ey,12,0,7);c.fill();c.stroke();
   U.text(c,n.emote.ch,n.x,ey+5,15,n.emote.c,'center')}},
 talk:function(n){var G=RP.G,S=RP.Story;if(!G)return;G.seen['npc_'+n.id]=(G.seen['npc_'+n.id]||0)+1;
  var res=n.talk?n.talk.call(n):{lines:[{who:n.name,text:n.lines||'...'}]};
  if(res.shop){RP.In.mode='none';RP.SM.push('shop');return}
  if(res.board){RP.SM.push(res.board,res.args||{});return}
  if(res.scene){RP.SM.push(res.scene,res.args||{});return}
  var lines=(res.lines||[]).map(function(l){var o=Object.assign({},l);if(!o.look&&o.who===n.name)o.look=n.look;return o});
  RP.SM.push('dialog',{lines:lines,onEnd:function(){RP.Q.event('talk',{who:n.id});if(res.onEnd)res.onEnd();RP.Store.save()},bg:res.bg,title:res.title})}
};
RP.Loot={
 open:function(o){var G=RP.G;if(!G)return false;if(G.chests[o.id]){RP.UI.toast('Este baú já está vazio');return false}
  G.chests[o.id]=1;var L=o.loot||{},msgs=[];
  if(L.coins){G.coins+=L.coins;msgs.push('+'+L.coins+' moedas')}
  if(L.items)L.items.forEach(function(it){RP.Inv.add(it.id,it.n||1);var d=RP.data.itemMap[it.id];msgs.push((d?d.name:it.id)+(it.n>1?' x'+it.n:''))});
  if(L.flags)L.flags.forEach(function(f){G.flags[f]=1;msgs.push(FLAGNAME[f]||'Relíquia');if(f.indexOf('plank')===0){var n=['plank1','plank2','plank3'].filter(function(x){return G.flags[x]}).length;msgs.push('Tábuas de Aurora: '+n+'/3')}RP.Q.event('flag',{id:f})});
  RP.Au.sfx('coin');if(RP.scenes.overworld)RP.Fx.burst(o.x,o.y-18,'#ffe27a',18,220);
  if(L.mem){var mi=RP.Story.giveMemory(undefined,true);if(mi>=0)msgs.push('Memória: '+RP.T.mem[mi][0])}
  if(L.letter){var L2=RP.data.lore.letterById[L.letter];if(L2)msgs.push('Carta: '+RP.T.fill(L2.title));RP.Story.giveLetter(L.letter,true)}
  msgs.forEach(function(m,i){RP.UI.toast(m)},{});
  if(L.letter){var d=RP.Story.letterDialog(L.letter);if(d)RP.SM.push('dialog',d)}
  RP.Store.save();return true}
};
RP.WorldUtil={
 hit:function(x,y,solids){var r={x:x-9,y:y-14,w:18,h:14};for(var i=0;i<solids.length;i++)if(RP.U.hit(r,solids[i]))return true;return false},
 nearest:function(list,x,y,extra){var best=null,bd=1e9;for(var i=0;i<list.length;i++){var o=list[i];var d=Math.hypot(o.x-x,o.y-y);o.d=d;var rr=(o.r||60)+(extra||0);if(d<rr&&d<bd){bd=d;best=o}}return best}
};
})();
