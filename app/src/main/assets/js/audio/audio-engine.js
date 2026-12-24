(function(){
var SC={min:[0,2,3,5,7,8,10],maj:[0,2,4,5,7,9,11],phr:[0,1,3,5,7,8,10],dor:[0,2,3,5,7,9,10]};
var P={title:[68,57,'min',0,'triangle'],charselect:[84,60,'maj',0,'triangle'],intro:[56,52,'min',0,'sine'],map:[96,62,'maj',0,'square'],quiz:[112,64,'maj',1,'square'],shop:[100,65,'maj',0,'triangle'],menu:[72,55,'min',0,'triangle'],pause:[60,53,'min',0,'sine'],guild:[92,55,'dor',0,'triangle'],minigame:[132,60,'maj',1,'square'],victory:[120,67,'maj',1,'square'],defeat:[50,48,'phr',0,'sine'],ending:[62,60,'maj',0,'triangle'],credits:[70,57,'min',0,'triangle'],
 vila:[104,60,'maj',0,'triangle'],floresta:[72,54,'dor',0,'sine'],reino:[64,50,'min',0,'triangle'],ilhas:[118,65,'maj',1,'triangle'],abismo:[48,43,'phr',0,'sawtooth'],tavern:[108,57,'maj',0,'square'],castle:[58,49,'min',0,'sine'],hut:[88,60,'maj',0,'triangle'],refuge:[52,46,'min',0,'sine']};
var X={hit:[260,90,.09,'square',.3],crit:[600,150,.14,'sawtooth',.35],jump:[280,620,.12,'square',.18],dash:[240,60,.16,'sawtooth',.22],spec:[900,180,.35,'sawtooth',.3],hurt:[180,50,.28,'sawtooth',.35],coin:[880,1400,.12,'square',.2],ui:[620,760,.06,'square',.15],buy:[700,1100,.2,'triangle',.3],boss:[110,40,.8,'sawtooth',.4],die:[200,30,.6,'sawtooth',.35],pot:[400,900,.25,'sine',.3],
 blip:[720,560,.028,'square',.06],step:[150,90,.045,'triangle',.07],quest:[520,900,.25,'triangle',.24],ach:[660,1300,.3,'square',.26],secret:[300,1400,.35,'sawtooth',.22],beacon:[880,1200,.45,'sine',.24],bell:[220,110,.9,'sine',.4],door:[180,90,.18,'square',.2],whisper:[90,60,.45,'sine',.26],swing:[420,180,.08,'sawtooth',.11],memory:[500,800,.3,'sine',.2],open:[300,700,.15,'triangle',.18],shrine:[620,1000,.4,'sine',.2],perfect:[980,1320,.18,'triangle',.26],bossstep:[150,45,.3,'sawtooth',.3]};
var AMB={village:[680,.07,.085,0],forest:[900,.11,.065,0],ruins:[320,.06,.09,0],wind:[520,.14,.08,0],abyss:[130,.045,.13,1],hearth:[460,.05,.06,2],hall:[240,.04,.07,0]};
function hash(s){var h=7;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function theme(n){var b=P[n],h=hash(n);
 if(!b){if(n.indexOf('fase-')===0){var k=parseInt(n.slice(5))||1,reg=k<=6?'vila':k<=12?'floresta':k<=18?'reino':k<=24?'ilhas':'abismo',base=P[reg];b=[base[0]+(k%3)*4,base[1]+(k%5)-2,base[2],base[3],base[4]]}else if(n.indexOf('chefe-')===0){var kk=parseInt(n.slice(6))||1;b=[104+kk*2,45+kk*2,'phr',1,'sawtooth']}else b=P.menu}
 var r=h,mel=[],d=4+h%3;function rn(){r=(r*1103515245+12345)>>>0;return r/4294967296}
 for(var i=0;i<16;i++){var x=rn();if(x<.2)mel.push(null);else{d+=x<.45?-1:x<.7?1:x<.8?2:x<.9?-2:0;d=Math.max(0,Math.min(9,d));mel.push(d)}}
 return{bpm:b[0],root:b[1],sc:SC[b[2]],mel:mel,bass:b[2]==='maj'?[0,-3,-2,-4]:[0,-2,-4,-3],perc:b[3],w:b[4]}}
var A=RP.Au={ctx:null,cur:null,want:null,mp3:{},el:null,th:null,step:0,nt:0,iv:null,ambKind:null,ambNode:null,ambMaster:null,ambBuf:null,drone:null,
 init:function(){if(this.ctx)return;try{var C=window.AudioContext||window.webkitAudioContext,c=this.ctx=new C();this.mg=c.createGain();this.mg.connect(c.destination);this.sg=c.createGain();this.sg.connect(this.mg);this.mus=c.createGain();this.mus.connect(this.mg);this.ambMaster=c.createGain();this.ambMaster.connect(this.mg);
  var b=c.createBuffer(1,4410,44100),d=b.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.nb=b;this.vol();c.resume();if(this.want){var w=this.want;this.cur=null;this.play(w)}if(this.ambKind){var k=this.ambKind;this.ambKind=null;this.amb(k)}}catch(e){}},
 vol:function(){var s=RP.Store.cfg;if(this.ctx){this.mus.gain.value=s.mus*.7;this.sg.gain.value=s.sfx;if(this.ambMaster)this.ambMaster.gain.value=s.mus*.9}if(this.el)this.el.volume=s.mus},
 probe:function(l){l.forEach(function(n){try{fetch('musica/'+n+'.mp3',{method:'HEAD'}).then(function(r){if(r.ok)A.mp3[n]=true}).catch(function(){})}catch(e){}})},
 stopAmb:function(){if(this.ambNode){try{this.ambNode.stop()}catch(e){}this.ambNode=null}if(this.drone){try{this.drone.stop()}catch(e){}this.drone=null}this.ambKind=null},
 amb:function(kind){if(this.ambKind===kind)return;this.stopAmb();this.ambKind=kind||null;if(!this.ctx||!kind)return;var a=AMB[kind];if(!a)return;
  var c=this.ctx;
  try{
   if(!this.ambBuf){var len=44100*4,b=c.createBuffer(1,len,44100),d=b.getChannelData(0);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(.6+.4*Math.sin(i/9000));this.ambBuf=b}
   var s=c.createBufferSource();s.buffer=this.ambBuf;s.loop=true;var f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=a[0];f.Q.value=.6;var g=c.createGain();g.gain.value=a[2];var lfo=c.createOscillator();lfo.frequency.value=a[1];var lg=c.createGain();lg.gain.value=a[2]*.55;lfo.connect(lg);lg.connect(g.gain);s.connect(f);f.connect(g);g.connect(this.ambMaster);s.start();lfo.start();
   this.ambNode={stop:function(){try{s.stop();lfo.stop()}catch(e){}}};
   if(a[3]===1){var o=c.createOscillator(),og=c.createGain();o.type='sine';o.frequency.value=49;og.gain.value=.05;var l2=c.createOscillator(),l2g=c.createGain();l2.frequency.value=.09;l2g.gain.value=.025;l2.connect(l2g);l2g.connect(og.gain);o.connect(og);og.connect(this.ambMaster);o.start();l2.start();this.drone={stop:function(){try{o.stop();l2.stop()}catch(e){}}}}
   if(a[3]===2){var o2=c.createOscillator(),og2=c.createGain();o2.type='triangle';o2.frequency.value=92;og2.gain.value=.025;o2.connect(og2);og2.connect(this.ambMaster);o2.start();this.drone={stop:function(){try{o2.stop()}catch(e){}}}}
  }catch(e){}},
 play:function(n){this.want=n;if(!this.ctx||n===this.cur)return;this.stopAmb();this.cur=n;if(this.iv){clearInterval(this.iv);this.iv=null}this.th=null;if(this.el){this.el.pause();this.el=null}
  if(this.mp3[n]){var e=this.el=new Audio('musica/'+n+'.mp3');e.loop=true;e.volume=RP.Store.cfg.mus;e.play().catch(function(){});return}
  this.th=theme(n);this.step=0;this.nt=this.ctx.currentTime+.1;this.iv=setInterval(function(){A.tick()},90)},
 dg:function(t,d){var m=t.root+t.sc[((d%7)+7)%7]+12*Math.floor(d/7);return 440*Math.pow(2,(m-69)/12)},
 tick:function(){var c=this.ctx,t=this.th;if(!t||!c||!t.mel)return;var sd=60/t.bpm/2;
  while(this.nt<c.currentTime+.25){var i=this.step,m=t.mel[i%16];
   if(m!=null)this.nn(this.dg(t,m),this.nt,sd*1.7,t.w,.1);
   if(i%4===0)this.nn(this.dg(t,t.bass[(i>>2)%4]-7),this.nt,sd*3.6,'triangle',.2);
   if(t.perc){if(i%4===0)this.kick(this.nt);else if(i%2===1)this.hat(this.nt)}
   this.nt+=sd;this.step++}},
 nn:function(f,t,d,w,v){var c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(this.mus);o.start(t);o.stop(t+d+.02)},
 kick:function(t){var c=this.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(this.mus);o.start(t);o.stop(t+.16)},
 hat:function(t){var c=this.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=this.nb;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s.connect(g);g.connect(this.mus);s.start(t)},
 sfx:function(n){if(!this.ctx)return;if(n==='level'){[523,659,784,1047].forEach(function(f,i){A.sn(f,f,.15,'square',.25,i*.1)});return}var x=X[n];if(x)this.sn(x[0],x[1],x[2],x[3],x[4],0)},
 sn:function(f,e,d,w,v,dl){var c=this.ctx,t=c.currentTime+dl,o=c.createOscillator(),g=c.createGain();o.type=w;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,e),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(this.sg);o.start(t);o.stop(t+d+.02)}
};
addEventListener('pointerup',function(){A.init()});addEventListener('keydown',function(){A.init()});
setInterval(function(){var c=A.ctx;if(!c)return;if(RP.portrait){if(c.state==='running')c.suspend()}else if(c.state==='suspended')c.resume()},600)})();
