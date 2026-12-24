RP.data.quests=[
 {id:'recomeco',title:'Um Lugar para Recomeçar',giver:'mara',giverName:'Anciã Mara',region:'vila',
  desc:'Mara diz que a estrada é feita de gente que fica. Ouça quem vive na vila antes de partir.',
  steps:[
   {text:'Converse com os três moradores: Nina, Bruma e Tico.',check:{type:'talk',who:['nina','bruma','tico'],count:3}},
   {text:'Volte para a Anciã Mara.',check:{type:'talk',who:'mara'}}],
  reward:{xp:140,coins:80,bond:2,item:'pocao_media'}},
 {id:'carta',title:'A Carta que Não Chegou',giver:'lira',giverName:'Viajante Lira',region:'floresta',
  desc:'Lira viajou com a pessoa desaparecida. Diz que uma carta se perdeu perto das vinhas antigas, onde a água canta.',
  steps:[
   {text:'Encontre a primeira carta escondida na Floresta.',check:{type:'flag',ids:['carta1'],count:1}},
   {text:'Leve a carta para a Viajante Lira.',check:{type:'talk',who:'lira'}}],
  reward:{xp:220,coins:120,bond:2,item:'carta_nao_enviada'}},
 {id:'luzes',title:'As Luzes da Floresta',giver:'erva',giverName:'Erva, a Ervanária',region:'floresta',
  desc:'Três santuários de luz adormeceram entre as raízes. Erva acredita que eles ainda respondem a quem se importa.',
  steps:[
   {text:'Acenda os três santuários da Floresta.',check:{type:'beacon',ids:['floria','florib','floric'],count:3}},
   {text:'Volte para Erva, na cabana.',check:{type:'talk',who:'erva'}}],
  reward:{xp:360,coins:200,bond:2,item:'flor_seca'}},
 {id:'sino',title:'O Sino do Reino',giver:'timo',giverName:'Escudeiro Timo',region:'reino',
  desc:'Desde que a rainha partiu, o sino do castelo ficou mudo. Timo acha que o Rei Aldric só voltará a descansar quando ouvi-lo tocar.',
  req:{phase:16},
  steps:[
   {text:'Toque o sino no salão do castelo.',check:{type:'flag',id:'sino'}},
   {text:'Fale com o Rei Aldric.',check:{type:'talk',who:'aldric'}}],
  reward:{xp:520,coins:300,bond:3,item:'relogio_quebrado'}},
 {id:'ponte',title:'Ponte para o Impossível',giver:'ceu',giverName:'Navegadora Céu',region:'ilhas',
  desc:'Céu quer alcançar a ilhota que flutua atrás do vento. Três Tábuas de Aurora, perdidas pelo continente, podem refazer a ponte.',
  steps:[
   {text:'Reúna as três Tábuas de Aurora (Floresta, Reino e Ilhas).',check:{type:'flag',ids:['plank1','plank2','plank3'],count:3}},
   {text:'Volte para a Navegadora Céu.',check:{type:'talk',who:'ceu'}},
   {text:'Atravesse a Ponte do Impossível.',check:{type:'flag',id:'ponte_cruzada'}}],
  reward:{xp:650,coins:420,bond:3,item:'fita_promessa'}},
 {id:'abismo',title:'Ecos no Abismo',giver:'voz',giverName:'Voz',region:'abismo',
  desc:'Três Chamas da Memória ainda resistem no Abismo. Acendê-las não apaga a escuridão: dá ao viajante uma luz que a Depressão não sabe nomear.',
  steps:[
   {text:'Acenda as três Chamas da Memória no Abismo.',check:{type:'beacon',ids:['abismo1','abismo2','abismo3'],count:3}},
   {text:'Volte para Voz, no refúgio.',check:{type:'talk',who:'voz'}}],
  reward:{xp:900,coins:520,bond:3,item:'anel_laco'},
  onComplete:function(G){if(!G.flags.luz_interior){G.flags.luz_interior=1;RP.UI.toast('Luz Interior: a Depressão sente o peso de três chamas.')}}},
 {id:'segredos',title:'O Mapa do Tico',giver:'tico',giverName:'Tico',region:'vila',
  desc:'Tico desenhou um mapa num guardanapo. Diz que existem passagens que só aparecem para quem olha duas vezes.',
  req:{quest:'recomeco'},
  steps:[
   {text:'Descubra três passagens secretas pelo continente.',check:{type:'secret',count:3}},
   {text:'Mostre o mapa preenchido para Tico.',check:{type:'talk',who:'tico'}}],
  reward:{xp:320,coins:260,bond:2,item:'brinco_estrela'}},
 {id:'raizes',title:'As Raízes Lembram',giver:'carvalho',giverName:'Espírito do Carvalho',region:'floresta',
  desc:'O espírito da árvore antiga pede que você reúna oito memórias antes de ouvir o que as raízes sabem.',
  req:{memMin:1},
  steps:[
   {text:'Reúna 8 memórias da jornada.',check:{type:'memory',count:8}},
   {text:'Volte ao Carvalho Antigo, na Floresta.',check:{type:'talk',who:'carvalho'}}],
  reward:{xp:600,coins:350,bond:2,item:'manto_noite'}}
];
RP.data.questById={};RP.data.quests.forEach(function(q){RP.data.questById[q.id]=q});
