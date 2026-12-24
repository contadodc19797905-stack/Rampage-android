RP.E={mkEnemy:function(d,k,x,o){o=o||{};var sc=o.sc||1,hm=1+(k-1)*.55,am=1+(k-1)*.4,
 e={key:'inimigo-'+d.id,id:d.id,name:o.name||d.name,look:d.look,ai:d.ai,x:x,y:RP.GY,w:d.w*sc,h:d.h*sc,vx:0,vy:0,hp:d.hp*hm*(o.hpx||1),atk:d.atk*am*(o.atkx||1),spd:d.spd,xp:d.xp*(o.xpx||1),g:d.g*(o.gx||1),face:-1,t:Math.random()*3,st:0,tm:1+Math.random()*2,jt:0,hurt:0,kx:0,dead:false,dt:0,mini:!!d.mini,cdm:1,fly:d.look.s==='ghost'||d.look.s==='eye',tp:0,onG:true};
 e.max=e.hp;if(e.fly)e.y=RP.GY-34;return e},
mkBoss:function(d,k,x){var hm=1+(k-1)*.275,am=1+(k-1)*.4,
 b={isB:true,key:'chefe-'+d.id,id:d.id,name:d.name,look:d.look,x:x,y:RP.GY,w:d.w,h:d.h,vx:0,vy:0,hp:d.hp*hm,atk:d.atk*am,spd:d.spd,xp:d.xp,g:d.g,pats:d.pat,lines:d.lines,dark:!!d.dark,ph:0,wait:2.2,tele:0,face:-1,t:0,hurt:0,kx:0,dead:false,dt:0,cdm:1,onG:true,tp:0};
 b.max=b.hp;return b}};
