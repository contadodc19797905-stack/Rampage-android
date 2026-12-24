RP.scenes.intro={music:'intro',enter:function(){RP.In.mode='none';this.s=RP.T.intro();this.i=0;this.n=0},
update:function(dt){this.n+=dt*28;var L=this.s[this.i].length;
 if(RP.In.p('act')||RP.In.taps.length){if(this.n<L)this.n=L;else{this.i++;this.n=0;if(this.i>=this.s.length){RP.Store.save();RP.SM.go('overworld')}}}},
draw:function(c){var W=RP.W,H=RP.H,U=RP.UI;c.fillStyle='#000';c.fillRect(0,0,W,H);var s=this.s[Math.min(this.i,this.s.length-1)];
 U.para(c,s.slice(0,this.n|0),W/2,H/2-50,W-200,24,'#e9dcff',34,'center');U.text(c,'Toque para continuar',W/2,H-30,14,'#6a5a8a','center')}};
