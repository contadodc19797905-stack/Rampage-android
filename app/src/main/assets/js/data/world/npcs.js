(function(){
function R(n,arr,onEnd){return{lines:arr.map(function(t){return{who:n.name,text:t}}),onEnd:onEnd}}
function stepText(id){var q=RP.data.questById[id],st=RP.Q.state(id);if(!q||!st)return '';var s=q.steps[st.step];return s?s.text:''}
var N=[
 {id:'mara',name:'Anciã Mara',title:'Guardiã da Vila',region:'vila',x:700,y:1975,wander:{r:16,sp:14},
  look:{skin:'#e8c3a0',hair:'#d8d8e8',cloth:'#6a3d7a',accent:'#ffd27a',style:'elder'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G,T=RP.T;
   if(Q.done('recomeco')){
    var next=RP.Prog.next(),ph=RP.data.phases[next-1];
    var t=G.done[30]?'A estrada deu a volta e voltou para casa. Sente-se. O jantar já está na mesa.':'A próxima Pedra de Eco está em '+RP.data.lore.regions[RP.data.world.regionOfPhase(next)].name+': '+ph.name+'.';
    return R(n,['Você já não anda como quem foge. Anda como quem procura.','A vila fica mais leve quando alguém volta para contar o que viu.',t])}
   if(!Q.active('recomeco')){
    return R(n,['Ah, você acordou com o peso da estrada já nos ombros.','Esta é a Vila dos Recomeços, no sudoeste do continente. Todo mundo aqui já perdeu alguma coisa e mesmo assim acendeu o fogão de novo.','Dizem que você procura alguém que parou de responder. Se quer caminhar, comece ouvindo quem ficou: fale com Nina, na taverna; com Bruma, na forja; e com Tico, que vive correndo por aí.','Quando tiver ouvido os três, volte para mim.'],function(){RP.Q.start('recomeco')})}
   if(Q.step('recomeco')===0)return R(n,['Nina está na Taverna O Último Pão, ao lado da praça. Bruma trabalha na forja a oeste. Tico... bem, Tico está onde a curiosidade o levou.']);
   return R(n,['Então você ouviu os três. Cada um guarda um pedaço do caminho, e agora você também guarda um pouco deles.','A estrada é feita de gente que fica. Leve isso com você quando o mundo ficar grande demais.'])}},
 {id:'nina',name:'Nina',title:'Padeira',region:'tavern',x:320,y:270,wander:{r:40,sp:16},
  look:{skin:'#e6b98f',hair:'#8a4a2a',cloth:'#c9664a',accent:'#ffe6c0',style:'cook'},
  talk:function(){var n=this,Q=RP.Q;
   if(Q.active('recomeco')&&Q.step('recomeco')===0&&!Q.counted('recomeco','nina'))return R(n,['Você é quem chegou com cheiro de chuva? Senta, que pão quente resolve metade das coisas.','A moça que você procura passava aqui. Pedia sempre dois pães: um para ela, outro para "alguém que esquece de comer quando fica pensando".','Se ela sumiu, é porque alguma coisa a levou. Não porque não queria voltar.']);
   if(Q.active('recomeco')&&Q.step('recomeco')===0)return R(n,['Já lhe disse o que sei, coração. Vá ouvir Bruma e Tico também.']);
   if(Q.done('recomeco'))return R(n,['O forno hoje está aceso desde antes do sol. Se a estrada esfriar, volte: aqui sempre tem um pão no fogo.']);
   return R(n,['A Taverna O Último Pão nunca fecha. É o que a vila combinou com a fome dos viajantes.'])}},
 {id:'bruma',name:'Bruma',title:'Ferreira',region:'vila',x:535,y:1832,wander:{r:24,sp:14},
  look:{skin:'#8a5a3a',hair:'#3a2a22',cloth:'#5a4030',accent:'#ff9a4a',style:'smith'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.active('recomeco')&&Q.step('recomeco')===0&&!Q.counted('recomeco','bruma'))return R(n,['Chegou para consertar ou para perguntar? A bigorna não gosta de conversa, mas eu gosto.','A moça das mensagens trouxe uma vez um ioiô de metal para eu soldar. Disse que era para uma aposta boba. Aposta boa.','Ela partiu com a estrada. Depois, gente de sombra passou por aqui levando coisas que não eram delas.','Se for atrás dela, leve uma arma de verdade. E confira seus equipamentos antes de cada luta.']);
   if(Q.active('recomeco')&&Q.step('recomeco')===0)return R(n,['Já falei tudo. A bigorna está esperando. Vá ver Tico e a padeira.']);
   if(Q.done('recomeco'))return R(n,['Sua arma está com bom corte. Quando puder, passe na Loja do Viajante e compare os bônus antes de equipar.','Aço bom é aquele que você conhece.']);
   return R(n,['A forja fica acesa até tarde. Se precisar de conselho sobre equipamentos, pergunte.'])}},
 {id:'tico',name:'Tico',title:'Cartógrafo de Bolso',region:'vila',x:840,y:2125,wander:{r:90,sp:46},
  look:{skin:'#d9a878',hair:'#3a2a1a',cloth:'#3d7a8a',accent:'#ffe27a',style:'child'},
  talk:function(){var n=this,Q=RP.Q;
   if(Q.active('recomeco')&&Q.step('recomeco')===0&&!Q.counted('recomeco','tico'))return R(n,['Você é o novo viajante? O Grande Sábio disse que você ia chegar. Eu desenho mapas em guardanapos, e desenhei um seu!','Olha: aqui é a vila, aqui é a Floresta das Lembranças, e aqui tem um "X" que eu inventei. Mas talvez não seja inventado!','A moça que sumiu uma vez me deu um doce e disse que segredos gostam de quem olha duas vezes. Eu nunca esqueci.']);
   if(Q.active('recomeco')&&Q.step('recomeco')===0)return R(n,['Você já falou com a Nina e o Bruma? Então só falta eu! ...Já falou comigo. Então volta pra Mara!']);
   if(Q.active('segredos')){
    var s=Q.step('segredos');
    if(s===0)return R(n,['Achou quantas? '+(Q.countSecrets?Q.countSecrets():0)+' de 3.','Procure onde a natureza ou as pedras parecem "costuradas" errado: vinhas na floresta, rachadura no reino, sombra diferente no abismo.','Tem também uma ilhota que só aparece para quem conserta pontes. Essa não conta no meu mapa, mas conta no coração.']);
    return R(n,['Três! Você achou as três! Olha que orgulho. Agora eu sei que não inventei o X.']);
   }
   if(Q.done('segredos'))return R(n,['Meu mapa está completo! Um dia eu vou ser navegador que nem a Céu. Ou cartógrafo. Ou os dois.']);
   if(Q.available('segredos'))return R(n,['Sabe o que eu descobri? O mundo é cheio de passagens escondidas. Eu desenhei três no meu guardanapo, mas ninguém acredita em mim.','Se você achar três esconderijos de verdade, eu te mostro o mapa!'],function(){RP.Q.start('segredos')});
   if(Q.done('recomeco'))return R(n,['Ainda faltam esconderijos para o meu mapa ficar completo. Olhe duas vezes para cada canto esquisito!']);
   return R(n,['Oi! Você tem mapa? Eu tenho. É meio imaginário, mas é meu.'])}},
 {id:'lira',name:'Viajante Lira',title:'Cartas e Recados',region:'vila',x:600,y:1748,wander:{r:28,sp:16},
  look:{skin:'#b9825a',hair:'#2a1e2a',cloth:'#3d6a8a',accent:'#9fe6ff',style:'traveler'},
  talk:function(){var n=this,Q=RP.Q;
   if(Q.done('carta'))return R(n,['Você entregou a carta ao destino certo. Ou melhor: leu o que ela tinha para dizer.','Ainda passo por aqui. Se encontrar outra, eu reconheço a letra.']);
   if(Q.active('carta')){
    if(Q.step('carta')===0)return R(n,['A primeira carta dela se perdeu na Floresta das Lembranças, perto das vinhas antigas, onde a água canta.','Não é à toa que ninguém acha: quem escondeu sabia que alguém iria procurar.','Se já a tiver, volte aqui. Eu reconheço a letra.']);
    return R(n,['Você achou! Deixa eu ver... é a letra dela.','Ela me deu esta carta antes de partir, para entregar a você se um dia você perguntasse. Eu demorei a entender que "um dia" tinha chegado.','Leia com calma. E guarde.']);
   }
   return R(n,['Viajo levando cartas que as pessoas têm medo de mandar. Às vezes uma carta perdida é a única que chega.','Conheci a moça das mensagens. Ela deixou uma carta na Floresta das Lembranças, escondida perto das vinhas antigas.','Se quiser, eu espero por você aqui.'],function(){RP.Q.start('carta')})}},
 {id:'ivo',name:'Mercador Ivo',title:'Loja do Viajante',region:'vila',x:530,y:2018,wander:{r:0,sp:0},shop:true,
  look:{skin:'#d2a070',hair:'#4a3020',cloth:'#3a6a4a',accent:'#ffd27a',style:'merchant'},
  talk:function(){return{shop:true}}},
 {id:'sabio',name:'Grande Sábio',title:'Guardião das Pedras',region:'vila',x:710,y:1868,wander:{r:12,sp:10},
  look:{skin:'#e6c8a8',hair:'#f0f0f8',cloth:'#2f4a8a',accent:'#9fe6ff',style:'scholar'},
  talk:function(){var n=this,G=RP.G,T=RP.T,Q=RP.Q;
   var arr=[];
   if(!G.seen.sabios){arr.push('Ah, #H... eu esperava você. O vento trouxe o nome de #R até mim.');arr.push(T.sabio);arr.push(T.placaIntro[0]);arr.push('As Pedras de Eco são antigas como este continente. Cada uma guarda um capítulo do caminho até ela. Toque em AGIR diante de uma para atravessar.');G.seen.sabios=1}
   else arr.push(T.sabio);
   arr.push('Dica: '+T.tips[Math.floor(RP.scenes.overworld.t/7)%T.tips.length]);
   if(G.done[30])arr.push('Você chegou ao fim da estrada. E descobriu que o fim era uma porta de volta.');
   else{var nx=RP.Prog.next(),reg=RP.data.world.regionOfPhase(nx),ph=RP.data.phases[nx-1];arr.push('Próxima Pedra: '+ph.name+' — '+RP.data.lore.regions[reg].name+'.');arr.push('Seu diário registra missões, cartas, memórias e criaturas. Consulte-o na pausa ou no menu quando o caminho parecer confuso.')}
   return {lines:arr.map(function(t){return{who:n.name,text:RP.T.fill(t)}})}}},
 {id:'gato',name:'Gato da Praça',title:'Dono da Vila',region:'vila',x:770,y:2035,wander:{r:120,sp:38},
  look:{skin:'#3a3038',hair:'#3a3038',cloth:'#3a3038',accent:'#ffe27a',style:'cat'},
  talk:function(){var n=this,G=RP.G;
   if(!G.flags.gato){return R(n,['Miau.','O gato encosta a cabeça na sua perna e caminha alguns passos na direção da praça. Ele parece saber quem chega e quem parte.','(Você faz carinho. Ele ronrona como uma promessa.)'],function(){G.flags.gato=1;RP.UI.toast('O gato da praça agora confia em você.')})}
   return R(n,['Miau. (O gato fecha os olhos, satisfeito.)'])}},
 {id:'carvalho',name:'Espírito do Carvalho',title:'Guardião das Raízes',region:'floresta',x:835,y:800,wander:{r:10,sp:8},
  look:{skin:'#7a9a6a',hair:'#2a4a32',cloth:'#3a5a3a',accent:'#a8ffd8',style:'spirit'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.done('raizes'))return R(n,['As raízes estão mais leves. Oito memórias voltaram para casa, e a floresta sabe o nome de cada uma.','Quando o Abismo tentar te chamar pelo nome errado, lembre-se de quem te chamou primeiro.']);
   if(Q.active('raizes')){
    if(Q.step('raizes')===0)return R(n,['Faltam memórias. '+G.mem.length+' de 8 já voltaram para você.','Memórias moram em baús escondidos, em altares esquecidos e atrás de chefes que guardam o passado.','Volte quando oito delas estiverem com você.']);
    return R(n,['Então é isso. Oito memórias, oito raízes. Sente-se um instante e ouça o que a árvore sabe.','Havia uma voz que passava por aqui antes de você. Ela disse que amava alguém que tinha um passado barulhento.','Ela não queria consertar esse passado. Só queria que ele não impedisse o presente de existir.']);
   }
   if(Q.available('raizes')){
    return R(n,['Você já carrega uma memória. Sinto o cheiro dela como chuva em terra seca.','Reúna oito. Quando as raízes reconhecerem todas, eu lhe direi o que vi passar por aqui.'],function(){RP.Q.start('raizes')})}
   return R(n,['As árvores desta floresta não guardam tempo. Guardam aquilo que as pessoas tentaram largar.','Traga-me uma memória e eu abrirei as raízes.'])}},
 {id:'ceu',name:'Navegadora Céu',title:'Construtora de Pontes',region:'ilhas',x:2780,y:772,wander:{r:30,sp:16},
  look:{skin:'#8a5a3a',hair:'#e8e8f0',cloth:'#2f6a8a',accent:'#ffe27a',style:'sailor'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.done('ponte'))return R(n,['Você atravessou a Ponte do Impossível. Eu sabia que ia dar certo.','A ilhota guarda uma coisa que eu não tive coragem de buscar sozinha. Agora é sua.']);
   if(Q.active('ponte')){
    var s=Q.step('ponte');
    if(s===0){var cnt=['plank1','plank2','plank3'].filter(function(f){return G.flags[f]}).length;
     return R(n,['Faltam tábuas de aurora: '+cnt+' de 3.','Uma se perdeu na Floresta das Lembranças, outra no Reino Esquecido e a terceira nas próprias Ilhas.','Elas brilham mesmo no escuro. Baús antigos gostam de guardá-las.'])}
    if(s===1){return R(n,['Três tábuas de aurora! São leves como se não pesassem nada.','Segure a ponta. Vou chamar o vento certo e amarrar os três nomes: floresta, reino e ilhas.','Pronto. A Ponte do Impossível está de pé. Atravesse quando quiser — e lembre-se de voltar para me contar o que há do outro lado.'],function(){G.flags.ponte_reparada=1;if(RP.scenes.overworld&&RP.scenes.overworld.rebuild)RP.scenes.overworld.rebuild();RP.Store.save()})}
    return R(n,['A ponte está de pé, logo a leste. Atravesse até a ilhota. O vento está esperando por você.']);
   }
   return R(n,['Sabe por que estas ilhas se chamam Impossível? Porque ninguém aqui pergunta se dá. A gente pergunta como.','Eu quero alcançar a ilhota que flutua atrás do vento, mas a ponte quebrou. Três Tábuas de Aurora a refariam.','Se encontrar as três, traga para mim.'],function(){RP.Q.start('ponte')})}},
 {id:'orfeu',name:'Eremita Orfeu',title:'Leitor das Estrelas',region:'ilhas',x:2935,y:485,wander:{r:14,sp:10},
  look:{skin:'#c69a78',hair:'#8a8a9a',cloth:'#4a4a7a',accent:'#ffd27a',style:'hermit'},
  talk:function(){var n=this,G=RP.G;
   var a=['O céu daqui fica perto o bastante para ouvir a gente. Às vezes ele responde com uma estrela cadente.','Se você olhar leste, verá uma ilhota que só existe para quem conserta pontes.','Dizem que as Chamas do Abismo guardam a luz que a Depressão não consegue apagar.','Há quem diga que a escuridão é ausência. Eu discordo. Ela é presença. Só não sabe o que fazer consigo mesma.'];
   if(G.flags.ponte_cruzada)a.push('Você atravessou. Então já sabe: o impossível é só um lugar com ponta e ponta.');
   return R(n,a)}},
 {id:'voz',name:'Voz',title:'Sobrevivente do Abismo',region:'refuge',x:380,y:250,wander:{r:22,sp:12},
  look:{skin:'#9a8aa8',hair:'#2a2030',cloth:'#3a2a4a',accent:'#ff8a9a',style:'wanderer'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.done('abismo'))return R(n,['A Luz Interior está com você. Eu a vejo mesmo daqui.','A Depressão vai tentar te convencer de que você é o seu pior capítulo. Não discuta com ela. Só continue virando a página.','As três chamas continuam acesas. Que elas te lembrem do que você escolheu carregar.']);
   if(Q.active('abismo')){
    if(Q.step('abismo')===0){var cnt=['abismo1','abismo2','abismo3'].filter(function(f){return G.flags['beacon_'+f]}).length;
     return R(n,['Chamas acesas: '+cnt+' de 3.','Elas estão espalhadas pelo Abismo: uma a oeste, uma ao sul e outra a leste.','Quando as três arderem juntas, a escuridão vai sentir. E você também.'])}
    return R(n,['Você acendeu todas. Olha só para você: chegou aqui com uma mochila e um nome para encontrar, e agora carrega uma luz que não é de nenhuma tocha.','Isto é o que a Depressão mais teme: não a força, mas a lembrança de que existe algo bom que insiste em ficar.','Leve isso para o Coração do Abismo.']);
   }
   return R(n,['Você conseguiu entrar. A maioria enlouquece antes da porta.','Eu vim para cá atrás de alguém também. Não encontrei. Mas encontrei as Chamas da Memória.','Três delas ainda resistem no Abismo. Se você as acender, talvez a luz chegue até o coração da coisa.','Eu espero aqui. Alguém precisa ficar para dizer que você voltou.'],function(){RP.Q.start('abismo')})}},
 {id:'ravel',name:'Mestre Ravel',title:'Guilda dos Recomeços',region:'guild',x:450,y:330,wander:{r:36,sp:14},
  look:{skin:'#8a5a40',hair:'#1e1a22',cloth:'#3a3a6a',accent:'#ffd27a',style:'guard'},
  talk:function(){var n=this,G=RP.G;
   var b='O mural ao lado lista os pedidos da Guilda. Cada região tem criaturas demais, e cada viajante que volta vivo merece seu pagamento.';
   return R(n,['Bem-vindo à Guilda dos Recomeços. Aqui a gente não pergunta o que você perdeu. Pergunta o que você vai fazer com o que sobrou.','Ao lado está o Mural de Recompensas. Os pedidos acompanham o que você enfrenta pelo continente.','Você pode consultar o Diário pelo menu ou pela pausa para acompanhar missões, cartas, memórias e criaturas.',b])}},
 {id:'bardo',name:'Bardo Sol',title:'Voz da Taverna',region:'tavern',x:650,y:270,wander:{r:26,sp:12},
  look:{skin:'#d8a878',hair:'#6a3a2a',cloth:'#7a4a8a',accent:'#ffe27a',style:'bard'},
  talk:function(){var n=this,G=RP.G;
   if(!G.flags.bardo_sol){return R(n,['Senta, viajante. Esta noite eu canto histórias de gente que partiu e de gente que ficou.','Conheci dois que se olhavam como quem já sabia o fim e mesmo assim começou. Ela ria alto. Ele fingia não notar que estava sorrindo.','Eles dançavam entre a luz e a sombra. E a sombra, ciúmes que só, aprendeu a esperar.'],function(){G.flags.bardo_sol=1;if(G.mem.indexOf(1)<0){G.mem.push(1);RP.UI.toast('Memória: '+RP.T.mem[1][0]);RP.Q.event('memory',{id:1});RP.Store.save()}})}
   return R(n,['"O amor é um mistério", diz o poema. Eu canto a parte do mistério que cabe numa canção de taverna.','Se um dia a estrada pesar, volte. Aqui o copo é de barro, mas a companhia é de ouro.'])}},
 {id:'erva',name:'Erva',title:'Ervanária da Floresta',region:'hut',x:340,y:250,wander:{r:34,sp:14},
  look:{skin:'#d2aa80',hair:'#4a6a3a',cloth:'#3f6a4a',accent:'#c8ff9a',style:'herbalist'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.done('luzes'))return R(n,['A floresta está mais desperta desde que você acendeu os santuários. Até as folhas conversam mais baixo.','Leve a Flor Seca. Ela não murcha, não importa quanto tempo fique na mochila. É o meu jeito de dizer obrigada.']);
   if(Q.active('luzes')){
    if(Q.step('luzes')===0){var cnt=['floria','florib','floric'].filter(function(f){return G.flags['beacon_'+f]}).length;
     return R(n,['Santuários acesos: '+cnt+' de 3.','Um fica ao sul do lago, outro perto da grande árvore e o terceiro a noroeste, entre as raízes antigas.','Toque em AGIR diante de cada um. Eles ainda ouvem.'])}
    return R(n,['Três! Você acendeu os três sem pedir nada em troca. A floresta percebe essas coisas.','Dizem que a moça que passou por aqui também acendia coisas por onde ia. Talvez por isso a escuridão tenha ficado com tanta raiva.']);
   }
   return R(n,['Entre, entre. Cuidado com o caldeirão, ele é mais temperamental que eu.','Os santuários da floresta apagaram há tempos. Três deles ainda podem ser acesos por quem tem paciência de procurar: um ao sul do lago, um perto da árvore antiga e outro a noroeste.','Se você os acender, volte aqui. Tenho algo que não murcha.'],function(){RP.Q.start('luzes')})}},
 {id:'timo',name:'Escudeiro Timo',title:'Último Servo do Castelo',region:'castle',x:720,y:440,wander:{r:42,sp:18},
  look:{skin:'#e0b088',hair:'#c88a3a',cloth:'#4a5a8a',accent:'#d9d9e8',style:'guard'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.done('sino'))return R(n,['O sino tocou. Eu ouvi daqui e chorei feito criança. O Rei finalmente descansou.','Obrigado. O Reino Esquecido não vai esquecer você.']);
   if(!Q.available('sino'))return R(n,['O castelo está vazio desde que a Juíza tomou a catedral. O Rei não descansa enquanto ela estiver de pé.','O sino do salão está mudo. Dizem que só volta a tocar quando a sentença da Juíza for quebrada.']);
   if(Q.active('sino')){
    if(Q.step('sino')===0)return R(n,['Você derrotou a Juíza! Então já pode tocar o sino. Ele fica ali, no canto oeste do salão.','Quando o sino tocar, o Rei Aldric vai acordar do jeito que ele é: um fantasma teimoso, mas um bom rei.']);
    return R(n,['Fale com o Rei Aldric. Ele está no trono. Ainda não acredita que o sino tocou de verdade.']);
   }
   return R(n,['Você venceu a Juíza Culpa. O Reino ainda tem uma dívida com você.','O sino do salão está mudo desde que a rainha partiu. Toque-o, e o Rei Aldric finalmente acordará para agradecer.'],function(){RP.Q.start('sino')})}},
 {id:'aldric',name:'Rei Aldric',title:'O Rei que Esperou',region:'castle',x:500,y:300,wander:{r:12,sp:8},
  look:{skin:'#8a9ab8',hair:'#d8d8e8',cloth:'#3a3560',accent:'#9fe6ff',style:'ghostking'},
  talk:function(){var n=this,Q=RP.Q,G=RP.G;
   if(Q.active('sino')&&Q.step('sino')===1)return R(n,['O sino... eu pensei que nunca mais ouviria. Obrigado, viajante.','Quando eu era rei, achei que governar era impedir que as coisas mudassem. Errei. O Reino Esquecido não morreu por falta de muros, mas por falta de quem voltasse.','A coisa que você persegue no Abismo não é um demônio. É um passado que aprendeu a gritar. Eu tive um também. Todos temos.','Não tente vencê-la sendo perfeito. Vença sendo inteiro.']);
   if(Q.done('sino'))return R(n,['Descanse, viajante. E quando encontrar quem procura, diga a ela que o Reino Esquecido manda lembranças.','O Relógio Quebrado que dei a Timo é seu agora. Ele parou numa hora feliz. Que a sua não pare.']);
   if(G.done[16])return R(n,['O sino ainda está mudo. Toque-o no canto oeste do salão, e eu poderei partir em paz.']);
   return R(n,['Hmm... mais um vivo no meu salão. Ainda não. A Juíza ainda segura a catedral com o peso dela.','Volte quando a sentença tiver sido quebrada.'])}},
 {id:'voz_cristal',name:'Vulto no Cristal',title:'',region:'abismo',x:3190,y:2360,wander:{r:0,sp:0},hiddenNpc:true,
  look:{skin:'#2a2038',hair:'#120a1c',cloth:'#24122e',accent:'#ff5a7a',style:'shadow'},
  talk:function(){var n=this,G=RP.G,Q=RP.Q,mems=((G&&G.mem)||[]).length;
   if(G&&G.done&&G.done[30])return R(n,['O cristal já não mostra só você.','Mostra alguém que voltou. Foi por isso que ele esperou tanto tempo.']);
   if(Q&&Q.done('abismo'))return R(n,['Você atravessou o Abismo e o Abismo não atravessou você.','Ainda há passos seus aqui dentro. São os que você deu para voltar.']);
   return R(n,['Você achou a dobra na sombra. Poucos olham duas vezes para o escuro.','Eu fui o que sobrou de alguém que entrou aqui para salvar outra pessoa e esqueceu o próprio nome.','A coisa no fundo não é o oposto da alegria. É o que sobra quando a memória para de responder.','Por isso a sua luz é feita de lembranças: '+mems+' até agora. Continue acendendo.'])}}
];
RP.data.npcs=N;RP.data.npcMap={};N.forEach(function(n){RP.data.npcMap[n.id]=n});
})();
