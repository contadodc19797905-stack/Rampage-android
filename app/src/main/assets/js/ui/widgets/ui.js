RP.UI={live:false,msg:'',mt:0,toasts:[],
 text:function(c,s,x,y,sz,col,al,bo){c.font=(bo===false?'':'bold ')+sz+'px monospace';c.fillStyle=col||'#fff';c.textAlign=al||'left';c.textBaseline='alphabetic';c.fillText(s,x,y)},
 wrap:function(c,s,mw,sz){c.font='bold '+sz+'px monospace';var ls=[],l='';String(s).split(' ').forEach(function(w){var t=l?l+' '+w:w;if(c.measureText(t).width>mw&&l){ls.push(l);l=w}else l=t});if(l)ls.push(l);return ls},
 para:function(c,s,x,y,mw,sz,col,lh,al){var ls=this.wrap(c,s,mw,sz);for(var i=0;i<ls.length;i++)this.text(c,ls[i],x,y+i*(lh||sz*1.3),sz,col,al||'left');return ls.length},
 panel:function(c,x,y,w,h,a,bc){c.fillStyle='rgba(12,8,24,'+(a==null?.88:a)+')';c.fillRect(x,y,w,h);c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x+2,y+2,w-4,2);c.strokeStyle=bc||'#b98cff';c.lineWidth=2;c.strokeRect(x+1,y+1,w-2,h-2);c.fillStyle=bc||'#b98cff';c.fillRect(x+1,y+1,6,2);c.fillRect(x+1,y+1,2,6);c.fillRect(x+w-7,y+h-3,6,2);c.fillRect(x+w-3,y+h-7,2,6)},
 tap:function(x,y,w,h){if(!this.live)return false;var T=RP.In.taps;for(var i=0;i<T.length;i++){var t=T[i];if(!t.u&&t.x>=x&&t.x<=x+w&&t.y>=y&&t.y<=y+h){t.u=1;return true}}return false},
 btn:function(c,s,x,y,w,h,on){var d=on===false;c.fillStyle=d?'#221d30':'#33245e';c.fillRect(x,y,w,h);if(!d){c.fillStyle='rgba(185,140,255,.18)';c.fillRect(x+2,y+2,w-4,Math.max(3,h*.35))}c.strokeStyle=d?'#4a4358':'#d9b8ff';c.lineWidth=2;c.strokeRect(x+1,y+1,w-2,h-2);this.text(c,s,x+w/2,y+h/2+6,Math.min(18,h*.42),d?'#6e6880':'#fff','center');if(!d&&this.tap(x,y,w,h)){RP.Au.sfx('ui');return true}return false},
 bar:function(c,x,y,w,h,v,m,col){c.fillStyle='#120e1e';c.fillRect(x,y,w,h);var f=Math.max(0,Math.min(1,m?v/m:0));if(f>0){c.fillStyle=col;c.fillRect(x,y,w*f,h);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(x,y,w*f,Math.max(1,h*.3))}c.strokeStyle='rgba(0,0,0,.8)';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1)},
 toast:function(s,kind){this.toasts.push({s:String(s),k:kind||'info',t:kind==='ach'?3.2:2.5});if(this.toasts.length>7)this.toasts.shift()},
 drawToast:function(c){var now=performance.now(),dt=Math.min(.1,(now-(this._lt||now))/1000);this._lt=now;if(!this.toasts.length){this.mt=0;return}var q=this.toasts[0];this.msg=q.s;this.mt=q.t;q.t-=dt;if(q.t<=0){this.toasts.shift();return}
  var col=q.k==='ach'?'#ffe27a':q.k==='quest'?'#c8a8ff':'#ffe9a8',tag=q.k==='ach'?'CONQUISTA':q.k==='quest'?'MISSÃO':'';
  c.font='bold 15px monospace';var tw=Math.min(RP.W-80,Math.max(260,c.measureText(q.s).width+(tag?90:0)+44)),x=(RP.W-tw)/2,y=12;
  c.fillStyle='rgba(10,6,20,.92)';c.fillRect(x,y,tw,40);c.strokeStyle=col;c.lineWidth=2;c.strokeRect(x+1,y+1,tw-2,38);
  if(tag)this.text(c,tag,x+14,y+25,11,col);
  this.text(c,q.s,x+tw/2+(tag?32:0),y+26,15,'#fff','center')},
 dbox:function(c,who,txt){var W=RP.W,H=RP.H;this.panel(c,16,H-176,W-32,160,.93);if(who)this.text(c,who,36,H-146,20,'#ffd27a');this.para(c,txt,36,H-116,W-72,19,'#fff',26);if((Date.now()/400|0)%2)this.text(c,'>',W-40,H-30,22,'#ffd27a','right')},
 sc:function(o,x,y,w,h,dt){if(!this.live)return;var P=RP.In.pos;if(RP.In.drag&&P.x>=x&&P.x<=x+w&&P.y>=y&&P.y<=y+h)o.y-=RP.In.drag;if(o.vy){o.y+=o.vy*(dt||.016);o.vy*=.9}o.y=Math.max(0,Math.min(o.max||0,o.y))},
 vignette:function(c,a){var W=RP.W,H=RP.H,g=c.createRadialGradient(W/2,H/2,H*.32,W/2,H/2,H*.78);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(a==null?.42:a)+')');c.fillStyle=g;c.fillRect(0,0,W,H)},
 keycap:function(c,s,x,y,on){c.fillStyle=on?'rgba(255,226,122,.28)':'rgba(20,14,34,.72)';c.fillRect(x,y,30,26);c.strokeStyle=on?'#ffe27a':'#8a7aac';c.lineWidth=1;c.strokeRect(x+.5,y+.5,29,25);this.text(c,s,x+15,y+18,13,on?'#fff':'#cbb8ff','center')}
};
