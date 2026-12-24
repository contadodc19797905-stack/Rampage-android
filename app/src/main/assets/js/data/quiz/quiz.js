// Perguntas do Enigma da Estrada. Formato: [enunciado, [3 alternativas], índice da correta].
// Índices 0-15: perguntas originais (preservadas). Índices 16-28: novas, ligadas às estrofes das placas e às memórias.
// Os marcadores #H, #R, #V, #b são preenchidos conforme o herói escolhido (RP.T.fill).
RP.data.quiz=[
['Quem #H viu no grupo de amigos aventureiros?',['#V','Um velho sábio','Um monstro'],0],
['Por que #R parou de responder as mensagens?',['Perdeu o celular','Foi raptad#b por monstros','Estava de férias'],1],
['No poema, como são descritas as palavras de adeus?',['Doces como mel','Piores que lâminas','Leves como plumas'],1],
['Com o que o poema compara o vai e volta do casal?',['Yoyos descontrolados','Ondas do mar','Ventos de outono'],0],
['O que nasceu do passado infernal de Dante?',['A Distância','O Tempo','A Depressão'],2],
['Por que a Depressão se revoltou contra Laura?',['Porque ela animava o Dante','Porque roubou um tesouro','Porque era uma monstra'],0],
['Como o poema chama o vaivém de emoções?',['Montanha russa','Carrossel','Gangorra'],0],
['O que ainda ressoa na mente, segundo o poema?',['Os ecos de risadas','Sinos de igreja','O som da chuva'],0],
['Que pergunta o poema repete todos os dias?',['É um adeus ou até logo?','Por que o céu é azul?','Para onde vamos?'],0],
['Onde fica a Vila dos Recomeços?',['No sudoeste do continente','No topo da torre','Dentro do castelo'],0],
['O que Tico, o cartógrafo, desenha?',['Mapas em guardanapos','Escudos de aço','Poções'],0],
['Quantas Tábuas de Aurora refazem a Ponte do Impossível?',['Duas','Três','Quatro'],1],
['O que acende a Luz Interior contra a Depressão?',['As três Chamas da Memória no Abismo','Um baú na vila','O sino do Reino'],0],
['O que a Depressão quer fazer com Laurinha?',['Apagá-la da existência','Levá-la para o castelo','Esconder seu ioiô'],0],
['Segundo o poema, o amor é um...',['Mistério','Castigo','Jogo'],0],
['Entre o que o coração dança, no poema?',['A luz e a sombra','O mar e o céu','O ouro e a prata'],0],
['Segundo o poema, a quem é tão difícil dizer adeus?',['A quem se pediu a Deus','A quem partiu sem aviso','A um velho amigo'],0],
['Entre o que o poema diz haver um amor tão profundo?',['Risos e labirintos vazios','Montanhas e vales','Estrelas e castelos'],0],
['O que o poeta pergunta, se os instantes são de felicidade?',['Por que me machucas tanto?','Onde está o tesouro?','Quando a chuva vai passar?'],0],
['O que pesa, segundo o poema?',['A realidade','A espada','A mochila'],0],
['O que não quer se calar, mesmo ao seguir em frente?',['As lembranças','Os sinos','O vento'],0],
['Onde o poeta encontra a pessoa amada, entre sonhos e promessas?',['Em sua memória','Na estrada','Atrás da porta'],0],
['O que o poeta tenta aprender na dança das despedidas?',['A te esquecer','A voar','A cozinhar'],0],
['Que frase abre o poema?',['Eu te amo, mas tenho que te dizer adeus','O amor é um mistério','Os ecos de risadas ainda ressoam'],0],
['O que acontece quando amar dói, segundo o poema?',['O poeta se perde em segundos','O poeta fica mais forte','O poeta dorme em paz'],0],
['Como o poema descreve o destino, enquanto caminham lado a lado?',['Cruel demais','Gentil e leve','Distante e mudo'],0],
['O que o poeta sente entre os braços da pessoa amada?',['O frio de um adeus tão amargo','O calor do verão','O peso de uma coroa'],0],
['Na Estrada da Despedida, o que nenhum dos dois havia nomeado?',['O que sentiam um pelo outro','O nome da estrada','O motivo da viagem'],0],
['No que o silêncio, aos poucos, se transformou?',['Num lugar onde moravam os piores pensamentos','Numa canção de ninar','Num jardim florido'],0]];
// Qual pergunta é feita ao fim de cada fase (índice = fase-1). Cada pergunta vem depois de a informação já ter aparecido no jogo.
RP.data.quizPhase=[0,2,16,17,3,15,1,6,18,9,14,10,8,7,19,20,21,22,23,11,24,25,26,27,5,13,12,28,4,0];
// Estrofe do poema (índice do verso) que responde a cada pergunta. -1 = pergunta de história.
RP.data.quizVerse={2:1,3:4,6:7,7:13,8:12,14:10,15:5,16:2,17:3,18:8,19:14,20:15,21:16,22:17,23:0,24:6,25:9,26:11};
RP.data.quizShuffle=true;
RP.data.quizFor=function(k){var a=RP.data.quizPhase;return a[(k-1)%a.length]};
