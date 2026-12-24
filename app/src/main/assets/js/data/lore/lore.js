(function(){
var L=RP.data.lore={
 regions:{
  vila:{name:'Vila dos Recomeços',sub:'Onde toda estrada começa de novo.',epigraph:'Ninguém pergunta de onde você veio. Só se você vai ficar para o jantar.'},
  floresta:{name:'Floresta das Lembranças',sub:'As árvores guardam o que a boca não disse.',epigraph:'Dizem que, à noite, os galhos repetem risadas antigas.'},
  reino:{name:'Reino Esquecido',sub:'Até os reis se tornam memória.',epigraph:'As pedras lembram do que o tempo tentou apagar.'},
  ilhas:{name:'Ilhas do Impossível',sub:'O impossível é só um lugar que ainda não tem ponte.',epigraph:'Aqui o vento carrega casas, promessas e gente teimosa.'},
  abismo:{name:'Abismo da Depressão',sub:'Tudo o que você calou mora aqui.',epigraph:'Não é um lugar frio. É um lugar que aprendeu a fingir que não sente.'}
 },
 vignettes:{
  ioio:{title:'O Ioiô',mem:7,tint:'#3a2410',lines:[
   {who:'',text:'No pátio da guilda, o ioiô subia e voltava. Subia e voltava.'},
   {who:'#R',text:'Se um dia eu sumir, procura onde a luz faz barulho.',look:'#R'},
   {who:'#H',text:'Isso não faz sentido.',look:'#H'},
   {who:'#R',text:'Faz. Você só ainda não ouviu.',look:'#R'},
   {who:'',text:'Ela riu. O ioiô voltou para a mão dela. Você não soltou a linha.'}
  ]},
  despedida:{title:'A Despedida',mem:3,tint:'#1c2238',lines:[
   {who:'',text:'A estação cheirava a chuva e a pressa. O trem cantou duas vezes antes de partir.'},
   {who:'#R',text:'Não faz essa cara. É só uma viagem.',look:'#R'},
   {who:'#H',text:'Você vai responder?',look:'#H'},
   {who:'#R',text:'Todos os dias. Prometo.',look:'#R'},
   {who:'',text:'A promessa ficou no ar. A resposta, não. Mas a linha continuou esticada entre os dois.'}
  ]},
  ultima:{title:'A Última Mensagem',mem:12,tint:'#160a24',lines:[
   {who:'',text:'O celular iluminou o quarto às 3h14. A tela piscou: "digitando...".'},
   {who:'#R',text:'não é sua culpa',look:'#R'},
   {who:'',text:'A mensagem parou. O silêncio durou mais que a noite. Mas alguma coisa naquelas quatro palavras ainda respirava.'},
   {who:'#H',text:'Eu vou te encontrar.',look:'#H'},
   {who:'',text:'Do outro lado do mundo, uma luzinha azul acendeu na escuridão. Ela não estava sozinha.'}
  ]}
 },
 letters:[
  {id:'carta1',title:'A primeira carta',from:'#R',where:'Floresta das Lembranças',paras:[
   '#H,',
   'Escrevo num caderno que já cheira a estrada. Ainda ouço as risadas do grupo quando fecho os olhos. Você fazia aquela cara séria de quem presta atenção em tudo, mas eu sabia que estava sorrindo por dentro.',
   'Guardei o ioiô. Prometi que, quando voltasse, a gente ia treinar a manobra que nunca deu certo. Acho que prometi demais e falei de menos.',
   'Se as mensagens demorarem, não pense o pior. Às vezes o mundo fica grande demais entre duas pessoas.',
   'Com carinho, #R']},
  {id:'carta2',title:'A carta que não cheguei a enviar',from:'#R',where:'Reino Esquecido',paras:[
   '#H,',
   'Comecei esta carta sete vezes. Apaguei todas.',
   'Não é sobre você. Ou é, em parte. Sabe quando a gente precisa ficar sozinho para entender o barulho que existe dentro? Eu precisava. Mas agora o barulho tem mãos, e ele não me deixa escrever até o fim.',
   'Se você chegou até aqui, não pare. Não por mim. Por nós. Pela versão de nós que ainda ri sem medo.',
   'Não deixe o silêncio responder por mim. #R']},
  {id:'carta3',title:'Do outro lado do silêncio',from:'#R',where:'Ilhas do Impossível',paras:[
   '#H,',
   'Não sei quantos dias passaram. A luz daqui chega em pedaços, como se tivesse medo de ficar.',
   'Tem uma coisa neste lugar que usa a sua voz. Ela me chama pelo nome e repete coisas que você nunca disse. Eu não acredito. Mas dói.',
   'Descobri uma fresta no muro. Às vezes passa um vento quente, e eu finjo que é você chegando. É pouco. É o que tenho.',
   'Se a escuridão disser que você é o seu passado, não acredite. Você é o que escolhe agora. Foi isso que aprendi com você.',
   'Ainda estou aqui. #R']},
  {id:'carta4',title:'Para o #H que eu conheço',from:'#R',where:'Abismo da Depressão',paras:[
   '#H,',
   'Se esta carta chegou às suas mãos, você veio até o fim. Eu sabia.',
   'A Depressão não nasceu para te destruir. Ela nasceu para te proteger de um jeito torto: fazendo você acreditar que nada de bom podia durar. Eu fui uma exceção. E ela não suportou ser exceção de si mesma.',
   'Não quero que você a apague. Quero que você a escute, e depois escolha. A luz não vence a sombra por ser mais forte. Vence por ficar.',
   'Eu estou aqui. Sempre estive. #R']}
 ],
 letterById:{},
 bossLore:{
  rei_medo:{epithet:'O que Sussurra Atrás dos Olhos',arena:'Câmara dos Primeiros Ecos',phases:['O Medo de Tentar','O Medo de Falhar','O Medo de Chegar Tarde'],beats:['Você ainda pode voltar.','O medo aprendeu seu nome.','E se ela já tiver esquecido você?']},
  rei_distancia:{epithet:'Aquele que Mede o Silêncio em Quilômetros',arena:'Ponte Sem Fim',phases:['Um Passo a Mais','O Horizonte se Afasta','O Vão Entre Nós'],beats:['Cada passo seu aumenta o mapa.','Corra. Eu cresço com a sua pressa.','A distância só vence quem para.']},
  relojoeiro:{epithet:'Senhor dos Segundos Perdidos',arena:'Torre das Horas Tortas',phases:['Tique','Taque','A Hora Que Não Volta'],beats:['O relógio não espera. Eu espero.','Cada badalada cobra um ano.','Ainda há tempo. Sempre há.']},
  juiza_culpa:{epithet:'A Voz que Lê as Suas Cicatrizes',arena:'Catedral do Peso',phases:['Culpado','Sem Defesa','A Sentença'],beats:['Culpado por querer. Culpado por ficar.','O peso que você carrega não é seu.','Ninguém precisa ser culpado para sempre.']},
  ansiedade_suprema:{epithet:'O Coração em Disparada',arena:'Coração da Tempestade',phases:['E se...','Depressa!','Respire'],beats:['E se... e se... e se...','Não pare! Se parar, pensa.','Respirar já é uma vitória.']},
  senhor_vazio:{epithet:'O Rei Sem Trono',arena:'Salão do Nada',phases:['Ausência','O Eco Engolido','Um Lugar de Sobra'],beats:['Aqui não há nada. Nem você.','O escuro tem espaço de sobra.','Até o vazio guarda o que foi amado.']},
  ruina_viva:{epithet:'Tudo o que Sobrou de um Reino',arena:'Praça do Desabamento',phases:['Pedra sobre Pedra','O Trono Cai','Do Que Restou'],beats:['Tudo o que se constrói, desmorona.','Eu sou o que sobrou do que foi amor.','Das ruínas também se reconstrói.']},
  depressao:{epithet:'A Sombra que Vestiu o Seu Passado',arena:'Coração do Abismo',phases:['O Peso','A Voz que Usa o Seu Nome','O Último Silêncio'],beats:['Você demorou. Eu conheço cada porta que você fechou.','Troque de rosto. Eu visto a sua culpa.','Se você me apagar, quem vai carregar o que eu guardo?']}
 },
 whispers:[
  'Você não devia ter vindo até aqui.',
  'Ela ficou quieta porque você não respondeu.',
  'Eu lembro de cada vez que você quase desistiu.',
  'O silêncio também é uma resposta.',
  'Você chama isso de amor? Eu chamo de medo com nome bonito.',
  'Ninguém te espera do outro lado.',
  'Eu nasci antes dela. Eu sei onde você quebra.'
 ],
 ending:{title:'O que Fica',text:[
  'A Depressão não foi apagada. Foi ouvida. E, ao ser ouvida pela primeira vez, perdeu o nome que Dante havia esquecido de dar ao próprio medo.',
  'A escuridão não sumiu de uma vez. Aprendeu a dividir espaço com uma luz que não pedia licença para ficar.',
  'Do outro lado do salão, uma figura pequena correu na direção dele. Não havia mais portais entre os dois. Só o chão que os pés lembravam de percorrer juntos.'
 ]},
 epilogue:{all:'A vila acendeu as janelas quando eles voltaram. O sino do Reino Esquecido tocou uma vez, e a Floresta repetiu o som nos galhos. Até as Ilhas mandaram vento.',few:'Algumas pontes ainda esperam por alguém que as atravesse. Mas a estrada de volta estava aberta.',alone:'Nem todo canto do mundo foi visitado. Ainda assim, o coração que voltou já não era o mesmo que partiu.'}
};
L.letterById={};L.letters.forEach(function(x){L.letterById[x.id]=x});
L.lettersById=function(id){return L.letters.filter(function(x){return x.id===id})[0]};
})();
