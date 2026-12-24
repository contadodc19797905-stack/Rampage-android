(function(){var cv=RP.cv,In=RP.In={dx:0,dy:0,held:{},press:{},taps:[],drag:0,pos:{x:0,y:0},mode:'none',ptr:{},sb:null,sx:0,sy:0,kx:0,ky:0,keys:{},
p:function(n){return !!this.press[n]},
end:function(){this.press={};this.taps=[];this.drag=0},
vib:function(ms){if(RP.Store.cfg.vib&&navigator.vibrate){try{navigator.vibrate(ms)}catch(e){}}},
layout:function(){var W=RP.W,H=RP.H,m=this.mode,o={};
 if(m==='map')o.act=[W-110,H-110,46,'AGIR'];
 else if(m==='arcade'){o.fire=[W-100,H-100,46,'TIRO'];o.bomb=[W-210,H-70,34,'BOMBA']}
 else if(m==='combat'){o.atk=[W-100,H-100,46,'ATQ'];o.jump=[W-200,H-62,36,'PULO'];o.dash=[W-70,H-210,34,'DASH'];o.spec=[W-190,H-160,34,'ESP'];o.act=[W-290,H-58,28,'USAR']}
 if(m!=='none')o.pause=[W-36,36,22,'II'];return o},
drawCtl:function(c){if(this.mode==='none')return;c.save();var sb=this.sb,bx=sb?sb.x:110,by=sb?sb.y:RP.H-110;
 c.fillStyle='rgba(255,255,255,.1)';c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;c.beginPath();c.arc(bx,by,58,0,7);c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(sb?sb.px:bx,sb?sb.py:by,24,0,7);c.fill();
 var L=this.layout();for(var k in L){var b=L[k];c.fillStyle='rgba(255,255,255,'+(this.held[k]?.5:.2)+')';c.beginPath();c.arc(b[0],b[1],b[2],0,7);c.fill();c.stroke();c.fillStyle='#fff';c.font='bold '+Math.round(b[2]*.4)+'px monospace';c.textAlign='center';c.fillText(b[3],b[0],b[1]+b[2]*.14)}
 c.restore()}};
function pt(e){var r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*RP.W/r.width,y:(e.clientY-r.top)*RP.H/r.height}}
function axis(){In.dx=Math.max(-1,Math.min(1,In.kx+In.sx));In.dy=Math.max(-1,Math.min(1,In.ky+In.sy))}
cv.addEventListener('pointerdown',function(e){e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}
 var p=pt(e),o={x:p.x,y:p.y,sx:p.x,sy:p.y,role:'tap',moved:0};In.ptr[e.pointerId]=o;In.pos=p;
 if(In.mode!=='none'){var L=In.layout(),best=null;for(var k in L){var b=L[k];if(Math.hypot(p.x-b[0],p.y-b[1])<b[2]+10)best=k}
  if(best){o.role='btn';o.k=best;In.held[best]=true;In.press[best]=true}
  else if(p.x<RP.W*.55&&!In.sb){o.role='stick';In.sb={x:p.x,y:p.y,px:p.x,py:p.y}}
  else o.role='none'}});
cv.addEventListener('pointermove',function(e){var o=In.ptr[e.pointerId];if(!o)return;var p=pt(e);In.pos=p;
 if(o.role==='stick'&&In.sb){var dx=p.x-In.sb.x,dy=p.y-In.sb.y,R=58,d=Math.hypot(dx,dy);if(d>R){dx*=R/d;dy*=R/d;d=R}
  In.sb.px=In.sb.x+dx;In.sb.py=In.sb.y+dy;if(d/R<.22){In.sx=0;In.sy=0}else{In.sx=dx/R;In.sy=dy/R}axis()}
 else if(o.role==='tap'){In.drag+=p.y-o.y;o.moved+=Math.abs(p.y-o.y)+Math.abs(p.x-o.x);o.x=p.x;o.y=p.y}});
function up(e){var o=In.ptr[e.pointerId];if(!o)return;delete In.ptr[e.pointerId];
 if(o.role==='btn')In.held[o.k]=false;
 else if(o.role==='stick'){In.sb=null;In.sx=0;In.sy=0;axis()}
 else if(o.role==='tap'&&o.moved<14)In.taps.push({x:o.sx,y:o.sy})}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
var KM={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',KeyJ:'atk',KeyZ:'atk',Space:'jump',KeyK:'jump',KeyL:'dash',ShiftLeft:'dash',KeyU:'spec',KeyI:'spec',KeyE:'act',Enter:'act',KeyF:'act',Escape:'pause',KeyP:'pause'},AX={l:1,r:1,u:1,d:1};
addEventListener('keydown',function(e){var k=KM[e.code];if(!k)return;e.preventDefault();if(e.repeat)return;
 if(AX[k]){In.keys[k]=1;In.kx=(In.keys.r?1:0)-(In.keys.l?1:0);In.ky=(In.keys.d?1:0)-(In.keys.u?1:0);axis()}else{In.held[k]=true;In.press[k]=true}});
addEventListener('keyup',function(e){var k=KM[e.code];if(!k)return;if(AX[k]){In.keys[k]=0;In.kx=(In.keys.r?1:0)-(In.keys.l?1:0);In.ky=(In.keys.d?1:0)-(In.keys.u?1:0);axis()}else In.held[k]=false})})();
