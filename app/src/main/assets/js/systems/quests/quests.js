(function(){
function keyFor(chk,data){return data.who||data.id||data.k||'x'}
function targetIds(chk){return chk.ids||(chk.id?[chk.id]:null)}
function inStep(st){return st&&!st.done}
var Q=RP.Q={
 state:function(id){return RP.G&&RP.G.quests[id]||null},
 active:function(id){var st=this.state(id);return !!(st&&!st.done)},
 started:function(id){return !!this.state(id)},
 isDone:function(id){var st=this.state(id);return !!(st&&st.done)},
 done:function(id){return this.isDone(id)},
 step:function(id){var st=this.state(id);return st?st.step:0},
 counted:function(id,key){var st=this.state(id);return !!(st&&st.set&&st.set[key])},
 cur:function(id){var q=RP.data.questById[id],st=this.state(id);return q&&st&&!st.done?q.steps[st.step]:null},
 reqOk:function(req){var G=RP.G;if(!req)return true;
  if(req.phase&&!G.done[req.phase])return false;
  if(req.quest&&!this.isDone(req.quest))return false;
  if(req.memMin&&G.mem.length<req.memMin)return false;
  if(req.level&&G.lv<req.level)return false;
  if(req.flag&&!G.flags[req.flag])return false;
  return true},
 available:function(id){var q=RP.data.questById[id];if(!q||!RP.G)return false;return !this.started(id)&&this.reqOk(q.req)},
 satisfied:function(chk){var G=RP.G,ids=targetIds(chk);
  if(!chk)return false;
  if(chk.type==='flag'){if(chk.count&&chk.count>1){var c=0;ids.forEach(function(i){if(G.flags[i])c++});return c>=chk.count}return !!G.flags[chk.id||ids[0]]}
  if(chk.type==='beacon'){var c2=0;ids.forEach(function(i){if(G.flags['beacon_'+i])c2++});return c2>=(chk.count||1)}
  if(chk.type==='memory')return G.mem.length>=(chk.count||1);
  if(chk.type==='secret')return Object.keys(G.secrets||{}).length>=(chk.count||1);
  if(chk.type==='phase')return !!G.done[chk.k];
  if(chk.type==='region')return !!G.seen['reg_'+chk.id];
  return false},
 countNow:function(chk){var G=RP.G,ids=targetIds(chk);
  if(!chk)return 0;
  if(chk.type==='flag'){if(chk.ids){var c=0;ids.forEach(function(i){if(G.flags[i])c++});return c}return G.flags[chk.id]?1:0}
  if(chk.type==='beacon'){var c2=0;ids.forEach(function(i){if(G.flags['beacon_'+i])c2++});return c2}
  if(chk.type==='memory')return G.mem.length;
  if(chk.type==='secret')return Object.keys(G.secrets||{}).length;
  if(chk.type==='talk'){var st=this.state(chk._qid);return st&&st.set?Object.keys(st.set).length:0}
  return 0},
 start:function(id,silent){var q=RP.data.questById[id],G=RP.G;if(!G||!q||this.started(id))return false;
  G.quests[id]={step:0,prog:0,set:{},done:false};
  if(!G.questTrack)G.questTrack=id;
  if(!silent){RP.Au.sfx('quest');RP.UI.toast('Nova missão: '+q.title);G.flags['qstart_'+id]=1}
  this.sync(id);RP.Store.save();return true},
 sync:function(id){var q=RP.data.questById[id],guard=0;if(!q)return;
  while(this.active(id)&&guard++<8){var st=this.state(id),chk=q.steps[st.step]&&q.steps[st.step].check;
   if(chk&&chk.type!=='talk'&&this.satisfied(chk)){this.next(id,true)}else break}},
 next:function(id,silent){var q=RP.data.questById[id],st=this.state(id);if(!st||st.done)return;
  st.step++;st.prog=0;st.set={};
  if(st.step>=q.steps.length){this.complete(id);return true}
  if(!silent)RP.UI.toast('Missão atualizada: '+q.title+' — '+q.steps[st.step].text);
  this.sync(id);return false},
 complete:function(id){var q=RP.data.questById[id],G=RP.G,st=this.state(id);if(!q||!G||!st||st.done)return;
  st.done=true;st.step=q.steps.length;G.questTrack=G.questTrack===id?null:G.questTrack;
  var r=q.reward||{},parts=[];
  if(r.coins){G.coins+=r.coins;parts.push('+'+r.coins+' moedas')}
  if(r.bond){G.bond+=r.bond;parts.push('+'+r.bond+' laço')}
  if(r.item){RP.Inv.add(r.item,r.n||1);var it=RP.data.itemMap[r.item];if(it)parts.push(it.name)}
  if(r.xp)RP.Prog.addXp(r.xp);
  if(r.bond)RP.Ach&&RP.Ach.event('bond',{});
  if(q.onComplete)q.onComplete(G);
  RP.Au.sfx('quest');RP.UI.toast('Missão concluída: '+q.title+(parts.length?' ('+parts.join(', ')+')':''));
  RP.Fx.burst(0,0,'#ffe27a',0,0);
  RP.Ach&&RP.Ach.event('quest',{id:id});RP.Store.save()},
 countSecrets:function(){return RP.G?Object.keys(RP.G.secrets||{}).length:0},
 event:function(type,data){var G=RP.G;if(!G)return;data=data||{};
  for(var id in G.quests){if(!this.active(id))continue;var q=RP.data.questById[id],st=G.quests[id],step=q.steps[st.step];if(!step)continue;
   var chk=step.check;if(!chk||chk.type!==type)continue;
   var ok=false,progress=false,key=keyFor(chk,data);
   if(type==='talk'){ok=(typeof chk.who==='string')?data.who===chk.who:chk.who.indexOf(data.who)>=0}
   else if(type==='flag'){var ids=targetIds(chk);ok=chk.ids?ids.indexOf(data.id)>=0:data.id===(chk.id||ids[0])}
   else if(type==='beacon'){ok=targetIds(chk).indexOf(data.id)>=0}
   else if(type==='secret'){ok=true}
   else if(type==='memory'){ok=true}
   else if(type==='phase'){ok=data.k===chk.k}
   else if(type==='region'){ok=data.id===chk.id}
   if(!ok)continue;
   var need=chk.count||1;
   if(need>1||type==='secret'){
    st.set=st.set||{};
    if(type==='memory'){if(G.mem.length<need){progress=true;if(st.prog!==G.mem.length){st.prog=G.mem.length;RP.UI.toast('Missão '+q.title+': '+G.mem.length+'/'+need+' memórias')}}}
    else if(type==='secret'){if(!st.set[data.id]){st.set[data.id]=1;st.prog=Object.keys(st.set).length;if(st.prog<need){progress=true;RP.UI.toast('Missão '+q.title+': '+st.prog+'/'+need+' passagens secretas')}}}
    else if(!st.set[key]){st.set[key]=1;st.prog=Object.keys(st.set).length;if(st.prog<need){progress=true;RP.UI.toast('Missão '+q.title+': '+st.prog+'/'+need)}}
    if(progress){RP.Store.save();continue}
    if(type==='secret'&&st.prog<need)continue;
    if(type==='memory'&&G.mem.length<need)continue;
    if(type==='talk'&&Object.keys(st.set).length<need)continue
   }
   this.next(id);
  }},
 setFlag:function(name,val){var G=RP.G;if(!G)return;if(G.flags[name]&&val!==0)return;G.flags[name]=val===undefined?1:val;RP.Store.save();this.event('flag',{id:name})},
 track:function(id){var G=RP.G;if(!G)return;G.questTrack=id;RP.UI.toast('Missão em destaque: '+RP.data.questById[id].title);RP.Store.save()},
 tracked:function(){var G=RP.G;if(!G)return null;if(G.questTrack&&this.active(G.questTrack))return G.questTrack;
  for(var id in G.quests)if(this.active(id))return id;return null},
 hint:function(id){var q=RP.data.questById[id],st=this.state(id);if(!q||!st||st.done)return '';var s=q.steps[st.step],chk=s&&s.check;
  if(chk&&(chk.count||0)>1){var n=chk.type==='memory'?RP.G.mem.length:chk.type==='secret'?Object.keys(RP.G.secrets||{}).length:(st.set?Object.keys(st.set).length:0);return s.text+' ('+Math.min(n,chk.count)+'/'+chk.count+')'}
  return s?s.text:''},
 all:function(){var out=[],me=this;RP.data.quests.forEach(function(q){
   if(me.started(q.id))out.push({q:q,st:me.state(q.id)});
   else if(me.available(q.id))out.push({q:q,st:null,avail:true});
  });return out}
};
})();
