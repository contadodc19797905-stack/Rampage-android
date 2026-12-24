RP.Prog={gr:{res:.35,sta:.5,str:.6,agi:.4,int:.5,hp:0},
need:function(l){return Math.floor(28*Math.pow(l,1.6))},
attr:function(k){var G=RP.G;return RP.data.heroes[G.hero].base[k]+this.gr[k]*(G.lv-1)+G.pts[k]},
next:function(){var k=1;while(RP.G.done[k]&&k<30)k++;return k},
refresh:function(){var G=RP.G,b={atk:0,def:0,hp:0,mp:0,crit:0,spd:0,xp:0},me=this,lv=G.lv;
 function A(k){return me.attr(k)}
 for(var s in G.eq){var it=RP.data.itemMap[G.eq[s]];if(it)for(var k in it.st)b[k]+=it.st[k]}
 RP.S={b:b,maxHp:Math.round(RP.data.heroes[G.hero].base.hp+lv*8+G.pts.hp*10+b.hp),maxMp:Math.round(30+A('int')*3+lv*2+b.mp),maxSt:Math.round(A('sta')),dmg:A('str')*2+lv*1.5+b.atk,def:A('res')*2+lv+b.def,crit:5+A('agi')*.3+b.crit,spd:Math.min(330,(160+A('agi')*2.5)*(1+b.spd/100)),cd:Math.max(.18,.5-A('agi')*.008),spm:2.2+A('int')*.04,spCost:20,dCost:Math.round(25*(1-Math.min(.5,A('sta')/400))),rgS:25+A('sta')*.2,rgM:2+A('int')*.1,xpm:1+b.xp/100}},
addXp:function(n){var G=RP.G,up=0;n=Math.round(n*RP.S.xpm);G.xp+=n;
 while(G.lv<RP.MAXLV&&G.xp>=this.need(G.lv)){G.xp-=this.need(G.lv);G.lv++;G.ap+=3;up++}
 if(G.lv>=RP.MAXLV)G.xp=0;
 if(up){this.refresh();RP.Au.sfx('level');RP.UI.toast('Nível '+G.lv+'! +'+(3*up)+' pontos de atributo');RP.Store.save();RP.Ach&&RP.Ach.event('level',{});var ph=RP.scenes.phase;if(ph.W&&RP.SM.top()===ph){ph.W.pl.hp=RP.S.maxHp;ph.W.pl.mp=RP.S.maxMp}}
 return n}};
