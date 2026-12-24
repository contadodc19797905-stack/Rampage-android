(function(){
var doneCount=function(){return Object.keys(RP.G.quests).filter(function(k){return RP.G.quests[k].done}).length};
var checks={
 phase:function(d,G){if(d.k>=1)return 'primeiro';return null},
 memory:function(d,G){return G.mem.length>=5?'memoria':null},
 letter:function(d,G){return G.letters.length>=3?'cartas':null},
 region:function(d,G){var n=0;['vila','floresta','reino','ilhas','abismo'].forEach(function(r){if(G.seen['reg_'+r])n++});return n>=5?'explorador':null},
 secret:function(d,G){return Object.keys(G.secrets||{}).length>=3?'curioso':null},
 quest:function(d,G){return doneCount()>=3?'amigo':null},
 boss:function(d,G){return (G.stats.bosses||0)>=4?'guardiao':null},
 beacon:function(d,G){return (G.flags.beacon_abismo1&&G.flags.beacon_abismo2&&G.flags.beacon_abismo3)?'luz':null},
 bond:function(d,G){return G.bond>=20?'laco':null},
 level:function(d,G){return G.lv>=20?'nivel':null},
 bestiary:function(d,G){return Object.keys(G.stats.bestiary||{}).length>=12?'bestiario':null},
 clear:function(d,G){return d.k>=30?'vencedor':null}
};
RP.Ach={
 def:function(id){for(var i=0;i<RP.data.achievements.length;i++)if(RP.data.achievements[i].id===id)return RP.data.achievements[i];return null},
 has:function(id){return !!(RP.G&&RP.G.ach&&RP.G.ach[id])},
 unlock:function(id){var G=RP.G,a=this.def(id);if(!G||!a||G.ach[id])return false;G.ach[id]=Date.now();
  RP.Au.sfx('ach');if(RP.UI&&RP.UI.toast)RP.UI.toast('Conquista: '+a.name,'ach');RP.Store.save();return true},
 event:function(type,data){var G=RP.G;if(!G)return;data=data||{};var fn=checks[type];if(!fn)return;var id=fn(data,G);if(id)this.unlock(id)},
 all:function(){var me=this;return RP.data.achievements.map(function(a){return{a:a,has:me.has(a.id)}})},
 count:function(){return RP.G?Object.keys(RP.G.ach||{}).length:0}
};
})();
