RP.Guild={
 kill:function(region){var G=RP.G;if(!G||!region)return;G.stats.regionKills=G.stats.regionKills||{};G.stats.regionKills[region]=(G.stats.regionKills[region]||0)+1},
 progress:function(b){var G=RP.G;if(!G)return 0;return Math.min(b.target,G.stats.regionKills[b.region]||0)},
 claimed:function(id){return !!(RP.G&&RP.G.guild&&RP.G.guild.claimed[id])},
 claim:function(id){var G=RP.G,b=null;RP.data.bounties.forEach(function(x){if(x.id===id)b=x});if(!b||!G||this.claimed(id)||this.progress(b)<b.target)return false;
  G.guild.claimed[id]=1;var r=b.reward,parts=[];
  if(r.coins){G.coins+=r.coins;parts.push('+'+r.coins+' moedas')}
  if(r.xp)RP.Prog.addXp(r.xp);
  if(r.item){RP.Inv.add(r.item,r.n||1);parts.push(RP.data.itemMap[r.item].name)}
  G.bond+=1;RP.Ach&&RP.Ach.event('bond',{});RP.Au.sfx('quest');RP.UI.toast('Recompensa da Guilda: '+b.name+' ('+parts.join(', ')+')');RP.Store.save();return true},
 ready:function(){var me=this;return RP.data.bounties.filter(function(b){return !me.claimed(b.id)&&me.progress(b)>=b.target}).length}
};
