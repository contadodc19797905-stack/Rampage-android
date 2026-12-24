RP.SM={st:[],q:[],
go:function(n,a){this.q.push({t:'go',n:n,a:a})},push:function(n,a){this.q.push({t:'push',n:n,a:a})},pop:function(r){this.q.push({t:'pop',r:r})},
top:function(){return this.st[this.st.length-1]},
mus:function(s){if(s&&(s.mus||s.music))RP.Au.play(s.mus||s.music)},
apply:function(){while(this.q.length){var p=this.q.shift();
 if(p.t==='pop'){var o=this.st.pop();if(o&&o.leave)o.leave();var t=this.top();if(t){this.mus(t);if(t.resume)t.resume(p.r)}continue}
 var s=RP.scenes[p.n];if(!s){RP.err='cena ausente: '+p.n;continue}
 if(p.t==='go'){this.st.forEach(function(x){if(x.leave)x.leave()});this.st=[]}
 this.st.push(s);if(s.enter)s.enter(p.a);this.mus(s)}},
pauseKey:function(t){if(!t||t.noPause||t===RP.scenes.pause||t===RP.scenes.overworld||t===RP.scenes.phase)return;
 RP.In.press.pause=false;if(t===RP.scenes.menu||t===RP.scenes.options||t===RP.scenes.journal)this.pop();else this.push('pause',{ph:this.st.indexOf(RP.scenes.phase)>=0?1:0})},
start:function(){var me=this,last=performance.now();
 function f(n){var dt=Math.min(.05,(n-last)/1000),c=RP.ctx;last=n;
  try{var t=me.top();if(t&&!RP.portrait&&RP.In.p('pause'))me.pauseKey(t);if(t&&!RP.portrait&&t.update)t.update(dt);
   c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,RP.W,RP.H);
   var s0=0;for(var q=me.st.length-1;q>=0;q--)if(me.st[q].opaque){s0=q;break}
   for(var i=s0;i<me.st.length;i++){RP.UI.live=(i===me.st.length-1);c.save();me.st[i].draw(c);c.restore()}
   RP.UI.live=false;RP.In.drawCtl(c);RP.UI.drawToast(c);
   if(RP.err){c.fillStyle='#f66';c.font='12px monospace';c.textAlign='left';c.fillText(RP.err,6,RP.H-6)}
  }catch(e){RP.err=e.message+' '+String(e.stack||'').split('\n')[1]}
  RP.In.end();me.apply();requestAnimationFrame(f)}
 requestAnimationFrame(f)}};
