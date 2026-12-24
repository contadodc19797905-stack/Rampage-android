RP.Store={cfg:{mus:.6,sfx:.8,vib:true},
loadCfg:function(){try{var c=JSON.parse(localStorage.getItem('rampage.cfg'));if(c)Object.assign(this.cfg,c)}catch(e){}},
saveCfg:function(){try{localStorage.setItem('rampage.cfg',JSON.stringify(this.cfg))}catch(e){}},
has:function(){try{return !!localStorage.getItem('rampage.save')}catch(e){return false}},
migrate:function(g){
 if(!g)return null;
 g.v=2;
 g.lv=g.lv||1;g.xp=g.xp||0;g.ap=g.ap||0;g.coins=g.coins||0;g.bond=g.bond||0;
 g.pts=Object.assign({hp:0,res:0,sta:0,str:0,agi:0,int:0},g.pts||{});
 g.inv=g.inv||{};g.eq=g.eq||{};g.done=g.done||{};g.chests=g.chests||{};g.mem=g.mem||[];g.quiz=g.quiz||{};g.seen=g.seen||{};
 g.verses=g.verses||{};g.quests=g.quests||{};g.letters=g.letters||[];g.flags=g.flags||{};g.ach=g.ach||{};g.secrets=g.secrets||{};
 g.stats=Object.assign({kills:0,deaths:0,steps:0,secrets:0,regionKills:{},bestiary:{}},g.stats||{});
 g.stats.regionKills=g.stats.regionKills||{};g.stats.bestiary=g.stats.bestiary||{};
 g.px=typeof g.px==='number'?g.px:620;g.py=typeof g.py==='number'?g.py:2050;
 g.region=g.region||'vila';g.questTrack=g.questTrack||null;g.guild=g.guild||{claimed:{}};
 return g},
newGame:function(h){
 RP.G=this.migrate({v:2,hero:h,lv:1,xp:0,ap:0,pts:{hp:0,res:0,sta:0,str:0,agi:0,int:0},coins:120,inv:{espada_treino:1,pocao_pequena:3},eq:{weapon:'espada_treino'},done:{},chests:{},mem:[],bond:0,quiz:{},seen:{},px:620,py:2050,kills:0,region:'vila',quests:{},letters:[],flags:{},ach:{},secrets:{},stats:{kills:0,deaths:0,steps:0,secrets:0,regionKills:{},bestiary:{}},guild:{claimed:{}}});
 RP.Prog.refresh()},
save:function(){if(!RP.G)return false;try{localStorage.setItem('rampage.save',JSON.stringify(RP.G));return true}catch(e){return false}},
load:function(){try{var g=JSON.parse(localStorage.getItem('rampage.save'));if(!g||!g.hero)return false;RP.G=this.migrate(g);RP.Prog.refresh();return true}catch(e){return false}},
auto:function(){this.save();RP.UI.toast('Jogo salvo')},
quiet:function(){this.save()},
reset:function(){try{localStorage.removeItem('rampage.save')}catch(e){}}};
