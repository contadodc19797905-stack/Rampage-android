RP.Fx={p:[],n:[],r:[],sh:0,fl:null,freeze:0,
 burst:function(x,y,col,n,sp,g){for(var i=0;i<(n||12);i++){var a=Math.random()*6.283,s=Math.random()*(sp||200);this.p.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,l:.4+Math.random()*.5,c:col,s:2+Math.random()*3,g:g==null?500:g})}},
 num:function(x,y,t,c,b){this.n.push({x:x+(Math.random()-.5)*10,y:y,t:String(t),c:c||'#fff',l:.95,b:b})},
 ring:function(x,y,col,r0,r1,l){this.r.push({x:x,y:y,c:col||'#fff',r0:r0||4,r1:r1||80,l:l||.35,ml:l||.35})},
 stop:function(t){this.freeze=Math.max(this.freeze,t||.05)},
 shake:function(m){this.sh=Math.max(this.sh,m)},flash:function(c,a){this.fl={c:c,a:a}},
 clear:function(){this.p=[];this.n=[];this.r=[];this.sh=0;this.fl=null;this.freeze=0},
 ox:function(){return this.sh>0?(Math.random()-.5)*this.sh:0},
 update:function(dt){this.p.forEach(function(q){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(q.g==null?500:q.g)*dt;q.l-=dt});this.p=this.p.filter(function(q){return q.l>0});
  this.r.forEach(function(q){q.l-=dt});this.r=this.r.filter(function(q){return q.l>0});
  this.n.forEach(function(q){q.l-=dt});this.n=this.n.filter(function(q){return q.l>0});
  this.sh=Math.max(0,this.sh-dt*42);if(this.fl){this.fl.a-=dt*1.6;if(this.fl.a<=0)this.fl=null}if(this.freeze>0)this.freeze=Math.max(0,this.freeze-dt)},
 draw:function(c){
  this.r.forEach(function(q){var k=1-q.l/q.ml;c.globalAlpha=Math.max(0,q.l/q.ml*.8);c.strokeStyle=q.c;c.lineWidth=3*(1-k)+1;c.beginPath();c.arc(q.x,q.y,q.r0+(q.r1-q.r0)*k,0,7);c.stroke()});c.globalAlpha=1;
  this.p.forEach(function(q){c.globalAlpha=Math.max(0,Math.min(1,q.l*2));c.fillStyle=q.c;c.fillRect(Math.round(q.x-q.s/2),Math.round(q.y-q.s/2),q.s,q.s)});c.globalAlpha=1;
  this.n.forEach(function(q){var a=Math.max(0,Math.min(1,q.l*2.2));c.globalAlpha=a;var sz=q.b?24:16;c.font='bold '+sz+'px monospace';c.textAlign='center';c.fillStyle='#000';c.fillText(q.t,q.x+1.5,q.y-(.95-q.l)*46+1.5);c.fillStyle=q.c;c.fillText(q.t,q.x,q.y-(.95-q.l)*46)});c.globalAlpha=1},
 screen:function(c){if(this.fl){c.fillStyle=this.fl.c;c.globalAlpha=Math.max(0,Math.min(1,this.fl.a));c.fillRect(0,0,RP.W,RP.H);c.globalAlpha=1}}
};
