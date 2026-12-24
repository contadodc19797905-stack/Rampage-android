(function(){var CAT1={weapon:'Arma',armor:'Armadura',acc:'Acessório',consumable:'Consumível',relic:'Relíquia'},SK=['atk','def','hp','mp','crit','spd','xp'],
CATL=['Todos'].concat(RP.CATS.map(function(k){return RP.CATN[k]})),FX={hp:'Vida',mp:'Mana',xp:'XP'};
function tb(c,s,x,y,w,h,on){var U=RP.UI;c.fillStyle=on?'#5a3a9a':'#241b3d';c.fillRect(x,y,w,h);c.strokeStyle=on?'#ffd27a':'#5a4a80';c.lineWidth=2;c.strokeRect(x+1,y+1,w-2,h-2);U.text(c,s,x+w/2,y+h/2+6,16,on?'#fff':'#b9a9d9','center');if(U.tap(x,y,w,h)){RP.Au.sfx('ui');return true}return false}
RP.scenes.shop={music:'shop',tab:'buy',cat:0,sel:0,sc:{y:0,max:0},t:0,
enter:function(a){RP.In.mode='none';this.tab=(a&&a.tab)||'buy';this.cat=0;this.sel=0;this.sc.y=0;this.t=0},
resume:function(){RP.In.mode='none'},
setTab:function(t){this.tab=t;this.sel=0;this.sc.y=0},
sellPrice:function(it){return it.price>0?Math.max(1,Math.floor(it.price/2)):0},
list:function(){var G=RP.G,me=this,out=[];if(!G)return out;
 RP.data.items.forEach(function(it){if(me.cat&&it.cat!==RP.CATS[me.cat-1])return;if(me.tab==='sell'&&(G.inv[it.id]||0)<1)return;out.push(it)});
 return out},
sell:function(it){var G=RP.G,v=this.sellPrice(it);if(!G||v<=0||(G.inv[it.id]||0)<1)return;
 if(G.eq[it.cat]===it.id){RP.UI.toast('Desequipe o item antes de vender');return}
 G.inv[it.id]--;if(G.inv[it.id]<=0)delete G.inv[it.id];G.coins+=v;RP.Au.sfx('coin');RP.Store.save();RP.UI.toast('Vendeu '+it.name+' por '+v+' moedas')},
update:function(dt){this.t+=dt},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,G=RP.G,me=this;
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#120a26');g.addColorStop(1,'#2a1748');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(var i=0;i<40;i++){c.fillStyle='rgba(255,230,160,'+(.05+.08*Math.abs(Math.sin(me.t*.8+i)))+')';c.fillRect((i*151+me.t*9)%W,(i*67)%H,2,2)}
 U.text(c,'Loja do Viajante',28,46,26,'#ffd6f0');
 U.text(c,'Armas, armaduras e lembranças para a estrada.',30,66,12,'#9a8fb5');
 U.text(c,'Moedas: '+(G?G.coins:0),W-28,46,20,'#ffe27a','right');
 if(tb(c,'Comprar',24,80,130,36,me.tab==='buy'))me.setTab('buy');
 if(tb(c,'Vender',162,80,130,36,me.tab==='sell'))me.setTab('sell');
 if(tb(c,'Filtro: '+CATL[me.cat],310,80,220,36,false)){me.cat=(me.cat+1)%CATL.length;me.sel=0;me.sc.y=0}
 var mx=24,my=128,mw=Math.min(400,Math.round((W-72)*.44)),mh=344,dx=mx+mw+16,dw=W-dx-24;
 var list=me.list();if(me.sel>=list.length)me.sel=Math.max(0,list.length-1);var sel=list[me.sel]||null,rh=46,vh=mh-40;
 me.sc.max=Math.max(0,list.length*rh-vh);
 U.panel(c,mx,my,mw,mh,.6);
 U.text(c,me.tab==='buy'?'À venda ('+list.length+')':'Sua mochila ('+list.length+')',mx+12,my+24,14,'#ffd6f0');
 U.sc(me.sc,mx,my+32,mw,mh-36);
 c.save();c.beginPath();c.rect(mx,my+32,mw,mh-36);c.clip();
 for(var j=0;j<list.length;j++){var it=list[j],ry=my+36+j*rh-me.sc.y;if(ry+rh<my+32||ry>my+mh)continue;
  var on=j===me.sel,eq=!!(G&&G.eq[it.cat]===it.id),col=RP.rar(it.price),cnt=G?(G.inv[it.id]||0):0;
  var r0=Math.max(ry,my+34),r1=Math.min(ry+rh-4,my+mh-2);
  c.fillStyle=on?'rgba(185,140,255,.28)':'rgba(255,255,255,.04)';c.fillRect(mx+6,ry,mw-12,rh-4);
  if(on){c.strokeStyle='#ffd27a';c.lineWidth=2;c.strokeRect(mx+7,ry+1,mw-14,rh-6)}
  c.fillStyle=col;c.fillRect(mx+12,ry+9,4,rh-22);
  U.text(c,it.name,mx+23,ry+20,14,col);
  U.text(c,CAT1[it.cat]+(it.cat!=='consumable'&&cnt>0?(eq?' - equipado':' - na mochila'):''),mx+23,ry+36,10,eq?'#9fffa8':'#9a8fb5');
  if(me.tab==='buy'){U.text(c,it.price>0?it.price+' moedas':'item inicial',mx+mw-15,ry+20,13,'#ffe27a','right');if(it.cat==='consumable'&&cnt>0)U.text(c,'você tem x'+cnt,mx+mw-15,ry+36,10,'#9a8fb5','right')}
  else{U.text(c,'+'+me.sellPrice(it)+' moedas',mx+mw-15,ry+20,13,'#ffe27a','right');U.text(c,'x'+cnt,mx+mw-15,ry+36,10,eq?'#9fffa8':'#9a8fb5','right')}
  if(r0<r1&&U.tap(mx+4,r0,mw-8,r1-r0)){me.sel=j;sel=it;RP.Au.sfx('ui')}
 }
 c.restore();
 if(me.sc.max>0){var th=Math.max(22,vh*vh/(list.length*rh));c.fillStyle='rgba(255,255,255,.1)';c.fillRect(mx+mw-5,my+34,3,vh);c.fillStyle='#b98cff';c.fillRect(mx+mw-5,my+34+(vh-th)*me.sc.y/me.sc.max,3,th)}
 if(!list.length)U.para(c,me.tab==='buy'?'Nada à venda com esse filtro.':'Você ainda não tem itens para vender. Compre algo na aba Comprar primeiro.',mx+mw/2,my+mh/2,mw-40,14,'#b9a9d9',20,'center');
 U.panel(c,dx,my,dw,mh,.6);
 if(!sel)U.para(c,'Escolha um item na lista para ver os detalhes, os bônus e o preço.',dx+dw/2,my+mh/2-20,dw-48,14,'#b9a9d9',20,'center');
 else{var nm=U.wrap(c,sel.name,dw-28,20),col2=RP.rar(sel.price),cnt2=G?(G.inv[sel.id]||0):0,eq2=!!(G&&G.eq[sel.cat]===sel.id);
  for(var n=0;n<nm.length&&n<2;n++)U.text(c,nm[n],dx+dw/2,my+34+n*22,20,col2,'center');
  var ny=my+34+Math.min(2,nm.length)*22;
  U.text(c,CAT1[sel.cat]+'   -   na mochila: x'+cnt2+(eq2?' (equipado)':''),dx+dw/2,ny,12,'#b9a9d9','center');
  var yy=ny+24;yy+=U.para(c,sel.desc,dx+16,yy,dw-32,14,'#d9cbe8',19)*19+8;
  c.fillStyle='rgba(185,140,255,.35)';c.fillRect(dx+16,yy,dw-32,1);yy+=22;
  if(sel.cat==='consumable'){U.text(c,'Efeito',dx+16,yy,13,'#ffd27a');yy+=20;
   ['hp','mp','xp'].forEach(function(k){if(sel.fx[k]){U.text(c,FX[k]+' +'+sel.fx[k],dx+16,yy,14,'#cbb8ff');yy+=20}});
  }else{U.text(c,'Bônus',dx+16,yy,13,'#ffd27a');yy+=20;
   SK.forEach(function(k){if(sel.st[k]){U.text(c,RP.stN[k]+' +'+sel.st[k],dx+16,yy,14,'#cbb8ff');yy+=20}});
  }
  if(G&&me.tab==='buy'&&sel.cat!=='consumable'&&G.eq[sel.cat]&&G.eq[sel.cat]!==sel.id){var cur=RP.data.itemMap[G.eq[sel.cat]];if(cur)U.text(c,'Substitui o equipado: '+cur.name,dx+16,yy+2,11,'#9a8fb5')}
  if(me.tab==='buy'){
   var dis=!G||sel.price<=0||(sel.cat!=='consumable'&&cnt2>0),lab=!G?'Indisponível':sel.price<=0?'Item inicial':(sel.cat!=='consumable'&&cnt2>0)?'Já possui':'Comprar por '+sel.price+' moedas';
   if(U.btn(c,lab,dx+16,my+mh-58,dw-32,44,!dis)){if(RP.Inv.buy(sel))RP.UI.toast('Comprou: '+sel.name+' por '+sel.price+' moedas')}
  }else{
   var sp=me.sellPrice(sel),dis2=!G||eq2||sp<=0||cnt2<1,lab2=eq2?'Equipado':sp<=0?'Sem valor de venda':'Vender por '+sp+' moedas';
   if(U.btn(c,lab2,dx+16,my+mh-58,dw-32,44,!dis2))me.sell(sel);
  }
 }
 if(U.btn(c,'Sair da loja',24,H-56,180,42))RP.SM.pop();
 U.text(c,'Toque num item para escolher. Arraste a lista para rolar.',W-28,H-30,12,'#9a8fb5','right');
}}})();
