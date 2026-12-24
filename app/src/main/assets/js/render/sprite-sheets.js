/* Player de animações para os sprites do Pixelbolt (dados em sprite-data.js; PNGs em assets/). */
(function(){
var D=RP.SprData||{}, HERO_ZOOM=2.0;
function imOf(A){return A&&RP.Spr&&RP.Spr.im?RP.Spr.im[A.img]:null}
function atlas(cat,id){return D[cat]&&D[cat][id]||null}
function animOf(A,name){return A&&A.anims?(A.anims[name]||A.anims.idle):null}
function animDur(A,name){var an=animOf(A,name);if(!an)return 0;var fl=an[1],tt=0;for(var i=0;i<fl.length;i++){var f=A.frames[fl[i]];tt+=f?f[4]:100}return tt}
function pick(A,name,elapsed){
 var an=animOf(A,name);if(!an)return null;
 var loop=an[0]===1,fl=an[1],tot=0,i,durs=[];
 for(i=0;i<fl.length;i++){var fr=A.frames[fl[i]];var d=fr?fr[4]:100;durs.push(d);tot+=d}
 if(tot<=0)return null;
 var e=elapsed||0;if(e<0)e=0;
 if(loop)e=e%tot;else if(e>=tot)e=tot-0.001;
 var acc=0,idx=fl.length-1;
 for(i=0;i<fl.length;i++){acc+=durs[i];if(e<acc){idx=i;break}}
 return A.frames[fl[idx]]||null;
}
function blit(c,im,f,x,y,s,flip,o){
 if(!f)return;
 var fw=f[2],fh=f[3],ax=f[5],ay=f[6];
 if(o.center){ax=fw/2;ay=fh/2}
 else if(o.anchor){ax=o.anchor[0];ay=o.anchor[1]}
 else if(ax<0||ay<0){ax=fw/2;ay=fh-(o.pad==null?1.5:o.pad)}
 c.save();
 c.imageSmoothingEnabled=false;
 c.translate(x,y);
 if(o.rot)c.rotate(o.rot);
 c.scale((flip?-1:1)*s,s);
 if(o.alpha!=null)c.globalAlpha*=o.alpha;
 c.drawImage(im,f[0],f[1],fw,fh,-ax,-ay,fw,fh);
 if(o.flash){
  c.globalCompositeOperation='lighter';
  c.globalAlpha*=0.75;
  c.drawImage(im,f[0],f[1],fw,fh,-ax,-ay,fw,fh);
  c.drawImage(im,f[0],f[1],fw,fh,-ax,-ay,fw,fh);
 }
 c.restore();
}
var HERO_ST={dead:'dead',hurt:'hurt',dash:'dodge',atk:'attack',finisher:'finisher',special:'special',jump:'jump',fall:'fall',walk:'walk',run:'run',block:'block',victory:'victory',interact:'interact',idle:'idle'};
var S=RP.Sheet={
 HERO_ZOOM:HERO_ZOOM,
 _hs:{},
 atlas:atlas,
 has:function(cat,id){return !!imOf(atlas(cat,id))},
 duration:function(cat,id,name){return animDur(atlas(cat,id),name)},
 draw:function(c,cat,id,name,elapsed,x,y,o){
  var A=atlas(cat,id),im=imOf(A);if(!im)return false;
  var f=pick(A,name,elapsed);if(!f)return false;
  o=o||{};
  blit(c,im,f,x,y,o.scale||1,!!o.flip,o);
  return true;
 },
 fx:function(c,id,name,elapsed,x,y,o){return this.draw(c,'fx',id,name,elapsed,x,y,o||{})},
 fxDur:function(id,name){return animDur(atlas('fx',id),name)},
 hero:function(c,id,x,y,st,t,f,sc,fl){
  var A=atlas('heroes',id),im=imOf(A);if(!im)return false;
  var name=HERO_ST[st]||'idle';if(!A.anims[name])name='idle';
  var H=S._hs[id]||(S._hs[id]={}),el=0;
  if(st==='atk'||st==='finisher'||st==='special'){
   el=Math.max(0,Math.min(1,t||0))*animDur(A,name)*0.94;
  }else{
   if(H.st!==st){H.st=st;H.t0=(t||0)*1000}
   el=(t||0)*1000-H.t0;
   if(st==='jump'){var jd=animDur(A,'jump');if(el>jd*0.62)el=jd*0.62}
  }
  var fr=pick(A,name,el);if(!fr)return false;
  blit(c,im,fr,x,y,HERO_ZOOM*(sc||1),(f||1)<0,{flash:!!fl});
  return true;
 },
 mon:function(c,key,lk,x,y,w,h,t,f,fl,boss,ent){
  var cat=null,id=null;
  if(key&&key.indexOf('chefe-')===0){cat='bosses';id=key.slice(6)}
  else if(key&&key.indexOf('inimigo-')===0){cat='enemies';id=key.slice(8)}
  if(!cat)return false;
  var A=atlas(cat,id),im=imOf(A);if(!im)return false;
  var name='idle',el=0;
  if(ent){
   if(ent.dead)name='dead';
   else if(ent.hurt>0)name='hurt';
   else if(cat==='bosses'){
    if(ent.tele>0||ent.chg>0||ent.slam||ent.rain>0||ent.drain>0)name='attack';
    else if(Math.abs(ent.vx||0)>10)name='move';
   }else{
    if(ent.st===1)name='attack';
    else if(ent.st===2)name='move';
    else if(Math.abs(ent.vx||0)>6)name='move';
   }
   if(!A.anims[name])name='idle';
   if(ent._an!==name){ent._an=name;ent._anT=t}
   el=((t||0)-(ent._anT||0))*1000;
  }else{
   el=(t||0)*1000;
  }
  if(name==='idle'||name==='move')el+=Math.abs((x||0)*7)%500+((f||1)<0?90:0);
  var fr=pick(A,name,el);if(!fr)return false;
  var s=(h/fr[3])*1.08;
  blit(c,im,fr,x,y,s,(f||0)<0,{flash:!!fl,pad:1.5});
  return true;
 }
};
})();
