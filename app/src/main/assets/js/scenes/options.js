RP.scenes.options={enter:function(){RP.In.mode='none';this.rs=0},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI,S=RP.Store,cf=S.cfg,me=this;c.fillStyle='rgba(0,0,0,.75)';c.fillRect(0,0,W,H);U.panel(c,40,30,W-80,H-60,.97);U.text(c,'Opções',W/2,76,28,'#ffd6f0','center');
 [['Música','mus'],['Efeitos','sfx']].forEach(function(r,i){var y=110+i*70,k=r[1];U.text(c,r[0],70,y+30,20);
  if(U.btn(c,'-',230,y,56,46)){cf[k]=Math.max(0,Math.round((cf[k]-.1)*10)/10);S.saveCfg();RP.Au.vol();RP.Au.sfx('ui')}
  U.bar(c,300,y+12,W-640,22,cf[k],1,'#b98cff');U.text(c,Math.round(cf[k]*100)+'%',W-300,y+30,18,'#fff','center');
  if(U.btn(c,'+',W-260,y,56,46)){cf[k]=Math.min(1,Math.round((cf[k]+.1)*10)/10);S.saveCfg();RP.Au.vol();RP.Au.sfx('ui')}});
 if(U.btn(c,'Vibração: '+(cf.vib?'ligada':'desligada'),70,260,320,46)){cf.vib=!cf.vib;S.saveCfg();RP.In.vib(80)}
 if(U.btn(c,me.rs?'Tem certeza? Toque de novo':'Apagar progresso',70,320,320,46)){if(me.rs){S.reset();RP.G=null;U.toast('Progresso apagado');RP.SM.go('title')}else me.rs=1}
 if(U.btn(c,'Voltar',W/2-90,H-100,180,48))RP.SM.pop()}};
