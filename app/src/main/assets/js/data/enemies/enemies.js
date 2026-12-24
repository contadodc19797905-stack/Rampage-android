RP.data.enemies=[
{id:'medo',name:'Medo',look:{s:'ghost',a:'#6a4aa8',b:'#2d1b52'},ai:'melee',hp:40,atk:8,spd:80,xp:10,g:6,w:38,h:46,line:'E se tudo der errado?',desc:'Nasce quando tudo parece grande demais.'},
{id:'distancia',name:'Distância',look:{s:'tall',a:'#3a5a7a',b:'#16283b'},ai:'ranged',hp:36,atk:9,spd:70,xp:12,g:7,w:34,h:70,line:'Quilômetros nos separam.',desc:'Atira saudade de longe e nunca chega perto.'},
{id:'tempo',name:'Tempo',look:{s:'spike',a:'#b89b4a',b:'#5d4a1c'},ai:'charger',hp:52,atk:11,spd:90,xp:14,g:8,w:44,h:44,line:'Cada segundo é um adeus.',desc:'Avança em disparada quando você hesita.'},
{id:'destruidor',name:'Destruidor de Sonhos',look:{s:'blob',a:'#8a2f3f',b:'#3d0f1a'},ai:'melee',hp:70,atk:12,spd:60,xp:16,g:10,w:52,h:48,line:'Sonhos? Isso não vai dar em nada.',desc:'Pesado e lento, esmaga qualquer esperança.'},
{id:'confusa',name:'Pessoas Confusas',look:{s:'tall',a:'#7a7a8a',b:'#34343f'},ai:'teleporter',hp:34,atk:10,spd:75,xp:13,g:8,w:32,h:64,line:'Eu não sei... você sabe?',desc:'Surgem e somem, sem saber o que querem.'},
{id:'ansiedade',name:'Ansiedade',look:{s:'eye',a:'#c6643c',b:'#5e2410'},ai:'charger',hp:44,atk:11,spd:110,xp:15,g:9,w:40,h:40,line:'Rápido, rápido, rápido!',desc:'Voa agitada e investe sem aviso.'},
{id:'vazio',name:'Vazio',look:{s:'ghost',a:'#1c1c2e',b:'#050509'},ai:'summoner',hp:60,atk:10,spd:55,xp:18,g:11,w:50,h:56,line:'Não há nada aqui.',desc:'Chama ecos do nada para te cercar.'},
{id:'inseguranca',name:'Insegurança',look:{s:'blob',a:'#4a8a7a',b:'#173a32'},ai:'ranged',hp:42,atk:10,spd:65,xp:14,g:9,w:40,h:40,line:'Será que eu sou suficiente?',desc:'Dispara dúvidas em linha reta.'},
{id:'culpa',name:'Culpa',look:{s:'spike',a:'#8a6a9a',b:'#3a2a47'},ai:'melee',hp:66,atk:13,spd:70,xp:17,g:10,w:46,h:50,line:'A culpa é sua.',desc:'Gruda em você e não larga.'},
{id:'silencio',name:'Silêncio',look:{s:'tall',a:'#d8d8e8',b:'#6a6a80'},ai:'teleporter',hp:50,atk:12,spd:85,xp:16,g:10,w:34,h:72,line:'...',desc:'Aparece atrás de você sem fazer barulho.'},
{id:'ruina',name:'Ruína',look:{s:'blob',a:'#6a5a4a',b:'#2a2118'},ai:'summoner',hp:90,atk:14,spd:50,xp:22,g:14,w:60,h:56,line:'Tudo desmorona.',desc:'Do entulho levanta pequenos ecos hostis.'},
{id:'eco',name:'Eco',mini:true,look:{s:'ghost',a:'#9a8ac8',b:'#4a3a78'},ai:'melee',hp:14,atk:6,spd:110,xp:2,g:0,w:24,h:26,line:'',desc:'Um resto de risada que virou ameaça.'}];
RP.data.enemyMap={};RP.data.enemies.forEach(function(e){RP.data.enemyMap[e.id]=e});
