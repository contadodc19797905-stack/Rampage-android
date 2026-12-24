(function(){var SL=[['weapon','Arma'],['armor','Armadura'],['acc','Acessório'],['relic','Relíquia']];
function tb(c,s,x,y,w,h,on){var U=RP.UI;c.fillStyle=on?'#5a3a9a':'#241b3d';c.fillRect(x,y,w,h);c.strokeStyle=on?'#ffd27a':'#5a4a80';c.lineWidth=2;c.strokeRect(x+1,y+1,w-2,h-2);U.text(c,s,x+w/2,y+h/2+5,16,on?'#fff':'#b9a9d9','center');if(U.tap(x,y,w,h)){RP.Au.sfx('ui');return true}return false}
RP.scenes.menu={music:'menu',tab:'status',t:0,
enter:function(a){RP.In.mode='none';this.tab=(a&&a.tab)||'status';this.t=0;RP.InvMenu.open()},
resume:function(){RP.In.mode='none'},
update:function(dt){this.t+=dt;if(RP.In.p('pause'))RP.SM.pop()},
cont:function(){var S=RP.SM,st=S.st,n=st.length;if(n>=2&&st[n-2]===RP.scenes.pause){S.pop();S.pop()}else S.pop()},
addPt:function(k){var G=RP.G;if(!G||G.ap<=0)return;G.pts[k]++;G.ap--;RP.Prog.refresh();RP.Store.save();RP.Au.sfx('ui');RP.UI.toast(RP.attrName[k]+' +'+(k==='hp'?10:1)+' (restam '+G.ap+' pontos)');
 var p=RP.InvMenu.liveP();if(p){p.hp=Math.min(p.hp,RP.S.maxHp);p.mp=Math.min(p.mp,RP.S.maxMp);p.st=Math.min(p.st,RP.S.maxSt)}},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,G=RP.G,me=this,x=16,y=14,w=W-32,h=H-28;
 c.fillStyle='rgba(6,3,14,.84)';c.fillRect(0,0,W,H);
 U.panel(c,x,y,w,h,.95);
 U.text(c,'Menu',x+20,y+36,24,'#ffd6f0');
 if(G)U.text(c,'Nível '+G.lv+'/'+RP.MAXLV+'   Moedas '+G.coins+'   Laço '+G.bond,W-x-20,y+36,15,'#ffe9a8','right');
 var sx=x+16,sy=y+56,sw=200,sh=46;
 var B=[['Continuar',function(){me.cont()}],['Status/Itens',function(){me.tab=me.tab==='status'?'itens':'status';RP.InvMenu.open();RP.Au.sfx('ui')}],['Diário de Viagem',function(){RP.SM.push('journal')}],['Salvar',function(){if(!RP.G){U.toast('Nada para salvar');return}if(RP.Store.save())U.toast('Jogo salvo');else U.toast('Não foi possível salvar')}],['Opções',function(){RP.SM.push('options')}],['Sair para o título',function(){if(RP.G)RP.Store.save();RP.SM.go('title')}]];
 B.forEach(function(b,i){if(U.btn(c,b[0],sx,sy+i*54,sw,sh))b[1]()});
 var tp=RP.T.tips[Math.floor(me.t/7)%RP.T.tips.length],ty=sy+B.length*54+6,tbH=y+h-14-ty;
 U.panel(c,sx,ty,sw,tbH,.5);U.text(c,'Dica do Sábio',sx+10,ty+22,12,'#ffd27a');U.para(c,tp,sx+10,ty+40,sw-20,11,'#cbb8ff',15);
 var cx=sx+sw+14,cy=y+56,cw=W-x-16-cx,ch=y+h-16-cy;
 if(!G){U.panel(c,cx,cy,cw,ch,.5);U.text(c,'Nenhuma jornada em andamento',cx+cw/2,cy+ch/2-20,20,'#ffd6f0','center');U.para(c,'Volte ao título e comece um novo jogo para ver status e itens.',cx+cw/2,cy+ch/2+8,cw-80,14,'#b9a9d9',20,'center');return}
 if(tb(c,'Status',cx,cy,130,36,me.tab==='status'))me.tab='status';
 if(tb(c,'Itens',cx+140,cy,130,36,me.tab==='itens')){me.tab='itens';RP.InvMenu.open()}
 var by=cy+46,bh=ch-46;
 if(me.tab==='itens'){RP.InvMenu.draw(c,cx,by,cw,bh);return}
 U.panel(c,cx,by,cw,bh,.5);
 var ix=cx+14,iy=by+14,iw=cw-28,lw=Math.floor(iw*.45),rx=ix+lw+14,rw=iw-lw-14,S=RP.S,p=RP.InvMenu.liveP();
 var hp=p?p.hp:S.maxHp,mp=p?p.mp:S.maxMp,stm=p?p.st:S.maxSt,d=RP.data.heroes[G.hero],need=RP.Prog.need(G.lv);
 RP.Spr.hero(c,G.hero,ix+46,iy+130,'idle',me.t,1,1.8);
 U.text(c,d.name,ix+94,iy+38,20,'#ffd6f0');
 U.text(c,'Nível '+G.lv+' / '+RP.MAXLV,ix+94,iy+60,13,'#e9dcff');
 U.bar(c,ix+94,iy+70,lw-98,8,G.xp,need,'#8fd0ff');
 U.text(c,G.lv>=RP.MAXLV?'Nível máximo':'XP '+G.xp+' / '+need,ix+94,iy+94,11,'#9a8fb5');
 var vit=[['Vida',hp,S.maxHp,'#d9455a','#ffb3c0'],['Mana',mp,S.maxMp,'#4a8ae0','#9fd4ff'],['Stamina',stm,S.maxSt,'#e0c04a','#ffe9a8']];
 vit.forEach(function(v,i){var vy=iy+140+i*34;U.text(c,v[0],ix,vy+10,12,v[4]);U.text(c,Math.ceil(v[1])+'/'+Math.round(v[2]),ix+lw,vy+10,12,'#fff','right');U.bar(c,ix,vy+14,lw,8,v[1],v[2],v[3])});
 var ey=iy+250;U.text(c,'Equipados',ix,ey,13,'#ffd27a');
 SL.forEach(function(s,i){var id=G.eq[s[0]],it=id&&RP.data.itemMap[id];U.text(c,s[1]+': '+(it?it.name:'Nenhum'),ix,ey+20+i*19,11,it?'#e9dcff':'#6f6390')});
 U.text(c,'Atributos',rx,iy+12,13,'#ffd27a');U.text(c,'Pontos: '+G.ap,rx+rw,iy+12,13,G.ap>0?'#9fffa8':'#9a8fb5','right');
 RP.attrs.forEach(function(k,i){var ry=iy+30+i*30,val=k==='hp'?d.base.hp+G.pts.hp*10:RP.Prog.attr(k);
  U.text(c,RP.attrName[k],rx,ry+17,13,'#ddd');U.text(c,String(Math.round(val)),rx+rw-42,ry+17,13,'#fff','right');
  if(U.btn(c,'+',rx+rw-32,ry-1,32,24,G.ap>0))me.addPt(k)});
 var cy2=iy+236;U.text(c,'Combate',rx,cy2,13,'#ffd27a');
 var cs=[['Ataque',Math.round(S.dmg)],['Defesa',Math.round(S.def)],['Crítico',S.crit.toFixed(1)+'%'],['Velocidade',Math.round(S.spd)],['Especial','x'+S.spm.toFixed(1)],['Custo do dash',S.dCost]],colw=Math.floor(rw/2);
 cs.forEach(function(s,i){var lx=rx+(i%2)*colw,yy=cy2+20+Math.floor(i/2)*20;U.text(c,s[0],lx,yy,12,'#9a8fb5');U.text(c,String(s[1]),lx+colw-12,yy,12,'#fff','right')});
 var jy=iy+322;U.text(c,'Jornada',rx,jy,13,'#ffd27a');
 var dn=0;Object.keys(G.done).forEach(function(k){if(G.done[k])dn++});
 U.text(c,'Moedas '+G.coins+'   Laço '+G.bond+'   Memórias '+G.mem.length+'/15',rx,jy+18,10,'#cbb8ff');
 U.text(c,'Fases concluídas '+dn+'/30   Equipamentos '+Object.keys(G.eq).length+'/4',rx,jy+33,10,'#cbb8ff');
}}})();
