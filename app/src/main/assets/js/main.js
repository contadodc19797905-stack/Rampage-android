(function(){RP.Store.loadCfg();
var H=['heroes/dante','heroes/laurinha'],FX=['fx/slash-hit','fx/ground-slam'],BG=['bg/vila','bg/floresta','bg/reino','bg/ilhas','bg/abismo','bg/ground-vila','bg/ground-floresta','bg/ground-reino','bg/ground-ilhas','bg/ground-abismo'],
 UI=['ui/logo','ui/portrait-dante','ui/portrait-laurinha','ui/icon-heart','ui/icon-mana','ui/icon-stamina','ui/icon-coin','ui/icon-potion','ui/icon-skull'],
 L=H.concat(FX,BG,UI),N=['title','charselect','intro','map','quiz','shop','menu','pause','victory','defeat','ending','credits','guild','minigame','vila','floresta','reino','ilhas','abismo','tavern','castle','hut','refuge'];
RP.data.enemies.forEach(function(e){L.push('enemies/'+e.id)});
RP.data.bosses.forEach(function(b){L.push('bosses/'+b.id);N.push('chefe-'+b.id)});
for(var i=1;i<=30;i++)N.push('fase-'+(i<10?'0':'')+i);
RP.Spr.load(L);RP.Au.probe(N);RP.SM.go('title');RP.SM.apply();RP.SM.start()})();
