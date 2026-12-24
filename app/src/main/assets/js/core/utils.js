RP.U={clamp:function(v,a,b){return v<a?a:v>b?b:v},lerp:function(a,b,t){return a+(b-a)*t},
rnd:function(a,b){return a+Math.random()*(b-a)},pick:function(a){return a[Math.floor(Math.random()*a.length)]},
hit:function(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y},
hsl:function(h,s,l){return 'hsl('+h+','+s+'%,'+l+'%)'},
seg:function(px,py,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(px-(ax+t*dx),py-(ay+t*dy))}};
