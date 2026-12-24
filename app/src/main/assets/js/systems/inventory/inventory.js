RP.Inv={get:function(id){return RP.data.itemMap[id]},
count:function(id){return RP.G.inv[id]||0},
add:function(id,n){var it=this.get(id);RP.G.inv[id]=it.cat==='consumable'?this.count(id)+(n||1):1},
equip:function(it){RP.G.eq[it.cat]=it.id;RP.Prog.refresh();RP.Au.sfx('ui');RP.Store.auto()},
unequip:function(cat){delete RP.G.eq[cat];RP.Prog.refresh();RP.Store.auto()},
buy:function(it){var G=RP.G;if(G.coins<it.price){RP.UI.toast('Moedas insuficientes');return false}if(it.cat!=='consumable'&&this.count(it.id)){return false}
 G.coins-=it.price;this.add(it.id,1);RP.Au.sfx('buy');RP.Store.auto();return true},
use:function(it,p){if(!it||this.count(it.id)<1||it.cat!=='consumable')return false;var f=it.fx,S=RP.S;
 if(f.hp&&p){p.hp=Math.min(S.maxHp,p.hp+f.hp);RP.Fx.num(p.x,p.y-p.h-10,'+'+f.hp,'#7dff9a')}
 if(f.mp&&p){p.mp=Math.min(S.maxMp,p.mp+f.mp);RP.Fx.num(p.x,p.y-p.h-26,'+'+f.mp,'#7fc4ff')}
 if(f.xp)RP.Prog.addXp(f.xp);
 RP.G.inv[it.id]--;RP.Au.sfx('pot');return true},
useBest:function(p){var S=RP.S,me=this,l=RP.data.items.filter(function(i){return i.cat==='consumable'&&me.count(i.id)>0}),
 heal=l.filter(function(i){return i.fx.hp}).sort(function(a,b){return a.fx.hp-b.fx.hp}),mana=l.filter(function(i){return i.fx.mp&&!i.fx.hp}),pick=null,miss=S.maxHp-p.hp;
 if(miss>S.maxHp*.2&&heal.length)pick=heal.filter(function(i){return i.fx.hp>=miss*.7})[0]||heal[heal.length-1];
 else if(p.mp<S.maxMp*.5&&mana.length)pick=mana[0];
 return pick?this.use(pick,p):false},
potCount:function(){var n=0,me=this;RP.data.items.forEach(function(i){if(i.cat==='consumable'&&i.fx.hp)n+=me.count(i.id)});return n}};
