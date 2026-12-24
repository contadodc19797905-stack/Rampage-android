(function(){var c=RP.cv=document.getElementById('c');RP.ctx=c.getContext('2d');
function fit(){var iw=innerWidth,ih=innerHeight;RP.portrait=ih>iw&&!RP.forcePort;RP.H=540;RP.W=Math.round(540*RP.U.clamp(iw/ih,1.5,2.4));c.width=RP.W;c.height=RP.H;var s=Math.min(iw/RP.W,ih/RP.H);c.style.width=RP.W*s+'px';c.style.height=RP.H*s+'px';c.style.left=(iw-RP.W*s)/2+'px';c.style.top=(ih-RP.H*s)/2+'px';RP.ctx.imageSmoothingEnabled=false}
function lock(){try{screen.orientation.lock('landscape').catch(function(){})}catch(e){}}
var did=0;function fs(){if(did)return;did=1;var d=document.documentElement,r=d.requestFullscreen||d.webkitRequestFullscreen;try{var p=r&&r.call(d);if(p&&p.then)p.then(lock).catch(function(){})}catch(e){}lock()}
var rb=document.getElementById('rotbtn');if(rb)rb.addEventListener('click',function(){RP.forcePort=true;document.body.classList.add('force');fit()});
addEventListener('pointerup',fs);addEventListener('keydown',fs);addEventListener('resize',fit);addEventListener('orientationchange',function(){setTimeout(fit,250)});fit()})();
