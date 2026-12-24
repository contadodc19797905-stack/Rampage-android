(function(){
var D=RP.data.world={
 W:3600,H:2600,spawn:{x:620,y:2050},
 regions:[
  {id:'vila',name:'Vila dos Recomeços',center:[650,1980],music:'vila',amb:'village',trees:95,hue:95},
  {id:'floresta',name:'Floresta das Lembranças',center:[720,760],music:'floresta',amb:'forest',trees:170,hue:162},
  {id:'reino',name:'Reino Esquecido',center:[1980,1480],music:'reino',amb:'ruins',trees:55,hue:258},
  {id:'ilhas',name:'Ilhas do Impossível',center:[2900,520],music:'ilhas',amb:'wind',trees:65,hue:192},
  {id:'abismo',name:'Abismo da Depressão',center:[3100,2200],music:'abismo',amb:'abyss',trees:50,hue:288}
 ],
 regionOfPhase:function(k){return k<=6?'vila':k<=12?'floresta':k<=18?'reino':k<=24?'ilhas':'abismo'},
 regionAt:function(x,y){
  if(x<1250&&y>=1450)return 'vila';
  if(x<1550&&y<1450)return 'floresta';
  if(y<950&&x>=1550)return 'ilhas';
  if(x>=2600&&y>=1850)return 'abismo';
  return 'reino'
 },
 region:function(id){for(var i=0;i<this.regions.length;i++)if(this.regions[i].id===id)return this.regions[i];return this.regions[0]}
};
var buildings=[
 {id:'tavern',region:'vila',x:350,y:1860,w:180,h:108,type:'house',roof:'#8a3b3b',wall:'#d9c29a',doorName:'Taverna O Último Pão',interior:'tavern'},
 {id:'guild',region:'vila',x:780,y:1765,w:180,h:100,type:'guild',roof:'#3d4f8a',wall:'#c8c2b0',doorName:'Guilda dos Recomeços',interior:'guild'},
 {id:'tower',region:'vila',x:660,y:1705,w:100,h:112,type:'tower',roof:'#4a3a6a',wall:'#cdbfa8'},
 {id:'house1',region:'vila',x:170,y:1875,w:150,h:98,type:'house',roof:'#6a4a3a',wall:'#d6c6a2'},
 {id:'house2',region:'vila',x:900,y:2085,w:160,h:98,type:'house',roof:'#7a4a2a',wall:'#cbb995'},
 {id:'house3',region:'vila',x:300,y:2118,w:140,h:92,type:'house',roof:'#5a3d5a',wall:'#d2c3a4'},
 {id:'forge',region:'vila',x:470,y:1698,w:130,h:82,type:'forge',roof:'#4a4040',wall:'#8a8078'},
 {id:'hut',region:'floresta',x:230,y:1278,w:140,h:92,type:'hut',roof:'#2f5d4a',wall:'#8a7355',doorName:'Cabana da Erva',interior:'hut'},
 {id:'castle',region:'reino',x:2320,y:1040,w:300,h:200,type:'castle',roof:'#3a3550',wall:'#77728a',doorName:'Salão doCastelo',interior:'castle'},
 {id:'cathedral',region:'reino',x:2040,y:1395,w:180,h:122,type:'ruin',roof:'#3a3550',wall:'#6e6a80'},
 {id:'ruin1',region:'reino',x:1620,y:1495,w:150,h:96,type:'ruinHouse',roof:'#3a3550',wall:'#5f5b70'},
 {id:'ruin2',region:'reino',x:1840,y:1615,w:140,h:92,type:'ruinHouse',roof:'#3a3550',wall:'#5f5b70'},
 {id:'observatory',region:'ilhas',x:2860,y:315,w:150,h:108,type:'tower',roof:'#2f5f7a',wall:'#c8d6dc'},
 {id:'refuge',region:'abismo',x:2680,y:2155,w:122,h:92,type:'cave',roof:'#1a1024',wall:'#3a2a44',doorName:'Refúgio de Voz',interior:'refuge'}
];
D.buildings=buildings;
D.doors=buildings.filter(function(b){return b.interior}).map(function(b){return{id:'door_'+b.id,t:'door',x:b.x+b.w/2,y:b.y+b.h+8,w:b.w,h:b.h,interior:b.interior,name:b.doorName,region:b.region}});
// portais (Pedras de Eco) - 6 por região, 30 no total
var PP={
 vila:[[900,2020],[1010,1885],[900,1725],[640,1640],[380,1800],[570,2220]],
 floresta:[[880,1350],[640,1300],[420,1250],[620,800],[980,620],[300,520]],
 reino:[[1420,1560],[1680,1450],[1900,1340],[2140,1600],[2380,1300],[2000,1860]],
 ilhas:[[2500,820],[2720,680],[3050,560],[3180,400],[3310,640],[2900,210]],
 abismo:[[2760,2040],[2920,2160],[3120,2020],[3300,2200],[3060,2380],[3410,2420]]
};
D.portals=[];
for(var k=1;k<=30;k++){var rg=D.regionOfPhase(k),pp=PP[rg][(k-1)%6],ph=RP.data.phases[k-1];D.portals.push({t:'portal',k:k,x:pp[0],y:pp[1],region:rg,name:ph.name,r:58,final:k===30})}
// água e pontes
D.water=[{x:1120,y:80,w:75,h:2020,type:'river'},{x:250,y:950,w:260,h:200,type:'lake'},{x:230,y:2260,w:220,h:140,type:'pond'}];
D.bridges=[{x:1105,y:600,w:105,h:90,type:'wood'},{x:1105,y:1780,w:105,h:90,type:'stone'},{x:3350,y:810,w:70,h:40,type:'aurora',id:'ponte_ilhas'}];
// estradas (poeira, pedra, raiz)
D.roads=[
 {w:32,c:'#b09664',pts:[[300,2250],[620,2050],[840,1900],[990,1830],[1155,1825],[1400,1750],[1650,1600],[1900,1400],[2150,1300],[2470,1300]]},
 {w:24,c:'#b09664',pts:[[620,2050],[600,2005],[445,1990]]},
 {w:24,c:'#b09664',pts:[[620,2050],[770,1960],[870,1895]]},
 {w:22,c:'#b09664',pts:[[620,2050],[560,1950],[535,1860]]},
 {w:26,c:'#7f8a5a',pts:[[620,1900],[560,1700],[640,1520],[860,1420],[760,1250],[620,1100],[680,920],[760,840],[820,700],[1000,620],[1155,645],[1400,620],[1800,520],[2200,520],[2500,820]]},
 {w:24,c:'#7a725a',pts:[[2500,820],[2800,760],[3050,560],[3180,500],[3310,640]]},
 {w:24,c:'#7a725a',pts:[[1900,1400],[2300,1100],[2500,900],[2500,820]]},
 {w:22,c:'#6b5a3e',pts:[[620,1300],[450,1330],[300,1380]]},
 {w:22,c:'#6b5a3e',pts:[[620,1110],[520,1180],[420,1200]]},
 {w:24,c:'#6a6675',pts:[[1900,1400],[1950,1520],[2000,1680],[2000,1860]]},
 {w:24,c:'#6a6675',pts:[[1900,1400],[2050,1470],[2140,1580]]},
 {w:30,c:'#4a3244',pts:[[2470,1300],[2550,1600],[2660,1900],[2760,2040],[2920,2160],[3120,2020],[3200,2200],[3300,2200],[3410,2420]]},
 {w:22,c:'#4a3244',pts:[[2740,2020],[2740,2150]]}
];
D.plazas=[{x:660,y:2095,r:100,region:'vila'},{x:1900,y:1340,r:92,region:'reino'},{x:620,y:2050,r:70,region:'vila'}];
// sólidos fixos
D.solids=[{x:-80,y:-80,w:D.W+160,h:130},{x:-80,y:D.H-40,w:D.W+160,h:130},{x:-80,y:0,w:122,h:D.H},{x:D.W-40,y:0,w:130,h:D.H}];
buildings.forEach(function(b){D.solids.push({x:b.x,y:b.y,w:b.w,h:b.h,b:'b'})});
// rio em três trechos por causa das duas pontes
D.solids.push({x:1120,y:80,w:75,h:520,water:1},{x:1120,y:690,w:75,h:1090,water:1},{x:1120,y:1870,w:75,h:230,water:1});
D.solids.push({x:250,y:950,w:260,h:200,water:1},{x:230,y:2260,w:220,h:140,water:1});
// abismo/chasm das ilhas (bloqueia a ilhota até a ponte ser consertada) e muralha leste
D.solids.push({x:3350,y:40,w:70,h:910,id:'chasm_ilhas'},{x:3350,y:950,w:250,h:900,cliff:1});
D.cliffEast={x:3350,y:950,w:250,h:900};
// baús
D.chests=[
 {id:'c_vila1',x:470,y:2335,region:'vila',loot:{coins:160}},
 {id:'c_vila2',x:980,y:2270,region:'vila',loot:{coins:120,items:[{id:'pocao_pequena',n:2}]}},
 {id:'c_floresta1',x:880,y:1100,region:'floresta',loot:{coins:180,mem:true}},
 {id:'c_floresta2',x:630,y:560,region:'floresta',loot:{coins:140,items:[{id:'pocao_media',n:1}]}},
 {id:'c_secret_floresta',x:270,y:700,region:'floresta',hidden:'sec_floresta',loot:{coins:90,flags:['plank1'],letter:'carta1'}},
 {id:'c_reino1',x:1530,y:1320,region:'reino',loot:{coins:420,mem:true}},
 {id:'c_reino2',x:2220,y:1170,region:'reino',loot:{coins:180,items:[{id:'pocao_media',n:1}]}},
 {id:'c_secret_reino',x:2500,y:1740,region:'reino',hidden:'sec_reino',loot:{coins:160,flags:['plank2'],letter:'carta2'}},
 {id:'c_ilha1',x:2620,y:560,region:'ilhas',loot:{coins:360,mem:true}},
 {id:'c_ilha2',x:3220,y:740,region:'ilhas',loot:{coins:220,flags:['plank3'],items:[{id:'pocao_grande',n:1}]}},
 {id:'c_secret_ilha',x:3485,y:720,region:'ilhas',loot:{coins:500,items:[{id:'yoyo_de_cristal',n:1}],letter:'carta3'}},
 {id:'c_abismo1',x:2880,y:2350,region:'abismo',loot:{coins:300,mem:true,items:[{id:'pocao_grande',n:1}]}},
 {id:'c_secret_abismo',x:3465,y:2145,region:'abismo',hidden:'sec_abismo',loot:{coins:340,letter:'carta4'}}
];
// passagens secretas (3)
D.secrets=[
 {id:'sec_floresta',x:270,y:745,region:'floresta',kind:'vines',name:'Vinhas Antigas',text:'Por baixo das vinhas, uma fresta de terra batida. Alguém passou por aqui e fechou o caminho atrás de si.'},
 {id:'sec_reino',x:2450,y:1740,region:'reino',kind:'crack',name:'Parede Rachada',text:'Uma pedra solta cede ao toque. Atrás da parede, um nicho esquecido guarda o que o Reino não quis perder.'},
 {id:'sec_abismo',x:3520,y:2240,region:'abismo',kind:'fold',name:'Sombra Diferente',text:'A escuridão aqui tem uma dobra. Você a empurra, e ela se abre como uma cortina.'}
];
// faróis/santuários e chamas
D.beacons=[
 {id:'floria',x:420,y:1200,region:'floresta',kind:'forest',name:'Santuário das Raízes'},
 {id:'florib',x:980,y:1050,region:'floresta',kind:'forest',name:'Santuário das Folhas'},
 {id:'floric',x:190,y:580,region:'floresta',kind:'forest',name:'Santuário do Orvalho'},
 {id:'abismo1',x:2860,y:1950,region:'abismo',kind:'abyss',name:'Chama da Memória'},
 {id:'abismo2',x:3090,y:2260,region:'abismo',kind:'abyss',name:'Chama da Memória'},
 {id:'abismo3',x:3340,y:2040,region:'abismo',kind:'abyss',name:'Chama da Memória'}
];
D.altars=[
 {id:'ioio',x:700,y:880,region:'floresta',name:'Altar do Ioiô'},
 {id:'despedida',x:1700,y:1280,region:'reino',name:'Altar da Estação'},
 {id:'ultima',x:3220,y:2470,region:'abismo',name:'Altar da Última Mensagem'}
];
// objetos examináveis
D.marks=[
 {kind:'sign',x:560,y:2000,region:'vila',name:'Placa da Praça',text:'"Vila dos Recomeços. Deixe aqui o que pesa. Leve só o que faz bem."'},
 {kind:'arcade',x:800,y:2150,region:'vila',name:'Fliperama Estelar',text:''},
 {kind:'well',x:810,y:1965,region:'vila',name:'Poço Antigo',text:'No fundo do poço, moedas brilham como estrelas afogadas. Dizem que cada uma é um pedido de volta.'},
 {kind:'statue',x:700,y:2190,region:'vila',name:'Estátua dos Dois Viajantes',text:'Duas figuras de pedra, uma de costas para a outra, mas com as mãos presas pelo mesmo fio. O tempo gastou os rostos, não o gesto.'},
 {kind:'sign',x:930,y:1405,region:'floresta',name:'Placa da Floresta',text:'"Floresta das Lembranças. Não grite. Ela responde."'},
 {kind:'spring',x:350,y:1230,region:'floresta',name:'Fonte das Lembranças',text:'Você vê seu reflexo. Depois vê outro rosto sorrindo ao lado do seu. Quando pisca, está sozinho de novo.'},
 {kind:'stone',x:560,y:640,region:'floresta',name:'Pedra Coberta de Musgo',text:'"O que você enterra sem nomear não morre. Cresce."'},
 {kind:'sign',x:1480,y:1650,region:'reino',name:'Marco do Reino',text:'"Reino Esquecido. Aqui já houve sinos, colheitas e gente que se amava."'},
 {kind:'statue',x:1900,y:1210,region:'reino',name:'Estátua do Rei Esquecido',text:'O rei aponta para o horizonte. A mão de pedra está gasta de tanto apontar para o nada.'},
 {kind:'grave',x:1930,y:1810,region:'reino',name:'Lápide Apagada',text:'"Aqui jaz quem esperou demais." Abaixo, alguém riscou com carvão: "e mesmo assim valeu."'},
 {kind:'sign',x:2460,y:900,region:'ilhas',name:'Placa das Ilhas',text:'"Ilhas do Impossível. Se a ponte não existe, construa. Se a ilha voa, suba."'},
 {kind:'telescope',x:2890,y:460,region:'ilhas',name:'Telescópio do Observatório',text:'No céu, uma estrela pisca em intervalos que parecem uma mensagem. Você não entende o código, mas responde com a mão.'},
 {kind:'chime',x:3140,y:560,region:'ilhas',name:'Sinos de Vento',text:'Os tubos de metal batem uns nos outros. Por um instante, o som lembra o riso de alguém que você conhece.'},
 {kind:'sign',x:2700,y:1975,region:'abismo',name:'Marco Rasurado',text:'Alguém escreveu "Abismo da Depressão" e, embaixo, com outra letra: "também chamado de dentro".'},
 {kind:'crystal',x:3010,y:2095,region:'abismo',name:'Cristal Negro',text:'O cristal reflete você. A imagem demora um segundo a mais para se mexer.'},
 {kind:'echo',x:3255,y:2330,region:'abismo',name:'Eco Parado',text:'Se você ficar imóvel, ouve uma respiração que não é a sua. Se anda, ela acompanha.'}
];
D.altars.forEach(function(a){D.marks.push({kind:'altar',x:a.x,y:a.y,region:a.region,name:a.name,altar:a.id,lore:1})});
// decoração com identidade por região
D.decor=[
 {t:'stall',x:530,y:2032,region:'vila'},{t:'fountain',x:655,y:2095,region:'vila'},{t:'lamp',x:520,y:2075,region:'vila'},{t:'lamp',x:760,y:2040,region:'vila'},{t:'lamp',x:880,y:1930,region:'vila'},{t:'lamp',x:470,y:1900,region:'vila'},{t:'flowers',x:600,y:2160,region:'vila'},{t:'flowers',x:850,y:2070,region:'vila'},{t:'anvil',x:535,y:1750,region:'vila'},{t:'bannerpole',x:880,y:1740,region:'vila'},{t:'pile',x:690,y:1860,region:'vila'},
 {t:'treeBig',x:780,y:735,region:'floresta'},{t:'mushrooms',x:560,y:880,region:'floresta'},{t:'mushrooms',x:900,y:1240,region:'floresta'},{t:'stump',x:480,y:720,region:'floresta'},{t:'roots',x:700,y:900,region:'floresta'},{t:'roots',x:940,y:760,region:'floresta'},{t:'lantern',x:620,y:1320,region:'floresta'},{t:'lantern',x:820,y:1000,region:'floresta'},{t:'bush',x:560,y:560,region:'floresta'},{t:'mushrooms',x:210,y:580,region:'floresta'},
 {t:'column',x:1570,y:1595,region:'reino'},{t:'column',x:1760,y:1470,region:'reino'},{t:'arch',x:1980,y:1520,region:'reino'},{t:'banner',x:2370,y:1055,region:'reino'},{t:'banner',x:2500,y:1042,region:'reino'},{t:'banner',x:2570,y:1055,region:'reino'},{t:'grave',x:1880,y:1810,region:'reino'},{t:'grave',x:1990,y:1825,region:'reino'},{t:'grave',x:2070,y:1800,region:'reino'},{t:'grave',x:2110,y:1880,region:'reino'},{t:'brazier',x:1900,y:1460,region:'reino'},{t:'rubble',x:1660,y:1620,region:'reino'},
 {t:'floatrock',x:2600,y:430,region:'ilhas'},{t:'floatrock',x:3100,y:250,region:'ilhas'},{t:'floatrock',x:2530,y:400,region:'ilhas'},{t:'windmill',x:3250,y:560,region:'ilhas'},{t:'clouds',x:3420,y:500,region:'ilhas'},{t:'chime',x:3140,y:560,region:'ilhas'},{t:'telescope',x:2890,y:460,region:'ilhas'},{t:'bush',x:2700,y:840,region:'ilhas'},{t:'bush',x:2820,y:600,region:'ilhas'},{t:'lamp',x:2740,y:790,region:'ilhas'},
 {t:'spikes',x:2820,y:2100,region:'abismo'},{t:'spikes',x:3190,y:2120,region:'abismo'},{t:'crystals',x:2980,y:2300,region:'abismo'},{t:'crystals',x:3380,y:2280,region:'abismo'},{t:'bones',x:2840,y:2240,region:'abismo'},{t:'twisted',x:3000,y:1960,region:'abismo'},{t:'twisted',x:3240,y:2140,region:'abismo'},{t:'puddle',x:3120,y:2440,region:'abismo'},{t:'puddle',x:3280,y:2380,region:'abismo'}
];
// luas/lugares de descanso (a vila e taverna)
D.fishing={x:455,y:2320,region:'vila',name:'Pesca do Poço'};
})();
