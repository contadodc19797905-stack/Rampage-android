window.RP={W:960,H:540,GY:440,data:{},scenes:{},err:'',portrait:false,MAXLV:200,
attrs:['hp','res','sta','str','agi','int'],
attrName:{hp:'Vida',res:'Resistência',sta:'Stamina',str:'Força',agi:'Agilidade',int:'Inteligência'},
stN:{atk:'Ataque',def:'Defesa',hp:'Vida',mp:'Mana',crit:'Crítico %',spd:'Velocidade %',xp:'XP %'},
CATS:['weapon','armor','acc','consumable','relic'],
CATN:{weapon:'Armas',armor:'Armaduras',acc:'Acessórios',consumable:'Consumíveis',relic:'Relíquias'}};
window.addEventListener('error',function(e){RP.err=(e.message||'erro')+' '+String(e.filename||'').split('/').pop()+':'+e.lineno});
