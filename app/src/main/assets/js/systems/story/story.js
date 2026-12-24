RP.Story={
 regionEnter:function(id){var G=RP.G;if(!G)return false;if(G.seen['reg_'+id])return false;G.seen['reg_'+id]=1;G.region=id;RP.Ach.event('region',{id:id});RP.Store.save();return true},
 regionLines:function(id){
  if(id==='floresta')return[{who:'',text:'As folhas sussurram quando você passa. Não é o vento. É uma risada antiga, guardada nos galhos.'},{who:'',text:'"Ela passou por aqui", dizem as árvores. "Deixou luz. E deixou uma pergunta."'}];
  if(id==='reino')return[{who:'',text:'Um sino toca uma vez, longe. Ninguém vivo deveria estar tocando.'},{who:'',text:'As ruínas se abrem à sua frente como um livro que alguém parou de ler no meio.'}];
  if(id==='ilhas')return[{who:'',text:'O vento chega antes do chão. Você sobe e o mundo fica pequeno lá embaixo.'},{who:'',text:'Se o impossível tem um lugar, é aqui. E alguém construiu pontes para chegar nele.'},{who:'',text:'Dizem que três Tábuas de Aurora, escondidas pelo continente, bastam para refazer a Ponte do Impossível.'}];
  if(id==='abismo')return[{who:'A Depressão',text:'Você demorou.'},{who:'',text:'A voz não vem de um lugar. Vem de todos. O ar fica mais pesado, como se o mundo tivesse esquecido de respirar.'},{who:'A Depressão',text:'Eu conheço cada porta que você fechou. Pode entrar. Guardei todas para você.'},{who:'',text:RP.T.villain},{who:'',text:'Dizem que três Chamas da Memória ainda ardem por aqui. Acesas juntas, elas despertam a Luz Interior, a única coisa que a Depressão teme.'}];
  return null},
 giveMemory:function(idx,silent){var G=RP.G,T=RP.T;if(!G)return -1;
  if(idx===undefined||idx===null||G.mem.indexOf(idx)>=0){idx=-1;for(var i=0;i<T.mem.length;i++)if(G.mem.indexOf(i)<0){idx=i;break}if(idx<0)return -1}
  G.mem.push(idx);if(!silent)RP.UI.toast('Memória: '+T.mem[idx][0]);RP.Q.event('memory',{id:idx});RP.Ach.event('memory',{});RP.Store.save();return idx},
 giveLetter:function(id,silent){var G=RP.G,L=RP.data.lore.letterById[id];if(!G||!L)return false;if(G.letters.indexOf(id)>=0)return false;
  G.letters.push(id);if(G.flags[id]!==1){G.flags[id]=1;RP.Q.event('flag',{id:id})}if(!silent)RP.UI.toast('Carta guardada no Diário: '+RP.T.fill(L.title));RP.Ach.event('letter',{});RP.Store.save();return true},
 letterDialog:function(id){var L=RP.data.lore.letterById[id];if(!L)return null;return{title:RP.T.fill(L.title),bg:'letter',lines:L.paras.map(function(p){return{who:'',text:p}})}},
 readLetter:function(id){var a=this.letterDialog(id);if(a)RP.SM.push('dialog',a)},
 vignetteDialog:function(id,reward){var v=RP.data.lore.vignettes[id];if(!v)return null;var G=RP.G,st=RP.Story;
  return{title:v.title,bg:'memory',lines:v.lines.map(function(l){return{who:l.who,text:l.text,look:l.look}}),onEnd:function(){
   if(G.flags['vig_'+id])return;G.flags['vig_'+id]=1;RP.Q.event('flag',{id:'vig_'+id});if(v.mem!==undefined)st.giveMemory(v.mem,true);
   RP.Prog.addXp(70);RP.Au.sfx('memory');RP.UI.toast('Eco recuperado: '+v.title);RP.Store.save()}}},
 phaseClear:function(k){var G=RP.G,ph=RP.data.phases[k-1],boss=ph&&ph.boss;if(!G)return;
  RP.Ach.event('phase',{k:k});
  if(boss){G.stats.bosses=(G.stats.bosses||0)+1;G.stats.bestiary[boss]=(G.stats.bestiary[boss]||0)+1;RP.Ach.event('boss',{})}
  if(k>=30)RP.Ach.event('clear',{k:k});RP.Store.save()},
 markBeast:function(id){var G=RP.G;if(!G||!id)return;G.stats.bestiary[id]=(G.stats.bestiary[id]||0)+1;if(Object.keys(G.stats.bestiary).length>=12)RP.Ach.event('bestiary',{})},
 whisper:function(){return RP.T.fill(RP.U.pick(RP.data.lore.whispers))},
 endingText:function(){var G=RP.G,L=RP.data.lore.ending,extra=G&&G.quests&&Object.keys(G.quests).filter(function(k){return G.quests[k].done}).length||0;
  var arr=L.text.slice();if(G&&G.mem.length>=14)arr.push('Eles levaram para casa mais do que memórias: levaram a certeza de que ser lembrado é uma forma de não se perder.');return arr}
};
