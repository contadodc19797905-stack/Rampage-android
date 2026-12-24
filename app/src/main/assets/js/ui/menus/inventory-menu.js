(function(){var CAT1={weapon:'Arma',armor:'Armadura',acc:'Acessório',consumable:'Consumível',relic:'Relíquia'},SK=['atk','def','hp','mp','crit','spd','xp'],
M=RP.InvMenu={sel:0,sc:{y:0,max:0},
open:function(){this.sel=0;this.sc.y=0},
liveP:function(){var st=RP.SM.st;for(var i=0;i<st.length;i++)if(st[i]===RP.scenes.phase){var p=RP.scenes.phase.W&&RP.scenes.phase.W.pl;return p&&!p.dead?p:null}return null},
list:function(){var out=[];if(!RP.G)return out;RP.data.items.forEach(function(it){if(RP.Inv.count(it.id)>0)out.push(it)});return out},
count:function(it){return RP.Inv.count(it.id)},
equipped:function(it){return !!(RP.G&&RP.G.eq[it.cat]===it.id)},
fxText:function(f){var a=[];if(f.hp)a.push('Recupera '+f.hp+' de Vida');if(f.mp)a.push('Recupera '+f.mp+' de Mana');if(f.xp)a.push('Concede '+f.xp+' de XP');return a},
fixVitals:function(){var p=this.liveP();if(p){p.hp=Math.min(p.hp,RP.S.maxHp);p.mp=Math.min(p.mp,RP.S.maxMp);p.st=Math.min(p.st,RP.S.maxSt)}},
eqSel:function(it){var G=RP.G;if(!G||!it||it.cat==='consumable')return;
 if(G.eq[it.cat]===it.id){RP.Inv.unequip(it.cat);RP.UI.toast('Desequipou: '+it.name)}
 else{RP.Inv.equip(it);RP.UI.toast('Equipou: '+it.name)}
 this.fixVitals()},
useSel:function(it){var G=RP.G,U=RP.UI;if(!G||!it||it.cat!=='consumable')return;var f=it.fx,S=RP.S,p=this.liveP();
 if(f.xp&&!f.hp&&!f.mp){if(RP.Inv.use(it,null)){U.toast('+'+f.xp+' de XP');RP.Store.save()}return}
 if(!p){U.toast('Vida e mana estão cheias');return}
 var nh=f.hp&&p.hp<S.maxHp-.5,nm=f.mp&&p.mp<S.maxMp-.5;
 if(!nh&&!nm){U.toast(f.hp&&!f.mp?'Vida já está cheia':f.mp&&!f.hp?'Mana já está cheia':'Vida e mana já estão cheias');return}
 if(RP.Inv.use(it,p)){U.toast(it.name+' usado');RP.Store.save()}},
draw:function(c,x,y,w,h){var U=RP.UI,G=RP.G,l=this.list();if(this.sel>=l.length)this.sel=Math.max(0,l.length-1);var sel=l[this.sel]||null;
 var lw=Math.max(200,Math.min(296,Math.round(w*.44))),dx=x+lw+10,dw=w-lw-10,rh=46,top=y+32,vh=h-34;
 U.panel(c,x,y,lw,h,.5);
 U.text(c,'Mochila ('+l.length+')',x+10,y+22,14,'#ffd6f0');
 this.sc.max=Math.max(0,l.length*rh-vh);
 U.sc(this.sc,x,top,lw,vh);
 c.save();c.beginPath();c.rect(x,top,lw,vh);c.clip();
 for(var i=0;i<l.length;i++){var it=l[i],ry=y+35+i*rh-this.sc.y;if(ry+rh<top-4||ry>y+h+4)continue;
  var on=i===this.sel,eq=this.equipped(it),col=RP.rar(it.price),r0=Math.max(ry,top+1),r1=Math.min(ry+rh-3,y+h-3);
  c.fillStyle=on?'rgba(185,140,255,.26)':'rgba(255,255,255,.035)';c.fillRect(x+6,ry,lw-12,rh-4);
  if(on){c.strokeStyle='#d9b8ff';c.lineWidth=2;c.strokeRect(x+7,ry+1,lw-14,rh-6)}
  c.fillStyle=col;c.fillRect(x+12,ry+9,4,rh-22);
  U.text(c,it.name,x+23,ry+20,13,col);
  U.text(c,(eq?'EQUIPADO - ':'')+CAT1[it.cat],x+23,ry+35,10,eq?'#9fffa8':'#9a8fb5');
  if(it.cat==='consumable')U.text(c,'x'+this.count(it),x+lw-15,ry+27,13,'#ffe27a','right');
  else if(eq)U.text(c,'E',x+lw-15,ry+27,13,'#9fffa8','right');
  if(r0<r1&&U.tap(x+4,r0,lw-8,r1-r0)){this.sel=i;sel=it;RP.Au.sfx('ui')}
 }
 c.restore();
 if(this.sc.max>0){var th=Math.max(22,vh*vh/(l.length*rh));c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x+lw-5,top,3,vh);c.fillStyle='#b98cff';c.fillRect(x+lw-5,top+(vh-th)*this.sc.y/this.sc.max,3,th)}
 U.panel(c,dx,y,dw,h,.5);
 if(!sel){U.para(c,l.length?'Selecione um item para ver os detalhes.':'Sua mochila está vazia. Visite a Loja do Viajante no mapa para comprar itens.',dx+dw/2,y+h/2-24,dw-36,14,'#b9a9d9',20,'center');return}
 var col2=RP.rar(sel.price),eq2=this.equipped(sel),nam=U.wrap(c,sel.name,dw-24,19);
 for(var j=0;j<nam.length&&j<2;j++)U.text(c,nam[j],dx+dw/2,y+30+j*22,19,col2,'center');
 var ny=y+30+Math.min(2,nam.length)*22;
 U.text(c,CAT1[sel.cat]+(eq2?'  -  EQUIPADO':''),dx+dw/2,ny+2,12,eq2?'#9fffa8':'#b9a9d9','center');
 var yy=ny+24;yy+=U.para(c,sel.desc,dx+14,yy,dw-28,13,'#d9cbe8',18)*18+6;
 c.fillStyle='rgba(185,140,255,.35)';c.fillRect(dx+14,yy,dw-28,1);yy+=22;
 if(sel.cat==='consumable'){U.text(c,'Efeito',dx+14,yy,13,'#ffd27a');yy+=20;
  var fs=this.fxText(sel.fx);for(var k=0;k<fs.length;k++){U.text(c,fs[k],dx+14,yy,13,'#cbb8ff');yy+=18}
  var p=this.liveP();yy+=4;
  if(p)U.text(c,'Vida '+Math.ceil(p.hp)+'/'+RP.S.maxHp+'   Mana '+Math.ceil(p.mp)+'/'+RP.S.maxMp,dx+14,yy,12,'#9a8fb5');
  else U.text(c,'Fora de combate, Vida e Mana ficam cheias.',dx+14,yy,11,'#9a8fb5');
 }else{
  var cur=!eq2&&G&&G.eq[sel.cat]?RP.data.itemMap[G.eq[sel.cat]]:null;
  U.text(c,cur?'Comparar com o equipado':'Bônus deste item',dx+14,yy,13,'#ffd27a');yy+=20;
  var ks=SK.filter(function(k){return (sel.st&&sel.st[k])||(cur&&cur.st&&cur.st[k])});
  if(!ks.length){U.text(c,'Sem bônus.',dx+14,yy,13,'#9a8fb5');yy+=18}
  ks.forEach(function(k){var nv=sel.st[k]||0,ov=cur?(cur.st[k]||0):0,d=nv-ov,txt=cur?RP.stN[k]+': +'+ov+' > +'+nv+' ('+(d>=0?'+':'')+d+')':RP.stN[k]+': +'+nv;
   U.text(c,txt,dx+14,yy,13,cur?(d>0?'#9fffa8':d<0?'#ff8a9a':'#ddd'):'#cbb8ff');yy+=18});
  if(cur){yy+=2;U.text(c,'Substitui: '+cur.name,dx+14,yy,11,'#9a8fb5')}
 }
 var lab=sel.cat==='consumable'?'Usar':eq2?'Desequipar':'Equipar';
 if(U.btn(c,lab,dx+14,y+h-56,dw-28,42)){if(sel.cat==='consumable')this.useSel(sel);else this.eqSel(sel)}
}}})();
