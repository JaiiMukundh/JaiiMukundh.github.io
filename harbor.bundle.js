(()=>{function Ec(r,t,e,n){let i=n-e,s=[[0,0],[e,4850],[e+i*.225,6850],[e+i*.467,9100],[e+i*.592,10200],[n,13100],[Math.max(t,n+1),14200]];function o(c,u){for(let h=1;h<s.length;h++){let f=s[h-1],d=s[h];if(c>d[u])continue;let p=Math.max(0,c-f[u])/Math.max(.001,d[u]-f[u]);return f[1-u]+(d[1-u]-f[1-u])*p}return s.at(-1)[1-u]}let a=o(r,0);return{duration:o(t,0)-a,position:c=>Math.min(t,o(a+c,1))}}function D0(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function G2(r,t,e){return t&&D0(r.prototype,t),e&&D0(r,e),r}var zn,Pc,V2,Si,ts,es,Co,F0,Ls,Ro,U0,Cr,sr,O0,B0=function(){return zn||typeof window<"u"&&(zn=window.gsap)&&zn.registerPlugin&&zn},k0=1,Eo=[],ge=[],or=[],Ga=Date.now,Df=function(t,e){return e},H2=function(){var t=Ro.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,ge),i.push.apply(i,or),ge=n,or=i,Df=function(o,a){return e[o](a)}},Pr=function(t,e){return~or.indexOf(t)&&or[or.indexOf(t)+1][e]},Va=function(t){return!!~U0.indexOf(t)},hi=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},ui=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Cc="scrollLeft",Rc="scrollTop",Nf=function(){return Cr&&Cr.isPressed||ge.cache++},Ic=function(t,e){var n=function i(s){if(s||s===0){k0&&Si.history.scrollRestoration!=="manual"&&(Si.history.scrollRestoration="manual");var o=Cr&&Cr.isPressed;s=i.v=Math.round(s)||(Cr&&Cr.iOS?1:0),t(s),i.cacheID=ge.cache,o&&Df("ss",s)}else(e||ge.cache!==i.cacheID||Df("ref"))&&(i.cacheID=ge.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Kn={s:Cc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ic(function(r){return arguments.length?Si.scrollTo(r,_n.sc()):Si.pageXOffset||ts[Cc]||es[Cc]||Co[Cc]||0})},_n={s:Rc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Kn,sc:Ic(function(r){return arguments.length?Si.scrollTo(Kn.sc(),r):Si.pageYOffset||ts[Rc]||es[Rc]||Co[Rc]||0})},fi=function(t,e){return(e&&e._ctx&&e._ctx.selector||zn.utils.toArray)(t)[0]||(typeof t=="string"&&zn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},W2=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},Rr=function(t,e){var n=e.s,i=e.sc;Va(t)&&(t=ts.scrollingElement||es);var s=ge.indexOf(t),o=i===_n.sc?1:2;!~s&&(s=ge.push(t)-1),ge[s+o]||hi(t,"scroll",Nf);var a=ge[s+o],l=a||(ge[s+o]=Ic(Pr(t,n),!0)||(Va(t)?i:Ic(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=zn.getProperty(t,"scrollBehavior")==="smooth"),l},Lc=function(t,e,n){var i=t,s=t,o=Ga(),a=o,l=e||50,c=Math.max(500,l*3),u=function(p,m){var g=Ga();m||g-o>l?(s=i,i=p,a=o,o=g):n?i+=p:i=s+(p-s)/(g-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},f=function(p){var m=a,g=s,_=Ga();return(p||p===0)&&p!==i&&u(p),o===a||_-a>c?0:(i+(n?g:-g))/((n?_:o)-m)*1e3};return{update:u,reset:h,getVelocity:f}},za=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},N0=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},z0=function(){Ro=zn.core.globals().ScrollTrigger,Ro&&Ro.core&&H2()},G0=function(t){return zn=t||B0(),!Pc&&zn&&typeof document<"u"&&document.body&&(Si=window,ts=document,es=ts.documentElement,Co=ts.body,U0=[Si,ts,es,Co],V2=zn.utils.clamp,O0=zn.core.context||function(){},Ls="onpointerenter"in Co?"pointer":"mouse",F0=an.isTouch=Si.matchMedia&&Si.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Si||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,sr=an.eventTypes=("ontouchstart"in es?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in es?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return k0=0},500),Pc=1),Ro||z0(),Pc};Kn.op=_n;ge.cache=0;var an=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){Pc||G0(zn)||console.warn("Please gsap.registerPlugin(Observer)"),Ro||z0();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,p=n.wheelSpeed,m=n.event,g=n.onDragStart,_=n.onDragEnd,x=n.onDrag,v=n.onPress,S=n.onRelease,T=n.onRight,b=n.onLeft,y=n.onUp,M=n.onDown,A=n.onChangeX,w=n.onChangeY,R=n.onChange,P=n.onToggleX,z=n.onToggleY,O=n.onHover,X=n.onHoverEnd,J=n.onMove,H=n.ignoreCheck,ot=n.isNormalizer,K=n.onGestureStart,D=n.onGestureEnd,st=n.onWheel,Ct=n.onEnable,Ut=n.onDisable,nt=n.onClick,It=n.scrollSpeed,U=n.capture,G=n.allowClicks,W=n.lockAxis,it=n.onLockAxis;this.target=a=fi(a)||es,this.vars=n,d&&(d=zn.utils.toArray(d)),i=i||1e-9,s=s||0,p=p||1,It=It||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Si.getComputedStyle(Co).lineHeight)||22);var bt,gt,_t,lt,V,k,I,L=this,B=0,$=0,Y=n.passive||!u&&n.passive!==!1,ht=Rr(a,Kn),St=Rr(a,_n),Tt=ht(),E=St(),tt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&sr[0]==="pointerdown",et=Va(a),ut=a.ownerDocument||ts,Q=[0,0,0],Mt=[0,0,0],vt=0,Lt=function(){return vt=Ga()},F=function(Vt,Et){return(L.event=Vt)&&d&&W2(Vt.target,d)||Et&&tt&&Vt.pointerType!=="touch"||H&&H(Vt,Et)},C=function(){L._vx.reset(),L._vy.reset(),gt.pause(),h&&h(L)},rt=function(){var Vt=L.deltaX=N0(Q),Et=L.deltaY=N0(Mt),wt=Math.abs(Vt)>=i,Ht=Math.abs(Et)>=i;R&&(wt||Ht)&&R(L,Vt,Et,Q,Mt),wt&&(T&&L.deltaX>0&&T(L),b&&L.deltaX<0&&b(L),A&&A(L),P&&L.deltaX<0!=B<0&&P(L),B=L.deltaX,Q[0]=Q[1]=Q[2]=0),Ht&&(M&&L.deltaY>0&&M(L),y&&L.deltaY<0&&y(L),w&&w(L),z&&L.deltaY<0!=$<0&&z(L),$=L.deltaY,Mt[0]=Mt[1]=Mt[2]=0),(lt||_t)&&(J&&J(L),_t&&(g&&_t===1&&g(L),x&&x(L),_t=0),lt=!1),k&&!(k=!1)&&it&&it(L),V&&(st(L),V=!1),bt=0},Pt=function(Vt,Et,wt){Q[wt]+=Vt,Mt[wt]+=Et,L._vx.update(Vt),L._vy.update(Et),c?bt||(bt=requestAnimationFrame(rt)):rt()},mt=function(Vt,Et){W&&!I&&(L.axis=I=Math.abs(Vt)>Math.abs(Et)?"x":"y",k=!0),I!=="y"&&(Q[2]+=Vt,L._vx.update(Vt,!0)),I!=="x"&&(Mt[2]+=Et,L._vy.update(Et,!0)),c?bt||(bt=requestAnimationFrame(rt)):rt()},Rt=function(Vt){if(!F(Vt,1)){Vt=za(Vt,u);var Et=Vt.clientX,wt=Vt.clientY,Ht=Et-L.x,At=wt-L.y,Zt=L.isDragging;L.x=Et,L.y=wt,(Zt||(Ht||At)&&(Math.abs(L.startX-Et)>=s||Math.abs(L.startY-wt)>=s))&&(_t||(_t=Zt?2:1),Zt||(L.isDragging=!0),mt(Ht,At))}},Dt=L.onPress=function(Ot){F(Ot,1)||Ot&&Ot.button||(L.axis=I=null,gt.pause(),L.isPressed=!0,Ot=za(Ot),B=$=0,L.startX=L.x=Ot.clientX,L.startY=L.y=Ot.clientY,L._vx.reset(),L._vy.reset(),hi(ot?a:ut,sr[1],Rt,Y,!0),L.deltaX=L.deltaY=0,v&&v(L))},at=L.onRelease=function(Ot){if(!F(Ot,1)){ui(ot?a:ut,sr[1],Rt,!0);var Vt=!isNaN(L.y-L.startY),Et=L.isDragging,wt=Et&&(Math.abs(L.x-L.startX)>3||Math.abs(L.y-L.startY)>3),Ht=za(Ot);!wt&&Vt&&(L._vx.reset(),L._vy.reset(),u&&G&&zn.delayedCall(.08,function(){if(Ga()-vt>300&&!Ot.defaultPrevented){if(Ot.target.click)Ot.target.click();else if(ut.createEvent){var At=ut.createEvent("MouseEvents");At.initMouseEvent("click",!0,!0,Si,1,Ht.screenX,Ht.screenY,Ht.clientX,Ht.clientY,!1,!1,!1,!1,0,null),Ot.target.dispatchEvent(At)}}})),L.isDragging=L.isGesturing=L.isPressed=!1,h&&Et&&!ot&&gt.restart(!0),_t&&rt(),_&&Et&&_(L),S&&S(L,wt)}},yt=function(Vt){return Vt.touches&&Vt.touches.length>1&&(L.isGesturing=!0)&&K(Vt,L.isDragging)},kt=function(){return(L.isGesturing=!1)||D(L)},Z=function(Vt){if(!F(Vt)){var Et=ht(),wt=St();Pt((Et-Tt)*It,(wt-E)*It,1),Tt=Et,E=wt,h&&gt.restart(!0)}},xt=function(Vt){if(!F(Vt)){Vt=za(Vt,u),st&&(V=!0);var Et=(Vt.deltaMode===1?l:Vt.deltaMode===2?Si.innerHeight:1)*p;Pt(Vt.deltaX*Et,Vt.deltaY*Et,0),h&&!ot&&gt.restart(!0)}},dt=function(Vt){if(!F(Vt)){var Et=Vt.clientX,wt=Vt.clientY,Ht=Et-L.x,At=wt-L.y;L.x=Et,L.y=wt,lt=!0,h&&gt.restart(!0),(Ht||At)&&mt(Ht,At)}},zt=function(Vt){L.event=Vt,O(L)},Bt=function(Vt){L.event=Vt,X(L)},Gt=function(Vt){return F(Vt)||za(Vt,u)&&nt(L)};gt=L._dc=zn.delayedCall(f||.25,C).pause(),L.deltaX=L.deltaY=0,L._vx=Lc(0,50,!0),L._vy=Lc(0,50,!0),L.scrollX=ht,L.scrollY=St,L.isDragging=L.isGesturing=L.isPressed=!1,O0(this),L.enable=function(Ot){return L.isEnabled||(hi(et?ut:a,"scroll",Nf),o.indexOf("scroll")>=0&&hi(et?ut:a,"scroll",Z,Y,U),o.indexOf("wheel")>=0&&hi(a,"wheel",xt,Y,U),(o.indexOf("touch")>=0&&F0||o.indexOf("pointer")>=0)&&(hi(a,sr[0],Dt,Y,U),hi(ut,sr[2],at),hi(ut,sr[3],at),G&&hi(a,"click",Lt,!0,!0),nt&&hi(a,"click",Gt),K&&hi(ut,"gesturestart",yt),D&&hi(ut,"gestureend",kt),O&&hi(a,Ls+"enter",zt),X&&hi(a,Ls+"leave",Bt),J&&hi(a,Ls+"move",dt)),L.isEnabled=!0,L.isDragging=L.isGesturing=L.isPressed=lt=_t=!1,L._vx.reset(),L._vy.reset(),Tt=ht(),E=St(),Ot&&Ot.type&&Dt(Ot),Ct&&Ct(L)),L},L.disable=function(){L.isEnabled&&(Eo.filter(function(Ot){return Ot!==L&&Va(Ot.target)}).length||ui(et?ut:a,"scroll",Nf),L.isPressed&&(L._vx.reset(),L._vy.reset(),ui(ot?a:ut,sr[1],Rt,!0)),ui(et?ut:a,"scroll",Z,U),ui(a,"wheel",xt,U),ui(a,sr[0],Dt,U),ui(ut,sr[2],at),ui(ut,sr[3],at),ui(a,"click",Lt,!0),ui(a,"click",Gt),ui(ut,"gesturestart",yt),ui(ut,"gestureend",kt),ui(a,Ls+"enter",zt),ui(a,Ls+"leave",Bt),ui(a,Ls+"move",dt),L.isEnabled=L.isPressed=L.isDragging=!1,Ut&&Ut(L))},L.kill=L.revert=function(){L.disable();var Ot=Eo.indexOf(L);Ot>=0&&Eo.splice(Ot,1),Cr===L&&(Cr=0)},Eo.push(L),ot&&Va(a)&&(Cr=L),L.enable(m)},G2(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();an.version="3.15.1";an.create=function(r){return new an(r)};an.register=G0;an.getAll=function(){return Eo.slice()};an.getById=function(r){return Eo.filter(function(t){return t.vars.id===r})[0]};B0()&&zn.registerPlugin(an);var jt,Do,ye,Be,Li,De,Zf,Zc,el,$a,Wa,Dc,Qn,Kc,Gf,pi,V0,H0,No,sm,Ff,om,di,Vf,am,lm,ns,Hf,$f,Fo,Jf,is,Wf,Uf,Nc=1,jn=Date.now,Of=jn(),$i=0,Xa=0,W0=function(t,e,n){var i=Ii(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},X0=function(t,e){return e&&(!Ii(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},X2=function r(){return Xa&&requestAnimationFrame(r)},q0=function(){return Kc=1},Y0=function(){return Kc=0},fr=function(t){return t},qa=function(t){return Math.round(t*1e5)/1e5||0},cm=function(){return typeof window<"u"},um=function(){return jt||cm()&&(jt=window.gsap)&&jt.registerPlugin&&jt},Bs=function(t){return!!~Zf.indexOf(t)},hm=function(t){return(t==="Height"?Jf:ye["inner"+t])||Li["client"+t]||De["client"+t]},fm=function(t){return Pr(t,"getBoundingClientRect")||(Bs(t)?function(){return Yc.width=ye.innerWidth,Yc.height=Jf,Yc}:function(){return Ir(t)})},q2=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Pr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?hm(s):t["client"+s])||0}},Y2=function(t,e){return!e||~or.indexOf(t)?fm(t):function(){return Yc}},dr=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Pr(t,n))?o()-fm(t)()[s]:Bs(t)?(Li[n]||De[n])-hm(i):t[n]-t["offset"+i])},Fc=function(t,e){for(var n=0;n<No.length;n+=3)(!e||~e.indexOf(No[n+1]))&&t(No[n],No[n+1],No[n+2])},Ii=function(t){return typeof t=="string"},ti=function(t){return typeof t=="function"},Ya=function(t){return typeof t=="number"},Ds=function(t){return typeof t=="object"},Ha=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},Po=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},Io=Math.abs,dm="left",pm="top",Kf="right",Qf="bottom",Fs="width",Us="height",Ja="Right",Ka="Left",Qa="Top",ja="Bottom",xn="padding",Yi="margin",Oo="Width",jf="Height",wn="px",Zi=function(t){return ye.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Z2=function(t){var e=Zi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Z0=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ir=function(t,e){var n=e&&Zi(t)[Gf]!=="matrix(1, 0, 0, 1, 0, 0)"&&jt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},$c=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},mm=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},$2=function(t){return function(e){return jt.utils.snap(mm(t),e)}},td=function(t){var e=jt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},J2=function(t){return function(e,n){return td(mm(t))(e,n.direction)}},Uc=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},Nn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},Dn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Oc=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},$0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Bc={toggleActions:"play",anticipatePin:0},Jc={top:0,left:0,center:.5,bottom:1,right:1},Hc=function(t,e){if(Ii(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Jc?Jc[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},kc=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,p=Be.createElement("div"),m=Bs(n)||Pr(n,"pinType")==="fixed",g=t.indexOf("scroller")!==-1,_=m?De:n.tagName==="IFRAME"?n.contentDocument.body:n,x=t.indexOf("start")!==-1,v=x?c:u,S="border-color:"+v+";font-size:"+h+";color:"+v+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((g||l)&&m?"fixed;":"absolute;"),(g||l||!m)&&(S+=(i===_n?Kf:Qf)+":"+(o+parseFloat(f))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=x,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=S,p.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],Wc(p,0,i,x),p},Wc=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Oo]=1,s["border"+a+Oo]=0,s[n.p]=e+"px",jt.set(t,s)},xe=[],Xf={},nl,J0=function(){return jn()-$i>34&&(nl||(nl=requestAnimationFrame(Lr)))},Lo=function(){(!di||!di.isPressed||di.startX>De.clientWidth)&&(ge.cache++,di?nl||(nl=requestAnimationFrame(Lr)):Lr(),$i||zs("scrollStart"),$i=jn())},Bf=function(){lm=ye.innerWidth,am=ye.innerHeight},Za=function(t){ge.cache++,(t===!0||!Qn&&!om&&!Be.fullscreenElement&&!Be.webkitFullscreenElement&&(!Vf||lm!==ye.innerWidth||Math.abs(ye.innerHeight-am)>ye.innerHeight*.25))&&Zc.restart(!0)},ks={},K2=[],gm=function r(){return Dn(ae,"scrollEnd",r)||Ns(!0)},zs=function(t){return ks[t]&&ks[t].map(function(e){return e()})||K2},Pi=[],_m=function(t){for(var e=0;e<Pi.length;e+=5)(!t||Pi[e+4]&&Pi[e+4].query===t)&&(Pi[e].style.cssText=Pi[e+1],Pi[e].getBBox&&Pi[e].setAttribute("transform",Pi[e+2]||""),Pi[e+3].uncache=1)},xm=function(){ge.cache++,ge.forEach(function(t){return ti(t)&&(t.rec=t())})},ed=function(t,e){var n;for(pi=0;pi<xe.length;pi++)n=xe[pi],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));is=!0,e&&_m(e),e||zs("revert")},ym=function(t,e){ge.cache++,(e||!mi)&&ge.forEach(function(n){return ti(n)&&n.cacheID++&&(n.rec=0)}),Ii(t)&&($f=t,ye.history.scrollRestoration!==t&&(ye.history.scrollRestoration=t))},mi,Os=0,K0,Q2=function(){if(K0!==Os){var t=K0=Os;requestAnimationFrame(function(){return t===Os&&Ns(!0)})}},vm=function(){De.appendChild(Fo),Jf=!di&&Fo.offsetHeight||ye.innerHeight,De.removeChild(Fo)},Q0=function(t){return el(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Ns=function(t,e){if(Li=Be.documentElement,De=Be.body,Zf=[ye,Be,Li,De],$i&&!t&&!is){Nn(ae,"scrollEnd",gm);return}vm(),mi=ae.isRefreshing=!0,is||xm();var n=zs("refreshInit");sm&&ae.sort(),e||ed(),ge.forEach(function(i){ti(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),xe.slice(0).forEach(function(i){return i.refresh()}),is=!1,xe.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Wf=1,Q0(!0),xe.forEach(function(i){var s=dr(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Q0(!1),Wf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),ge.forEach(function(i){ti(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),ym($f,1),Zc.pause(),Os++,mi=2,Lr(2),xe.forEach(function(i){return ti(i.vars.onRefresh)&&i.vars.onRefresh(i)}),mi=ae.isRefreshing=!1,zs("refresh")},qf=0,Xc=1,tl,Lr=function(t){if(t===2||!mi&&!is){ae.isUpdating=!0,tl&&tl.update(0);var e=xe.length,n=jn(),i=n-Of>=50,s=e&&xe[0].scroll();if(Xc=qf>s?-1:1,mi||(qf=s),i&&($i&&!Kc&&n-$i>200&&($i=0,zs("scrollEnd")),Wa=Of,Of=n),Xc<0){for(pi=e;pi-- >0;)xe[pi]&&xe[pi].update(0,i);Xc=1}else for(pi=0;pi<e;pi++)xe[pi]&&xe[pi].update(0,i);ae.isUpdating=!1}nl=0},Yf=[dm,pm,Qf,Kf,Yi+ja,Yi+Ja,Yi+Qa,Yi+Ka,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],qc=Yf.concat([Fs,Us,"boxSizing","max"+Oo,"max"+jf,"position",Yi,xn,xn+Qa,xn+Ja,xn+ja,xn+Ka]),j2=function(t,e,n){Uo(n);var i=t._gsap;if(i.spacerIsNative)Uo(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},kf=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=Yf.length,o=e.style,a=t.style,l;s--;)l=Yf[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Qf]=a[Kf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Fs]=$c(t,Kn)+wn,o[Us]=$c(t,_n)+wn,o[xn]=a[Yi]=a[pm]=a[dm]="0",Uo(i),a[Fs]=a["max"+Oo]=n[Fs],a[Us]=a["max"+jf]=n[Us],a[xn]=n[xn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},tx=/([A-Z])/g,Uo=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||jt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(tx,"-$1").toLowerCase())}},zc=function(t){for(var e=qc.length,n=t.style,i=[],s=0;s<e;s++)i.push(qc[s],n[qc[s]]);return i.t=t,i},ex=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Yc={left:0,top:0},j0=function(t,e,n,i,s,o,a,l,c,u,h,f,d,p){ti(t)&&(t=t(l)),Ii(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?Hc("0"+t.substr(3),n):0));var m=d?d.time():0,g,_,x;if(d&&d.seek(0),isNaN(t)||(t=+t),Ya(t))d&&(t=jt.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,t)),a&&Wc(a,n,i,!0);else{ti(e)&&(e=e(l));var v=(t||"0").split(" "),S,T,b,y;x=fi(e,l)||De,S=Ir(x)||{},(!S||!S.left&&!S.top)&&Zi(x).display==="none"&&(y=x.style.display,x.style.display="block",S=Ir(x),y?x.style.display=y:x.style.removeProperty("display")),T=Hc(v[0],S[i.d]),b=Hc(v[1]||"0",n),t=S[i.p]-c[i.p]-u+T+s-b,a&&Wc(a,b,i,n-b<20||a._isStart&&b>20),n-=n-b}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var M=t+n,A=o._isStart;g="scroll"+i.d2,Wc(o,M,i,A&&M>20||!A&&(h?Math.max(De[g],Li[g]):o.parentNode[g])<=M+1),h&&(c=Ir(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+wn))}return d&&x&&(g=Ir(x),d.seek(f),_=Ir(x),d._caScrollDist=g[i.p]-_[i.p],t=t/d._caScrollDist*f),d&&d.seek(m),d?t:Math.round(t)},nx=/(webkit|moz|length|cssText|inset)/i,tm=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===De){t._stOrig=s.cssText,a=Zi(t);for(o in a)!+o&&!nx.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;jt.core.getCache(t).uncache=1,e.appendChild(t)}},Sm=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Gc=function(t,e,n){var i={};i[e.p]="+="+n,jt.set(t,i)},em=function(t,e){var n=Rr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,p={};c=c||n();var m=Sm(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return m(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){ge.cache++,o.tween&&Lr()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=jt.to(t,l),f};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Nn(t,"wheel",n.wheelHandler),ae.isTouch&&Nn(t,"touchmove",n.wheelHandler),s},ae=(function(){function r(e,n){Do||r.register(jt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Hf(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Xa){this.update=this.refresh=this.kill=fr;return}n=Z0(Ii(n)||Ya(n)||n.nodeType?{trigger:n}:n,Bc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,p=s.pinSpacing,m=s.invalidateOnRefresh,g=s.anticipatePin,_=s.onScrubComplete,x=s.onSnapComplete,v=s.once,S=s.snap,T=s.pinReparent,b=s.pinSpacer,y=s.containerAnimation,M=s.fastScrollEnd,A=s.preventOverlaps,w=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Kn:_n,R=!h&&h!==0,P=fi(n.scroller||ye),z=jt.core.getCache(P),O=Bs(P),X=("pinType"in n?n.pinType:Pr(P,"pinType")||O&&"fixed")==="fixed",J=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],H=R&&n.toggleActions.split(" "),ot="markers"in n?n.markers:Bc.markers,K=O?0:parseFloat(Zi(P)["border"+w.p2+Oo])||0,D=this,st=n.onRefreshInit&&function(){return n.onRefreshInit(D)},Ct=q2(P,O,w),Ut=Y2(P,O),nt=0,It=0,U=0,G=Rr(P,w),W,it,bt,gt,_t,lt,V,k,I,L,B,$,Y,ht,St,Tt,E,tt,et,ut,Q,Mt,vt,Lt,F,C,rt,Pt,mt,Rt,Dt,at,yt,kt,Z,xt,dt,zt,Bt;if(D._startClamp=D._endClamp=!1,D._dir=w,g*=45,D.scroller=P,D.scroll=y?y.time.bind(y):G,gt=G(),is&&G.rec==null&&(G.rec=gt),D.vars=n,i=i||n.animation,"refreshPriority"in n&&(sm=1,n.refreshPriority===-9999&&(tl=D)),z.tweenScroll=z.tweenScroll||{top:em(P,_n),left:em(P,Kn)},D.tweenTo=W=z.tweenScroll[w.p],D.scrubDuration=function(wt){yt=Ya(wt)&&wt,yt?at?at.duration(wt):at=jt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:yt,paused:!0,onComplete:function(){return _&&_(D)}}):(at&&at.progress(1).kill(),at=0)},i&&(i.vars.lazy=!1,i._initted&&!D.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),D.animation=i.pause(),i.scrollTrigger=D,D.scrubDuration(h),Rt=0,l||(l=i.vars.id)),S&&((!Ds(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in De.style&&jt.set(O?[De,Li]:P,{scrollBehavior:"auto"}),ge.forEach(function(wt){return ti(wt)&&wt.target===(O?Be.scrollingElement||Li:P)&&(wt.smooth=!1)}),bt=ti(S.snapTo)?S.snapTo:S.snapTo==="labels"?$2(i):S.snapTo==="labelsDirectional"?J2(i):S.directional!==!1?function(wt,Ht){return td(S.snapTo)(wt,jn()-It<500?0:Ht.direction)}:jt.utils.snap(S.snapTo),kt=S.duration||{min:.1,max:2},kt=Ds(kt)?$a(kt.min,kt.max):$a(kt,kt),Z=jt.delayedCall(S.delay||yt/2||.1,function(){var wt=G(),Ht=jn()-It<500,At=W.tween;if((Ht||Math.abs(D.getVelocity())<10)&&!At&&!Kc&&nt!==wt){var Zt=(wt-lt)/ht,pe=i&&!R?i.totalProgress():Zt,he=Ht?0:(pe-Dt)/(jn()-Wa)*1e3||0,Ve=jt.utils.clamp(-Zt,1-Zt,Io(he/2)*he/.185),Ke=Zt+(S.inertia===!1?0:Ve),Ue,Ee,Ie=S,sn=Ie.onStart,Oe=Ie.onInterrupt,Mn=Ie.onComplete;if(Ue=bt(Ke,D),Ya(Ue)||(Ue=Ke),Ee=Math.max(0,Math.round(lt+Ue*ht)),wt<=V&&wt>=lt&&Ee!==wt){if(At&&!At._initted&&At.data<=Io(Ee-wt))return;S.inertia===!1&&(Ve=Ue-Zt),W(Ee,{duration:kt(Io(Math.max(Io(Ke-pe),Io(Ue-pe))*.185/he/.05||0)),ease:S.ease||"power3",data:Io(Ee-wt),onInterrupt:function(){return Z.restart(!0)&&Oe&&Po(D,Oe)},onComplete:function(){D.update(),nt=G(),i&&!R&&(at?at.resetTo("totalProgress",Ue,i._tTime/i._tDur):i.progress(Ue)),Rt=Dt=i&&!R?i.totalProgress():D.progress,x&&x(D),Mn&&Po(D,Mn)}},wt,Ve*ht,Ee-wt-Ve*ht),sn&&Po(D,sn,W.tween)}}else D.isActive&&nt!==wt&&Z.restart(!0)}).pause()),l&&(Xf[l]=D),f=D.trigger=fi(f||d!==!0&&d),Bt=f&&f._gsap&&f._gsap.stRevert,Bt&&(Bt=Bt(D)),d=d===!0?f:fi(d),Ii(a)&&(a={targets:f,className:a}),d&&(p===!1||p===Yi||(p=!p&&d.parentNode&&d.parentNode.style&&Zi(d.parentNode).display==="flex"?!1:xn),D.pin=d,it=jt.core.getCache(d),it.spacer?St=it.pinState:(b&&(b=fi(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),it.spacerIsNative=!!b,b&&(it.spacerState=zc(b))),it.spacer=tt=b||Be.createElement("div"),tt.classList.add("pin-spacer"),l&&tt.classList.add("pin-spacer-"+l),it.pinState=St=zc(d)),n.force3D!==!1&&jt.set(d,{force3D:!0}),D.spacer=tt=it.spacer,mt=Zi(d),Lt=mt[p+w.os2],ut=jt.getProperty(d),Q=jt.quickSetter(d,w.a,wn),kf(d,tt,mt),E=zc(d)),ot){$=Ds(ot)?Z0(ot,$0):$0,L=kc("scroller-start",l,P,w,$,0),B=kc("scroller-end",l,P,w,$,0,L),et=L["offset"+w.op.d2];var Gt=fi(Pr(P,"content")||P);k=this.markerStart=kc("start",l,Gt,w,$,et,0,y),I=this.markerEnd=kc("end",l,Gt,w,$,et,0,y),y&&(zt=jt.quickSetter([k,I],w.a,wn)),!X&&!(or.length&&Pr(P,"fixedMarkers")===!0)&&(Z2(O?De:P),jt.set([L,B],{force3D:!0}),C=jt.quickSetter(L,w.a,wn),Pt=jt.quickSetter(B,w.a,wn))}if(y){var Ot=y.vars.onUpdate,Vt=y.vars.onUpdateParams;y.eventCallback("onUpdate",function(){D.update(0,0,1),Ot&&Ot.apply(y,Vt||[])})}if(D.previous=function(){return xe[xe.indexOf(D)-1]},D.next=function(){return xe[xe.indexOf(D)+1]},D.revert=function(wt,Ht){if(!Ht)return D.kill(!0);var At=wt!==!1||!D.enabled,Zt=Qn;At!==D.isReverted&&(At&&(xt=Math.max(G(),D.scroll.rec||0),U=D.progress,dt=i&&i.progress()),k&&[k,I,L,B].forEach(function(pe){return pe.style.display=At?"none":"block"}),At&&(Qn=D,D.update(At)),d&&(!T||!D.isActive)&&(At?j2(d,tt,St):kf(d,tt,Zi(d),F)),At||D.update(At),Qn=Zt,D.isReverted=At)},D.refresh=function(wt,Ht,At,Zt){if(!((Qn||!D.enabled)&&!Ht)){if(d&&wt&&$i){Nn(r,"scrollEnd",gm);return}!mi&&st&&st(D),Qn=D,W.tween&&!At&&(W.tween.kill(),W.tween=0),at&&at.pause(),m&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(ct){return ct.vars.immediateRender&&ct.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),D.isReverted||D.revert(!0,!0),D._subPinOffset=!1;var pe=Ct(),he=Ut(),Ve=y?y.duration():dr(P,w),Ke=ht<=.01||!ht,Ue=0,Ee=Zt||0,Ie=Ds(At)?At.end:n.end,sn=n.endTrigger||f,Oe=Ds(At)?At.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),Mn=D.pinnedContainer=n.pinnedContainer&&fi(n.pinnedContainer,D),Zn=f&&Math.max(0,xe.indexOf(D))||0,$e=Zn,mn,bn,Ri,Ao,Tn,on,qi,ka,wc,Qr,N,j,pt;for(ot&&Ds(At)&&(j=jt.getProperty(L,w.p),pt=jt.getProperty(B,w.p));$e-- >0;)on=xe[$e],on.end||on.refresh(0,1)||(Qn=D),qi=on.pin,qi&&(qi===f||qi===d||qi===Mn)&&!on.isReverted&&(Qr||(Qr=[]),Qr.unshift(on),on.revert(!0,!0)),on!==xe[$e]&&(Zn--,$e--);for(ti(Oe)&&(Oe=Oe(D)),Oe=W0(Oe,"start",D),lt=j0(Oe,f,pe,w,G(),k,L,D,he,K,X,Ve,y,D._startClamp&&"_startClamp")||(d?-.001:0),ti(Ie)&&(Ie=Ie(D)),Ii(Ie)&&!Ie.indexOf("+=")&&(~Ie.indexOf(" ")?Ie=(Ii(Oe)?Oe.split(" ")[0]:"")+Ie:(Ue=Hc(Ie.substr(2),pe),Ie=Ii(Oe)?Oe:(y?jt.utils.mapRange(0,y.duration(),y.scrollTrigger.start,y.scrollTrigger.end,lt):lt)+Ue,sn=f)),Ie=W0(Ie,"end",D),V=Math.max(lt,j0(Ie||(sn?"100% 0":Ve),sn,pe,w,G()+Ue,I,B,D,he,K,X,Ve,y,D._endClamp&&"_endClamp"))||-.001,Ue=0,$e=Zn;$e--;)on=xe[$e]||{},qi=on.pin,qi&&on.start-on._pinPush<=lt&&!y&&on.end>0&&(mn=on.end-(D._startClamp?Math.max(0,on.start):on.start),(qi===f&&on.start-on._pinPush<lt||qi===Mn)&&isNaN(Oe)&&(Ue+=mn*(1-on.progress)),qi===d&&(Ee+=mn));if(lt+=Ue,V+=Ue,D._startClamp&&(D._startClamp+=Ue),D._endClamp&&!mi&&(D._endClamp=V||-.001,V=Math.min(V,dr(P,w))),ht=V-lt||(lt-=.01)&&.001,Ke&&(U=jt.utils.clamp(0,1,jt.utils.normalize(lt,V,xt))),D._pinPush=Ee,k&&Ue&&(mn={},mn[w.a]="+="+Ue,Mn&&(mn[w.p]="-="+G()),jt.set([k,I],mn)),d&&!(Wf&&D.end>=dr(P,w)))mn=Zi(d),Ao=w===_n,Ri=G(),Mt=parseFloat(ut(w.a))+Ee,!Ve&&V>1&&(N=(O?Be.scrollingElement||Li:P).style,N={style:N,value:N["overflow"+w.a.toUpperCase()]},O&&Zi(De)["overflow"+w.a.toUpperCase()]!=="scroll"&&(N.style["overflow"+w.a.toUpperCase()]="scroll")),kf(d,tt,mn),E=zc(d),bn=Ir(d,!0),ka=X&&Rr(P,Ao?Kn:_n)(),p?(F=[p+w.os2,ht+Ee+wn],F.t=tt,$e=p===xn?$c(d,w)+ht+Ee:0,$e&&(F.push(w.d,$e+wn),tt.style.flexBasis!=="auto"&&(tt.style.flexBasis=$e+wn)),Uo(F),Mn&&xe.forEach(function(ct){ct.pin===Mn&&ct.vars.pinSpacing!==!1&&(ct._subPinOffset=!0)}),X&&G(xt)):($e=$c(d,w),$e&&tt.style.flexBasis!=="auto"&&(tt.style.flexBasis=$e+wn)),X&&(Tn={top:bn.top+(Ao?Ri-lt:ka)+wn,left:bn.left+(Ao?ka:Ri-lt)+wn,boxSizing:"border-box",position:"fixed"},Tn[Fs]=Tn["max"+Oo]=Math.ceil(bn.width)+wn,Tn[Us]=Tn["max"+jf]=Math.ceil(bn.height)+wn,Tn[Yi]=Tn[Yi+Qa]=Tn[Yi+Ja]=Tn[Yi+ja]=Tn[Yi+Ka]="0",Tn[xn]=mn[xn],Tn[xn+Qa]=mn[xn+Qa],Tn[xn+Ja]=mn[xn+Ja],Tn[xn+ja]=mn[xn+ja],Tn[xn+Ka]=mn[xn+Ka],Tt=ex(St,Tn,T),mi&&G(0)),i?(wc=i._initted,Ff(1),i.render(i.duration(),!0,!0),vt=ut(w.a)-Mt+ht+Ee,rt=Math.abs(ht-vt)>1,X&&rt&&Tt.splice(Tt.length-2,2),i.render(0,!0,!0),wc||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Ff(0)):vt=ht,N&&(N.value?N.style["overflow"+w.a.toUpperCase()]=N.value:N.style.removeProperty("overflow-"+w.a));else if(f&&G()&&!y)for(bn=f.parentNode;bn&&bn!==De;)bn._pinOffset&&(lt-=bn._pinOffset,V-=bn._pinOffset),bn=bn.parentNode;Qr&&Qr.forEach(function(ct){return ct.revert(!1,!0)}),D.start=lt,D.end=V,gt=_t=mi?xt:G(),!y&&!mi&&!is&&(gt<xt&&G(xt),D.scroll.rec=0),D.revert(!1,!0),It=jn(),Z&&(nt=-1,Z.restart(!0)),Qn=0,i&&R&&(i._initted||dt)&&i.progress()!==dt&&i.progress(dt||0,!0).render(i.time(),!0,!0),(Ke||U!==D.progress||y||m||i&&!i._initted)&&(i&&!R&&(i._initted||U||i.vars.immediateRender!==!1)&&i.totalProgress(y&&lt<-.001&&!U?jt.utils.normalize(lt,V,0):U,!0),D.progress=Ke||(gt-lt)/ht===U?0:U),d&&p&&(tt._pinOffset=Math.round(D.progress*vt)),at&&at.invalidate(),isNaN(j)||(j-=jt.getProperty(L,w.p),pt-=jt.getProperty(B,w.p),Gc(L,w,j),Gc(k,w,j-(Zt||0)),Gc(B,w,pt),Gc(I,w,pt-(Zt||0))),Ke&&!mi&&D.update(),u&&!mi&&!Y&&(Y=!0,u(D),Y=!1)}},D.getVelocity=function(){return(G()-_t)/(jn()-Wa)*1e3||0},D.endAnimation=function(){Ha(D.callbackAnimation),i&&(at?at.progress(1):i.paused()?R||Ha(i,D.direction<0,1):Ha(i,i.reversed()))},D.labelToScroll=function(wt){return i&&i.labels&&(lt||D.refresh()||lt)+i.labels[wt]/i.duration()*ht||0},D.getTrailing=function(wt){var Ht=xe.indexOf(D),At=D.direction>0?xe.slice(0,Ht).reverse():xe.slice(Ht+1);return(Ii(wt)?At.filter(function(Zt){return Zt.vars.preventOverlaps===wt}):At).filter(function(Zt){return D.direction>0?Zt.end<=lt:Zt.start>=V})},D.update=function(wt,Ht,At){if(!(y&&!At&&!wt)){var Zt=mi===!0?xt:D.scroll(),pe=wt?0:(Zt-lt)/ht,he=pe<0?0:pe>1?1:pe||0,Ve=D.progress,Ke,Ue,Ee,Ie,sn,Oe,Mn,Zn;if(Ht&&(_t=gt,gt=y?G():Zt,S&&(Dt=Rt,Rt=i&&!R?i.totalProgress():he)),g&&d&&!Qn&&!Nc&&$i&&(!he&&lt<Zt+(Zt-_t)/(jn()-Wa)*g?he=1e-4:he===1&&V>Zt+(Zt-_t)/(jn()-Wa)*g&&(he=.9999)),he!==Ve&&D.enabled){if(Ke=D.isActive=!!he&&he<1,Ue=!!Ve&&Ve<1,Oe=Ke!==Ue,sn=Oe||!!he!=!!Ve,D.direction=he>Ve?1:-1,D.progress=he,sn&&!Qn&&(Ee=he&&!Ve?0:he===1?1:Ve===1?2:3,R&&(Ie=!Oe&&H[Ee+1]!=="none"&&H[Ee+1]||H[Ee],Zn=i&&(Ie==="complete"||Ie==="reset"||Ie in i))),A&&(Oe||Zn)&&(Zn||h||!i)&&(ti(A)?A(D):D.getTrailing(A).forEach(function(Ri){return Ri.endAnimation()})),R||(at&&!Qn&&!Nc?(at._dp._time-at._start!==at._time&&at.render(at._dp._time-at._start),at.resetTo?at.resetTo("totalProgress",he,i._tTime/i._tDur):(at.vars.totalProgress=he,at.invalidate().restart())):i&&i.totalProgress(he,!!(Qn&&(It||wt)))),d){if(wt&&p&&(tt.style[p+w.os2]=Lt),!X)Q(qa(Mt+vt*he));else if(sn){if(Mn=!wt&&he>Ve&&V+1>Zt&&Zt+1>=dr(P,w),T)if(!wt&&(Ke||Mn)){var $e=Ir(d,!0),mn=Zt-lt;tm(d,De,$e.top+(w===_n?mn:0)+wn,$e.left+(w===_n?0:mn)+wn)}else tm(d,tt);Uo(Ke||Mn?Tt:E),rt&&he<1&&Ke||Q(Mt+(he===1&&!Mn?vt:0))}}S&&!W.tween&&!Qn&&!Nc&&Z.restart(!0),a&&(Oe||v&&he&&(he<1||!Uf))&&el(a.targets).forEach(function(Ri){return Ri.classList[Ke||v?"add":"remove"](a.className)}),o&&!R&&!wt&&o(D),sn&&!Qn?(R&&(Zn&&(Ie==="complete"?i.pause().totalProgress(1):Ie==="reset"?i.restart(!0).pause():Ie==="restart"?i.restart(!0):i[Ie]()),o&&o(D)),(Oe||!Uf)&&(c&&Oe&&Po(D,c),J[Ee]&&Po(D,J[Ee]),v&&(he===1?D.kill(!1,1):J[Ee]=0),Oe||(Ee=he===1?1:3,J[Ee]&&Po(D,J[Ee]))),M&&!Ke&&Math.abs(D.getVelocity())>(Ya(M)?M:2500)&&(Ha(D.callbackAnimation),at?at.progress(1):Ha(i,Ie==="reverse"?1:!he,1))):R&&o&&!Qn&&o(D)}if(Pt){var bn=y?Zt/y.duration()*(y._caScrollDist||0):Zt;C(bn+(L._isFlipped?1:0)),Pt(bn)}zt&&zt(-Zt/y.duration()*(y._caScrollDist||0))}},D.enable=function(wt,Ht){D.enabled||(D.enabled=!0,Nn(P,"resize",Za),O||Nn(P,"scroll",Lo),st&&Nn(r,"refreshInit",st),wt!==!1&&(D.progress=U=0,gt=_t=nt=G()),Ht!==!1&&D.refresh())},D.getTween=function(wt){return wt&&W?W.tween:at},D.setPositions=function(wt,Ht,At,Zt){if(y){var pe=y.scrollTrigger,he=y.duration(),Ve=pe.end-pe.start;wt=pe.start+Ve*wt/he,Ht=pe.start+Ve*Ht/he}D.refresh(!1,!1,{start:X0(wt,At&&!!D._startClamp),end:X0(Ht,At&&!!D._endClamp)},Zt),D.update()},D.adjustPinSpacing=function(wt){if(F&&wt){var Ht=F.indexOf(w.d)+1;F[Ht]=parseFloat(F[Ht])+wt+wn,F[1]=parseFloat(F[1])+wt+wn,Uo(F)}},D.disable=function(wt,Ht){if(wt!==!1&&D.revert(!0,!0),D.enabled&&(D.enabled=D.isActive=!1,Ht||at&&at.pause(),xt=0,it&&(it.uncache=1),st&&Dn(r,"refreshInit",st),Z&&(Z.pause(),W.tween&&W.tween.kill()&&(W.tween=0)),!O)){for(var At=xe.length;At--;)if(xe[At].scroller===P&&xe[At]!==D)return;Dn(P,"resize",Za),O||Dn(P,"scroll",Lo)}},D.kill=function(wt,Ht){D.disable(wt,Ht),at&&!Ht&&at.kill(),l&&delete Xf[l];var At=xe.indexOf(D);At>=0&&xe.splice(At,1),At===pi&&Xc>0&&pi--,At=0,xe.forEach(function(Zt){return Zt.scroller===D.scroller&&(At=1)}),At||mi||is||(D.scroll.rec=0),i&&(i.scrollTrigger=null,wt&&i.revert({kill:!1}),Ht||i.kill()),k&&[k,I,L,B].forEach(function(Zt){return Zt.parentNode&&Zt.parentNode.removeChild(Zt)}),tl===D&&(tl=0),d&&(it&&(it.uncache=1),At=0,xe.forEach(function(Zt){return Zt.pin===d&&At++}),At||(it.spacer=0)),n.onKill&&n.onKill(D)},xe.push(D),D.enable(!1,!1),Bt&&Bt(D),i&&i.add&&!ht){var Et=D.update;D.update=function(){D.update=Et,ge.cache++,lt||V||D.refresh()},jt.delayedCall(.01,D.update),ht=.01,lt=V=0}else D.refresh();d&&Q2()},r.register=function(n){return Do||(jt=n||um(),cm()&&window.document&&r.enable(),Do=Xa),Do},r.defaults=function(n){if(n)for(var i in n)Bc[i]=n[i];return Bc},r.disable=function(n,i){Xa=0,xe.forEach(function(o){return o[i?"kill":"disable"](n)}),Dn(ye,"wheel",Lo),Dn(Be,"scroll",Lo),clearInterval(Dc),Dn(Be,"touchcancel",fr),Dn(De,"touchstart",fr),Uc(Dn,Be,"pointerdown,touchstart,mousedown",q0),Uc(Dn,Be,"pointerup,touchend,mouseup",Y0),Zc.kill(),Fc(Dn);for(var s=0;s<ge.length;s+=3)Oc(Dn,ge[s],ge[s+1]),Oc(Dn,ge[s],ge[s+2])},r.enable=function(){if(ye=window,Be=document,Li=Be.documentElement,De=Be.body,jt){if(el=jt.utils.toArray,$a=jt.utils.clamp,Hf=jt.core.context||fr,Ff=jt.core.suppressOverwrites||fr,$f=ye.history.scrollRestoration||"auto",qf=ye.pageYOffset||0,jt.core.globals("ScrollTrigger",r),De){Xa=1,Fo=document.createElement("div"),Fo.style.height="100vh",Fo.style.position="absolute",vm(),X2(),an.register(jt),r.isTouch=an.isTouch,ns=an.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Vf=an.isTouch===1,Nn(ye,"wheel",Lo),Zf=[ye,Be,Li,De],jt.matchMedia?(r.matchMedia=function(u){var h=jt.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},jt.addEventListener("matchMediaInit",function(){xm(),ed()}),jt.addEventListener("matchMediaRevert",function(){return _m()}),jt.addEventListener("matchMedia",function(){Ns(0,1),zs("matchMedia")}),jt.matchMedia().add("(orientation: portrait)",function(){return Bf(),Bf})):console.warn("Requires GSAP 3.11.0 or later"),Bf(),Nn(Be,"scroll",Lo);var n=De.hasAttribute("style"),i=De.style,s=i.borderTopStyle,o=jt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ir(De),_n.m=Math.round(a.top+_n.sc())||0,Kn.m=Math.round(a.left+Kn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(De.setAttribute("style",""),De.removeAttribute("style")),Dc=setInterval(J0,250),jt.delayedCall(.5,function(){return Nc=0}),Nn(Be,"touchcancel",fr),Nn(De,"touchstart",fr),Uc(Nn,Be,"pointerdown,touchstart,mousedown",q0),Uc(Nn,Be,"pointerup,touchend,mouseup",Y0),Gf=jt.utils.checkPrefix("transform"),qc.push(Gf),Do=jn(),Zc=jt.delayedCall(.2,Ns).pause(),No=[Be,"visibilitychange",function(){var u=ye.innerWidth,h=ye.innerHeight;Be.hidden?(V0=u,H0=h):(V0!==u||H0!==h)&&Za()},Be,"DOMContentLoaded",Ns,ye,"load",Ns,ye,"resize",Za],Fc(Nn),xe.forEach(function(u){return u.enable(0,1)}),l=0;l<ge.length;l+=3)Oc(Dn,ge[l],ge[l+1]),Oc(Dn,ge[l],ge[l+2])}else if(Be){var c=function u(){r.enable(),Be.removeEventListener("DOMContentLoaded",u)};Be.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(Uf=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Dc)||(Dc=i)&&setInterval(J0,i),"ignoreMobileResize"in n&&(Vf=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Fc(Dn)||Fc(Nn,n.autoRefreshEvents||"none"),om=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=fi(n),o=ge.indexOf(s),a=Bs(s);~o&&ge.splice(o,a?6:2),i&&(a?or.unshift(ye,i,De,i,Li,i):or.unshift(s,i))},r.clearMatchMedia=function(n){xe.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(Ii(n)?fi(n):n).getBoundingClientRect(),a=o[s?Fs:Us]*i||0;return s?o.right-a>0&&o.left+a<ye.innerWidth:o.bottom-a>0&&o.top+a<ye.innerHeight},r.positionInViewport=function(n,i,s){Ii(n)&&(n=fi(n));var o=n.getBoundingClientRect(),a=o[s?Fs:Us],l=i==null?a/2:i in Jc?Jc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/ye.innerWidth:(o.top+l)/ye.innerHeight},r.killAll=function(n){if(xe.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=ks.killAll||[];ks={},i.forEach(function(s){return s()})}},r})();ae.version="3.15.1";ae.saveStyles=function(r){return r?el(r).forEach(function(t){if(t&&t.style){var e=Pi.indexOf(t);e>=0&&Pi.splice(e,5),Pi.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),jt.core.getCache(t),Hf())}}):Pi};ae.revert=function(r,t){return ed(!r,t)};ae.create=function(r,t){return new ae(r,t)};ae.refresh=function(r){return r?Za(!0):(Do||ae.register())&&Ns(!0)};ae.update=function(r){return++ge.cache&&Lr(r===!0?2:0)};ae.clearScrollMemory=ym;ae.maxScroll=function(r,t){return dr(r,t?Kn:_n)};ae.getScrollFunc=function(r,t){return Rr(fi(r),t?Kn:_n)};ae.getById=function(r){return Xf[r]};ae.getAll=function(){return xe.filter(function(r){return r.vars.id!=="ScrollSmoother"})};ae.isScrolling=function(){return!!$i};ae.snapDirectional=td;ae.addEventListener=function(r,t){var e=ks[r]||(ks[r]=[]);~e.indexOf(t)||e.push(t)};ae.removeEventListener=function(r,t){var e=ks[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};ae.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var h=[],f=[],d=jt.delayedCall(i,function(){u(h,f),h=[],f=[]}).pause();return function(p){h.length||d.restart(!0),h.push(p.trigger),f.push(p),s<=h.length&&d.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&ti(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return ti(s)&&(s=s(),Nn(ae,"refresh",function(){return s=t.batchMax()})),el(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(ae.create(c))}),e};var nm=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},zf=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(an.isTouch?" pinch-zoom":""):"none",t===Li&&r(De,e)},Vc={auto:1,scroll:1},ix=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||jt.core.getCache(s),a=jn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==De&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Vc[(l=Zi(s)).overflowY]||Vc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Bs(s)&&(Vc[(l=Zi(s)).overflowY]||Vc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},Mm=function(t,e,n,i){return an.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&ix,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Nn(Be,an.eventTypes[0],rm,!1,!0)},onDisable:function(){return Dn(Be,an.eventTypes[0],rm,!0)}})},rx=/(input|label|select|textarea)/i,im,rm=function(t){var e=rx.test(t.target.tagName);(e||im)&&(t._gsapAllow=!0,im=e)},sx=function(t){Ds(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=fi(t.target)||Li,u=jt.core.globals().ScrollSmoother,h=u&&u.get(),f=ns&&(t.content&&fi(t.content)||h&&t.content!==!1&&!h.smooth()&&h.content()),d=Rr(c,_n),p=Rr(c,Kn),m=1,g=(an.isTouch&&ye.visualViewport?ye.visualViewport.scale*ye.visualViewport.width:ye.outerWidth)/ye.innerWidth,_=0,x=ti(i)?function(){return i(a)}:function(){return i||2.8},v,S,T=Mm(c,t.type,!0,s),b=function(){return S=!1},y=fr,M=fr,A=function(){l=dr(c,_n),M=$a(ns?1:0,l),n&&(y=$a(0,dr(c,Kn))),v=Os},w=function(){f._gsap.y=qa(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},R=function(){if(S){requestAnimationFrame(b);var ot=qa(a.deltaY/2),K=M(d.v-ot);if(f&&K!==d.v+d.offset){d.offset=K-d.v;var D=qa((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+D+", 0, 1)",f._gsap.y=D+"px",d.cacheID=ge.cache,Lr()}return!0}d.offset&&w(),S=!0},P,z,O,X,J=function(){A(),P.isActive()&&P.vars.scrollY>l&&(d()>l?P.progress(1)&&d(l):P.resetTo("scrollY",l))};return f&&jt.set(f,{y:"+=0"}),t.ignoreCheck=function(H){return ns&&H.type==="touchmove"&&R(H)||m>1.05&&H.type!=="touchstart"||a.isGesturing||H.touches&&H.touches.length>1},t.onPress=function(){S=!1;var H=m;m=qa((ye.visualViewport&&ye.visualViewport.scale||1)/g),P.pause(),H!==m&&zf(c,m>1.01?!0:n?!1:"x"),z=p(),O=d(),A(),v=Os},t.onRelease=t.onGestureStart=function(H,ot){if(d.offset&&w(),!ot)X.restart(!0);else{ge.cache++;var K=x(),D,st;n&&(D=p(),st=D+K*.05*-H.velocityX/.227,K*=nm(p,D,st,dr(c,Kn)),P.vars.scrollX=y(st)),D=d(),st=D+K*.05*-H.velocityY/.227,K*=nm(d,D,st,dr(c,_n)),P.vars.scrollY=M(st),P.invalidate().duration(K).play(.01),(ns&&P.vars.scrollY>=l||D>=l-1)&&jt.to({},{onUpdate:J,duration:K})}o&&o(H)},t.onWheel=function(){P._ts&&P.pause(),jn()-_>1e3&&(v=0,_=jn())},t.onChange=function(H,ot,K,D,st){if(Os!==v&&A(),ot&&n&&p(y(D[2]===ot?z+(H.startX-H.x):p()+ot-D[1])),K){d.offset&&w();var Ct=st[2]===K,Ut=Ct?O+H.startY-H.y:d()+K-st[1],nt=M(Ut);Ct&&Ut!==nt&&(O+=nt-Ut),d(nt)}(K||ot)&&Lr()},t.onEnable=function(){zf(c,n?!1:"x"),ae.addEventListener("refresh",J),Nn(ye,"resize",J),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=p.smooth=!1),T.enable()},t.onDisable=function(){zf(c,!0),Dn(ye,"resize",J),ae.removeEventListener("refresh",J),T.kill()},t.lockAxis=t.lockAxis!==!1,a=new an(t),a.iOS=ns,ns&&!d()&&d(1),ns&&jt.ticker.add(fr),X=a._dc,P=jt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Sm(d,d(),function(){return P.pause()})},onUpdate:Lr,onComplete:X.vars.onComplete}),a};ae.sort=function(r){if(ti(r))return xe.sort(r);var t=ye.pageYOffset||0;return ae.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ye.innerHeight}),xe.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ae.observe=function(r){return new an(r)};ae.normalizeScroll=function(r){if(typeof r>"u")return di;if(r===!0&&di)return di.enable();if(r===!1){di&&di.kill(),di=r;return}var t=r instanceof an?r:sx(r);return di&&di.target===t.target&&di.kill(),Bs(t.target)&&(di=t),t};ae.core={_getVelocityProp:Lc,_inputObserver:Mm,_scrollers:ge,_proxies:or,bridge:{ss:function(){$i||zs("scrollStart"),$i=jn()},ref:function(){return Qn}}};um()&&jt.registerPlugin(ae);var Bo=r=>Math.max(0,Math.min(1,r)),nd="http://www.w3.org/2000/svg",bm=[{type:"direct",code:"01 \xB7 Research",name:"Research",accent:"#99c7de"},{type:"pixel",code:"02 \xB7 Selected work",name:"Selected work",accent:"#7dcdc6"},{type:"iris",code:"03 \xB7 Experience",name:"Experience",accent:"#91d0b5"},{type:"curtain",code:"04 \xB7 Profile",name:"Profile",accent:"#9fbbec"},{type:"wipe",code:"05 \xB7 Contact",name:"Contact",accent:"#9ec7df"}];function ox(r){let t=document.createElementNS(nd,"svg"),e=document.createElementNS(nd,"clipPath"),n=document.createElementNS(nd,"path");return t.setAttribute("width","0"),t.setAttribute("height","0"),t.setAttribute("aria-hidden","true"),t.classList.add("chapter-mask-definition"),e.id="chapter-mask-"+r,e.setAttribute("clipPathUnits","userSpaceOnUse"),e.append(n),t.append(e),document.body.append(t),{path:n,url:`url("#${e.id}")`}}function ax(r,t,e,n){let i=Math.max(2,Math.ceil(t/52)),s=Math.ceil(e/48),o=t/i,a=e/s,l="";for(let c=0;c<s;c++)for(let u=0;u<i;u++){let h=(n?i-1-u:u)/(i-1),f=(u*37+c*17+u*c*5)%83/83;r<.76*h+.23*f||(l+=`M${(u*o).toFixed(2)} ${(c*a).toFixed(2)}h${(o+.24).toFixed(2)}v${(a+.24).toFixed(2)}H${(u*o).toFixed(2)}Z`)}return l}function Tm(){let r=document.querySelector("main"),t=r?.querySelector(".hero"),e=t?[...r.querySelectorAll(":scope > .section")]:[];if(!t||!e.length)return{destination:()=>null,draw:()=>{},sections:e};let n=matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 560px)"),i=e.map((E,tt)=>{let et=bm[tt%bm.length];return{section:E,transition:et,scene:null,veil:null,mask:null,p:-1,live:null,veiled:null}}),s=!1,o=null,a=null,l=null,c=null,u=null,h=0,f=0,d=0,p=0,m=0,g=-1,_=[],x=[],v=0,S=0,T=0,b=!1,y=0,M=0,A=0,w=0,R=0,P=0,z=0,O=0,X=!1,J=0,H=null,ot=0,K=1100;function D(){o||(o=document.createElement("div"),o.className="chapter-deck",a=document.createElement("div"),a.className="chapter-stage",o.append(a),t.after(o),i.forEach((E,tt)=>{let et=document.createElement("div");if(et.className="chapter-scene",et.dataset.chapter=String(tt),et.style.setProperty("--chapter-index",String(tt)),et.style.setProperty("--veil-accent",E.transition.accent),E.transition.type==="direct")et.append(E.section);else{let ut=document.createElement("div");ut.className="chapter-veil veil-"+E.transition.type,ut.setAttribute("aria-hidden","true"),ut.innerHTML=`<div class="veil-copy"><span class="veil-index">${String(tt+1).padStart(2,"0")}</span><span class="veil-name">${E.transition.name}</span><span class="veil-rule"></span></div>`,et.append(E.section,ut),E.veil=ut}a.append(et),E.scene=et,E.transition.type==="pixel"&&(E.mask=ox("chapter-"+tt))}),l=document.createElement("div"),l.className="chapter-meter",l.setAttribute("aria-hidden","true"),l.innerHTML='<span class="chapter-meter-code"></span><span class="chapter-meter-count"></span>',c=l.firstElementChild,u=l.lastElementChild,document.body.append(l),r.classList.add("has-chapter-deck"))}function st(){if(o){G(),_=[],x=[],T=0,v=0,H=null;for(let E of i)E.transition.type==="direct"&&Ct(E,1),E.section.style.removeProperty("translate"),E.section.style.removeProperty("clip-path"),E.section.style.removeProperty("mask-image"),E.section.style.removeProperty("-webkit-mask-image"),E.section.inert=!1,E.section.removeAttribute("aria-hidden"),r.append(E.section);o.remove(),l?.remove();for(let E of i)E.mask?.path.parentElement?.parentElement?.remove(),E.mask=null,E.scene=null,E.veil=null,E.p=-1,E.live=null,E.veiled=null;o=null,a=null,l=null,c=null,u=null,g=-1,t.inert=!1,t.dataset.stageOccluded="0",t.classList.remove("is-handoff"),r.style.removeProperty("--chapter-turn"),r.style.removeProperty("--chapter-hold"),r.classList.remove("has-chapter-deck")}}function Ct(E,tt){let et=E.section,ut=et.querySelector("#publication-page");if(!ut){et.style.opacity=String(tt);return}if(tt<=0||tt>=1){et.style.opacity=String(tt),et.style.removeProperty("--cover-reveal"),ut.style.removeProperty("transform"),E.match=null;return}if(et.classList.contains("book-open")){et.style.opacity=String(tt),et.style.removeProperty("--cover-reveal"),ut.style.removeProperty("transform"),E.match=null;return}if(!E.match){let C=ut.getBoundingClientRect(),rt=Math.min(innerHeight*.73,innerWidth*.99);E.match={x:(innerWidth-C.width)/2-C.x,y:(innerHeight-C.height)/2-C.y,scale:rt/Math.max(C.height,1)}}let{x:Q,y:Mt,scale:vt}=E.match,Lt=Bo((tt-.24)/.76),F=1-Lt*Lt*(3-2*Lt);et.style.opacity=String(Bo(tt*2.45)),et.style.setProperty("--cover-reveal",String(Bo((tt-.35)*1.65))),ut.style.transform=`translate(${Q*F}px,${Mt*F}px) scale(${1+(vt-1)*F})`}function Ut(E,tt){let et=E.veil;if(!et)return;let ut=window.innerWidth,Q=window.innerHeight;et.style.setProperty("--reveal",tt.toFixed(4));let Mt=tt>=.999;if(et.style.visibility=Mt?"hidden":"visible",Mt){et.style.maskImage="none",et.style.webkitMaskImage="none",et.style.clipPath="inset(100%)";return}if(E.transition.type==="circle"||E.transition.type==="iris"){let vt=(tt*118).toFixed(2),Lt=`radial-gradient(circle at 50% 46%, transparent 0 ${vt}%, #000 ${vt}% 100%)`;et.style.maskImage=Lt,et.style.webkitMaskImage=Lt,et.style.clipPath="none"}else if(E.transition.type==="wipe")et.style.maskImage="none",et.style.webkitMaskImage="none",et.style.clipPath="none",et.style.setProperty("--wipe",(tt*140).toFixed(3)+"vw");else if(E.transition.type==="curtain"){let vt=tt*tt*(3-2*tt),Lt=Math.max(0,1-vt/.16).toFixed(3),F=Math.max(0,(vt-.1)*58),C=vt*68,rt=Math.max(0,50-C).toFixed(2),Pt=Math.max(0,50-F).toFixed(2),mt=Math.min(100,50+F).toFixed(2),Rt=Math.min(100,50+C).toFixed(2),Dt=`linear-gradient(90deg, #000 0%, #000 ${rt}%, rgba(0,0,0,${Lt}) ${Pt}%, rgba(0,0,0,${Lt}) ${mt}%, #000 ${Rt}%, #000 100%)`;et.style.maskImage=Dt,et.style.webkitMaskImage=Dt,et.style.clipPath="none"}else tt<=.001?et.style.clipPath="none":tt>=.999?et.style.clipPath="inset(100%)":(E.mask.path.setAttribute("d",ax(1-tt,ut,Q,Number(E.scene.dataset.chapter)%2===0)),et.style.clipPath=E.mask.url),et.style.maskImage="none",et.style.webkitMaskImage="none"}function nt(){if(m=0,!s||!o)return;let E=window.scrollY,tt=S,et=E>=tt-1.5,ut=et;a.classList.toggle("is-active",ut),t.inert!==ut&&(t.inert=ut),t.classList.toggle("is-handoff",ut);let Q=-1;for(let Mt=0;Mt<i.length;Mt++){let vt=i[Mt],Lt=tt+Mt*f;if(vt.transition.type==="direct"){let C=Bo((E-Lt)/Math.max(1,p));C!==vt.p&&(vt.p=C,Ct(vt,C)),et&&E>=Lt&&(Q=Mt);continue}let F;E<Lt?F=Bo((Lt-E)/Math.max(1,d)):F=Bo((E-Lt)/Math.max(1,p)),ut&&F!==vt.p&&(vt.p=F,Ut(vt,F)),et&&E>=Lt&&(Q=Mt)}if(t.dataset.stageOccluded=ut&&(i[0]?.p??0)>=.999?"1":"0",Q!==g&&(g=Q,i.forEach((Mt,vt)=>{let Lt=vt===g;Mt.live!==Lt&&(Mt.live=Lt,Mt.veiled=null,Mt.scene?.classList.toggle("is-live",Lt),Mt.scene?.classList.remove("is-veiled"),Mt.section.inert=!Lt,Lt?Mt.section.removeAttribute("aria-hidden"):Mt.section.setAttribute("aria-hidden","true"))}),l&&g>=0)){let Mt=i[g].transition;c.textContent=Mt.code,u.textContent=String(g+1).padStart(2,"0")+" / "+String(i.length).padStart(2,"0");let vt=getComputedStyle(i[g].section).getPropertyValue("--quiet").trim();vt&&l.style.setProperty("--quiet",vt)}if(l&&l.classList.toggle("is-visible",g>0||g===0&&i[0].p>=.85),g>=0){let Mt=i[g],vt=Mt.p<.995;Mt.veiled!==vt&&(Mt.veiled=vt,Mt.section.inert=vt,Mt.scene?.classList.toggle("is-veiled",vt))}}function It(){b||m||(m=requestAnimationFrame(nt))}function U(E=340){X=!0,clearTimeout(J),J=setTimeout(()=>{X=!1,P=0,z=0},E)}function G(){y&&cancelAnimationFrame(y),y=0,b=!1,clearTimeout(J),X=!1,P=0,z=0,t.classList.remove("in-transit"),o&&r.classList.remove("is-stepping")}function W(E){return E<.5?4*E*E*E:1-Math.pow(-2*E+2,3)/2}function it(E,tt=!1){G();let et=window.scrollY,ut=Math.abs(E-et);if(ut<2)return;b=!0,U(tt?0:6e4),M=et,A=E,w=performance.now();let Q=Math.abs(ut-f)<3,Mt=t.dataset.webglStatus==="active"&&!tt&&et<v&&E>v?Ec(et,E,v*.415,v):null,vt=620,Lt=820,F=!tt&&Q&&!Mt?K:0;R=F?vt+F+Lt:tt?Math.max(460,Math.min(1050,420+ut*.22)):Math.max(880,Math.min(1750,880+ut*.62)),Mt&&(R=Mt.duration),t.classList.toggle("in-transit",!!Mt),r.classList.add("is-stepping");let C=-1/0,rt=Pt=>{if(!b)return;let mt=Pt-w,Rt=Math.min(1,mt/R),Dt=tt?p/f:1-p/f,at;if(F){let kt=vt+F;at=mt<vt?Dt*W(mt/vt):mt<kt?Dt:Dt+(1-Dt)*W((mt-kt)/Lt)}else at=Rt<.44?Dt*W(Rt/.44):Dt+(1-Dt)*W((Rt-.44)/.56);let yt=Mt?Mt.position(mt):M+(A-M)*(Q?at:W(Rt));Math.abs(yt-C)>.01&&(C=yt,window.scrollTo(0,yt),ae.update(),nt()),Rt<1?y=requestAnimationFrame(rt):(y=0,b=!1,t.classList.remove("in-transit"),r.classList.remove("is-stepping"),window.scrollTo(0,A),ae.update(),nt(),tt?(clearTimeout(J),X=!1):U())};y=requestAnimationFrame(rt)}function bt(E,tt){if(!_.length)return null;if(tt>0){for(let Q of _)if(Q>E+1.5)return Q;return null}if(E<=2)return null;let et=[0,...x],ut=0;for(let Q of et)if(Q<E-1.5)ut=Q;else break;return ut}function gt(E,tt){return tt>0?E.scrollTop+E.clientHeight<E.scrollHeight-1:E.scrollTop>1}function _t(E){let et=getComputedStyle(E).overflowY;return(et==="auto"||et==="scroll"||et==="overlay")&&E.scrollHeight>E.clientHeight+1}let lt=".lab-panel:not([hidden]), .case-copy, .positions, .case-details-body, .paper-dialog-body";function V(E,tt){if(g<0)return null;let et=i[g];if(!et||(et.p??0)<.995)return null;let ut=et.section,Q=E instanceof Element?E:null,Mt=null;for(;Q&&Q!==ut;){if(ut.contains(Q)&&_t(Q)){if(gt(Q,tt))return Q;Mt=Mt||Q}Q=Q.parentElement}for(let vt of ut.querySelectorAll(lt))if(_t(vt)&&gt(vt,tt))return vt;return Mt}function k(E){if(!s||E.ctrlKey||!n.matches||document.querySelector("dialog[open]")||t.classList.contains("show-cargo"))return;let tt=E.deltaY*(E.deltaMode===1?16:E.deltaMode===2?h:1),et=Math.sign(tt);if(!et)return;let ut=performance.now(),Q=V(E.target,et);if(Q){if(gt(Q,et)){if(E.target instanceof Node&&Q.contains(E.target)){ot=ut+320;return}E.preventDefault(),Q.scrollTop+=tt,ot=ut+320;return}if(ut<ot){E.preventDefault(),ot=ut+320;return}}if(!_.length)return;let Mt=window.scrollY,vt=_[_.length-1],Lt=Mt<=vt+2;if(b||et>0&&X){Lt&&!(et<0&&Mt<=2)&&(E.preventDefault(),et>0&&U());return}if(et<0){if(Mt<=2)return;E.preventDefault(),clearTimeout(J),X=!1;let C=bt(Mt,-1);C!==null&&it(C,!0);return}if(Mt>=vt-1.5){E.preventDefault();return}if(E.preventDefault(),et!==z&&(z=et,P=0),P+=Math.abs(tt),clearTimeout(O),O=setTimeout(()=>{P=0,z=0},170),P<3)return;P=0;let F=bt(Mt,1);F!==null&&it(F)}function I(E){if(E.key==="Escape"&&b){G();return}if(!s||!n.matches||b||document.querySelector("dialog[open]")||t.classList.contains("show-cargo")||E.defaultPrevented||E.ctrlKey||E.metaKey||E.altKey)return;let tt=E.target,et=tt?.closest?.('a, button, summary, input, select, textarea, [role="button"], [contenteditable]'),ut=tt?.tagName;if(ut==="INPUT"||ut==="TEXTAREA"||ut==="SELECT"||tt?.isContentEditable)return;let Q=0;if(E.key==="PageDown"?Q=1:E.key==="PageUp"?Q=-1:et||(E.key==="ArrowDown"?Q=1:E.key==="ArrowUp"?Q=-1:E.key===" "&&(Q=E.shiftKey?-1:1)),!Q)return;let Mt=g>=0?i[g].section:null,vt=Mt&&tt instanceof Node&&Mt.contains(tt)?V(tt,Q):null;if(vt&&gt(vt,Q))return;let Lt=window.scrollY,F=_[_.length-1];if(Q<0&&Lt<=2||Lt>F+2)return;let C=bt(Lt,Q);C!==null&&(E.preventDefault(),it(C))}function L(E){!s||!n.matches||b||X||E.touches.length!==1||t.classList.contains("show-cargo")||E.target?.closest?.('a, button, summary, input, select, textarea, label, [role="button"]')||(H={x:E.touches[0].clientX,y:E.touches[0].clientY})}function B(E){if(!H||!s||b||!n.matches||E.touches.length!==1)return;let tt=E.touches[0].clientX-H.x,et=E.touches[0].clientY-H.y;if(Math.abs(et)<30||Math.abs(tt)>Math.abs(et))return;let ut=et<0?1:-1,Q=window.scrollY,Mt=_[_.length-1];if(ut>0&&Q>=Mt-1.5||ut<0&&Q<=2)return;let vt=bt(Q,ut);vt!==null&&(E.preventDefault(),H=null,it(vt))}function $(){H=null}function Y(){G();let E=n.matches;if(E&&!o&&D(),!E){s=!1,st();return}s=!0,h=window.innerHeight;let tt=f,et=o.getBoundingClientRect().top+window.scrollY,ut=tt?(window.scrollY-et)/tt:0;f=Math.round(Math.max(560,h*1.04)),d=Math.round(f*.26),p=Math.round(f*.62);let Q=Math.round(h*.03),Mt=h+p+Q+24;o.style.marginTop=-Mt+"px",r.style.setProperty("--chapter-turn",f+"px"),r.style.setProperty("--chapter-hold",p+2*Q+24+"px"),o.style.height=f*(i.length-1)+p+h+"px";let vt=o.getBoundingClientRect().top+window.scrollY;S=vt,T=Math.max(0,document.documentElement.scrollHeight-h),v=Math.max(0,Math.min(T,Math.round(vt-Q))),x=[],_=[];let Lt=F=>Math.max(0,Math.min(T,Math.round(F)));for(let F=0;F<i.length;F++){let C=vt+F*f,rt=Math.min(T,Math.ceil(C+p+2));x.push(rt),_.push(rt)}_=[...new Set(_.map(Lt))].sort((F,C)=>F-C),tt&&window.scrollY>=et&&ut>=0&&ut<i.length&&window.scrollTo(0,vt+ut*f);for(let F of i)F.p=-1,F.veiled=null,F.match=null;g=-1,nt()}function ht(E){if(!s||!E||!o)return null;let tt=i.find(ut=>ut.section.contains(E));if(!tt)return null;let et=i.indexOf(tt);return x[et]??null}let St=()=>{G();let E=document.getElementById(location.hash.slice(1)),tt=ht(E);tt!==null&&(window.scrollTo(0,tt),nt())};r.addEventListener("focusin",E=>{if(!s)return;let tt=i.find(ut=>ut.section.contains(E.target));if(!tt||tt.live)return;let et=ht(E.target);et!==null&&(G(),window.scrollTo(0,et),nt())}),document.addEventListener("click",E=>{if(E.defaultPrevented||E.button!==0||E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)return;let tt=E.target.closest('a[href^="#"]');if(!tt||tt.matches("[data-atlas-select]"))return;let et=document.getElementById(tt.hash.slice(1)),ut=ht(et);ut!==null&&(E.preventDefault(),G(),location.hash!==tt.hash&&history.pushState(null,"",tt.hash),window.scrollTo(0,ut),nt(),et.focus({preventScroll:!0}))}),addEventListener("wheel",k,{passive:!1}),addEventListener("keydown",I),addEventListener("touchstart",L,{passive:!0}),addEventListener("touchmove",B,{passive:!1}),addEventListener("touchend",$,{passive:!0}),addEventListener("touchcancel",$,{passive:!0}),addEventListener("scroll",It,{passive:!0}),addEventListener("resize",Y,{passive:!0}),addEventListener("hashchange",St),n.addEventListener("change",Y);let Tt=new ResizeObserver(Y);return Tt.observe(t),i.forEach(({section:E})=>Tt.observe(E)),Y(),location.hash&&requestAnimationFrame(St),{destination:ht,draw:nt,sailHero:()=>!s||!_.length?!1:(it(_[0]),!0),sections:e}}var wm="M171.3,50.3 173.7,50.3 174.4,50.9 176.7,49.6 178.4,50.8 178.9,48.8 180.7,48.3 181.6,49.3 182.8,49.0 183.3,46.7 184.4,45.5 187.4,45.4 187.9,44.4 189.6,44.7 192.1,43.0 194.4,42.6 195.4,40.5 198.5,41.7 199.4,41.1 202.9,41.5 204.2,40.2 206.0,40.6 206.8,43.0 208.3,42.1 208.3,43.7 209.5,44.4 210.7,47.2 212.7,47.5 213.2,48.5 215.2,47.3 216.0,48.0 215.4,48.9 217.0,51.5 219.3,49.8 219.0,48.9 219.7,48.5 223.4,50.5 223.4,51.5 221.1,52.9 221.1,55.9 219.5,57.6 220.2,60.2 219.4,61.1 219.7,62.2 218.5,62.6 217.2,64.8 217.3,65.9 214.2,66.1 212.2,67.5 212.3,70.4 207.2,70.9 208.9,75.2 206.8,76.2 206.7,77.5 205.5,78.0 205.3,80.0 201.4,79.5 199.8,80.2 197.9,79.3 196.0,80.5 198.5,84.9 198.2,86.3 199.6,87.3 196.3,87.6 195.9,88.5 196.9,92.4 199.9,96.0 200.7,96.4 201.9,95.2 205.3,96.2 204.0,100.0 206.5,102.4 206.7,104.0 208.0,104.8 207.9,106.5 205.4,109.6 203.0,108.9 200.4,110.4 199.8,112.6 198.2,112.4 197.4,113.3 194.0,110.4 194.1,107.7 193.3,106.1 191.4,107.1 191.4,107.9 189.3,107.7 187.1,109.4 188.5,111.2 188.8,114.5 194.0,120.1 192.6,123.9 193.5,126.4 194.4,126.4 195.2,127.8 193.0,129.8 194.3,131.1 193.5,132.6 194.0,133.8 196.2,134.2 197.0,132.7 198.3,133.0 198.3,131.5 199.8,130.9 202.3,133.3 202.1,134.8 203.4,135.6 203.6,137.0 205.4,137.8 205.7,139.5 207.1,139.4 208.9,141.2 211.5,139.9 213.6,140.6 214.8,142.4 218.0,144.4 219.1,143.8 220.3,144.8 220.5,145.6 219.5,146.7 219.9,148.4 225.7,151.0 226.9,150.6 230.4,153.5 234.6,155.1 234.8,155.9 233.9,156.3 232.8,156.5 232.4,155.5 231.5,156.6 231.8,157.4 229.4,159.9 226.9,160.8 224.9,164.1 223.8,163.9 222.6,165.0 223.3,168.1 222.2,168.9 221.4,170.9 220.4,171.1 221.7,173.7 221.4,175.9 220.5,175.6 220.9,177.2 218.6,177.9 218.4,179.9 217.1,181.7 217.4,183.5 220.6,184.9 222.5,187.3 224.1,187.4 225.3,189.0 225.1,186.7 226.2,186.2 230.2,189.5 232.1,189.9 233.4,191.2 234.3,191.0 234.6,192.1 237.8,192.8 239.8,196.1 239.7,197.3 240.7,196.5 242.0,196.8 242.6,198.3 249.9,202.9 251.4,201.4 253.3,201.5 260.1,206.4 264.7,205.5 265.6,208.3 265.2,210.0 273.4,210.9 275.7,213.4 277.4,211.7 277.0,210.4 281.1,210.6 285.5,213.1 285.3,211.1 288.4,211.3 289.8,209.7 290.7,209.7 293.3,212.3 299.2,213.2 300.4,215.6 299.6,219.1 305.3,220.8 305.4,221.7 306.9,222.2 306.4,222.9 309.4,222.6 309.8,224.8 312.0,225.2 317.3,222.5 319.1,223.8 319.2,227.0 321.3,227.8 321.3,228.6 324.5,226.7 327.9,228.2 330.0,227.6 337.1,231.5 337.8,230.8 340.1,230.8 343.3,228.3 343.6,231.0 344.9,231.9 346.7,231.8 348.1,233.1 348.6,231.8 350.4,231.2 352.9,232.4 354.2,231.3 355.8,231.8 356.3,230.6 357.3,231.3 358.0,230.3 360.2,232.8 361.6,231.5 361.7,229.3 363.4,225.2 362.4,220.3 360.7,219.3 359.8,217.6 361.2,213.3 360.8,210.1 363.5,204.2 363.5,202.9 362.1,201.6 362.6,200.7 364.5,201.2 367.4,200.4 371.5,197.6 375.0,199.7 375.1,201.4 376.0,202.9 375.3,206.6 373.7,208.7 374.5,211.9 376.6,213.5 376.5,214.2 374.4,215.0 373.4,217.2 375.7,217.8 375.8,221.1 376.6,220.1 377.0,221.3 378.4,221.2 379.7,222.2 380.4,223.9 384.8,222.8 386.5,223.9 389.7,224.5 389.3,225.5 393.5,226.0 393.5,225.2 396.8,225.4 399.5,224.5 400.1,222.8 401.4,223.0 402.4,222.0 408.9,224.6 415.0,224.3 415.7,223.6 420.1,224.4 421.3,223.2 422.9,224.2 426.4,223.9 430.1,221.6 433.0,223.1 433.8,222.7 434.2,220.8 432.6,218.4 432.5,216.6 433.3,215.3 432.7,214.8 434.2,214.3 433.2,213.5 432.3,210.4 425.7,210.3 424.1,207.4 425.6,204.8 429.3,204.8 430.6,205.7 436.4,202.2 437.3,202.6 437.7,204.1 439.6,203.3 440.2,204.1 445.1,200.4 445.2,198.9 443.8,198.4 444.2,197.0 448.6,196.0 449.0,194.8 452.7,192.7 453.5,190.1 457.7,186.8 462.8,186.7 464.2,185.3 466.5,185.2 467.5,183.6 468.4,184.1 468.5,182.9 471.2,181.3 472.7,181.4 474.6,179.5 473.0,178.1 473.3,177.0 477.7,175.6 479.3,174.1 480.5,173.7 482.5,176.7 483.9,176.4 486.3,177.5 485.9,176.5 487.7,177.2 487.9,178.1 489.8,177.8 490.7,178.6 491.4,177.3 493.4,177.5 493.8,176.1 495.1,177.5 495.0,176.2 496.7,176.2 496.9,175.3 498.8,175.9 499.4,175.5 499.3,174.0 500.6,173.0 501.8,173.7 505.0,172.3 509.5,176.2 509.2,177.4 507.6,178.0 507.4,179.3 509.9,177.7 512.0,180.1 512.1,181.2 513.4,181.2 513.4,182.8 515.4,185.3 515.5,186.4 513.8,186.3 513.3,188.4 511.3,189.9 512.5,190.1 513.0,191.4 512.9,189.2 515.1,187.6 516.8,187.8 517.7,189.6 519.5,190.3 520.7,192.9 522.0,193.5 524.3,192.8 528.5,195.9 527.6,198.8 529.1,199.8 528.6,202.5 526.5,202.0 523.6,205.3 522.6,205.0 520.0,207.9 520.8,209.8 520.3,210.9 524.9,217.2 524.5,218.2 519.6,216.3 519.9,214.8 518.3,213.1 516.7,212.6 514.9,212.7 513.4,214.3 508.1,214.4 504.4,216.4 503.0,219.0 500.4,219.7 499.0,222.4 498.0,221.9 496.9,223.7 495.4,223.5 493.8,226.0 491.5,227.0 490.2,226.4 488.7,227.7 487.1,231.0 488.4,232.4 488.1,238.0 489.3,238.5 486.2,242.0 486.9,244.8 484.8,246.7 484.2,248.7 483.2,248.8 482.1,250.4 480.3,250.7 479.4,252.1 478.4,255.7 481.3,257.5 480.8,261.3 479.4,263.2 478.9,265.7 477.8,265.9 477.2,268.1 475.2,270.4 470.8,283.0 466.7,281.0 464.5,281.5 463.6,279.9 461.2,279.8 460.7,280.8 460.1,280.4 459.1,281.2 457.5,278.5 455.9,278.4 457.9,286.3 457.2,292.3 456.4,292.9 456.9,297.3 455.3,299.9 453.3,298.8 452.3,299.1 453.0,301.8 451.7,303.9 451.7,306.6 452.5,308.1 451.9,309.5 453.3,311.4 453.6,314.7 452.6,315.1 452.7,316.5 450.7,316.1 451.1,318.0 450.1,317.9 450.1,320.3 449.1,319.4 448.3,321.2 447.5,318.7 444.6,316.9 444.2,319.8 442.8,320.4 442.1,317.4 442.9,317.5 443.0,316.7 441.3,305.6 440.5,305.1 440.1,302.1 438.7,301.3 439.1,298.9 438.2,295.3 439.3,295.2 437.7,290.6 437.0,285.6 436.3,285.6 435.9,287.0 434.7,285.3 432.8,287.1 431.2,285.3 431.5,290.4 429.2,291.9 427.7,294.0 429.0,298.2 425.1,301.3 423.8,300.0 422.2,294.8 421.4,294.3 420.9,295.8 421.5,298.7 420.2,298.0 419.2,293.6 419.8,292.8 419.2,293.0 416.9,287.8 416.8,286.6 417.6,287.1 417.8,286.3 416.8,286.2 416.8,285.2 417.9,285.3 418.6,283.3 418.2,281.5 419.0,281.5 419.5,280.0 420.8,280.5 420.7,277.8 424.6,278.5 425.5,277.9 426.0,275.3 426.4,276.8 427.7,277.2 427.4,275.1 429.3,275.5 430.2,277.3 430.9,274.6 430.6,273.3 431.2,272.9 431.9,273.6 431.5,272.3 433.8,272.5 435.0,271.6 434.8,269.5 436.0,269.7 437.3,265.3 436.2,262.0 437.4,261.7 439.2,263.0 441.0,262.5 440.8,261.0 439.5,260.7 439.7,259.4 433.1,256.2 427.5,256.5 427.4,257.2 425.5,257.5 425.0,256.5 422.5,257.3 418.8,255.9 411.5,256.8 410.0,256.3 409.2,256.9 407.9,256.1 403.9,257.1 398.1,255.5 395.4,253.9 393.1,254.1 392.8,252.4 393.9,247.7 392.7,243.7 394.0,241.1 392.9,241.1 393.7,240.4 391.9,239.2 392.3,238.2 391.5,236.8 390.3,236.7 390.2,235.2 389.4,235.4 389.7,236.7 388.6,236.9 389.3,237.6 388.7,238.0 389.7,238.7 388.9,238.7 388.4,240.6 385.8,239.8 385.6,239.0 384.4,239.8 382.6,238.7 382.1,237.5 380.8,237.2 379.8,234.4 380.5,233.6 379.5,233.6 379.6,232.0 377.9,231.7 377.2,230.8 376.3,231.8 377.1,233.4 377.8,233.0 377.9,234.2 379.1,234.1 378.9,235.2 377.3,235.2 376.2,234.2 375.1,235.4 374.3,233.8 372.0,234.7 372.0,234.1 372.8,234.2 372.1,233.6 373.4,233.0 372.6,233.3 372.6,232.2 371.2,230.6 370.1,230.8 367.8,229.1 367.2,227.5 366.0,230.4 366.4,231.0 366.7,230.2 368.7,230.8 369.4,232.8 368.2,232.5 366.3,234.4 366.3,235.6 363.2,237.0 363.3,239.5 361.5,241.7 361.9,243.7 362.7,244.5 364.8,243.8 368.2,246.7 368.0,248.1 369.0,248.3 369.7,249.8 372.6,250.6 374.6,249.5 375.1,252.7 378.2,253.9 378.2,254.7 377.2,254.9 376.6,256.7 375.2,255.7 374.5,256.6 372.8,255.8 370.2,256.5 368.0,255.8 368.1,259.3 367.2,261.1 366.1,261.2 365.9,262.6 364.6,262.4 364.0,260.8 362.5,261.3 363.2,262.8 360.2,266.6 362.5,269.8 366.0,272.4 368.0,272.4 370.0,274.1 370.3,273.5 373.2,274.4 373.4,277.1 372.6,277.6 373.4,278.9 373.1,280.1 373.8,280.4 372.0,282.6 370.4,282.8 370.8,283.7 370.0,284.3 370.0,287.0 370.7,287.2 370.4,287.9 371.6,287.8 373.3,290.4 374.4,290.1 373.4,293.8 372.5,294.0 372.9,294.9 374.2,295.6 374.6,294.9 377.9,295.7 375.6,298.0 375.8,299.9 375.2,299.8 375.5,301.1 376.1,301.0 376.4,302.4 377.4,303.1 376.4,304.9 377.3,306.1 376.7,307.0 377.3,307.7 376.9,308.8 377.9,310.6 377.7,313.5 378.4,314.1 377.9,314.3 379.8,316.9 378.7,318.0 379.1,321.3 378.1,321.2 378.3,320.5 378.3,322.0 377.7,322.1 378.6,322.7 378.0,323.8 379.8,327.3 379.0,327.8 378.4,326.8 378.5,328.0 377.2,327.7 377.0,326.7 376.6,327.4 375.5,324.5 375.0,324.6 375.6,324.9 375.3,327.7 374.6,327.3 374.7,326.3 374.4,326.9 373.0,326.4 372.6,322.9 373.1,320.5 374.0,319.7 373.6,318.5 372.3,318.7 373.2,319.4 373.0,319.9 371.5,318.5 370.8,319.4 371.1,321.4 370.4,320.5 371.0,321.6 370.3,321.9 370.0,323.7 369.9,322.5 369.0,322.5 369.3,321.0 368.2,322.1 368.8,323.2 368.1,323.8 368.6,324.2 368.1,327.8 367.6,325.6 367.8,327.6 367.1,328.2 367.2,325.6 366.6,325.4 367.1,325.7 366.6,326.4 364.9,325.3 365.6,328.4 364.4,328.8 362.8,320.9 364.0,318.5 363.8,317.0 363.3,316.2 360.4,315.5 362.4,316.3 363.4,317.9 360.9,319.7 359.5,322.9 358.5,324.0 357.8,323.7 358.0,324.5 356.5,326.1 348.3,328.3 348.8,329.0 343.7,329.3 344.0,330.0 342.7,330.4 340.4,333.2 338.9,337.3 341.5,343.6 341.4,344.4 339.6,344.5 341.9,344.6 342.1,345.8 340.7,345.8 341.4,346.1 343.3,345.6 337.8,349.9 337.2,349.3 337.7,349.9 336.9,350.4 337.2,351.7 336.7,351.8 338.2,352.5 337.8,353.4 336.1,354.1 338.4,353.1 333.4,356.3 334.0,356.2 331.6,360.0 330.9,360.7 329.7,360.2 330.7,361.0 315.7,366.1 307.5,372.4 306.7,372.2 307.4,372.6 304.4,374.4 302.3,377.7 301.4,377.7 301.4,378.5 302.3,377.7 301.8,378.6 298.0,384.2 294.0,388.5 293.5,389.4 294.5,388.9 289.8,393.0 290.3,393.8 280.0,399.5 279.8,400.7 278.2,401.5 277.4,403.8 273.9,408.2 262.8,414.3 257.5,419.2 256.5,422.5 258.5,423.5 258.0,420.2 258.7,421.8 258.2,425.3 256.8,425.9 258.6,425.7 257.6,428.1 256.6,426.2 257.4,428.3 256.7,428.8 257.5,428.8 246.9,433.8 246.9,432.7 246.8,433.9 243.8,433.1 244.0,432.6 238.8,434.1 236.7,440.6 236.3,440.1 236.5,440.7 233.9,443.6 234.6,444.8 233.7,444.5 234.2,444.9 233.3,444.8 232.9,445.8 232.2,444.9 232.6,445.7 231.0,446.0 230.1,443.8 230.2,442.9 230.6,444.4 230.5,443.2 228.2,442.2 225.4,442.9 220.8,446.6 219.7,450.6 217.8,453.6 216.9,458.5 217.4,463.8 219.3,468.1 218.5,468.7 219.5,468.4 219.0,473.2 218.5,475.1 217.9,475.0 218.5,475.2 218.3,478.7 220.6,484.4 220.3,487.1 221.8,492.2 221.9,491.2 222.2,494.3 218.8,510.8 218.1,510.9 218.4,511.5 215.5,515.3 216.2,514.9 213.7,519.2 211.7,526.6 211.8,530.3 213.0,532.7 211.7,532.4 213.1,533.0 213.4,536.1 212.9,543.7 213.9,553.8 212.3,554.5 212.4,553.9 209.8,553.5 209.5,552.7 208.5,553.8 208.9,553.1 206.3,553.0 207.4,553.7 205.1,553.6 203.3,554.8 202.2,557.1 202.8,559.2 197.9,565.8 196.2,570.3 198.0,573.1 197.3,573.2 201.4,574.4 195.5,575.0 190.5,577.5 188.9,577.2 184.8,579.6 183.1,582.3 182.9,584.9 182.3,584.8 183.6,584.7 182.0,587.2 182.4,590.1 180.8,592.3 181.3,592.5 175.4,596.5 172.5,597.3 171.9,598.5 167.7,597.5 162.2,593.0 153.8,582.0 154.8,580.6 155.9,580.9 155.4,580.4 156.0,580.1 154.6,580.1 153.7,581.3 152.3,577.3 152.8,577.7 152.9,576.6 152.5,577.1 151.7,575.0 152.2,577.2 150.4,572.7 148.3,560.8 149.2,561.1 148.9,559.3 148.1,559.6 148.4,560.5 148.0,560.0 147.0,556.4 147.7,556.1 146.8,556.2 144.6,549.4 145.2,549.1 144.5,549.4 142.6,544.4 143.3,543.8 142.5,544.1 142.4,543.5 142.4,544.3 140.9,537.6 141.7,537.5 140.5,536.9 140.9,536.4 140.5,536.8 139.2,533.4 139.6,532.8 137.2,530.5 135.8,525.8 132.4,522.8 131.7,520.6 129.6,519.9 122.9,503.2 123.6,503.2 122.7,501.8 122.8,503.0 120.5,493.1 121.0,491.0 120.4,490.8 120.0,487.4 120.2,487.9 121.0,487.2 119.7,486.7 118.6,481.6 117.2,480.3 115.7,474.5 117.3,475.2 115.6,474.3 115.4,471.7 114.3,470.0 114.9,469.2 113.6,469.6 113.3,468.1 114.3,467.9 112.8,467.5 113.3,467.2 112.6,465.9 113.1,465.8 110.1,464.6 109.7,464.0 110.3,463.3 110.9,463.7 111.0,462.8 110.1,463.2 108.7,461.7 108.9,460.3 106.4,458.3 107.2,456.9 106.2,453.4 104.1,451.8 105.8,452.1 105.9,451.4 104.2,450.8 104.9,449.9 103.9,450.2 103.2,448.2 104.2,447.0 103.2,447.7 102.4,445.7 102.9,445.4 101.8,445.2 101.3,442.6 100.8,441.6 99.2,441.2 98.2,438.9 98.2,435.8 97.7,436.0 97.8,434.3 96.9,433.3 97.7,432.6 96.6,432.4 98.4,431.7 96.7,432.1 96.4,431.2 97.0,431.0 96.4,431.1 95.7,429.8 96.1,428.8 96.5,430.4 96.5,429.9 98.0,430.0 96.5,429.5 96.3,428.9 97.4,428.9 95.7,428.0 96.7,427.4 97.2,428.2 97.2,427.7 96.0,427.6 96.2,426.2 95.5,425.4 96.2,423.4 95.3,423.7 95.2,422.4 95.7,422.3 95.0,422.2 95.1,421.0 95.9,420.6 94.9,420.3 94.6,419.0 95.2,420.0 95.9,419.2 95.1,419.2 95.7,418.3 95.1,418.4 93.4,414.1 94.7,414.8 95.4,414.2 94.3,414.2 93.1,412.0 93.8,411.3 92.5,408.8 93.9,408.2 92.5,407.8 91.6,403.3 92.3,403.3 91.0,402.0 91.7,401.2 90.6,401.0 91.6,400.2 90.4,400.2 90.7,399.0 89.9,399.0 89.8,396.2 88.8,395.7 88.9,394.4 89.4,394.4 91.3,395.7 91.8,397.2 90.8,394.1 91.6,393.6 90.5,394.7 88.6,393.1 88.3,389.2 89.4,389.3 90.1,390.7 89.4,389.2 88.6,389.2 87.4,386.1 87.6,384.0 88.9,383.5 90.3,385.7 89.8,382.7 88.7,383.0 88.4,382.1 89.1,382.2 89.1,381.1 89.8,381.1 89.2,380.6 91.2,379.6 90.0,379.9 89.7,376.2 88.7,378.3 89.2,379.3 87.6,379.9 86.5,382.1 87.0,376.4 86.3,377.4 86.0,376.9 87.1,374.9 86.1,376.2 86.2,373.9 88.4,374.2 87.4,373.0 86.0,373.0 85.4,370.8 88.0,369.5 85.1,369.4 84.9,365.1 83.8,363.3 84.5,362.7 84.0,361.3 84.8,360.6 85.4,361.2 84.7,358.6 85.5,356.0 86.1,355.8 85.4,355.9 85.6,354.2 87.1,352.6 86.9,351.2 88.2,349.4 88.4,347.3 87.2,345.1 88.7,344.8 87.4,345.0 87.4,343.5 86.9,344.1 86.1,341.6 86.8,341.7 87.3,340.6 85.6,341.4 85.2,340.0 85.1,338.9 87.3,339.4 86.4,339.0 86.9,338.2 84.7,338.3 84.8,337.4 86.2,336.4 84.2,336.8 83.5,338.4 83.5,335.9 85.4,336.0 83.5,335.3 83.5,334.0 82.8,334.0 84.4,332.9 83.6,332.3 84.6,330.7 85.7,331.0 85.1,330.4 83.6,331.1 84.2,330.0 86.8,327.8 87.0,326.7 88.7,326.5 81.7,326.7 83.1,321.9 85.5,320.5 83.7,320.7 81.7,322.1 81.1,320.5 82.5,315.9 85.7,316.5 86.7,314.9 87.8,315.4 88.4,314.7 87.1,314.4 85.5,315.4 81.6,313.9 79.8,315.9 78.8,313.3 78.4,314.3 77.9,313.8 78.0,315.0 77.1,315.1 77.4,317.9 76.2,319.8 75.3,319.6 76.3,320.0 76.4,321.5 74.9,320.8 76.5,321.8 76.5,323.8 75.9,322.9 75.0,323.8 75.9,324.1 77.5,327.5 76.3,330.9 73.6,333.7 74.0,336.0 68.0,338.6 68.5,339.3 67.8,338.7 67.8,339.6 63.3,340.9 62.0,342.6 60.6,342.6 56.7,344.8 53.5,345.4 53.7,346.0 51.8,345.4 50.8,346.2 44.1,343.0 38.8,338.9 32.5,330.8 25.0,323.9 25.1,322.9 24.4,323.3 22.7,321.7 17.6,315.7 16.8,313.9 17.6,311.8 19.2,310.4 18.6,312.2 21.5,311.6 20.8,313.8 22.1,314.9 24.0,313.4 26.6,313.4 27.4,312.6 27.2,311.5 27.9,313.0 28.6,312.7 28.3,313.6 29.2,312.7 30.0,313.5 29.6,312.9 31.1,310.5 32.6,312.0 33.0,311.0 34.6,311.2 34.3,310.2 35.7,309.1 39.1,309.2 40.6,306.4 41.1,306.5 40.7,305.6 41.7,304.8 42.3,302.3 44.1,300.6 43.1,300.4 42.3,301.5 41.2,301.1 40.2,300.4 39.9,298.9 40.0,300.9 38.7,301.1 38.4,300.1 37.9,300.7 38.5,301.3 37.8,301.8 36.1,301.6 34.2,302.6 33.9,301.7 33.7,302.7 31.1,303.6 30.9,305.1 30.3,304.7 30.8,305.2 30.0,304.6 28.4,304.8 28.2,304.1 26.1,304.5 24.3,303.6 24.5,302.4 24.3,303.6 22.1,303.3 22.0,302.5 21.5,303.3 19.2,301.7 19.4,301.0 19.2,301.7 18.3,300.3 17.8,300.9 17.7,300.2 17.3,300.6 11.4,296.6 13.0,297.3 10.4,295.5 11.3,295.6 10.9,295.2 11.9,294.5 11.3,294.1 12.2,294.0 11.4,293.9 10.9,292.7 11.1,293.5 10.4,293.1 10.8,292.7 9.0,290.9 9.2,290.1 8.1,290.4 8.4,289.0 7.7,289.8 9.9,285.7 14.6,282.4 11.9,282.8 9.6,285.0 9.3,284.4 9.3,285.1 8.4,284.5 8.6,285.1 7.8,285.3 7.7,283.6 7.1,287.9 6.3,288.4 4.8,288.9 4.9,287.5 4.6,288.6 3.1,287.7 6.3,285.4 5.8,284.8 4.9,286.0 4.7,285.3 4.4,286.6 3.4,285.4 3.7,283.3 4.7,283.3 5.0,281.7 6.0,281.7 6.4,280.5 6.6,281.2 6.8,280.6 13.6,280.6 13.8,274.1 14.5,273.7 15.6,275.8 17.0,273.9 18.1,275.5 19.7,274.5 21.5,275.3 23.6,274.4 28.7,274.2 31.2,276.6 36.5,276.6 38.0,274.1 46.1,271.6 46.8,271.8 46.1,272.9 46.3,275.0 48.9,275.7 52.3,274.8 51.7,274.1 53.0,273.0 56.2,272.0 55.9,271.3 54.0,271.1 53.8,268.1 55.7,266.2 52.9,261.2 52.0,257.0 48.0,252.1 47.9,246.0 43.0,246.5 40.8,245.7 37.8,241.2 37.5,238.3 39.2,235.0 39.1,229.0 37.0,228.0 32.8,228.2 27.2,225.1 26.7,223.9 27.2,219.8 28.6,216.3 36.5,208.7 38.4,203.9 42.7,199.8 46.6,199.8 48.2,201.6 49.3,205.2 51.7,205.9 57.7,203.3 66.0,202.4 70.2,200.8 70.7,197.6 75.7,192.1 77.4,186.6 79.0,184.6 89.0,179.4 95.1,168.6 97.1,161.1 104.5,158.6 107.5,156.0 105.8,152.8 107.5,151.1 106.7,151.2 106.8,150.2 107.4,150.9 108.2,149.3 109.3,149.5 109.7,147.8 113.2,145.3 112.7,144.5 114.9,142.8 114.6,142.1 115.6,141.8 115.5,141.2 117.8,140.2 118.2,138.9 120.5,138.5 120.4,137.4 118.8,137.3 118.3,138.4 117.2,137.4 117.9,132.7 119.8,131.5 119.5,130.3 118.4,130.0 119.1,128.6 116.8,125.7 118.1,124.8 118.9,122.2 122.7,120.8 123.8,118.9 129.1,118.6 129.7,117.6 130.3,118.2 131.7,115.8 132.7,115.5 131.8,113.1 129.5,111.5 128.4,111.8 127.8,110.5 126.5,110.0 125.1,111.1 123.8,110.1 120.3,110.1 119.5,107.7 120.5,106.8 119.8,105.4 120.7,103.2 119.4,103.8 119.5,105.0 117.3,105.1 116.0,103.9 114.7,104.6 108.0,100.9 106.7,99.3 104.7,99.8 101.4,98.1 102.1,95.8 100.4,92.5 101.4,89.5 100.3,87.4 100.7,82.2 99.0,79.6 98.8,74.4 97.2,72.4 98.2,68.6 101.8,68.7 102.6,67.0 102.0,66.6 103.1,64.7 106.7,63.8 108.8,62.2 109.1,60.2 110.0,59.6 109.6,58.3 110.4,57.6 104.6,55.1 103.5,55.6 102.5,53.0 104.3,51.0 104.1,49.5 97.3,49.4 96.0,46.7 94.3,46.8 92.3,45.6 92.0,44.8 93.6,44.3 93.2,42.8 88.3,43.2 86.8,42.2 84.3,43.6 82.2,43.0 81.2,42.0 82.2,39.8 81.4,38.4 81.9,35.3 84.4,34.5 87.3,32.5 87.7,31.0 89.4,30.5 91.3,27.8 91.1,26.1 96.7,24.8 100.9,25.8 105.3,25.6 105.1,24.0 102.5,22.9 102.1,21.6 108.7,23.3 110.3,22.9 110.7,21.6 113.0,21.7 115.6,19.9 118.1,20.6 118.3,19.2 120.4,18.1 121.2,19.2 123.1,18.7 124.2,21.2 124.9,21.0 124.9,20.2 128.6,19.3 130.3,20.6 133.5,20.8 133.1,21.4 134.3,25.4 135.6,25.3 135.7,24.4 139.2,24.9 142.9,27.9 144.5,31.2 146.7,31.5 148.3,33.6 151.0,33.8 152.4,35.6 156.9,36.8 158.0,39.2 158.0,41.8 159.1,42.8 162.2,43.6 163.6,45.2 168.3,45.6 169.6,47.2 170.4,47.0 171.3,50.3ZM465.2,615.1 467.3,619.9 466.7,620.1 467.2,620.8 466.4,621.9 466.5,623.8 465.6,623.7 465.2,624.9 464.4,622.3 463.1,620.1 462.1,619.7 461.9,617.4 462.4,616.3 465.2,615.1ZM463.3,611.5 464.0,612.7 462.0,615.0 461.7,612.6 463.0,612.2 463.0,611.1 463.3,611.5ZM456.8,599.6 458.3,602.6 456.1,602.2 456.3,601.2 455.7,601.5 455.8,600.1 456.8,599.6ZM460.2,599.5 460.6,601.5 459.3,600.3 460.2,599.5ZM459.7,595.3 459.9,596.4 459.2,597.0 460.1,599.3 459.2,600.0 458.9,599.2 459.9,598.7 458.9,599.0 458.3,596.7 459.7,595.3ZM91.1,594.4 90.3,594.5 91.4,593.5 91.1,594.4ZM452.4,592.9 452.4,594.5 453.6,596.1 451.7,594.7 452.4,592.9ZM446.0,575.1 446.9,577.2 445.3,577.6 445.0,575.8 446.0,575.1ZM441.9,542.4 442.6,542.9 442.7,544.2 442.2,544.1 443.2,544.8 443.2,546.6 441.9,548.2 442.4,548.6 441.4,549.9 439.0,549.5 439.5,547.4 438.9,544.2 441.1,542.2 441.9,542.4ZM443.9,530.1 444.5,531.6 443.8,531.9 444.6,532.7 443.0,533.2 443.2,530.2 443.9,530.1ZM436.2,528.3 437.1,528.5 436.9,529.7 436.1,529.5 436.2,528.3ZM441.9,527.9 442.4,528.3 441.7,529.0 441.9,527.9ZM450.4,523.0 451.5,523.3 451.0,523.8 450.4,523.0ZM449.6,519.3 450.3,519.6 450.9,522.4 450.2,520.5 449.8,521.1 448.7,520.1 449.6,519.3ZM450.1,517.9 450.0,519.1 449.4,518.1 450.1,517.9ZM450.6,517.1 450.9,519.1 450.2,518.4 450.6,517.1ZM451.4,515.8 451.5,518.4 450.8,517.5 451.4,515.8ZM444.8,515.5 444.7,516.7 445.7,516.6 445.4,518.9 444.8,519.0 446.4,519.0 445.4,519.4 445.9,520.0 445.0,521.5 445.3,522.1 446.2,521.3 446.4,522.1 445.7,526.1 444.8,526.0 444.9,526.7 444.1,527.1 444.7,527.7 445.1,526.5 445.7,526.8 444.9,530.5 443.8,529.7 443.8,528.7 443.3,528.9 443.1,527.7 443.7,527.4 443.0,527.3 442.9,525.8 442.3,526.2 442.0,523.1 441.4,523.1 442.3,521.2 443.1,523.1 443.3,518.0 444.8,515.5ZM445.3,515.9 445.9,515.6 445.9,516.4 445.2,516.2 445.3,515.2 445.3,515.9ZM452.0,515.2 452.0,515.9 451.2,515.4 452.0,515.2ZM449.1,514.5 448.8,515.4 448.4,514.3 449.0,513.8 449.1,514.5ZM446.9,513.9 448.1,514.3 448.0,516.1 447.3,516.1 447.6,516.7 446.8,516.8 445.9,518.8 445.4,518.1 446.2,515.3 445.5,515.1 446.1,513.8 446.9,513.9ZM448.4,501.8 449.8,505.8 449.1,507.7 449.6,510.2 448.6,512.0 448.4,510.9 447.3,510.6 448.0,511.8 446.6,510.9 448.1,513.6 445.4,514.1 444.7,513.5 444.5,507.8 445.7,506.7 446.2,507.3 446.3,506.0 445.4,506.6 445.1,503.6 446.2,503.5 446.5,502.2 447.6,502.5 448.4,501.8ZM444.8,500.3 445.2,502.2 444.2,504.4 443.8,502.9 444.8,500.3ZM450.3,500.2 449.3,501.3 449.5,500.3 450.3,500.2ZM450.9,489.1 450.3,491.5 451.3,491.7 451.7,493.4 449.3,493.2 451.3,494.7 450.7,498.9 449.5,499.9 449.1,498.1 448.9,499.0 448.1,498.2 448.6,498.9 448.0,499.2 448.6,499.2 449.0,500.7 448.5,501.1 448.3,500.2 447.6,501.2 447.8,502.4 446.6,502.1 446.4,500.5 447.1,499.8 446.3,499.7 446.4,498.2 446.8,498.6 446.7,497.5 447.4,497.3 446.7,497.0 447.5,495.3 446.9,493.8 448.0,492.3 447.3,492.0 448.0,491.9 447.8,490.7 448.9,490.1 448.7,489.4 450.0,489.4 450.7,488.5 450.9,489.1ZM450.5,486.6 450.7,487.6 449.8,487.0 450.5,486.6ZM369.5,328.8 368.7,328.8 368.8,328.1 369.5,328.8ZM375.2,328.0 376.2,328.7 375.1,328.7 375.2,328.0ZM370.0,327.4 370.6,328.0 369.8,328.6 369.2,327.9 369.4,327.0 370.0,327.4ZM365.5,325.9 366.4,327.0 365.7,327.9 365.5,325.9ZM373.1,326.7 373.8,326.9 374.2,328.3 372.8,328.2 372.4,326.3 372.5,325.8 373.1,326.7ZM363.8,326.6 363.8,328.1 363.2,326.2 363.7,325.5 363.8,326.6ZM370.1,325.4 370.8,326.3 370.7,327.6 369.5,326.8 369.3,325.8 370.1,325.4ZM369.8,323.8 370.3,325.3 369.4,325.6 369.1,324.6 369.8,323.8ZM370.8,323.1 371.0,324.0 370.4,323.7 370.8,323.1ZM363.0,324.3 362.3,326.4 362.7,327.3 360.9,327.2 362.2,322.7 363.0,324.3ZM371.6,321.7 371.5,324.3 370.7,322.8 371.6,321.7ZM371.9,319.6 372.9,320.0 372.2,321.1 371.3,320.8 371.9,319.6ZM361.3,321.6 361.4,319.8 362.6,319.4 361.3,321.6Z";function Am(){let r=document.querySelector("#experience"),t=r.querySelector(".exp-list");t.removeAttribute("data-stagger");let e=[...t.children],n=[["Bengaluru",77.59,12.97],["Manipal",74.79,13.35]],[[i,s],[o,a]]=n.map(([,d,p])=>[(d-68)*18,(38-p)*20]);r.classList.add("route-ready"),t.className="route-records";let l=document.createElement("div");l.className="india-layout",l.innerHTML=`<figure class="india">
    <svg viewBox="-58 -5 676 669" role="img" aria-label="India with a line connecting Manipal on the west coast of Karnataka to Bengaluru inland">
      <defs>
        <pattern id="graticule" width="90" height="100" patternUnits="userSpaceOnUse"><path d="M90 0H0V100" stroke="#b4dfff" stroke-opacity=".14" fill="none"/></pattern>
        <linearGradient id="land" x2=".7" y2="1"><stop stop-color="#6ca8fc"/><stop offset="1" stop-color="#1847cd"/></linearGradient>
      </defs>
      <path fill="url(#graticule)" d="M-58 -5H618V664H-58Z"/>
      <g class="india-land">
        <path d="${wm}" fill="url(#land)" stroke="#a8d8ff" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
        <text x="196" y="287" class="nation">INDIA</text>
        <path class="itinerary" d="M${i} ${s} Q149 470 ${o} ${a}" fill="none" stroke="#fff" stroke-width="2.6" vector-effect="non-scaling-stroke"/>
      </g>
      <g class="india-label" transform="translate(${i} ${s})"><path d="M0 0L40 27H69"/><circle r="7"/><text x="78" y="36">Bengaluru</text></g>
      <g class="india-label" transform="translate(${o} ${a})"><path d="M0 0L-28 -29H-48"/><circle r="7"/><text text-anchor="end" x="-54" y="-21">Manipal</text></g>
    </svg>
    <figcaption>India \xB7 <a href="https://github.com/datameet/maps/tree/master/Country" target="_blank" rel="noopener noreferrer">DataMeet boundaries \u2197</a></figcaption></figure>
    <div class="positions"><div class="cities" role="group" aria-label="Experience by city"><button>All India</button>${n.slice(0,e.length).map(([d])=>`<button>${d}</button>`).join("")}</div></div>`,l.lastElementChild.append(t),r.querySelector(".wrap").append(l);let c=[...l.querySelectorAll("button")],u=[...l.querySelectorAll(".india-label")],h=l.querySelector(".india-land");function f(d){c.forEach((_,x)=>_.setAttribute("aria-pressed",String(x===d))),e.forEach((_,x)=>{_.hidden=d!==0&&d!==x+1,_.className="route-record"});let p=d?3.7:1,m=d?278-(i+o)*.5*p:0,g=d?330-(s+a)*.5*p:0;h.style.transform="translate("+m+"px,"+g+"px) scale("+p+")",u.forEach((_,x)=>{_.style.transform="translate("+(m+p*(x?o:i))+"px,"+(g+p*(x?a:s))+"px)",_.classList.toggle("muted",d!==0&&x+1!==d)})}c.forEach((d,p)=>d.onclick=()=>f(p)),u.forEach((d,p)=>{p<e.length?d.onclick=()=>f(p+1):d.style.cursor="default"}),f(0)}var fg=0,Gd=1,dg=2;var io=1,pg=2,_a=3,_s=0,Vn=1,Sn=2,ro=0,xa=1,ki=2,Vd=3,Hd=4,mg=5;var so=100,gg=101,_g=102,xg=103,yg=104,vg=200,Sg=201,Mg=202,bg=203,Wd=204,Xd=205,Tg=206,wg=207,Ag=208,Eg=209,Cg=210,Rg=211,Pg=212,Ig=213,Lg=214,Eu=0,Cu=1,Ru=2,na=3,Pu=4,Iu=5,Lu=6,Du=7,qd=0,Dg=1,Ng=2,ji=0,Yd=1,Zd=2,$d=3,Jd=4,Kd=5,Qd=6,jd=7;var tp=300,oo=301,ya=302,ao=303,uh=304,Gn=1e3,Ki=1001,Nu=1002,On=1003,Fg=1004;var ql=1005;var we=1006,hh=1007;var yr=1008;var Mi=1009,ep=1010,np=1011,va=1012,fh=1013,zi=1014,Hn=1015,dn=1016,dh=1017,ph=1018,lo=1020,ip=35902,rp=35899,sp=1021,op=1022,Wn=1023,Gr=1026,Hr=1027,mh=1028,gh=1029,xs=1030,_h=1031;var xh=1033,Yl=33776,Zl=33777,$l=33778,Jl=33779,yh=35840,vh=35841,Sh=35842,Mh=35843,bh=36196,Th=37492,wh=37496,Ah=37488,Eh=37489,Kl=37490,Ch=37491,Rh=37808,Ph=37809,Ih=37810,Lh=37811,Dh=37812,Nh=37813,Fh=37814,Uh=37815,Oh=37816,Bh=37817,kh=37818,zh=37819,Gh=37820,Vh=37821,Hh=36492,Wh=36494,Xh=36495,qh=36283,Yh=36284,Ql=36285,Zh=36286;var gl=2300,Fu=2301,wu=2302,Ed=2303,Cd=2400,Rd=2401,Pd=2402;var Ug=3200;var $h=0,Og=1,hr="",ve="srgb",Ys="srgb-linear",_l="linear",Ne="srgb";var Au=7680;var Bg=519,kg=512,zg=513,Gg=514,ap=515,Vg=516,Hg=517,lp=518,cp=519,Wg=35044,Wr=35048;var up="300 es",Qi=2e3,ia=2001;function lx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function cx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ra(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Xg(){let r=ra("canvas");return r.style.display="block",r}var Em={},sa=null;function hp(...r){let t="THREE."+r.shift();sa?sa("log",t,...r):console.log(t,...r)}function qg(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function se(...r){r=qg(r);let t="THREE."+r.shift();if(sa)sa("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function ce(...r){r=qg(r);let t="THREE."+r.shift();if(sa)sa("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function qs(...r){let t=r.join(" ");t in Em||(Em[t]=!0,se(...r))}function Yg(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Zg={[Eu]:Eu,[Ru]:Lu,[Pu]:Pu,[na]:Iu,[Cu]:Cu,[Lu]:Ru,[Du]:Du,[Iu]:na},mr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cm=1234567,fl=Math.PI/180,oa=180/Math.PI;function co(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[r&255]+ei[r>>8&255]+ei[r>>16&255]+ei[r>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function me(r,t,e){return Math.max(t,Math.min(e,r))}function fp(r,t){return(r%t+t)%t}function ux(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function hx(r,t,e){return r!==t?(e-r)/(t-r):0}function dl(r,t,e){return(1-e)*r+e*t}function fx(r,t,e,n){return dl(r,t,1-Math.exp(-e*n))}function dx(r,t=1){return t-Math.abs(fp(r,t*2)-t)}function px(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function mx(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function gx(r,t){return r+Math.floor(Math.random()*(t-r+1))}function _x(r,t){return r+Math.random()*(t-r)}function xx(r){return r*(.5-Math.random())}function yx(r){r!==void 0&&(Cm=r);let t=Cm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vx(r){return r*fl}function Sx(r){return r*oa}function Mx(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function bx(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function dp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Tx(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),h=s((t-n)/2),f=o((t-n)/2),d=s((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":r.set(a*u,l*h,l*f,a*c);break;case"YZY":r.set(l*f,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*f,a*u,a*c);break;case"XZX":r.set(a*u,l*p,l*d,a*c);break;case"YXY":r.set(l*d,a*u,l*p,a*c);break;case"ZYZ":r.set(l*p,l*d,a*u,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function pp(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $g(r,t){if(t.constructor===Float32Array)return r;let e=pp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Jg(r,t){if(t.constructor===Float32Array)return r;let e=pp(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var oe={DEG2RAD:fl,RAD2DEG:oa,generateUUID:co,clamp:me,euclideanModulo:fp,mapLinear:ux,inverseLerp:hx,lerp:dl,damp:fx,pingpong:dx,smoothstep:px,smootherstep:mx,randInt:gx,randFloat:_x,randFloatSpread:xx,seededRandom:yx,degToRad:vx,radToDeg:Sx,isPowerOfTwo:Mx,ceilPowerOfTwo:bx,floorPowerOfTwo:dp,setQuaternionFromProperEuler:Tx,normalize:Jg,denormalize:$g},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],p=s[o+2],m=s[o+3];if(h!==m||l!==f||c!==d||u!==p){let g=l*f+c*d+u*p+h*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let _=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);_=Math.sin(_*x)/v,a=Math.sin(a*x)/v,l=l*_+f*a,c=c*_+d*a,u=u*_+p*a,h=h*_+m*a}else{l=l*_+f*a,c=c*_+d*a,u=u*_+p*a,h=h*_+m*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),h=2*(s*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return id.copy(this).projectOnVector(t),this.sub(id)}reflect(t){return this.sub(id.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},id=new q,Rm=new vn,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],m=i[0],g=i[3],_=i[6],x=i[1],v=i[4],S=i[7],T=i[2],b=i[5],y=i[8];return s[0]=o*m+a*x+l*T,s[3]=o*g+a*v+l*b,s[6]=o*_+a*S+l*y,s[1]=c*m+u*x+h*T,s[4]=c*g+u*v+h*b,s[7]=c*_+u*S+h*y,s[2]=f*m+d*x+p*T,s[5]=f*g+d*v+p*b,s[8]=f*_+d*S+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,p=e*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*c-u*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(u*e-i*l)*m,t[5]=(i*s-a*e)*m,t[6]=d*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(t,e)),this}rotate(t){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-t)),this}translate(t,e){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rd=new fe,Pm=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Im=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wx(){let r={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ne&&(i.r=zr(i.r),i.g=zr(i.g),i.b=zr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(i.r=ta(i.r),i.g=ta(i.g),i.b=ta(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hr?_l:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Ys]:{primaries:t,whitePoint:n,transfer:_l,toXYZ:Pm,fromXYZ:Im,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Pm,fromXYZ:Im,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),r}var Te=wx();function zr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ta(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ko,Uu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ko===void 0&&(ko=ra("canvas")),ko.width=t.width,ko.height=t.height;let i=ko.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ko}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=zr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zr(e[n]/255)*255):e[n]=zr(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ax=0,aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(sd(i[o].image)):s.push(sd(i[o]))}else s=sd(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function sd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Uu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Ex=0,od=new q,ii=class r extends mr{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ki,i=Ki,s=we,o=yr,a=Wn,l=Mi,c=r.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=co(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gn:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case Nu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gn:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case Nu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ii.DEFAULT_IMAGE=null;ii.DEFAULT_MAPPING=tp;ii.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(d+1)/2,T=(_+1)/2,b=(u+f)/4,y=(h+m)/4,M=(p+g)/4;return v>S&&v>T?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=b/n,s=y/n):S>T?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=b/i,s=M/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=y/s,i=M/s),this.set(n,i,s,e),this}let x=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-m)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ou=class extends mr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ii({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new aa(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Ou{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xl=class extends ii{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bu=class extends ii{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=On,this.minFilter=On,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,u,h,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,h,f,d,p,m,g)}set(t,e,n,i,s,o,a,l,c,u,h,f,d,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=h,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/zo.setFromMatrixColumn(t,0).length(),s=1/zo.setFromMatrixColumn(t,1).length(),o=1/zo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,m=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,m=c*h;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,m=c*h;e[0]=f-m*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,m=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*h,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=m-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-m*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+m,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cx,t,Rx)}lookAt(t,e,n){let i=this.elements;return Di.subVectors(t,e),Di.lengthSq()===0&&(Di.z=1),Di.normalize(),rs.crossVectors(n,Di),rs.lengthSq()===0&&(Math.abs(n.z)===1?Di.x+=1e-4:Di.z+=1e-4,Di.normalize(),rs.crossVectors(n,Di)),rs.normalize(),Qc.crossVectors(Di,rs),i[0]=rs.x,i[4]=Qc.x,i[8]=Di.x,i[1]=rs.y,i[5]=Qc.y,i[9]=Di.y,i[2]=rs.z,i[6]=Qc.z,i[10]=Di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],m=n[6],g=n[10],_=n[14],x=n[3],v=n[7],S=n[11],T=n[15],b=i[0],y=i[4],M=i[8],A=i[12],w=i[1],R=i[5],P=i[9],z=i[13],O=i[2],X=i[6],J=i[10],H=i[14],ot=i[3],K=i[7],D=i[11],st=i[15];return s[0]=o*b+a*w+l*O+c*ot,s[4]=o*y+a*R+l*X+c*K,s[8]=o*M+a*P+l*J+c*D,s[12]=o*A+a*z+l*H+c*st,s[1]=u*b+h*w+f*O+d*ot,s[5]=u*y+h*R+f*X+d*K,s[9]=u*M+h*P+f*J+d*D,s[13]=u*A+h*z+f*H+d*st,s[2]=p*b+m*w+g*O+_*ot,s[6]=p*y+m*R+g*X+_*K,s[10]=p*M+m*P+g*J+_*D,s[14]=p*A+m*z+g*H+_*st,s[3]=x*b+v*w+S*O+T*ot,s[7]=x*y+v*R+S*X+T*K,s[11]=x*M+v*P+S*J+T*D,s[15]=x*A+v*z+S*H+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],_=t[15],x=l*d-c*f,v=a*d-c*h,S=a*f-l*h,T=o*d-c*u,b=o*f-l*u,y=o*h-a*u;return e*(m*x-g*v+_*S)-n*(p*x-g*T+_*b)+i*(p*v-m*T+_*y)-s*(p*S-m*b+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],_=t[15],x=e*a-n*o,v=e*l-i*o,S=e*c-s*o,T=n*l-i*a,b=n*c-s*a,y=i*c-s*l,M=u*m-h*p,A=u*g-f*p,w=u*_-d*p,R=h*g-f*m,P=h*_-d*m,z=f*_-d*g,O=x*z-v*P+S*R+T*w-b*A+y*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/O;return t[0]=(a*z-l*P+c*R)*X,t[1]=(i*P-n*z-s*R)*X,t[2]=(m*y-g*b+_*T)*X,t[3]=(f*b-h*y-d*T)*X,t[4]=(l*w-o*z-c*A)*X,t[5]=(e*z-i*w+s*A)*X,t[6]=(g*S-p*y-_*v)*X,t[7]=(u*y-f*S+d*v)*X,t[8]=(o*P-a*w+c*M)*X,t[9]=(n*w-e*P-s*M)*X,t[10]=(p*b-m*S+_*x)*X,t[11]=(h*S-u*b-d*x)*X,t[12]=(a*A-o*R-l*M)*X,t[13]=(e*R-n*A+i*M)*X,t[14]=(m*v-p*T-g*x)*X,t[15]=(u*T-h*v+f*x)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,p=s*h,m=o*u,g=o*h,_=a*h,x=l*c,v=l*u,S=l*h,T=n.x,b=n.y,y=n.z;return i[0]=(1-(m+_))*T,i[1]=(d+S)*T,i[2]=(p-v)*T,i[3]=0,i[4]=(d-S)*b,i[5]=(1-(f+_))*b,i[6]=(g+x)*b,i[7]=0,i[8]=(p+v)*y,i[9]=(g-x)*y,i[10]=(1-(f+m))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=zo.set(i[0],i[1],i[2]).length(),a=zo.set(i[4],i[5],i[6]).length(),l=zo.set(i[8],i[9],i[10]).length();s<0&&(o=-o),ar.copy(this);let c=1/o,u=1/a,h=1/l;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=u,ar.elements[5]*=u,ar.elements[6]*=u,ar.elements[8]*=h,ar.elements[9]*=h,ar.elements[10]*=h,e.setFromRotationMatrix(ar),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Qi,l=!1){let c=this.elements,u=2*s/(e-t),h=2*s/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(l)p=s/(o-s),m=o*s/(o-s);else if(a===Qi)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ia)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Qi,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(l)p=1/(o-s),m=o/(o-s);else if(a===Qi)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===ia)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zo=new q,ar=new ue,Cx=new q(0,0,0),Rx=new q(1,1,1),rs=new q,Qc=new q,Di=new q,Lm=new ue,Dm=new vn,Ui=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dm.setFromEuler(this),this.setFromQuaternion(Dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var yl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Px=0,Nm=new q,Go=new vn,Dr=new ue,jc=new q,rl=new q,Ix=new q,Lx=new vn,Fm=new q(1,0,0),Um=new q(0,1,0),Om=new q(0,0,1),Bm={type:"added"},Dx={type:"removed"},Vo={type:"childadded",child:null},ad={type:"childremoved",child:null},Se=class r extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new q,e=new Ui,n=new vn,i=new q(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new fe}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.multiply(Go),this}rotateOnWorldAxis(t,e){return Go.setFromAxisAngle(t,e),this.quaternion.premultiply(Go),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Um,t)}rotateZ(t){return this.rotateOnAxis(Om,t)}translateOnAxis(t,e){return Nm.copy(t).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Um,t)}translateZ(t){return this.translateOnAxis(Om,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jc.copy(t):jc.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dr.lookAt(rl,jc,this.up):Dr.lookAt(jc,rl,this.up),this.quaternion.setFromRotationMatrix(Dr),i&&(Dr.extractRotation(i.matrixWorld),Go.setFromRotationMatrix(Dr),this.quaternion.premultiply(Go.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bm),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dx),ad.child=t,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bm),Vo.child=t,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,t,Ix),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,Lx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Se.DEFAULT_UP=new q(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nx={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),_=this._getHandJoint(c,m);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},tu={h:0,s:0,l:0};function ld(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Te.workingColorSpace){if(t=fp(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ld(o,s,t+1/3),this.g=ld(o,s,t),this.b=ld(o,s,t-1/3)}return Te.colorSpaceToWorking(this,i),this}setStyle(t,e=ve){function n(s){s!==void 0&&parseFloat(s)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let n=Kg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Te.workingToColorSpace(ni.copy(this),t),Math.round(me(ni.r*255,0,255))*65536+Math.round(me(ni.g*255,0,255))*256+Math.round(me(ni.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(ni.copy(this),e);let n=ni.r,i=ni.g,s=ni.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=ve){Te.workingToColorSpace(ni.copy(this),t);let e=ni.r,n=ni.g,i=ni.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(tu);let n=dl(ss.h,tu.h,e),i=dl(ss.s,tu.s,e),s=dl(ss.l,tu.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new Wt;Wt.NAMES=Kg;var vl=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zs=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},lr=new q,Nr=new q,cd=new q,Fr=new q,Ho=new q,Wo=new q,km=new q,ud=new q,hd=new q,fd=new q,dd=new ze,pd=new ze,md=new ze,cs=class r{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),lr.subVectors(t,e),i.cross(lr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){lr.subVectors(i,e),Nr.subVectors(n,e),cd.subVectors(t,e);let o=lr.dot(lr),a=lr.dot(Nr),l=lr.dot(cd),c=Nr.dot(Nr),u=Nr.dot(cd),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fr)===null?!1:Fr.x>=0&&Fr.y>=0&&Fr.x+Fr.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fr.x),l.addScaledVector(o,Fr.y),l.addScaledVector(a,Fr.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return dd.setScalar(0),pd.setScalar(0),md.setScalar(0),dd.fromBufferAttribute(t,e),pd.fromBufferAttribute(t,n),md.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(dd,s.x),o.addScaledVector(pd,s.y),o.addScaledVector(md,s.z),o}static isFrontFacing(t,e,n,i){return lr.subVectors(n,e),Nr.subVectors(t,e),lr.cross(Nr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return lr.subVectors(this.c,this.b),Nr.subVectors(this.a,this.b),lr.cross(Nr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Ho.subVectors(i,n),Wo.subVectors(s,n),ud.subVectors(t,n);let l=Ho.dot(ud),c=Wo.dot(ud);if(l<=0&&c<=0)return e.copy(n);hd.subVectors(t,i);let u=Ho.dot(hd),h=Wo.dot(hd);if(u>=0&&h<=u)return e.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Ho,o);fd.subVectors(t,s);let d=Ho.dot(fd),p=Wo.dot(fd);if(p>=0&&d<=p)return e.copy(s);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Wo,a);let g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return km.subVectors(s,i),a=(h-u)/(h-u+(d-p)),e.copy(i).addScaledVector(km,a);let _=1/(g+m+f);return o=m*_,a=f*_,e.copy(n).addScaledVector(Ho,o).addScaledVector(Wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gr=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cr):cr.fromBufferAttribute(s,o),cr.applyMatrix4(t.matrixWorld),this.expandByPoint(cr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eu.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eu.copy(n.boundingBox)),eu.applyMatrix4(t.matrixWorld),this.union(eu)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cr),cr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sl),nu.subVectors(this.max,sl),Xo.subVectors(t.a,sl),qo.subVectors(t.b,sl),Yo.subVectors(t.c,sl),os.subVectors(qo,Xo),as.subVectors(Yo,qo),Gs.subVectors(Xo,Yo);let e=[0,-os.z,os.y,0,-as.z,as.y,0,-Gs.z,Gs.y,os.z,0,-os.x,as.z,0,-as.x,Gs.z,0,-Gs.x,-os.y,os.x,0,-as.y,as.x,0,-Gs.y,Gs.x,0];return!gd(e,Xo,qo,Yo,nu)||(e=[1,0,0,0,1,0,0,0,1],!gd(e,Xo,qo,Yo,nu))?!1:(iu.crossVectors(os,as),e=[iu.x,iu.y,iu.z],gd(e,Xo,qo,Yo,nu))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ur),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ur=[new q,new q,new q,new q,new q,new q,new q,new q],cr=new q,eu=new gr,Xo=new q,qo=new q,Yo=new q,os=new q,as=new q,Gs=new q,sl=new q,nu=new q,iu=new q,Vs=new q;function gd(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Vs.fromArray(r,s);let a=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=t.dot(Vs),c=e.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var kr=Fx();function Fx(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Ux(r){Math.abs(r)>65504&&se("DataUtils.toHalfFloat(): Value out of range."),r=me(r,-65504,65504),kr.floatView[0]=r;let t=kr.uint32View[0],e=t>>23&511;return kr.baseTable[e]+((t&8388607)>>kr.shiftTable[e])}function Ox(r){let t=r>>10;return kr.uint32View[0]=kr.mantissaTable[kr.offsetTable[t]+(r&1023)]+kr.exponentTable[t],kr.floatView[0]}var us=class{static toHalfFloat(t){return Ux(t)}static fromHalfFloat(t){return Ox(t)}},yn=new q,ru=new Ft,Bx=0,Re=class extends mr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wg,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?pp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ru.fromBufferAttribute(this,e),ru.applyMatrix3(t),this.setXY(e,ru.x,ru.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$g(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jg(t,this.array)}};var Sl=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ml=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},kx=new gr,ol=new q,_d=new q,_r=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kx.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ol.subVectors(t,this.center);let e=ol.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ol,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_d.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ol.copy(t.center).add(_d)),this.expandByPoint(ol.copy(t.center).sub(_d))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zx=0,Ji=new ue,xd=new Se,Zo=new q,Ni=new gr,al=new gr,Fn=new q,le=class r extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lx(t)?Ml:Sl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new fe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,n){return Ji.makeTranslation(t,e,n),this.applyMatrix4(Ji),this}scale(t,e,n){return Ji.makeScale(t,e,n),this.applyMatrix4(Ji),this}lookAt(t){return xd.lookAt(t),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ni.setFromBufferAttribute(s),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _r);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];al.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(Ni.min,al.min),Ni.expandByPoint(Fn),Fn.addVectors(Ni.max,al.max),Ni.expandByPoint(Fn)):(Ni.expandByPoint(al.min),Ni.expandByPoint(al.max))}Ni.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Fn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Fn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Fn.fromBufferAttribute(a,c),l&&(Zo.fromBufferAttribute(t,c),Fn.add(Zo)),i=Math.max(i,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new q,l[A]=new q;let u=new q,h=new q,f=new q,d=new Ft,p=new Ft,m=new Ft,g=new q,_=new q;function x(A,w,R){c[A]=c[w]=c[R]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,R),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,w),m.fromBufferAttribute(s,R),h.sub(u),f.sub(u),p.sub(d),m.sub(d);let P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(P),_.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(P),a[A].add(g),a[w].add(g),a[R].add(g),l[A].add(_),l[w].add(_),l[R].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let A=0,w=v.length;A<w;++A){let R=v[A],P=R.start,z=R.count;for(let O=P,X=P+z;O<X;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new q,T=new q,b=new q,y=new q;function M(A){b.fromBufferAttribute(i,A),y.copy(b);let w=a[A];S.copy(w),S.sub(b.multiplyScalar(b.dot(w))).normalize(),T.crossVectors(y,w);let P=T.dot(l[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,P)}for(let A=0,w=n.count;A<w;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new q,s=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*u;for(let _=0;_<u;_++)f[p++]=c[d++]}return new Re(f,u,h)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yd=new q,Gx=new q,Vx=new fe,Fi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=yd.subVectors(n,e).cross(Gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(yd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vx.getNormalMatrix(t),i=this.coplanarPoint(yd).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hx=0,xr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=co(),this.name="",this.type="Material",this.blending=xa,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wd,this.blendDst=Xd,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Au,this.stencilZFail=Au,this.stencilZPass=Au,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Or=new q,vd=new q,su=new q,ou=new q,ca=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Or)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Or.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Or.copy(this.origin).addScaledVector(this.direction,e),Or.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vd.copy(t).add(e).multiplyScalar(.5),su.copy(e).sub(t).normalize(),ou.copy(this.origin).sub(vd);let s=t.distanceTo(e)*.5,o=-this.direction.dot(su),a=ou.dot(this.direction),l=-ou.dot(su),c=ou.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=s*u,h>=0)if(f>=-p)if(f<=p){let m=1/u;h*=m,f*=m,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(vd).addScaledVector(su,f),d}intersectSphere(t,e){if(t.radius<0)return null;Or.subVectors(t.center,this.origin);let n=Or.dot(this.direction),i=Or.dot(Or)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Or)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,_=n.x-o.x,x=n.y-o.y,v=n.z-o.z,S=Math.abs(l),T=Math.abs(c),b=Math.abs(u),y,M,A,w,R,P,z,O,X,J,H,ot;if(S>=T&&S>=b?(A=l,P=h,X=p,ot=_,l>=0?(y=c,M=u,w=f,R=d,z=m,O=g,J=x,H=v):(y=u,M=c,w=d,R=f,z=g,O=m,J=v,H=x)):T>=b?(A=c,P=f,X=m,ot=x,c>=0?(y=u,M=l,w=d,R=h,z=g,O=p,J=v,H=_):(y=l,M=u,w=h,R=d,z=p,O=g,J=_,H=v)):(A=u,P=d,X=g,ot=v,u>=0?(y=l,M=c,w=h,R=f,z=p,O=m,J=_,H=x):(y=c,M=l,w=f,R=h,z=m,O=p,J=x,H=_)),A===0)return null;let K=y/A,D=M/A,st=1/A,Ct=w-K*P,Ut=R-D*P,nt=z-K*X,It=O-D*X,U=J-K*ot,G=H-D*ot,W=U*It-G*nt,it=Ct*G-Ut*U,bt=nt*Ut-It*Ct;if(i){if(W<0||it<0||bt<0)return null}else if((W<0||it<0||bt<0)&&(W>0||it>0||bt>0))return null;let gt=W+it+bt;if(gt===0)return null;let _t=st*(W*P+it*X+bt*ot);return(gt>0?_t<0:_t>0)?null:this.at(_t/gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends xr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=qd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zm=new ue,Hs=new ca,au=new _r,Gm=new q,lu=new q,cu=new q,uu=new q,Sd=new q,hu=new q,Vm=new q,fu=new q,ie=class extends Se{constructor(t=new le,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){hu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Sd.fromBufferAttribute(h,t),o?hu.addScaledVector(Sd,u):hu.addScaledVector(Sd.sub(e),u))}e.add(hu)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(s),Hs.copy(t.ray).recast(t.near),!(au.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(au,Gm)===null||Hs.origin.distanceToSquared(Gm)>(t.far-t.near)**2))&&(zm.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(zm),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=o[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let S=x,T=v;S<T;S+=3){let b=a.getX(S),y=a.getX(S+1),M=a.getX(S+2);i=du(this,_,t,n,c,u,h,b,y,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let x=a.getX(g),v=a.getX(g+1),S=a.getX(g+2);i=du(this,o,t,n,c,u,h,x,v,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=o[g.materialIndex],x=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=x,T=v;S<T;S+=3){let b=S,y=S+1,M=S+2;i=du(this,_,t,n,c,u,h,b,y,M),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let x=g,v=g+1,S=g+2;i=du(this,o,t,n,c,u,h,x,v,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Wx(r,t,e,n,i,s,o,a){let l;if(t.side===Vn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===_s,a),l===null)return null;fu.copy(a),fu.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(fu);return c<e.near||c>e.far?null:{distance:c,point:fu.clone(),object:r}}function du(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,lu),r.getVertexPosition(l,cu),r.getVertexPosition(c,uu);let u=Wx(r,t,e,n,lu,cu,uu,Vm);if(u){let h=new q;cs.getBarycoord(Vm,lu,cu,uu,h),i&&(u.uv=cs.getInterpolatedAttribute(i,a,l,c,h,new Ft)),s&&(u.uv1=cs.getInterpolatedAttribute(s,a,l,c,h,new Ft)),o&&(u.normal=cs.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new q,materialIndex:0};cs.getNormal(lu,cu,uu,f.normal),u.face=f,u.barycoord=h}return u}var Vr=class extends ii{constructor(t=null,e=1,n=1,i,s,o,a,l,c=On,u=On,h,f){super(null,o,a,l,c,u,i,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends Re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$o=new ue,Hm=new ue,pu=[],Wm=new gr,Xx=new ue,ll=new ie,cl=new _r,hn=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$o),Wm.copy(t.boundingBox).applyMatrix4($o),this.boundingBox.union(Wm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$o),cl.copy(t.boundingSphere).applyMatrix4($o),this.boundingSphere.union(cl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ll.geometry=this.geometry,ll.material=this.material,ll.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cl.copy(this.boundingSphere),cl.applyMatrix4(n),t.ray.intersectsSphere(cl)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,$o),Hm.multiplyMatrices(n,$o),ll.matrixWorld=Hm,ll.raycast(t,pu);for(let o=0,a=pu.length;o<a;o++){let l=pu[o];l.instanceId=s,l.object=this,e.push(l)}pu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(i*this.count),i,this.count,mh,Hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ws=new _r,qx=new Ft(.5,.5),mu=new q,fs=class{constructor(t=new Fi,e=new Fi,n=new Fi,i=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],m=s[9],g=s[10],_=s[11],x=s[12],v=s[13],S=s[14],T=s[15];if(i[0].setComponents(c-o,d-u,_-p,T-x).normalize(),i[1].setComponents(c+o,d+u,_+p,T+x).normalize(),i[2].setComponents(c+a,d+h,_+m,T+v).normalize(),i[3].setComponents(c-a,d-h,_-m,T-v).normalize(),n)i[4].setComponents(l,f,g,S).normalize(),i[5].setComponents(c-l,d-f,_-g,T-S).normalize();else if(i[4].setComponents(c-l,d-f,_-g,T-S).normalize(),e===Qi)i[5].setComponents(c+l,d+f,_+g,T+S).normalize();else if(e===ia)i[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(t){Ws.center.set(0,0,0);let e=qx.distanceTo(t.center);return Ws.radius=.7071067811865476+e,Ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(mu.x=i.normal.x>0?t.max.x:t.min.x,mu.y=i.normal.y>0?t.max.y:t.min.y,mu.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(mu)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xm=new ue,ku=class r{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Xm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new fs),n[i].setFromProjectionMatrix(Xm,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new fs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var ua=class extends xr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},zu=new q,Gu=new q,qm=new ue,ul=new ca,gu=new _r,Md=new q,Ym=new q,Vu=class extends Se{constructor(t=new le,e=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)zu.fromBufferAttribute(e,i-1),Gu.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=zu.distanceTo(Gu);t.setAttribute("lineDistance",new Qt(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gu.copy(n.boundingSphere),gu.applyMatrix4(i),gu.radius+=s,t.ray.intersectsSphere(gu)===!1)return;qm.copy(i).invert(),ul.copy(t.ray).applyMatrix4(qm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let _=u.getX(m),x=u.getX(m+1),v=_u(this,t,ul,l,_,x,m);v&&e.push(v)}if(this.isLineLoop){let m=u.getX(p-1),g=u.getX(d),_=_u(this,t,ul,l,m,g,p-1);_&&e.push(_)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let _=_u(this,t,ul,l,m,m+1,m);_&&e.push(_)}if(this.isLineLoop){let m=_u(this,t,ul,l,p-1,d,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function _u(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(zu.fromBufferAttribute(a,i),Gu.fromBufferAttribute(a,s),e.distanceSqToSegment(zu,Gu,Md,Ym)>n)return;Md.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Md);if(!(c<t.near||c>t.far))return{distance:c,point:Ym.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Zm=new q,$m=new q,bl=class extends Vu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Zm.fromBufferAttribute(e,i),$m.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Zm.distanceTo($m);t.setAttribute("lineDistance",new Qt(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hu=class extends xr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Jm=new ue,Id=new ca,xu=new _r,yu=new q,$s=class extends Se{constructor(t=new le,e=new Hu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xu.copy(n.boundingSphere),xu.applyMatrix4(i),xu.radius+=s,t.ray.intersectsSphere(xu)===!1)return;Jm.copy(i).invert(),Id.copy(t.ray).applyMatrix4(Jm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,m=d;p<m;p++){let g=c.getX(p);yu.fromBufferAttribute(h,g),Km(yu,g,l,i,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,m=d;p<m;p++)yu.fromBufferAttribute(h,p),Km(yu,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Km(r,t,e,n,i,s,o){let a=Id.distanceSqToPoint(r);if(a<e){let l=new q;Id.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tl=class extends ii{constructor(t=[],e=oo,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fe=class extends ii{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ur=class extends ii{constructor(t,e,n=zi,i,s,o,a=On,l=On,c,u=Gr,h=1){if(u!==Gr&&u!==Hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wl=class extends ur{constructor(t,e=zi,n=oo,i,s,o=On,a=On,l,c=Gr){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Al=class extends ii{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pe=class r extends le{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2));function p(m,g,_,x,v,S,T,b,y,M,A){let w=S/y,R=T/M,P=S/2,z=T/2,O=b/2,X=y+1,J=M+1,H=0,ot=0,K=new q;for(let D=0;D<J;D++){let st=D*R-z;for(let Ct=0;Ct<X;Ct++){let Ut=Ct*w-P;K[m]=Ut*x,K[g]=st*v,K[_]=O,c.push(K.x,K.y,K.z),K[m]=0,K[g]=0,K[_]=b>0?1:-1,u.push(K.x,K.y,K.z),h.push(Ct/y),h.push(1-D/M),H+=1}}for(let D=0;D<M;D++)for(let st=0;st<y;st++){let Ct=f+st+X*D,Ut=f+st+X*(D+1),nt=f+(st+1)+X*(D+1),It=f+(st+1)+X*D;l.push(Ct,Ut,It),l.push(Ut,nt,It),ot+=6}a.addGroup(d,ot,A),d+=ot,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fn=class r extends le{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],f=[],d=[],p=0,m=[],g=n/2,_=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Qt(h,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function x(){let S=new q,T=new q,b=0,y=(e-t)/n;for(let M=0;M<=s;M++){let A=[],w=M/s,R=w*(e-t)+t;for(let P=0;P<=i;P++){let z=P/i,O=z*l+a,X=Math.sin(O),J=Math.cos(O);T.x=R*X,T.y=-w*n+g,T.z=R*J,h.push(T.x,T.y,T.z),S.set(X,y,J).normalize(),f.push(S.x,S.y,S.z),d.push(z,1-w),A.push(p++)}m.push(A)}for(let M=0;M<i;M++)for(let A=0;A<s;A++){let w=m[A][M],R=m[A+1][M],P=m[A+1][M+1],z=m[A][M+1];(t>0||A!==0)&&(u.push(w,R,z),b+=3),(e>0||A!==s-1)&&(u.push(R,P,z),b+=3)}c.addGroup(_,b,0),_+=b}function v(S){let T=p,b=new Ft,y=new q,M=0,A=S===!0?t:e,w=S===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),p++;let R=p;for(let P=0;P<=i;P++){let O=P/i*l+a,X=Math.cos(O),J=Math.sin(O);y.x=A*J,y.y=g*w,y.z=A*X,h.push(y.x,y.y,y.z),f.push(0,w,0),b.x=X*.5+.5,b.y=J*.5*w+.5,d.push(b.x,b.y),p++}for(let P=0;P<i;P++){let z=T+P,O=R+P;S===!0?u.push(O,O+1,z):u.push(O+1,O,z),M+=3}c.addGroup(_,M,S===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class r extends fn{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wu=class r extends le{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Qt(s,3)),this.setAttribute("normal",new Qt(s.slice(),3)),this.setAttribute("uv",new Qt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new q,S=new q,T=new q;for(let b=0;b<e.length;b+=3)d(e[b+0],v),d(e[b+1],S),d(e[b+2],T),l(v,S,T,x)}function l(x,v,S,T){let b=T+1,y=[];for(let M=0;M<=b;M++){y[M]=[];let A=x.clone().lerp(S,M/b),w=v.clone().lerp(S,M/b),R=b-M;for(let P=0;P<=R;P++)P===0&&M===b?y[M][P]=A:y[M][P]=A.clone().lerp(w,P/R)}for(let M=0;M<b;M++)for(let A=0;A<2*(b-M)-1;A++){let w=Math.floor(A/2);A%2===0?(f(y[M][w+1]),f(y[M+1][w]),f(y[M][w])):(f(y[M][w+1]),f(y[M+1][w+1]),f(y[M+1][w]))}}function c(x){let v=new q;for(let S=0;S<s.length;S+=3)v.x=s[S+0],v.y=s[S+1],v.z=s[S+2],v.normalize().multiplyScalar(x),s[S+0]=v.x,s[S+1]=v.y,s[S+2]=v.z}function u(){let x=new q;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];let S=g(x)/2/Math.PI+.5,T=_(x)/Math.PI+.5;o.push(S,1-T)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],S=o[x+2],T=o[x+4],b=Math.max(v,S,T),y=Math.min(v,S,T);b>.9&&y<.1&&(v<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function d(x,v){let S=x*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function p(){let x=new q,v=new q,S=new q,T=new q,b=new Ft,y=new Ft,M=new Ft;for(let A=0,w=0;A<s.length;A+=9,w+=6){x.set(s[A+0],s[A+1],s[A+2]),v.set(s[A+3],s[A+4],s[A+5]),S.set(s[A+6],s[A+7],s[A+8]),b.set(o[w+0],o[w+1]),y.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),T.copy(x).add(v).add(S).divideScalar(3);let R=g(T);m(b,w+0,x,R),m(y,w+2,v,R),m(M,w+4,S,R)}}function m(x,v,S,T){T<0&&x.x===1&&(o[v]=x.x-1),S.x===0&&S.z===0&&(o[v]=T/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new Ft:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,i=[],s=[],o=[],a=new q,l=new ue;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new q)}s[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(me(s[0].dot(s[t]),-1,1));d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends Oi{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xu=class extends ha{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mp(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Qm=new q,jm=new q,bd=new mp,Td=new mp,wd=new mp,Js=class extends Oi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new q){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(jm.subVectors(i[0],i[1]).add(i[0]),c=jm);let h=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Qm.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Qm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),bd.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,m,g),Td.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,m,g),wd.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(bd.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Td.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),wd.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(bd.calc(l),Td.calc(l),wd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new q().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tg(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function Yx(r,t){let e=1-r;return e*e*t}function Zx(r,t){return 2*(1-r)*r*t}function $x(r,t){return r*r*t}function pl(r,t,e,n){return Yx(r,t)+Zx(r,e)+$x(r,n)}function Jx(r,t){let e=1-r;return e*e*e*t}function Kx(r,t){let e=1-r;return 3*e*e*r*t}function Qx(r,t){return 3*(1-r)*r*r*t}function jx(r,t){return r*r*r*t}function ml(r,t,e,n,i){return Jx(r,t)+Kx(r,e)+Qx(r,n)+jx(r,i)}var Cl=class extends Oi{constructor(t=new Ft,e=new Ft,n=new Ft,i=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new Ft){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ml(t,i.x,s.x,o.x,a.x),ml(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qu=class extends Oi{constructor(t=new q,e=new q,n=new q,i=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new q){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ml(t,i.x,s.x,o.x,a.x),ml(t,i.y,s.y,o.y,a.y),ml(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends Oi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yu=class extends Oi{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends Oi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(pl(t,i.x,s.x,o.x),pl(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zu=class extends Oi{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(pl(t,i.x,s.x,o.x),pl(t,i.y,s.y,o.y),pl(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(tg(a,l.x,c.x,u.x,h.x),tg(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new Ft().fromArray(i))}return this}},Ld=Object.freeze({__proto__:null,ArcCurve:Xu,CatmullRomCurve3:Js,CubicBezierCurve:Cl,CubicBezierCurve3:qu,EllipseCurve:ha,LineCurve:Rl,LineCurve3:Yu,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:Zu,SplineCurve:Il}),$u=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ld[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ll=class extends $u{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Rl(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Pl(this.currentPoint.clone(),new Ft(t,e),new Ft(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new Cl(this.currentPoint.clone(),new Ft(t,e),new Ft(n,i),new Ft(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Il(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new ha(t,e,n,i,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ks=class extends Ll{constructor(t){super(t),this.uuid=co(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ll().fromJSON(i))}return this}};function ty(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Qg(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=sy(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let u=a,h=l;for(let f=e;f<i;f+=e){let d=r[f],p=r[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Dl(s,o,e,a,l,c,0),o}function Qg(r,t,e,n,i){let s;if(i===gy(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=eg(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=eg(o/n|0,r[o],r[o+1],s);return s&&fa(s,s.next)&&(Fl(s),s=s.next),s}function Qs(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(fa(e,e.next)||je(e.prev,e,e.next)===0)){if(Fl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dl(r,t,e,n,i,s,o){if(!r)return;!o&&s&&uy(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?ny(r,n,i,s):ey(r)){t.push(l.i,r.i,c.i),Fl(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=iy(Qs(r),t),Dl(r,t,e,n,i,s,2)):o===2&&ry(r,t,e,n,i,s):Dl(Qs(r),t,e,n,i,s,1);break}}}function ey(r){let t=r.prev,e=r,n=r.next;if(je(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),h=Math.min(a,l,c),f=Math.max(i,s,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&hl(i,a,s,l,o,c,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ny(r,t,e,n){let i=r.prev,s=r,o=r.next;if(je(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,h=s.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),m=Math.max(a,l,c),g=Math.max(u,h,f),_=Dd(d,p,t,e,n),x=Dd(m,g,t,e,n),v=r.prevZ,S=r.nextZ;for(;v&&v.z>=_&&S&&S.z<=x;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&hl(a,u,l,h,c,f,v.x,v.y)&&je(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=d&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&hl(a,u,l,h,c,f,S.x,S.y)&&je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=_;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&hl(a,u,l,h,c,f,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=g&&S!==i&&S!==o&&hl(a,u,l,h,c,f,S.x,S.y)&&je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function iy(r,t){let e=r;do{let n=e.prev,i=e.next.next;!fa(n,i)&&t1(n,e,e.next,i)&&Nl(n,i)&&Nl(i,n)&&(t.push(n.i,e.i,i.i),Fl(e),Fl(e.next),e=r=i),e=e.next}while(e!==r);return Qs(e)}function ry(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dy(o,a)){let l=e1(o,a);o=Qs(o,o.next),l=Qs(l,l.next),Dl(o,t,e,n,i,s,0),Dl(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function sy(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Qg(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(fy(c))}i.sort(oy);for(let s=0;s<i.length;s++)e=ay(i[s],e);return e}function oy(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function ay(r,t){let e=ly(r,t);if(!e)return t;let n=e1(e,r);return Qs(n,n.next),Qs(e,e.next)}function ly(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(fa(r,e))return e;do{if(fa(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jg(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Nl(e,r)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&cy(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function cy(r,t){return je(r.prev,r,t.prev)<0&&je(t.next,r,r.next)<0}function uy(r,t,e,n){let i=r;do i.z===0&&(i.z=Dd(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,hy(i)}function hy(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function Dd(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function fy(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function jg(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function hl(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&jg(r,t,e,n,i,s,o,a)}function dy(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!py(r,t)&&(Nl(r,t)&&Nl(t,r)&&my(r,t)&&(je(r.prev,r,t.prev)||je(r,t.prev,t))||fa(r,t)&&je(r.prev,r,r.next)>0&&je(t.prev,t,t.next)>0)}function je(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function fa(r,t){return r.x===t.x&&r.y===t.y}function t1(r,t,e,n){let i=Su(je(r,t,e)),s=Su(je(r,t,n)),o=Su(je(e,n,r)),a=Su(je(e,n,t));return!!(i!==s&&o!==a||i===0&&vu(r,e,t)||s===0&&vu(r,n,t)||o===0&&vu(e,r,n)||a===0&&vu(e,t,n))}function vu(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Su(r){return r>0?1:r<0?-1:0}function py(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&t1(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Nl(r,t){return je(r.prev,r,r.next)<0?je(r,t,r.next)>=0&&je(r,r.prev,t)>=0:je(r,t,r.prev)<0||je(r,r.next,t)<0}function my(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function e1(r,t){let e=Nd(r.i,r.x,r.y),n=Nd(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function eg(r,t,e,n){let i=Nd(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Nd(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gy(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Fd=class{static triangulate(t,e,n=2){return ty(t,e,n)}},Xs=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];ng(t),ig(n,t);let o=t.length;e.forEach(ng);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ig(n,e[l]);let a=Fd.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ng(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ig(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var da=class r extends le{constructor(t=new Ks([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Qt(i,3)),this.setAttribute("uv",new Qt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:_y,v,S=!1,T,b,y,M;if(_){v=_.getSpacedPoints(u),S=!0,f=!1;let V=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(u,V),b=new q,y=new q,M=new q}f||(g=0,d=0,p=0,m=0);let A=a.extractPoints(c),w=A.shape,R=A.holes;if(!Xs.isClockWise(w)){w=w.reverse();for(let V=0,k=R.length;V<k;V++){let I=R[V];Xs.isClockWise(I)&&(R[V]=I.reverse())}}function z(V){let I=10000000000000001e-36,L=V[0];for(let B=1;B<=V.length;B++){let $=B%V.length,Y=V[$],ht=Y.x-L.x,St=Y.y-L.y,Tt=ht*ht+St*St,E=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(L.x),Math.abs(L.y)),tt=I*E*E;if(Tt<=tt){V.splice($,1),B--;continue}L=Y}}z(w),R.forEach(z);let O=R.length,X=w;for(let V=0;V<O;V++){let k=R[V];w=w.concat(k)}function J(V,k,I){return k||ce("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(k,I)}let H=w.length;function ot(V,k,I){let L,B,$,Y=V.x-k.x,ht=V.y-k.y,St=I.x-V.x,Tt=I.y-V.y,E=Y*Y+ht*ht,tt=Y*Tt-ht*St;if(Math.abs(tt)>Number.EPSILON){let et=Math.sqrt(E),ut=Math.sqrt(St*St+Tt*Tt),Q=k.x-ht/et,Mt=k.y+Y/et,vt=I.x-Tt/ut,Lt=I.y+St/ut,F=((vt-Q)*Tt-(Lt-Mt)*St)/(Y*Tt-ht*St);L=Q+Y*F-V.x,B=Mt+ht*F-V.y;let C=L*L+B*B;if(C<=2)return new Ft(L,B);$=Math.sqrt(C/2)}else{let et=!1;Y>Number.EPSILON?St>Number.EPSILON&&(et=!0):Y<-Number.EPSILON?St<-Number.EPSILON&&(et=!0):Math.sign(ht)===Math.sign(Tt)&&(et=!0),et?(L=-ht,B=Y,$=Math.sqrt(E)):(L=Y,B=ht,$=Math.sqrt(E/2))}return new Ft(L/$,B/$)}let K=[];for(let V=0,k=X.length,I=k-1,L=V+1;V<k;V++,I++,L++)I===k&&(I=0),L===k&&(L=0),K[V]=ot(X[V],X[I],X[L]);let D=[],st,Ct=K.concat();for(let V=0,k=O;V<k;V++){let I=R[V];st=[];for(let L=0,B=I.length,$=B-1,Y=L+1;L<B;L++,$++,Y++)$===B&&($=0),Y===B&&(Y=0),st[L]=ot(I[L],I[$],I[Y]);D.push(st),Ct=Ct.concat(st)}let Ut;if(g===0)Ut=Xs.triangulateShape(X,R);else{let V=[],k=[];for(let I=0;I<g;I++){let L=I/g,B=d*Math.cos(L*Math.PI/2),$=p*Math.sin(L*Math.PI/2)+m;for(let Y=0,ht=X.length;Y<ht;Y++){let St=J(X[Y],K[Y],$);it(St.x,St.y,-B),L===0&&V.push(St)}for(let Y=0,ht=O;Y<ht;Y++){let St=R[Y];st=D[Y];let Tt=[];for(let E=0,tt=St.length;E<tt;E++){let et=J(St[E],st[E],$);it(et.x,et.y,-B),L===0&&Tt.push(et)}L===0&&k.push(Tt)}}Ut=Xs.triangulateShape(V,k)}let nt=Ut.length,It=p+m;for(let V=0;V<H;V++){let k=f?J(w[V],Ct[V],It):w[V];S?(y.copy(T.normals[0]).multiplyScalar(k.x),b.copy(T.binormals[0]).multiplyScalar(k.y),M.copy(v[0]).add(y).add(b),it(M.x,M.y,M.z)):it(k.x,k.y,0)}for(let V=1;V<=u;V++)for(let k=0;k<H;k++){let I=f?J(w[k],Ct[k],It):w[k];S?(y.copy(T.normals[V]).multiplyScalar(I.x),b.copy(T.binormals[V]).multiplyScalar(I.y),M.copy(v[V]).add(y).add(b),it(M.x,M.y,M.z)):it(I.x,I.y,h/u*V)}for(let V=g-1;V>=0;V--){let k=V/g,I=d*Math.cos(k*Math.PI/2),L=p*Math.sin(k*Math.PI/2)+m;for(let B=0,$=X.length;B<$;B++){let Y=J(X[B],K[B],L);it(Y.x,Y.y,h+I)}for(let B=0,$=R.length;B<$;B++){let Y=R[B];st=D[B];for(let ht=0,St=Y.length;ht<St;ht++){let Tt=J(Y[ht],st[ht],L);S?it(Tt.x,Tt.y+v[u-1].y,v[u-1].x+I):it(Tt.x,Tt.y,h+I)}}}U(),G();function U(){let V=i.length/3;if(f){let k=0,I=H*k;for(let L=0;L<nt;L++){let B=Ut[L];bt(B[2]+I,B[1]+I,B[0]+I)}k=u+g*2,I=H*k;for(let L=0;L<nt;L++){let B=Ut[L];bt(B[0]+I,B[1]+I,B[2]+I)}}else{for(let k=0;k<nt;k++){let I=Ut[k];bt(I[2],I[1],I[0])}for(let k=0;k<nt;k++){let I=Ut[k];bt(I[0]+H*u,I[1]+H*u,I[2]+H*u)}}n.addGroup(V,i.length/3-V,0)}function G(){let V=i.length/3,k=0;W(X,k),k+=X.length;for(let I=0,L=R.length;I<L;I++){let B=R[I];W(B,k),k+=B.length}n.addGroup(V,i.length/3-V,1)}function W(V,k){let I=V.length;for(;--I>=0;){let L=I,B=I-1;B<0&&(B=V.length-1);for(let $=0,Y=u+g*2;$<Y;$++){let ht=H*$,St=H*($+1),Tt=k+L+ht,E=k+B+ht,tt=k+B+St,et=k+L+St;gt(Tt,E,tt,et)}}}function it(V,k,I){l.push(V),l.push(k),l.push(I)}function bt(V,k,I){_t(V),_t(k),_t(I);let L=i.length/3,B=x.generateTopUV(n,i,L-3,L-2,L-1);lt(B[0]),lt(B[1]),lt(B[2])}function gt(V,k,I,L){_t(V),_t(k),_t(L),_t(k),_t(I),_t(L);let B=i.length/3,$=x.generateSideWallUV(n,i,B-6,B-3,B-2,B-1);lt($[0]),lt($[1]),lt($[3]),lt($[1]),lt($[2]),lt($[3])}function _t(V){i.push(l[V*3+0]),i.push(l[V*3+1]),i.push(l[V*3+2])}function lt(V){s.push(V.x),s.push(V.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xy(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ld[i.type]().fromJSON(i)),new r(n,t.options)}},_y={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new Ft(s,o),new Ft(a,l),new Ft(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],g=t[s*3+1],_=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ft(o,1-l),new Ft(c,1-h),new Ft(f,1-p),new Ft(m,1-_)]:[new Ft(a,1-l),new Ft(u,1-h),new Ft(d,1-p),new Ft(g,1-_)]}};function xy(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ul=class r extends Wu{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Ol=class r extends le{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=me(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,h=new q,f=new Ft,d=new q,p=new q,m=new q,g=0,_=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,d.x=_*1,d.y=-g,d.z=_*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:g=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,d.x=_*1,d.y=-g,d.z=_*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let x=0;x<=e;x++){let v=n+x*u*i,S=Math.sin(v),T=Math.cos(v);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*S,h.y=t[b].y,h.z=t[b].x*T,o.push(h.x,h.y,h.z),f.x=x/e,f.y=b/(t.length-1),a.push(f.x,f.y);let y=l[3*b+0]*S,M=l[3*b+1],A=l[3*b+0]*T;c.push(y,M,A)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let S=v+x*t.length,T=S,b=S+t.length,y=S+t.length+1,M=S+1;s.push(T,b,M),s.push(y,M,b)}this.setIndex(s),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(a,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var We=class r extends le{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let _=0;_<u;_++){let x=_*f-o;for(let v=0;v<c;v++){let S=v*h-s;p.push(S,-x,0),m.push(0,0,1),g.push(v/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<a;x++){let v=x+c*_,S=x+c*(_+1),T=x+1+c*(_+1),b=x+1+c*_;d.push(v,S,b),d.push(S,T,b)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class r extends le{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new q,f=new q,d=[],p=[],m=[],g=[];for(let _=0;_<=n;_++){let x=[],v=_/n,S=o+v*a,T=t*Math.cos(S),b=Math.sqrt(t*t-T*T),y=0;_===0&&o===0?y=.5/e:_===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let A=M/e,w=i+A*s;h.x=-b*Math.cos(w),h.y=T,h.z=b*Math.sin(w),p.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),g.push(A+y,1-v),x.push(c++)}u.push(x)}for(let _=0;_<n;_++)for(let x=0;x<e;x++){let v=u[_][x+1],S=u[_][x],T=u[_+1][x],b=u[_+1][x+1];(_!==0||o>0)&&d.push(v,S,b),(_!==n-1||l<Math.PI)&&d.push(S,T,b)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(m,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ri=class r extends le{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],h=[],f=new q,d=new q,p=new q;for(let m=0;m<=n;m++){let g=o+m/n*a;for(let _=0;_<=i;_++){let x=_/i*s;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(_/i),h.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let _=(i+1)*m+g-1,x=(i+1)*(m-1)+g-1,v=(i+1)*(m-1)+g,S=(i+1)*m+g;l.push(_,x,S),l.push(x,v,S)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function uo(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(rg(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(rg(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function si(r){let t={};for(let e=0;e<r.length;e++){let n=uo(r[e]);for(let i in n)t[i]=n[i]}return t}function rg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function yy(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gp(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var n1={clone:uo,merge:si},vy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends xr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vy,this.fragmentShader=Sy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=uo(t.uniforms),this.uniformsGroups=yy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"v3":this.uniforms[n].value=new q().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(i.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ju=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends xr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bl=class extends Kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ku=class extends xr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ug,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qu=class extends xr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jo(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Mu(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ju=class extends ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rd:s=t,a=2*e-n;break;case Pd:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rd:o=t,l=2*n-e;break;case Pd:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,g=m*p,_=-f*g+2*f*m-f*p,x=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*m+.5*p,S=d*g-d*m;for(let T=0;T!==a;++T)s[T]=_*o[u+T]+x*o[c+T]+v*o[l+T]+S*o[h+T];return s}},th=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},eh=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},nh=class extends ds{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),m=1-p;for(let g=0;g!==a;++g)s[g]=o[c+g]*m+o[l+g]*p;return s}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],_=d*f+p*2,x=h[_],v=h[_+1],S=t*f+p*2,T=u[S],b=u[S+1],y=by(n,e,x,T,i);s[p]=i1(y,m,v,b,g)}return s}};function i1(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function My(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function by(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=i1(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=My(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Bi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jo(e,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jo(t.times,Array),values:Jo(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Mu(t.settings)&&(n.settings={inTangents:Jo(t.settings.inTangents,Array),outTangents:Jo(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ju(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gl:e=this.InterpolantFactoryMethodDiscrete;break;case Fu:e=this.InterpolantFactoryMethodLinear;break;case wu:e=this.InterpolantFactoryMethodSmooth;break;case Ed:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gl;case this.InterpolantFactoryMethodLinear:return Fu;case this.InterpolantFactoryMethodSmooth:return wu;case this.InterpolantFactoryMethodBezier:return Ed}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Mu(this.settings)&&(sg(this.settings.inTangents,t),sg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Mu(this.settings)&&(og(this.settings.inTangents,t),og(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ce("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&cx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===wu,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Mu(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sg(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function og(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Fu;var ps=class extends Bi{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=gl;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}};ih.prototype.ValueTypeName="color";var rh=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}};rh.prototype.ValueTypeName="number";var sh=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(s,0,o,c-a,o,c,l);return s}},kl=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new sh(this.times,this.values,this.getValueSize(),t)}};kl.prototype.ValueTypeName="quaternion";kl.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Bi{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=gl;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends Bi{constructor(t,e,n,i){super(t,e,n,i)}};oh.prototype.ValueTypeName="vector";var ea={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(ag(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!ag(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function ag(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var pa=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},r1=new pa,gs=class{constructor(t){this.manager=t!==void 0?t:r1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br={},Ud=class extends Error{constructor(t,e){super(t),this.response=e}},ah=class extends gs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=ea.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(Br[t]!==void 0){Br[t].push({onLoad:e,onProgress:n,onError:i});return}Br[t]=[],Br[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Br[t],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,m=0,g=new ReadableStream({start(_){x();function x(){h.read().then(({done:v,value:S})=>{if(v)_.close();else{m+=S.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:d});for(let b=0,y=u.length;b<y;b++){let M=u[b];M.onProgress&&M.onProgress(T)}_.enqueue(S),x()}},v=>{_.error(v)})}}});return new Response(g)}else throw new Ud(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ea.add(`file:${t}`,c);let u=Br[t];delete Br[t];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Br[t];if(u===void 0)throw this.manager.itemError(t),c;delete Br[t];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ko=new WeakMap,lh=class extends gs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ea.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let h=Ko.get(o);h===void 0&&(h=[],Ko.set(o,h)),h.push({onLoad:e,onError:i})}return o}let a=ra("img");function l(){u(),e&&e(this);let h=Ko.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ko.delete(this),s.manager.itemEnd(t)}function c(h){u(),i&&i(h),ea.remove(`image:${t}`);let f=Ko.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Ko.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ea.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var zl=class extends gs{constructor(t){super(t)}load(t,e,n,i){let s=this,o=new Vr,a=new ah(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(t,function(l){let c;try{c=s.parse(l)}catch(u){i!==void 0?i(u):ce(u);return}s._applyTexData(o,c),e&&e(o,c)},n,i),o}createDataTexture(t){let e=new Vr;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Ki,t.wrapT=e.wrapT!==void 0?e.wrapT:Ki,t.magFilter=e.magFilter!==void 0?e.magFilter:we,t.minFilter=e.minFilter!==void 0?e.minFilter:we,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=yr),e.mipmapCount===1&&(t.minFilter=we),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},Gl=class extends gs{constructor(t){super(t)}load(t,e,n,i){let s=new ii,o=new lh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},ma=class extends Se{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vl=class extends ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ad=new ue,lg=new q,cg=new q,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lg.setFromMatrixPosition(t.matrixWorld),e.position.copy(lg),cg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ad.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ad,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=i?i.z/s.x:1,a=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;t.coordinateSystem===ia||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ad)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bu=new q,Tu=new vn,pr=new q,Wl=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bu,Tu,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Tu,pr.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(bu,Tu,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,Tu,pr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new q,ug=new Ft,hg=new Ft,Un=class extends Wl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,ug,hg),e.subVectors(hg,ug)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Od=class extends Hl{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},to=class extends ma{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Od}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},eo=class extends Wl{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bd=class extends Hl{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Bd}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xl=class extends le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Qo=-90,jo=1,ga=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Un(Qo,jo,t,e);i.layers=this.layers,this.add(i);let s=new Un(Qo,jo,t,e);s.layers=this.layers,this.add(s);let o=new Un(Qo,jo,t,e);o.layers=this.layers,this.add(o);let a=new Un(Qo,jo,t,e);a.layers=this.layers,this.add(a);let l=new Un(Qo,jo,t,e);l.layers=this.layers,this.add(l);let c=new Un(Qo,jo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _p="\\[\\]\\.:\\/",Ty=new RegExp("["+_p+"]","g"),xp="[^"+_p+"]",wy="[^"+_p.replace("\\.","")+"]",Ay=/((?:WC+[\/:])*)/.source.replace("WC",xp),Ey=/(WCOD+)?/.source.replace("WCOD",wy),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xp),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xp),Py=new RegExp("^"+Ay+Ey+Cy+Ry+"$"),Iy=["material","materials","bones","map"],kd=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ty,"")}static parseTrackName(t){let e=Py.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Iy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=kd;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cw=new Float32Array(1);var zd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function yp(r,t,e,n){let i=Ly(n);switch(e){case sp:return r*t;case mh:return r*t/i.components*i.byteLength;case gh:return r*t/i.components*i.byteLength;case xs:return r*t*2/i.components*i.byteLength;case _h:return r*t*2/i.components*i.byteLength;case op:return r*t*3/i.components*i.byteLength;case Wn:return r*t*4/i.components*i.byteLength;case xh:return r*t*4/i.components*i.byteLength;case Yl:case Zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case $l:case Jl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vh:case Mh:return Math.max(r,16)*Math.max(t,8)/4;case yh:case Sh:return Math.max(r,8)*Math.max(t,8)/2;case bh:case Th:case Ah:case Eh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case wh:case Kl:case Ch:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ih:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case kh:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Hh:case Wh:case Xh:return Math.ceil(r/4)*Math.ceil(t/4)*16;case qh:case Yh:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ql:case Zh:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ly(r){switch(r){case Mi:case ep:return{byteLength:1,components:1};case va:case np:case dn:return{byteLength:2,components:1};case dh:case ph:return{byteLength:2,components:4};case zi:case fh:case Hn:return{byteLength:4,components:1};case ip:case rp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function A1(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ky(r){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],m=h[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,h[f]=m)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let m=h[d];r.bufferSubData(c,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Yy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$y=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,uv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_v=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Av=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Iv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ov=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Bv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Vv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$v=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,n3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r3=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l3=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,c3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p3=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,m3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S3=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,b3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,T3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,D3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,N3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,F3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,B3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Y3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Z3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,oS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,aS=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lS=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cS=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uS=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hS=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fS=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,pS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_S=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:zy,alphahash_pars_fragment:Gy,alphamap_fragment:Vy,alphamap_pars_fragment:Hy,alphatest_fragment:Wy,alphatest_pars_fragment:Xy,aomap_fragment:qy,aomap_pars_fragment:Yy,batching_pars_vertex:Zy,batching_vertex:$y,begin_vertex:Jy,beginnormal_vertex:Ky,bsdfs:Qy,iridescence_fragment:jy,bumpmap_pars_fragment:tv,clipping_planes_fragment:ev,clipping_planes_pars_fragment:nv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:rv,color_fragment:sv,color_pars_fragment:ov,color_pars_vertex:av,color_vertex:lv,common:cv,defaultnormal_vertex:uv,displacementmap_pars_vertex:hv,displacementmap_vertex:fv,emissivemap_fragment:dv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:_v,envmap_common_pars_fragment:xv,envmap_pars_fragment:yv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Iv,envmap_vertex:Sv,fog_vertex:Mv,fog_pars_vertex:bv,fog_fragment:Tv,fog_pars_fragment:wv,gradientmap_pars_fragment:Av,lightmap_pars_fragment:Ev,lights_lambert_fragment:Cv,lights_lambert_pars_fragment:Rv,lights_pars_begin:Pv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Dv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Fv,lights_physical_fragment:Uv,lights_physical_pars_fragment:Ov,lights_fragment_begin:Bv,lights_fragment_maps:kv,lights_fragment_end:zv,lightprobes_pars_fragment:Gv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:Yv,map_particle_fragment:Zv,map_particle_pars_fragment:$v,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Qv,morphcolor_vertex:jv,morphnormal_vertex:t3,morphtarget_pars_vertex:e3,morphtarget_vertex:n3,normal_fragment_begin:i3,normal_fragment_maps:r3,normal_pars_fragment:s3,normal_pars_vertex:o3,normal_vertex:a3,normalmap_pars_fragment:l3,clearcoat_normal_fragment_begin:c3,clearcoat_normal_fragment_maps:u3,clearcoat_pars_fragment:h3,iridescence_pars_fragment:f3,opaque_fragment:d3,packing:p3,premultiplied_alpha_fragment:m3,project_vertex:g3,dithering_fragment:_3,dithering_pars_fragment:x3,roughnessmap_fragment:y3,roughnessmap_pars_fragment:v3,shadowmap_pars_fragment:S3,shadowmap_pars_vertex:M3,shadowmap_vertex:b3,shadowmask_pars_fragment:T3,skinbase_vertex:w3,skinning_pars_vertex:A3,skinning_vertex:E3,skinnormal_vertex:C3,specularmap_fragment:R3,specularmap_pars_fragment:P3,tonemapping_fragment:I3,tonemapping_pars_fragment:L3,transmission_fragment:D3,transmission_pars_fragment:N3,uv_pars_fragment:F3,uv_pars_vertex:U3,uv_vertex:O3,worldpos_vertex:B3,background_vert:k3,background_frag:z3,backgroundCube_vert:G3,backgroundCube_frag:V3,cube_vert:H3,cube_frag:W3,depth_vert:X3,depth_frag:q3,distance_vert:Y3,distance_frag:Z3,equirect_vert:$3,equirect_frag:J3,linedashed_vert:K3,linedashed_frag:Q3,meshbasic_vert:j3,meshbasic_frag:tS,meshlambert_vert:eS,meshlambert_frag:nS,meshmatcap_vert:iS,meshmatcap_frag:rS,meshnormal_vert:sS,meshnormal_frag:oS,meshphong_vert:aS,meshphong_frag:lS,meshphysical_vert:cS,meshphysical_frag:uS,meshtoon_vert:hS,meshtoon_frag:fS,points_vert:dS,points_frag:pS,shadow_vert:mS,shadow_frag:gS,sprite_vert:_S,sprite_frag:xS},$t={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Sr={basic:{uniforms:si([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:si([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:si([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:si([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:si([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new Wt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:si([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:si([$t.points,$t.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:si([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:si([$t.common,$t.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:si([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:si([$t.sprite,$t.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:si([$t.common,$t.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:si([$t.lights,$t.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Sr.physical={uniforms:si([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Jh={r:0,b:0,g:0},yS=new ue,E1=new fe;E1.set(-1,0,0,0,1,0,0,0,1);function vS(r,t,e,n,i,s){let o=new Wt(0),a=i===!0?0:1,l,c,u=null,h=0,f=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let S=x.backgroundBlurriness>0;v=t.get(v,S)}return v}function p(x){let v=!1,S=d(x);S===null?g(o,a):S&&S.isColor&&(g(S,1),v=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(x,v){let S=d(v);S&&S.isCubeTexture?(c===void 0&&(c=new ie(new Pe(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:uo(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yS.makeRotationFromEuler(v.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(E1),c.material.toneMapped=Te.getTransfer(S.colorSpace)!==Ne,(u!==S||h!==S.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ie(new We(2,2),new Ye({name:"BackgroundMaterial",uniforms:uo(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Te.getTransfer(S.colorSpace)!==Ne,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=r.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,v){x.getRGB(Jh,gp(r)),e.buffers.color.setClear(Jh.r,Jh.g,Jh.b,v,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,g(o,a)},render:p,addToRenderList:m,dispose:_}}function SS(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(R,P,z,O,X){let J=!1,H=h(R,O,z,P);s!==H&&(s=H,c(s.object)),J=d(R,O,z,X),J&&p(R,O,z,X),X!==null&&t.update(X,r.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,S(R,P,z,O),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return r.createVertexArray()}function c(R){return r.bindVertexArray(R)}function u(R){return r.deleteVertexArray(R)}function h(R,P,z,O){let X=O.wireframe===!0,J=n[P.id];J===void 0&&(J={},n[P.id]=J);let H=R.isInstancedMesh===!0?R.id:0,ot=J[H];ot===void 0&&(ot={},J[H]=ot);let K=ot[z.id];K===void 0&&(K={},ot[z.id]=K);let D=K[X];return D===void 0&&(D=f(l()),K[X]=D),D}function f(R){let P=[],z=[],O=[];for(let X=0;X<e;X++)P[X]=0,z[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:O,object:R,attributes:{},index:null}}function d(R,P,z,O){let X=s.attributes,J=P.attributes,H=0,ot=z.getAttributes();for(let K in ot)if(ot[K].location>=0){let st=X[K],Ct=J[K];if(Ct===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(Ct=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(Ct=R.instanceColor)),st===void 0||st.attribute!==Ct||Ct&&st.data!==Ct.data)return!0;H++}return s.attributesNum!==H||s.index!==O}function p(R,P,z,O){let X={},J=P.attributes,H=0,ot=z.getAttributes();for(let K in ot)if(ot[K].location>=0){let st=J[K];st===void 0&&(K==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),K==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let Ct={};Ct.attribute=st,st&&st.data&&(Ct.data=st.data),X[K]=Ct,H++}s.attributes=X,s.attributesNum=H,s.index=O}function m(){let R=s.newAttributes;for(let P=0,z=R.length;P<z;P++)R[P]=0}function g(R){_(R,0)}function _(R,P){let z=s.newAttributes,O=s.enabledAttributes,X=s.attributeDivisors;z[R]=1,O[R]===0&&(r.enableVertexAttribArray(R),O[R]=1),X[R]!==P&&(r.vertexAttribDivisor(R,P),X[R]=P)}function x(){let R=s.newAttributes,P=s.enabledAttributes;for(let z=0,O=P.length;z<O;z++)P[z]!==R[z]&&(r.disableVertexAttribArray(z),P[z]=0)}function v(R,P,z,O,X,J,H){H===!0?r.vertexAttribIPointer(R,P,z,X,J):r.vertexAttribPointer(R,P,z,O,X,J)}function S(R,P,z,O){m();let X=O.attributes,J=z.getAttributes(),H=P.defaultAttributeValues;for(let ot in J){let K=J[ot];if(K.location>=0){let D=X[ot];if(D===void 0&&(ot==="instanceMatrix"&&R.instanceMatrix&&(D=R.instanceMatrix),ot==="instanceColor"&&R.instanceColor&&(D=R.instanceColor)),D!==void 0){let st=D.normalized,Ct=D.itemSize,Ut=t.get(D);if(Ut===void 0)continue;let nt=Ut.buffer,It=Ut.type,U=Ut.bytesPerElement,G=It===r.INT||It===r.UNSIGNED_INT||D.gpuType===fh;if(D.isInterleavedBufferAttribute){let W=D.data,it=W.isInterleavedBuffer===!0?W.stride:W.itemSize,bt=D.offset;if(W.isInstancedInterleavedBuffer||W.isInstancedBufferAttribute){for(let gt=0;gt<K.locationSize;gt++)_(K.location+gt,W.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let gt=0;gt<K.locationSize;gt++)g(K.location+gt);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let gt=0;gt<K.locationSize;gt++)v(K.location+gt,Ct/K.locationSize,It,st,it*U,(bt+Ct/K.locationSize*gt)*U,G)}else{if(D.isInstancedBufferAttribute){for(let W=0;W<K.locationSize;W++)_(K.location+W,D.meshPerAttribute);R.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let W=0;W<K.locationSize;W++)g(K.location+W);r.bindBuffer(r.ARRAY_BUFFER,nt);for(let W=0;W<K.locationSize;W++)v(K.location+W,Ct/K.locationSize,It,st,Ct*U,Ct/K.locationSize*W*U,G)}}else if(H!==void 0){let st=H[ot];if(st!==void 0)switch(st.length){case 2:r.vertexAttrib2fv(K.location,st);break;case 3:r.vertexAttrib3fv(K.location,st);break;case 4:r.vertexAttrib4fv(K.location,st);break;default:r.vertexAttrib1fv(K.location,st)}}}}x()}function T(){A();for(let R in n){let P=n[R];for(let z in P){let O=P[z];for(let X in O){let J=O[X];for(let H in J)u(J[H].object),delete J[H];delete O[X]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let z in P){let O=P[z];for(let X in O){let J=O[X];for(let H in J)u(J[H].object),delete J[H];delete O[X]}}delete n[R.id]}function y(R){for(let P in n){let z=n[P];for(let O in z){let X=z[O];if(X[R.id]===void 0)continue;let J=X[R.id];for(let H in J)u(J[H].object),delete J[H];delete X[R.id]}}}function M(R){for(let P in n){let z=n[P],O=R.isInstancedMesh===!0?R.id:0,X=z[O];if(X!==void 0){for(let J in X){let H=X[J];for(let ot in H)u(H[ot].object),delete H[ot];delete X[J]}delete z[O],Object.keys(z).length===0&&delete n[P]}}}function A(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function MS(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function bS(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(y){return!(y!==Wn&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Mi&&y!==Hn&&!M&&n.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),x=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:S,maxSamples:T,samples:b}}function TS(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Fi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,_=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?u(null):c();else{let x=s?0:n,v=x*4,S=_.clippingState||null;l.value=S,S=u(p,f,v,d);for(let T=0;T!==v;++T)S[T]=e[T];_.clippingState=S,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let _=d+m*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<_)&&(g=new Float32Array(_));for(let v=0,S=d;v!==m;++v,S+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var ec=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Tl(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Pe(5,5,5),s=new Ye({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:ro});s.uniforms.tEquirect.value=e;let o=new ie(i,s),a=e.minFilter;return e.minFilter===yr&&(e.minFilter=we),new ga(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},s1=256,wS=3,AS=20,C1=256,R1=16,ES=3,CS=new q,RS=new Wt,Ma=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ga(1,10,null),this._boxMesh=new ie(new Pe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=CS}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(RS));let g=new ga(n,i,u);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=m,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(s1,dp(t))}_fromTexture(t,e){t.mapping===oo||t.mapping===ya?this._setSize(t.image.length===0?s1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=o1(t,!1,!1),n=Math.log2(t)-wS;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=o1(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===oo||t.mapping===ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=l1()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a1()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=PS(),this._integrationMaterial=IS());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/R1);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-ES)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(C1*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=LS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(s,0,n)}};function o1(r,t,e){return new ec(r,{minFilter:yr,generateMipmaps:t,type:dn,colorSpace:Ys,depthBuffer:e})}function nc(r,t,e){return new Ye({name:r,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Vn,blending:ro,depthTest:!1,depthWrite:!1})}function PS(){return nc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function IS(){return nc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:R1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LS(){return nc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function a1(){return nc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function l1(){return nc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function DS(r){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===ao||d===uh)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let m=new ec(p.height);return m.fromEquirectangularTexture(r,f),t.set(f,m),f.addEventListener("dispose",c),a(m.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ao||d===uh,m=d===oo||d===ya;if(p||m){let g=e.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Ma(r)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return p&&x&&x.height>0||m&&x&&l(x)?(n===null&&(n=new Ma(r)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,d){return d===ao?f.mapping=oo:d===uh&&(f.mapping=ya),f}function l(f){let d=0,p=6;for(let m=0;m<p;m++)f[m]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function NS(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&qs("WebGLRenderer: "+n+" extension not supported."),i}}}function FS(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let m=s.get(p);m&&(t.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return i[m.id]!==void 0||(m.addEventListener("dispose",a),i[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function u(p){let m=p.attributes;for(let g in m)t.update(m[g],r.ARRAY_BUFFER)}function h(p){let m=p.index,g=p.attributes.position,_=0;if(g===void 0)return;let x=m!==null?m.array.length:g.array.length/3-1,v=g.count>=65535?Ml:Sl,S=new v(Math.ceil(x/3)*6,1),T=S.array;if(m!==null){let y=m.array;_=m.version;for(let M=0,A=0;M<x;M+=3){let w=y[M+0],R=y[M+1],P=y[M+2];T[A++]=w,T[A++]=R,T[A++]=R,T[A++]=P,T[A++]=P,T[A++]=w}}else{_=g.version;for(let y=0,M=0;y<x;y+=3){let A=y+0,w=y+1,R=y+2;T[M++]=A,T[M++]=w,T[M++]=w,T[M++]=R,T[M++]=R,T[M++]=A}}S.version=_;let b=s.get(p);b&&t.remove(b),s.set(p,S)}function f(p){let m=s.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return s.get(p)}function d(){for(let p in i){let m=i[p].deref();m!==void 0&&l(m)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function US(r,t,e){let n;function i(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){r.drawElements(n,f,s,h*o),e.update(f,n,1)}function c(h,f,d){d!==0&&(r.drawElementsInstanced(n,f,s,h*o,d),e.update(f,n,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let m=0;for(let g=0;g<d;g++)m+=f[g];e.update(m,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function OS(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:ce("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function BS(r,t,e){let n=new WeakMap,i=new ze;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let A=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let S=a.attributes.position.count*v,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*T*4*h),y=new xl(b,S,T,h);y.type=Hn,y.needsUpdate=!0;let M=v*4;for(let w=0;w<h;w++){let R=g[w],P=_[w],z=x[w],O=S*T*4*w;for(let X=0;X<R.count;X++){let J=X*M;d===!0&&(i.fromBufferAttribute(R,X),b[O+J+0]=i.x,b[O+J+1]=i.y,b[O+J+2]=i.z,b[O+J+3]=0),p===!0&&(i.fromBufferAttribute(P,X),b[O+J+4]=i.x,b[O+J+5]=i.y,b[O+J+6]=i.z,b[O+J+7]=0),m===!0&&(i.fromBufferAttribute(z,X),b[O+J+8]=i.x,b[O+J+9]=i.y,b[O+J+10]=i.z,b[O+J+11]=z.itemSize===4?i.w:1)}}f={count:h,texture:y,size:new Ft(S,T)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function kS(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var zS={[Yd]:"LINEAR_TONE_MAPPING",[Zd]:"REINHARD_TONE_MAPPING",[$d]:"CINEON_TONE_MAPPING",[Jd]:"ACES_FILMIC_TONE_MAPPING",[Qd]:"AGX_TONE_MAPPING",[jd]:"NEUTRAL_TONE_MAPPING",[Kd]:"CUSTOM_TONE_MAPPING"};function GS(r,t,e,n,i,s){let o=new An(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new le;u.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let h=new Ju({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ie(u,h),d=new eo(-1,1,1,-1,0,1),p=null,m=null,g=!1,_,x=null,v=[],S=!1;this.setSize=function(T,b){o.setSize(T,b),a!==null&&a.setSize(T,b),l!==null&&l.setSize(T,b);for(let y=0;y<v.length;y++){let M=v[y];M.setSize&&M.setSize(T,b)}},this.setEffects=function(T){v=T,S=v.length>0&&v[0].isRenderPass===!0;let b=o.width,y=o.height;v.length>0&&a===null&&(a=new An(b,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new An(b,y,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&v.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ur(b,y),s===!0&&(c.format=Hr,c.type=lo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<v.length;A++){let w=v[A];w.setSize&&w.setSize(b,y),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(T,b){if(g||T.toneMapping===ji&&v.length===0)return!1;if(x=b,b!==null){let y=b.width,M=b.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return S===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=ji,!0},this.hasRenderPass=function(){return S},this.end=function(T,b){T.toneMapping=_,g=!0;let y=o,M=a;for(let A=0;A<v.length;A++){let w=v[A];w.enabled!==!1&&(w.render(T,M,y,b),w.needsSwap!==!1&&(y=M,M=M===a?l:a))}if(p!==T.outputColorSpace||m!==T.toneMapping){p=T.outputColorSpace,m=T.toneMapping,h.defines={},Te.getTransfer(p)===Ne&&(h.defines.SRGB_TRANSFER="");let A=zS[m];A&&(h.defines[A]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(x),T.render(f,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var P1=new ii,I1=new ur(1,1),L1=new wl(1),D1=new xl,N1=new Bu,F1=new Tl,c1=[],u1=[],h1=new Float32Array(16),f1=new Float32Array(9),d1=new Float32Array(4);function ba(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=c1[i];if(s===void 0&&(s=new Float32Array(i),c1[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Cn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Rn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function jh(r,t){let e=u1[t];e===void 0&&(e=new Int32Array(t),u1[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function VS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function HS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;r.uniform2fv(this.addr,t),Rn(e,t)}}function WS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Cn(e,t))return;r.uniform3fv(this.addr,t),Rn(e,t)}}function XS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;r.uniform4fv(this.addr,t),Rn(e,t)}}function qS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;d1.set(n),r.uniformMatrix2fv(this.addr,!1,d1),Rn(e,n)}}function YS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;f1.set(n),r.uniformMatrix3fv(this.addr,!1,f1),Rn(e,n)}}function ZS(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Cn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Rn(e,t)}else{if(Cn(e,n))return;h1.set(n),r.uniformMatrix4fv(this.addr,!1,h1),Rn(e,n)}}function $S(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function JS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;r.uniform2iv(this.addr,t),Rn(e,t)}}function KS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;r.uniform3iv(this.addr,t),Rn(e,t)}}function QS(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;r.uniform4iv(this.addr,t),Rn(e,t)}}function jS(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function tM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Cn(e,t))return;r.uniform2uiv(this.addr,t),Rn(e,t)}}function eM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Cn(e,t))return;r.uniform3uiv(this.addr,t),Rn(e,t)}}function nM(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Cn(e,t))return;r.uniform4uiv(this.addr,t),Rn(e,t)}}function tf(r){return r.version===0&&(r.compareFunction=cp,r.needsUpdate=!0),r}function iM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=tf(I1):s=P1,e.setTexture2D(t||s,i)}function rM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||N1,i)}function sM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=tf(L1):s=F1,e.setTextureCube(t||s,i)}function oM(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||D1,i)}function aM(r){switch(r){case 5126:return VS;case 35664:return HS;case 35665:return WS;case 35666:return XS;case 35674:return qS;case 35675:return YS;case 35676:return ZS;case 5124:case 35670:return $S;case 35667:case 35671:return JS;case 35668:case 35672:return KS;case 35669:case 35673:return QS;case 5125:return jS;case 36294:return tM;case 36295:return eM;case 36296:return nM;case 35678:case 36198:case 36298:case 36306:case 35682:return iM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return oM}}function lM(r,t){r.uniform1fv(this.addr,t)}function cM(r,t){let e=ba(t,this.size,2);r.uniform2fv(this.addr,e)}function uM(r,t){let e=ba(t,this.size,3);r.uniform3fv(this.addr,e)}function hM(r,t){let e=ba(t,this.size,4);r.uniform4fv(this.addr,e)}function fM(r,t){let e=ba(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function dM(r,t){let e=ba(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function pM(r,t){let e=ba(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function mM(r,t){r.uniform1iv(this.addr,t)}function gM(r,t){r.uniform2iv(this.addr,t)}function _M(r,t){r.uniform3iv(this.addr,t)}function xM(r,t){r.uniform4iv(this.addr,t)}function yM(r,t){r.uniform1uiv(this.addr,t)}function vM(r,t){r.uniform2uiv(this.addr,t)}function SM(r,t){r.uniform3uiv(this.addr,t)}function MM(r,t){r.uniform4uiv(this.addr,t)}function bM(r,t,e){let n=this.cache,i=t.length,s=jh(e,i);Cn(n,s)||(r.uniform1iv(this.addr,s),Rn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=tf(I1):o=P1;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function TM(r,t,e){let n=this.cache,i=t.length,s=jh(e,i);Cn(n,s)||(r.uniform1iv(this.addr,s),Rn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||N1,s[o])}function wM(r,t,e){let n=this.cache,i=t.length,s=jh(e,i);Cn(n,s)||(r.uniform1iv(this.addr,s),Rn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=tf(L1):o=F1;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function AM(r,t,e){let n=this.cache,i=t.length,s=jh(e,i);Cn(n,s)||(r.uniform1iv(this.addr,s),Rn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||D1,s[o])}function EM(r){switch(r){case 5126:return lM;case 35664:return cM;case 35665:return uM;case 35666:return hM;case 35674:return fM;case 35675:return dM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return _M;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return vM;case 36295:return SM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return TM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return AM}}var Mp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=aM(e.type)}},bp=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=EM(e.type)}},Tp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},vp=/(\w+)(\])?(\[|\.)?/g;function p1(r,t){r.seq.push(t),r.map[t.id]=t}function CM(r,t,e){let n=r.name,i=n.length;for(vp.lastIndex=0;;){let s=vp.exec(n),o=vp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){p1(e,c===void 0?new Mp(a,r,t):new bp(a,r,t));break}else{let h=e.map[a];h===void 0&&(h=new Tp(a),p1(e,h)),e=h}}}var Sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);CM(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function m1(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var RM=37297,PM=0;function IM(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var g1=new fe;function LM(r){Te._getMatrix(g1,Te.workingColorSpace,r);let t=`mat3( ${g1.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(r)){case _l:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function _1(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+IM(r.getShaderSource(t),a)}else return s}function DM(r,t){let e=LM(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var NM={[Yd]:"Linear",[Zd]:"Reinhard",[$d]:"Cineon",[Jd]:"ACESFilmic",[Qd]:"AgX",[jd]:"Neutral",[Kd]:"Custom"};function FM(r,t){let e=NM[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kh=new q;function UM(){Te.getLuminanceCoefficients(Kh);let r=Kh.x.toFixed(4),t=Kh.y.toFixed(4),e=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function BM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function tc(r){return r!==""}function x1(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y1(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function wp(r){return r.replace(zM,GM)}function GM(r,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wp(e)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(r){return r.replace(VM,HM)}function HM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function S1(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var WM={[io]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function XM(r){return WM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qM={[ya]:"ENVMAP_MODE_REFRACTION"};function YM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":qM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZM={[qd]:"ENVMAP_BLENDING_MULTIPLY",[Dg]:"ENVMAP_BLENDING_MIX",[Ng]:"ENVMAP_BLENDING_ADD"};function $M(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":ZM[r.combine]||"ENVMAP_BLENDING_NONE"}function JM(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=XM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=YM(e),h=$M(e),f=OM(e),d=BM(s),p=i.createProgram(),m,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tc).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(tc).join(`
`),g.length>0&&(g+=`
`)):(m=[S1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),g=[S1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?_e.tonemapping_pars_fragment:"",e.toneMapping!==ji?FM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,DM("linearToOutputTexel",e.outputColorSpace),UM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tc).join(`
`)),o=wp(o),o=x1(o,e),o=y1(o,e),a=wp(a),a=x1(a,e),a=y1(a,e),o=v1(o),a=v1(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===up?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+m+o,v=_+g+a,S=m1(i,i.VERTEX_SHADER,x),T=m1(i,i.FRAGMENT_SHADER,v);i.attachShader(p,S),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(w){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(p)||"",P=i.getShaderInfoLog(S)||"",z=i.getShaderInfoLog(T)||"",O=R.trim(),X=P.trim(),J=z.trim(),H=!0,ot=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,S,T);else{let K=_1(i,S,"vertex"),D=_1(i,T,"fragment");ce("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+K+`
`+D)}else O!==""?se("WebGLProgram: Program Info Log:",O):(X===""||J==="")&&(ot=!1);ot&&(w.diagnostics={runnable:H,programLog:O,vertexShader:{log:X,prefix:m},fragmentShader:{log:J,prefix:g}})}i.deleteShader(S),i.deleteShader(T),y=new Sa(i,p),M=kM(i,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,RM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=PM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var KM=0,Ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ep(t),e.set(t,n)),n}},Ep=class{constructor(t){this.id=KM++,this.code=t,this.usedTimes=0}};function QM(r){return r===xs||r===Kl||r===Ql}function jM(r,t,e,n,i,s){let o=new yl,a=new Ap,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,A,w,R,P){let z=w.fog,O=R.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=t.get(y.envMap||X,J),ot=f[y.type],K=n.precision;y.precision!==null&&(K=n.getMaxPrecision(y.precision),K!==y.precision&&se("WebGLProgram.getParameters:",y.precision,"not supported, using",K,"instead."));let D=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,st=D!==void 0?D.length:0,Ct=0;O.morphAttributes.position!==void 0&&(Ct=1),O.morphAttributes.normal!==void 0&&(Ct=2),O.morphAttributes.color!==void 0&&(Ct=3);let Ut,nt,It,U;if(ot){let At=Sr[ot];Ut=At.vertexShader,nt=At.fragmentShader}else{Ut=y.vertexShader,nt=y.fragmentShader;let At=a.getVertexShaderStage(y),Zt=a.getFragmentShaderStage(y);a.update(y,At,Zt),It=At.id,U=Zt.id}let G=r.getRenderTarget(),W=r.state.buffers.depth.getReversed(),it=R.isInstancedMesh===!0,bt=R.isBatchedMesh===!0,gt=!!y.map,_t=!!y.matcap,lt=!!H,V=lt&&H.isPMREMTexture===!0,k=!!y.aoMap,I=!!y.lightMap,L=!!y.bumpMap&&y.wireframe===!1,B=!!y.normalMap,$=!!y.displacementMap,Y=!!y.emissiveMap,ht=!!y.metalnessMap,St=!!y.roughnessMap,Tt=y.anisotropy>0,E=y.clearcoat>0,tt=y.diffuseRoughness>0,et=y.dispersion>0,ut=y.retroreflectivity>0,Q=y.iridescence>0,Mt=y.sheen>0,vt=y.transmission>0,Lt=Tt&&!!y.anisotropyMap,F=E&&!!y.clearcoatMap,C=E&&!!y.clearcoatNormalMap,rt=E&&!!y.clearcoatRoughnessMap,Pt=tt&&!!y.diffuseRoughnessMap,mt=Q&&!!y.iridescenceMap,Rt=Q&&!!y.iridescenceThicknessMap,Dt=Mt&&!!y.sheenColorMap,at=Mt&&!!y.sheenRoughnessMap,yt=!!y.specularMap,kt=!!y.specularColorMap,Z=!!y.specularIntensityMap,xt=vt&&!!y.transmissionMap,dt=vt&&!!y.thicknessMap,zt=!!y.gradientMap,Bt=!!y.alphaMap,Gt=y.alphaTest>0,Ot=!!y.alphaHash,Vt=!!y.extensions,Et=ji;y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Et=r.toneMapping);let wt=V?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ht={shaderID:ot,shaderType:y.type,shaderName:y.name,vertexShader:Ut,fragmentShader:nt,defines:y.defines,customVertexShaderID:It,customFragmentShaderID:U,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:K,batching:bt,batchingColor:bt&&R._colorsTexture!==null,instancing:it,instancingColor:it&&R.instanceColor!==null,instancingMorph:it&&R.morphTexture!==null,outputColorSpace:G===null?r.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:gt,matcap:_t,envMap:lt,envMapMode:lt&&H.mapping,envMapPMREM:V,envMapMaxLod:V?wt.length-1:null,envMapSize:V?wt[0].width:null,aoMap:k,lightMap:I,bumpMap:L,normalMap:B,displacementMap:$,emissiveMap:Y,normalMapObjectSpace:B&&y.normalMapType===Og,normalMapTangentSpace:B&&y.normalMapType===$h,packedNormalMap:B&&y.normalMapType===$h&&QM(y.normalMap.format),metalnessMap:ht,roughnessMap:St,anisotropy:Tt,anisotropyMap:Lt,clearcoat:E,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:rt,diffuseRoughness:tt,diffuseRoughnessMap:Pt,dispersion:et,retroreflection:ut,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Rt,sheen:Mt,sheenColorMap:Dt,sheenRoughnessMap:at,specularMap:yt,specularColorMap:kt,specularIntensityMap:Z,transmission:vt,transmissionMap:xt,thicknessMap:dt,gradientMap:zt,opaque:y.transparent===!1&&y.blending===xa&&y.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Gt,alphaHash:Ot,combine:y.combine,mapUv:gt&&d(y.map.channel),aoMapUv:k&&d(y.aoMap.channel),lightMapUv:I&&d(y.lightMap.channel),bumpMapUv:L&&d(y.bumpMap.channel),normalMapUv:B&&d(y.normalMap.channel),displacementMapUv:$&&d(y.displacementMap.channel),emissiveMapUv:Y&&d(y.emissiveMap.channel),metalnessMapUv:ht&&d(y.metalnessMap.channel),roughnessMapUv:St&&d(y.roughnessMap.channel),anisotropyMapUv:Lt&&d(y.anisotropyMap.channel),clearcoatMapUv:F&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Pt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:at&&d(y.sheenRoughnessMap.channel),specularMapUv:yt&&d(y.specularMap.channel),specularColorMapUv:kt&&d(y.specularColorMap.channel),specularIntensityMapUv:Z&&d(y.specularIntensityMap.channel),transmissionMapUv:xt&&d(y.transmissionMap.channel),thicknessMapUv:dt&&d(y.thicknessMap.channel),alphaMapUv:Bt&&d(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(B||Tt),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!O.attributes.uv&&(gt||Bt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&B===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:W,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Ct,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:P.filter(At=>At.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&A.length>0,shadowMapType:r.shadowMap.type,toneMapping:Et,decodeVideoTexture:gt&&y.map.isVideoTexture===!0&&Te.getTransfer(y.map.colorSpace)===Ne,decodeVideoTextureEmissive:Y&&y.emissiveMap.isVideoTexture===!0&&Te.getTransfer(y.emissiveMap.colorSpace)===Ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Sn,flipSided:y.side===Vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Vt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&y.extensions.multiDraw===!0||bt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function m(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(g(M,y),_(M,y),M.push(r.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let M=f[y.type],A;if(M){let w=Sr[M];A=n1.clone(w.uniforms)}else A=y.uniforms;return A}function v(y,M){let A=u.get(M);return A!==void 0?++A.usedTimes:(A=new JM(r,M,y,i),c.push(A),u.set(M,A)),A}function S(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:v,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:b}}function tb(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function eb(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function M1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function b1(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,m,g,_){let x=r[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:m,renderOrder:f.renderOrder,z:g,group:_},r[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=p,x.materialVariant=o(f),x.groupOrder=m,x.renderOrder=f.renderOrder,x.z=g,x.group=_),t++,x}function l(f,d,p,m,g,_,x){x.reversedDepth===!0&&(g=-g);let v=a(f,d,p,m,g,_);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(f,d,p,m,g,_){let x=a(f,d,p,m,g,_);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):e.unshift(x)}function u(f,d){e.length>1&&e.sort(f||eb),n.length>1&&n.sort(d||M1),i.length>1&&i.sort(d||M1)}function h(){for(let f=t,d=r.length;f<d;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:h,sort:u}}function nb(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new b1,r.set(n,[o])):i>=s.length?(o=new b1,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function ib(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Wt};break;case"SpotLight":e={position:new q,direction:new q,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new q,halfWidth:new q,halfHeight:new q};break}return r[t.id]=e,e}}}function rb(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var sb=0;function ob(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function ab(r){let t=new ib,e=rb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let i=new q,s=new ue,o=new ue;function a(c){let u=0,h=0,f=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let d=0,p=0,m=0,g=0,_=0,x=0,v=0,S=0,T=0,b=0,y=0,M=0,A=0,w=0;c.sort(ob);for(let P=0,z=c.length;P<z;P++){let O=c[P],X=O.color,J=O.intensity,H=O.distance,ot=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===xs?ot=O.shadow.map.texture:ot=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=X.r*J,h+=X.g*J,f+=X.b*J;else if(O.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(O.sh.coefficients[K],J);w++}else if(O.isSunLight){let K=t.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,st=e.get(O);st.shadowIntensity=D.intensity,st.shadowBias=D.bias,st.shadowNormalBias=D.normalBias,st.shadowRadius=D.radius,st.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[p]=st,n.sunShadowMap[p]=ot;let Ct=D.getViewportCount();for(let Ut=0;Ut<Ct;Ut++)n.sunShadowMatrix[m+Ut]=D.getMatrix(Ut),n.sunShadowCascade[m+Ut]=D._cascadeData[Ut];m+=Ct,p++}n.sun[d]=K,d++}else if(O.isDirectionalLight){let K=t.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let D=O.shadow,st=e.get(O);st.shadowIntensity=D.intensity,st.shadowBias=D.bias,st.shadowNormalBias=D.normalBias,st.shadowRadius=D.radius,st.shadowMapSize=D.mapSize,n.directionalShadow[g]=st,n.directionalShadowMap[g]=ot,n.directionalShadowMatrix[g]=O.shadow.matrix,T++}n.directional[g]=K,g++}else if(O.isSpotLight){let K=t.get(O);K.position.setFromMatrixPosition(O.matrixWorld),K.color.copy(X).multiplyScalar(J),K.distance=H,K.coneCos=Math.cos(O.angle),K.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),K.decay=O.decay,n.spot[x]=K;let D=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,D.updateMatrices(O),O.castShadow&&A++),n.spotLightMatrix[x]=D.matrix,O.castShadow){let st=e.get(O);st.shadowIntensity=D.intensity,st.shadowBias=D.bias,st.shadowNormalBias=D.normalBias,st.shadowRadius=D.radius,st.shadowMapSize=D.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=ot,y++}x++}else if(O.isRectAreaLight){let K=t.get(O);K.color.copy(X).multiplyScalar(J),K.halfWidth.set(O.width*.5,0,0),K.halfHeight.set(0,O.height*.5,0),n.rectArea[v]=K,v++}else if(O.isPointLight){let K=t.get(O);if(K.color.copy(O.color).multiplyScalar(O.intensity),K.distance=O.distance,K.decay=O.decay,O.castShadow){let D=O.shadow,st=e.get(O);st.shadowIntensity=D.intensity,st.shadowBias=D.bias,st.shadowNormalBias=D.normalBias,st.shadowRadius=D.radius,st.shadowMapSize=D.mapSize,st.shadowCameraNear=D.camera.near,st.shadowCameraFar=D.camera.far,n.pointShadow[_]=st,n.pointShadowMap[_]=ot,n.pointShadowMatrix[_]=O.shadow.matrix,b++}n.point[_]=K,_++}else if(O.isHemisphereLight){let K=t.get(O);K.skyColor.copy(O.color).multiplyScalar(J),K.groundColor.copy(O.groundColor).multiplyScalar(J),n.hemi[S]=K,S++}}v>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==g||R.pointLength!==_||R.spotLength!==x||R.rectAreaLength!==v||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=_,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,R.sunLength=d,R.directionalLength=g,R.pointLength=_,R.spotLength=x,R.rectAreaLength=v,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=w,n.version=sb++)}function l(c,u){let h=0,f=0,d=0,p=0,m=0,g=0,_=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let S=c[x];if(S.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(_),h++}else if(S.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),f++}else if(S.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),p++}else if(S.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),o.identity(),s.copy(S.matrixWorld),s.premultiply(_),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:n}}function T1(r){let t=new ab(r),e=[],n=[],i=[];function s(h){u.camera=h,e.length=0,n.length=0,i.length=0}function o(h){h.isLightProbeGrid?i.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),i.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function lb(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new T1(r),t.set(i,[a])):s>=o.length?(a=new T1(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hb=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],fb=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],w1=new ue,jl=new q,Sp=new q;function db(r,t,e){let n=new fs,i=new Ft,s=new Ft,o=new ze,a=new Ku,l=new Qu,c={},u=e.maxTextureSize,h={[_s]:Vn,[Vn]:_s,[Sn]:Sn},f=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:cb,fragmentShader:ub}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ie(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=io;let _=this.type;this.render=function(b,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===pg&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=io);let A=r.getRenderTarget(),w=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),P=r.state;P.setBlending(ro),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let z=_!==this.type;z&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(X=>X.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,X=b.length;O<X;O++){let J=b[O],H=J.shadow;if(H===void 0){se("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let ot=H.getFrameExtents();i.multiply(ot),s.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ot.x),i.x=s.x*ot.x,H.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ot.y),i.y=s.y*ot.y,H.mapSize.y=s.y));let K=r.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||z===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===_a){if(J.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new An(i.x,i.y,{format:xs,type:dn,minFilter:we,magFilter:we,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new ur(i.x,i.y,Hn),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=Gr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=On,H.map.depthTexture.magFilter=On}else J.isPointLight?(H.map=new ec(i.x),H.map.depthTexture=new wl(i.x,zi)):(H.map=new An(i.x,i.y),H.map.depthTexture=new ur(i.x,i.y,zi)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=Gr,this.type===io?(H.map.depthTexture.compareFunction=K?lp:ap,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=On,H.map.depthTexture.magFilter=On);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);let D=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,M);let st=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Ct=0;Ct<D;Ct++){let Ut=H.getCamera(Ct);if(J.isPointLight){let nt=H.camera,It=H.matrix,U=J.distance||nt.far;U!==nt.far&&(nt.far=U,nt.updateProjectionMatrix()),jl.setFromMatrixPosition(J.matrixWorld),nt.position.copy(jl),Sp.copy(nt.position),Sp.add(hb[Ct]),nt.up.copy(fb[Ct]),nt.lookAt(Sp),nt.updateMatrixWorld(),It.makeTranslation(-jl.x,-jl.y,-jl.z),w1.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(w1,nt.coordinateSystem,nt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)r.setRenderTarget(H.map,Ct),r.clear();else{Ct===0&&(r.setRenderTarget(H.map),r.clear());let nt=H.getViewport(Ct);o.set(s.x*nt.x,s.y*nt.y,s.x*nt.z,s.y*nt.w),P.viewport(o)}n=H.getFrustum(Ct),S(y,M,Ut,J,st,this.type)}H.isPointLightShadow!==!0&&this.type===_a&&x(H,M),H.needsUpdate=!1}_=this.type,g.needsUpdate=!1,r.setRenderTarget(A,w,R)};function x(b,y){let M=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new An(i.x,i.y,{format:xs,type:dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(y,null,M,f,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(y,null,M,d,m,null)}function v(b,y,M,A){let w=null,R=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=M.isPointLight===!0?l:a,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=w.uuid,z=y.uuid,O=c[P];O===void 0&&(O={},c[P]=O);let X=O[z];X===void 0&&(X=w.clone(),O[z]=X,y.addEventListener("dispose",T)),w=X}if(w.visible=y.visible,w.wireframe=y.wireframe,A===_a?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:h[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=r.properties.get(w);P.light=M}return w}function S(b,y,M,A,w,R){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===_a)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let O=t.update(b),X=b.material;if(Array.isArray(X)){let J=O.groups;for(let H=0,ot=J.length;H<ot;H++){let K=J[H],D=X[K.materialIndex];if(D&&D.visible){let st=v(b,D,A,R);b.onBeforeShadow(r,b,y,M,O,st,K),r.renderBufferDirect(M,null,O,st,b,K),b.onAfterShadow(r,b,y,M,O,st,K)}}}else if(X.visible){let J=v(b,X,A,R);b.onBeforeShadow(r,b,y,M,O,J,null),r.renderBufferDirect(M,null,O,J,b,null),b.onAfterShadow(r,b,y,M,O,J,null)}}let z=b.children;for(let O=0,X=z.length;O<X;O++)S(z[O],y,M,A,w,R)}function T(b){b.target.removeEventListener("dispose",T);for(let M in c){let A=c[M],w=b.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function pb(r,t){function e(){let Z=!1,xt=new ze,dt=null,zt=new ze(0,0,0,0);return{setMask:function(Bt){dt!==Bt&&!Z&&(r.colorMask(Bt,Bt,Bt,Bt),dt=Bt)},setLocked:function(Bt){Z=Bt},setClear:function(Bt,Gt,Ot,Vt,Et){Et===!0&&(Bt*=Vt,Gt*=Vt,Ot*=Vt),xt.set(Bt,Gt,Ot,Vt),zt.equals(xt)===!1&&(r.clearColor(Bt,Gt,Ot,Vt),zt.copy(xt))},reset:function(){Z=!1,dt=null,zt.set(-1,0,0,0)}}}function n(){let Z=!1,xt=!1,dt=null,zt=null,Bt=null;return{setReversed:function(Gt){if(xt!==Gt){let Ot=t.get("EXT_clip_control");Gt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),xt=Gt;let Vt=Bt;Bt=null,this.setClear(Vt)}},getReversed:function(){return xt},setTest:function(Gt){Gt?W(r.DEPTH_TEST):it(r.DEPTH_TEST)},setMask:function(Gt){dt!==Gt&&!Z&&(r.depthMask(Gt),dt=Gt)},setFunc:function(Gt){if(xt&&(Gt=Zg[Gt]),zt!==Gt){switch(Gt){case Eu:r.depthFunc(r.NEVER);break;case Cu:r.depthFunc(r.ALWAYS);break;case Ru:r.depthFunc(r.LESS);break;case na:r.depthFunc(r.LEQUAL);break;case Pu:r.depthFunc(r.EQUAL);break;case Iu:r.depthFunc(r.GEQUAL);break;case Lu:r.depthFunc(r.GREATER);break;case Du:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}zt=Gt}},setLocked:function(Gt){Z=Gt},setClear:function(Gt){Bt!==Gt&&(Bt=Gt,xt&&(Gt=1-Gt),r.clearDepth(Gt))},reset:function(){Z=!1,dt=null,zt=null,Bt=null,xt=!1}}}function i(){let Z=!1,xt=null,dt=null,zt=null,Bt=null,Gt=null,Ot=null,Vt=null,Et=null;return{setTest:function(wt){Z||(wt?W(r.STENCIL_TEST):it(r.STENCIL_TEST))},setMask:function(wt){xt!==wt&&!Z&&(r.stencilMask(wt),xt=wt)},setFunc:function(wt,Ht,At){(dt!==wt||zt!==Ht||Bt!==At)&&(r.stencilFunc(wt,Ht,At),dt=wt,zt=Ht,Bt=At)},setOp:function(wt,Ht,At){(Gt!==wt||Ot!==Ht||Vt!==At)&&(r.stencilOp(wt,Ht,At),Gt=wt,Ot=Ht,Vt=At)},setLocked:function(wt){Z=wt},setClear:function(wt){Et!==wt&&(r.clearStencil(wt),Et=wt)},reset:function(){Z=!1,xt=null,dt=null,zt=null,Bt=null,Gt=null,Ot=null,Vt=null,Et=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],m=null,g=!1,_=null,x=null,v=null,S=null,T=null,b=null,y=null,M=new Wt(0,0,0),A=0,w=!1,R=null,P=null,z=null,O=null,X=null,J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ot=0,K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=ot>=1):K.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=ot>=2);let D=null,st={},Ct=r.getParameter(r.SCISSOR_BOX),Ut=r.getParameter(r.VIEWPORT),nt=new ze().fromArray(Ct),It=new ze().fromArray(Ut);function U(Z,xt,dt,zt){let Bt=new Uint8Array(4),Gt=r.createTexture();r.bindTexture(Z,Gt),r.texParameteri(Z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ot=0;Ot<dt;Ot++)Z===r.TEXTURE_3D||Z===r.TEXTURE_2D_ARRAY?r.texImage3D(xt,0,r.RGBA,1,1,zt,0,r.RGBA,r.UNSIGNED_BYTE,Bt):r.texImage2D(xt+Ot,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Bt);return Gt}let G={};G[r.TEXTURE_2D]=U(r.TEXTURE_2D,r.TEXTURE_2D,1),G[r.TEXTURE_CUBE_MAP]=U(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[r.TEXTURE_2D_ARRAY]=U(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),G[r.TEXTURE_3D]=U(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(r.DEPTH_TEST),o.setFunc(na),L(!1),B(Gd),W(r.CULL_FACE),k(ro);function W(Z){u[Z]!==!0&&(r.enable(Z),u[Z]=!0)}function it(Z){u[Z]!==!1&&(r.disable(Z),u[Z]=!1)}function bt(Z,xt){return f[Z]!==xt?(r.bindFramebuffer(Z,xt),f[Z]=xt,Z===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=xt),Z===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=xt),!0):!1}function gt(Z,xt){let dt=p,zt=!1;if(Z){dt=d.get(xt),dt===void 0&&(dt=[],d.set(xt,dt));let Bt=Z.textures;if(dt.length!==Bt.length||dt[0]!==r.COLOR_ATTACHMENT0){for(let Gt=0,Ot=Bt.length;Gt<Ot;Gt++)dt[Gt]=r.COLOR_ATTACHMENT0+Gt;dt.length=Bt.length,zt=!0}}else dt[0]!==r.BACK&&(dt[0]=r.BACK,zt=!0);zt&&r.drawBuffers(dt)}function _t(Z){return m!==Z?(r.useProgram(Z),m=Z,!0):!1}let lt={[so]:r.FUNC_ADD,[gg]:r.FUNC_SUBTRACT,[_g]:r.FUNC_REVERSE_SUBTRACT};lt[xg]=r.MIN,lt[yg]=r.MAX;let V={[vg]:r.ZERO,[Sg]:r.ONE,[Mg]:r.SRC_COLOR,[Wd]:r.SRC_ALPHA,[Cg]:r.SRC_ALPHA_SATURATE,[Ag]:r.DST_COLOR,[Tg]:r.DST_ALPHA,[bg]:r.ONE_MINUS_SRC_COLOR,[Xd]:r.ONE_MINUS_SRC_ALPHA,[Eg]:r.ONE_MINUS_DST_COLOR,[wg]:r.ONE_MINUS_DST_ALPHA,[Rg]:r.CONSTANT_COLOR,[Pg]:r.ONE_MINUS_CONSTANT_COLOR,[Ig]:r.CONSTANT_ALPHA,[Lg]:r.ONE_MINUS_CONSTANT_ALPHA};function k(Z,xt,dt,zt,Bt,Gt,Ot,Vt,Et,wt){if(Z===ro){g===!0&&(it(r.BLEND),g=!1);return}if(g===!1&&(W(r.BLEND),g=!0),Z!==mg){if(Z!==_||wt!==w){if((x!==so||T!==so)&&(r.blendEquation(r.FUNC_ADD),x=so,T=so),wt)switch(Z){case xa:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ki:r.blendFunc(r.ONE,r.ONE);break;case Vd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ce("WebGLState: Invalid blending: ",Z);break}else switch(Z){case xa:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ki:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Vd:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",Z);break}v=null,S=null,b=null,y=null,M.set(0,0,0),A=0,_=Z,w=wt}return}Bt=Bt||xt,Gt=Gt||dt,Ot=Ot||zt,(xt!==x||Bt!==T)&&(r.blendEquationSeparate(lt[xt],lt[Bt]),x=xt,T=Bt),(dt!==v||zt!==S||Gt!==b||Ot!==y)&&(r.blendFuncSeparate(V[dt],V[zt],V[Gt],V[Ot]),v=dt,S=zt,b=Gt,y=Ot),(Vt.equals(M)===!1||Et!==A)&&(r.blendColor(Vt.r,Vt.g,Vt.b,Et),M.copy(Vt),A=Et),_=Z,w=!1}function I(Z,xt){Z.side===Sn?it(r.CULL_FACE):W(r.CULL_FACE);let dt=Z.side===Vn;xt&&(dt=!dt),L(dt),Z.blending===xa&&Z.transparent===!1?k(ro):k(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),s.setMask(Z.colorWrite);let zt=Z.stencilWrite;a.setTest(zt),zt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Y(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?W(r.SAMPLE_ALPHA_TO_COVERAGE):it(r.SAMPLE_ALPHA_TO_COVERAGE)}function L(Z){R!==Z&&(Z?r.frontFace(r.CW):r.frontFace(r.CCW),R=Z)}function B(Z){Z!==fg?(W(r.CULL_FACE),Z!==P&&(Z===Gd?r.cullFace(r.BACK):Z===dg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):it(r.CULL_FACE),P=Z}function $(Z){Z!==z&&(H&&r.lineWidth(Z),z=Z)}function Y(Z,xt,dt){Z?(W(r.POLYGON_OFFSET_FILL),(O!==xt||X!==dt)&&(O=xt,X=dt,o.getReversed()&&(xt=-xt,dt=-dt),r.polygonOffset(xt,dt))):it(r.POLYGON_OFFSET_FILL)}function ht(Z){Z?W(r.SCISSOR_TEST):it(r.SCISSOR_TEST)}function St(Z){Z===void 0&&(Z=r.TEXTURE0+J-1),D!==Z&&(r.activeTexture(Z),D=Z)}function Tt(Z,xt,dt){dt===void 0&&(D===null?dt=r.TEXTURE0+J-1:dt=D);let zt=st[dt];zt===void 0&&(zt={type:void 0,texture:void 0},st[dt]=zt),(zt.type!==Z||zt.texture!==xt)&&(D!==dt&&(r.activeTexture(dt),D=dt),r.bindTexture(Z,xt||G[Z]),zt.type=Z,zt.texture=xt)}function E(){let Z=st[D];Z!==void 0&&Z.type!==void 0&&(r.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function tt(){try{r.compressedTexImage2D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function et(){try{r.compressedTexImage3D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function ut(){try{r.texSubImage2D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function Q(){try{r.texSubImage3D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function Mt(){try{r.compressedTexSubImage2D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function vt(){try{r.compressedTexSubImage3D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function Lt(){try{r.texStorage2D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function F(){try{r.texStorage3D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function C(){try{r.texImage2D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function rt(){try{r.texImage3D(...arguments)}catch(Z){ce("WebGLState:",Z)}}function Pt(Z){return h[Z]!==void 0?h[Z]:r.getParameter(Z)}function mt(Z,xt){h[Z]!==xt&&(r.pixelStorei(Z,xt),h[Z]=xt)}function Rt(Z){nt.equals(Z)===!1&&(r.scissor(Z.x,Z.y,Z.z,Z.w),nt.copy(Z))}function Dt(Z){It.equals(Z)===!1&&(r.viewport(Z.x,Z.y,Z.z,Z.w),It.copy(Z))}function at(Z,xt){let dt=c.get(xt);dt===void 0&&(dt=new WeakMap,c.set(xt,dt));let zt=dt.get(Z);zt===void 0&&(zt=r.getUniformBlockIndex(xt,Z.name),r.uniformBlockBinding(xt,zt,zt),dt.set(Z,zt))}function yt(Z,xt,dt){let Bt=c.get(xt).get(Z);l[Bt]!==dt&&(r.bindBufferBase(r.UNIFORM_BUFFER,Bt,dt),l[Bt]=dt)}function kt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},D=null,st={},f={},l={},d=new WeakMap,p=[],m=null,g=!1,_=null,x=null,v=null,S=null,T=null,b=null,y=null,M=new Wt(0,0,0),A=0,w=!1,R=null,P=null,z=null,O=null,X=null,nt.set(0,0,r.canvas.width,r.canvas.height),It.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:it,bindFramebuffer:bt,drawBuffers:gt,useProgram:_t,setBlending:k,setMaterial:I,setFlipSided:L,setCullFace:B,setLineWidth:$,setPolygonOffset:Y,setScissorTest:ht,activeTexture:St,bindTexture:Tt,unbindTexture:E,compressedTexImage2D:tt,compressedTexImage3D:et,texImage2D:C,texImage3D:rt,pixelStorei:mt,getParameter:Pt,updateUBOMapping:at,uniformBlockBinding:yt,texStorage2D:Lt,texStorage3D:F,texSubImage2D:ut,texSubImage3D:Q,compressedTexSubImage2D:Mt,compressedTexSubImage3D:vt,scissor:Rt,viewport:Dt,reset:kt}}function mb(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,m=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,C){return g?new OffscreenCanvas(F,C):ra("canvas")}function x(F,C,rt){let Pt=1,mt=Lt(F);if((mt.width>rt||mt.height>rt)&&(Pt=rt/Math.max(mt.width,mt.height)),Pt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Rt=Math.floor(Pt*mt.width),Dt=Math.floor(Pt*mt.height);f===void 0&&(f=_(Rt,Dt));let at=C?_(Rt,Dt):f;return at.width=Rt,at.height=Dt,at.getContext("2d").drawImage(F,0,0,Rt,Dt),se("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Rt+"x"+Dt+")."),at}else return"data"in F&&se("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),F;return F}function v(F){return F.generateMipmaps}function S(F){r.generateMipmap(F)}function T(F){return F.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?r.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(F,C,rt,Pt,mt,Rt=!1){if(F!==null){if(r[F]!==void 0)return r[F];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Dt;Pt&&(Dt=t.get("EXT_texture_norm16"),Dt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=C;if(C===r.RED&&(rt===r.FLOAT&&(at=r.R32F),rt===r.HALF_FLOAT&&(at=r.R16F),rt===r.UNSIGNED_BYTE&&(at=r.R8),rt===r.UNSIGNED_SHORT&&Dt&&(at=Dt.R16_EXT),rt===r.SHORT&&Dt&&(at=Dt.R16_SNORM_EXT)),C===r.RED_INTEGER&&(rt===r.UNSIGNED_BYTE&&(at=r.R8UI),rt===r.UNSIGNED_SHORT&&(at=r.R16UI),rt===r.UNSIGNED_INT&&(at=r.R32UI),rt===r.BYTE&&(at=r.R8I),rt===r.SHORT&&(at=r.R16I),rt===r.INT&&(at=r.R32I)),C===r.RG&&(rt===r.FLOAT&&(at=r.RG32F),rt===r.HALF_FLOAT&&(at=r.RG16F),rt===r.UNSIGNED_BYTE&&(at=r.RG8),rt===r.UNSIGNED_SHORT&&Dt&&(at=Dt.RG16_EXT),rt===r.SHORT&&Dt&&(at=Dt.RG16_SNORM_EXT)),C===r.RG_INTEGER&&(rt===r.UNSIGNED_BYTE&&(at=r.RG8UI),rt===r.UNSIGNED_SHORT&&(at=r.RG16UI),rt===r.UNSIGNED_INT&&(at=r.RG32UI),rt===r.BYTE&&(at=r.RG8I),rt===r.SHORT&&(at=r.RG16I),rt===r.INT&&(at=r.RG32I)),C===r.RGB_INTEGER&&(rt===r.UNSIGNED_BYTE&&(at=r.RGB8UI),rt===r.UNSIGNED_SHORT&&(at=r.RGB16UI),rt===r.UNSIGNED_INT&&(at=r.RGB32UI),rt===r.BYTE&&(at=r.RGB8I),rt===r.SHORT&&(at=r.RGB16I),rt===r.INT&&(at=r.RGB32I)),C===r.RGBA_INTEGER&&(rt===r.UNSIGNED_BYTE&&(at=r.RGBA8UI),rt===r.UNSIGNED_SHORT&&(at=r.RGBA16UI),rt===r.UNSIGNED_INT&&(at=r.RGBA32UI),rt===r.BYTE&&(at=r.RGBA8I),rt===r.SHORT&&(at=r.RGBA16I),rt===r.INT&&(at=r.RGBA32I)),C===r.RGB&&(rt===r.UNSIGNED_SHORT&&Dt&&(at=Dt.RGB16_EXT),rt===r.SHORT&&Dt&&(at=Dt.RGB16_SNORM_EXT),rt===r.UNSIGNED_INT_5_9_9_9_REV&&(at=r.RGB9_E5),rt===r.UNSIGNED_INT_10F_11F_11F_REV&&(at=r.R11F_G11F_B10F)),C===r.RGBA){let yt=Rt?_l:Te.getTransfer(mt);rt===r.FLOAT&&(at=r.RGBA32F),rt===r.HALF_FLOAT&&(at=r.RGBA16F),rt===r.UNSIGNED_BYTE&&(at=yt===Ne?r.SRGB8_ALPHA8:r.RGBA8),rt===r.UNSIGNED_SHORT&&Dt&&(at=Dt.RGBA16_EXT),rt===r.SHORT&&Dt&&(at=Dt.RGBA16_SNORM_EXT),rt===r.UNSIGNED_SHORT_4_4_4_4&&(at=r.RGBA4),rt===r.UNSIGNED_SHORT_5_5_5_1&&(at=r.RGB5_A1)}return(at===r.R16F||at===r.R32F||at===r.RG16F||at===r.RG32F||at===r.RGBA16F||at===r.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(F,C){let rt;return F?C===null||C===zi||C===lo?rt=r.DEPTH24_STENCIL8:C===Hn?rt=r.DEPTH32F_STENCIL8:C===va&&(rt=r.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===zi||C===lo?rt=r.DEPTH_COMPONENT24:C===Hn?rt=r.DEPTH_COMPONENT32F:C===va&&(rt=r.DEPTH_COMPONENT16),rt}function M(F,C){return v(F)===!0||F.isFramebufferTexture&&F.minFilter!==On&&F.minFilter!==we?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function A(F){let C=new WeakRef(F);n.get(F).__ref=C,p.add(C),m.register(F,C,C)}function w(F){let C=n.get(F).__ref;C!==void 0&&(p.delete(C),m.unregister(C))}function R(F){z(F.target)}function P(F){O(F.target)}function z(F){F.removeEventListener("dispose",R),w(F),J(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function O(F){F.removeEventListener("dispose",P),w(F),ot(F)}function X(){for(let F of p){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?O(C):z(C))}p.clear(),h.clear()}function J(F){let C=n.get(F);if(C.__webglInit===void 0)return;let rt=F.source,Pt=d.get(rt);if(Pt){let mt=Pt[C.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&H(F),Object.keys(Pt).length===0&&d.delete(rt)}n.remove(F)}function H(F){let C=n.get(F);r.deleteTexture(C.__webglTexture);let rt=F.source,Pt=d.get(rt);delete Pt[C.__cacheKey],o.memory.textures--}function ot(F){let C=n.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let rt=F.depthTexture;if(rt&&rt.renderTarget===F&&z(rt),F.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(C.__webglFramebuffer[mt]))for(let Rt=0;Rt<C.__webglFramebuffer[mt].length;Rt++)r.deleteFramebuffer(C.__webglFramebuffer[mt][Rt]);else r.deleteFramebuffer(C.__webglFramebuffer[mt]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[mt])}else{if(Array.isArray(C.__webglFramebuffer))for(let mt=0;mt<C.__webglFramebuffer.length;mt++)r.deleteFramebuffer(C.__webglFramebuffer[mt]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let mt=0;mt<C.__webglColorRenderbuffer.length;mt++)C.__webglColorRenderbuffer[mt]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[mt]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Pt=F.textures;for(let mt=0,Rt=Pt.length;mt<Rt;mt++){let Dt=n.get(Pt[mt]);Dt.__webglTexture&&(r.deleteTexture(Dt.__webglTexture),o.memory.textures--),n.remove(Pt[mt])}n.remove(F)}let K=0;function D(){K=0}function st(){return K}function Ct(F){K=F}function Ut(){let F=K;return F>=i.maxTextures&&se("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+i.maxTextures),K+=1,F}function nt(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function It(F,C){let rt=n.get(F);if(F.isVideoTexture&&Mt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&rt.__version!==F.version){let Pt=F.image;if(Pt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Pt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{I(rt,F,C);return}}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,rt.__webglTexture,r.TEXTURE0+C)}function U(F,C){let rt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){I(rt,F,C);return}else F.isExternalTexture&&(rt.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,rt.__webglTexture,r.TEXTURE0+C)}function G(F,C){let rt=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&rt.__version!==F.version){I(rt,F,C);return}e.bindTexture(r.TEXTURE_3D,rt.__webglTexture,r.TEXTURE0+C)}function W(F,C){let rt=n.get(F);if(F.version>0&&rt.__version!==F.version){L(rt,F,C);return}e.bindTexture(r.TEXTURE_CUBE_MAP,rt.__webglTexture,r.TEXTURE0+C)}let it={[Gn]:r.REPEAT,[Ki]:r.CLAMP_TO_EDGE,[Nu]:r.MIRRORED_REPEAT},bt={[On]:r.NEAREST,[Fg]:r.NEAREST_MIPMAP_NEAREST,[ql]:r.NEAREST_MIPMAP_LINEAR,[we]:r.LINEAR,[hh]:r.LINEAR_MIPMAP_NEAREST,[yr]:r.LINEAR_MIPMAP_LINEAR},gt={[kg]:r.NEVER,[cp]:r.ALWAYS,[zg]:r.LESS,[ap]:r.LEQUAL,[Gg]:r.EQUAL,[lp]:r.GEQUAL,[Vg]:r.GREATER,[Hg]:r.NOTEQUAL};function _t(F,C){if(C.type===Hn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===we||C.magFilter===hh||C.magFilter===ql||C.magFilter===yr||C.minFilter===we||C.minFilter===hh||C.minFilter===ql||C.minFilter===yr)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(F,r.TEXTURE_WRAP_S,it[C.wrapS]),r.texParameteri(F,r.TEXTURE_WRAP_T,it[C.wrapT]),(F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY)&&r.texParameteri(F,r.TEXTURE_WRAP_R,it[C.wrapR]),r.texParameteri(F,r.TEXTURE_MAG_FILTER,bt[C.magFilter]),r.texParameteri(F,r.TEXTURE_MIN_FILTER,bt[C.minFilter]),C.compareFunction&&(r.texParameteri(F,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(F,r.TEXTURE_COMPARE_FUNC,gt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===On||C.minFilter!==ql&&C.minFilter!==yr||C.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(F,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function lt(F,C){let rt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",R),A(C));let Pt=C.source,mt=d.get(Pt);mt===void 0&&(mt={},d.set(Pt,mt));let Rt=nt(C);if(Rt!==F.__cacheKey){mt[Rt]===void 0&&(mt[Rt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),mt[Rt].usedTimes++;let Dt=mt[F.__cacheKey];Dt!==void 0&&(mt[F.__cacheKey].usedTimes--,Dt.usedTimes===0&&H(C)),F.__cacheKey=Rt,F.__webglTexture=mt[Rt].texture}return rt}function V(F,C,rt){return Math.floor(Math.floor(F/rt)/C)}function k(F,C,rt,Pt){let Rt=F.updateRanges;if(Rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,rt,Pt,C.data);else{Rt.sort((Z,xt)=>Z.start-xt.start);let Dt=0;for(let Z=1;Z<Rt.length;Z++){let xt=Rt[Dt],dt=Rt[Z],zt=xt.start+xt.count,Bt=V(dt.start,C.width,4),Gt=V(xt.start,C.width,4);dt.start<=zt+1&&Bt===Gt&&V(dt.start+dt.count-1,C.width,4)===Bt?xt.count=Math.max(xt.count,dt.start+dt.count-xt.start):(++Dt,Rt[Dt]=dt)}Rt.length=Dt+1;let at=e.getParameter(r.UNPACK_ROW_LENGTH),yt=e.getParameter(r.UNPACK_SKIP_PIXELS),kt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let Z=0,xt=Rt.length;Z<xt;Z++){let dt=Rt[Z],zt=Math.floor(dt.start/4),Bt=Math.ceil(dt.count/4),Gt=zt%C.width,Ot=Math.floor(zt/C.width),Vt=Bt,Et=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(r.TEXTURE_2D,0,Gt,Ot,Vt,Et,rt,Pt,C.data)}F.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,at),e.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(r.UNPACK_SKIP_ROWS,kt)}}function I(F,C,rt){let Pt=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Pt=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Pt=r.TEXTURE_3D);let mt=lt(F,C),Rt=C.source;e.bindTexture(Pt,F.__webglTexture,r.TEXTURE0+rt);let Dt=n.get(Rt);if(Rt.version!==Dt.__version||mt===!0){if(e.activeTexture(r.TEXTURE0+rt),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Et=Te.getPrimaries(Te.workingColorSpace),wt=C.colorSpace===hr?null:Te.getPrimaries(C.colorSpace),Ht=C.colorSpace===hr||Et===wt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment);let yt=x(C.image,!1,i.maxTextureSize);yt=vt(C,yt);let kt=s.convert(C.format,C.colorSpace),Z=s.convert(C.type),xt=b(C.internalFormat,kt,Z,C.normalized,C.colorSpace,C.isVideoTexture);_t(Pt,C);let dt,zt=C.mipmaps,Bt=C.isVideoTexture!==!0,Gt=Dt.__version===void 0||mt===!0,Ot=Rt.dataReady,Vt=M(C,yt);if(C.isDepthTexture)xt=y(C.format===Hr,C.type),Gt&&(Bt?e.texStorage2D(r.TEXTURE_2D,1,xt,yt.width,yt.height):e.texImage2D(r.TEXTURE_2D,0,xt,yt.width,yt.height,0,kt,Z,null));else if(C.isDataTexture)if(zt.length>0){Bt&&Gt&&e.texStorage2D(r.TEXTURE_2D,Vt,xt,zt[0].width,zt[0].height);for(let Et=0,wt=zt.length;Et<wt;Et++)dt=zt[Et],Bt?Ot&&e.texSubImage2D(r.TEXTURE_2D,Et,0,0,dt.width,dt.height,kt,Z,dt.data):e.texImage2D(r.TEXTURE_2D,Et,xt,dt.width,dt.height,0,kt,Z,dt.data);C.generateMipmaps=!1}else Bt?(Gt&&e.texStorage2D(r.TEXTURE_2D,Vt,xt,yt.width,yt.height),Ot&&k(C,yt,kt,Z)):e.texImage2D(r.TEXTURE_2D,0,xt,yt.width,yt.height,0,kt,Z,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Bt&&Gt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,xt,zt[0].width,zt[0].height,yt.depth);for(let Et=0,wt=zt.length;Et<wt;Et++)if(dt=zt[Et],C.format!==Wn)if(kt!==null)if(Bt){if(Ot)if(C.layerUpdates.size>0){let Ht=yp(dt.width,dt.height,C.format,C.type);for(let At of C.layerUpdates){let Zt=dt.data.subarray(At*Ht/dt.data.BYTES_PER_ELEMENT,(At+1)*Ht/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Et,0,0,At,dt.width,dt.height,1,kt,Zt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Et,0,0,0,dt.width,dt.height,yt.depth,kt,dt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Et,xt,dt.width,dt.height,yt.depth,0,dt.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?Ot&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Et,0,0,0,dt.width,dt.height,yt.depth,kt,Z,dt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Et,xt,dt.width,dt.height,yt.depth,0,kt,Z,dt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Bt&&Gt&&e.texStorage2D(r.TEXTURE_2D,Vt,xt,zt[0].width,zt[0].height);for(let Et=0,wt=zt.length;Et<wt;Et++)dt=zt[Et],C.format!==Wn?kt!==null?Bt?Ot&&e.compressedTexSubImage2D(r.TEXTURE_2D,Et,0,0,dt.width,dt.height,kt,dt.data):e.compressedTexImage2D(r.TEXTURE_2D,Et,xt,dt.width,dt.height,0,dt.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?Ot&&e.texSubImage2D(r.TEXTURE_2D,Et,0,0,dt.width,dt.height,kt,Z,dt.data):e.texImage2D(r.TEXTURE_2D,Et,xt,dt.width,dt.height,0,kt,Z,dt.data)}else if(C.isDataArrayTexture)if(Bt){if(Gt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,xt,yt.width,yt.height,yt.depth),Ot)if(C.layerUpdates.size>0){let Et=yp(yt.width,yt.height,C.format,C.type);for(let wt of C.layerUpdates){let Ht=yt.data.subarray(wt*Et/yt.data.BYTES_PER_ELEMENT,(wt+1)*Et/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,wt,yt.width,yt.height,1,kt,Z,Ht)}C.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,kt,Z,yt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,xt,yt.width,yt.height,yt.depth,0,kt,Z,yt.data);else if(C.isData3DTexture)Bt?(Gt&&e.texStorage3D(r.TEXTURE_3D,Vt,xt,yt.width,yt.height,yt.depth),Ot&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,kt,Z,yt.data)):e.texImage3D(r.TEXTURE_3D,0,xt,yt.width,yt.height,yt.depth,0,kt,Z,yt.data);else if(C.isFramebufferTexture){if(Gt)if(Bt)e.texStorage2D(r.TEXTURE_2D,Vt,xt,yt.width,yt.height);else{let Et=yt.width,wt=yt.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(r.TEXTURE_2D,Ht,xt,Et,wt,0,kt,Z,null),Et>>=1,wt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in r){let Et=r.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),yt.parentNode!==Et){Et.appendChild(yt),h.add(C),Et.onpaint=wt=>{let Ht=wt.changedElements;for(let At of h)Ht.includes(At.image)&&(At.needsUpdate=!0)},Et.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,yt);else{let Ht=r.RGBA,At=r.RGBA,Zt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,Ht,At,Zt,yt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(zt.length>0){if(Bt&&Gt){let Et=Lt(zt[0]);e.texStorage2D(r.TEXTURE_2D,Vt,xt,Et.width,Et.height)}for(let Et=0,wt=zt.length;Et<wt;Et++)dt=zt[Et],Bt?Ot&&e.texSubImage2D(r.TEXTURE_2D,Et,0,0,kt,Z,dt):e.texImage2D(r.TEXTURE_2D,Et,xt,kt,Z,dt);C.generateMipmaps=!1}else if(Bt){if(Gt){let Et=Lt(yt);e.texStorage2D(r.TEXTURE_2D,Vt,xt,Et.width,Et.height)}Ot&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,kt,Z,yt)}else e.texImage2D(r.TEXTURE_2D,0,xt,kt,Z,yt);v(C)&&C.mipmapsAutoUpdate===!0&&S(Pt),Dt.__version=Rt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function L(F,C,rt){if(C.image.length!==6)return;let Pt=lt(F,C),mt=C.source;e.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+rt);let Rt=n.get(mt);if(mt.version!==Rt.__version||Pt===!0){e.activeTexture(r.TEXTURE0+rt);let Dt=Te.getPrimaries(Te.workingColorSpace),at=C.colorSpace===hr?null:Te.getPrimaries(C.colorSpace),yt=C.colorSpace===hr||Dt===at?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let kt=C.isCompressedTexture||C.image[0].isCompressedTexture,Z=C.image[0]&&C.image[0].isDataTexture,xt=[];for(let At=0;At<6;At++)!kt&&!Z?xt[At]=x(C.image[At],!0,i.maxCubemapSize):xt[At]=Z?C.image[At].image:C.image[At],xt[At]=vt(C,xt[At]);let dt=xt[0],zt=s.convert(C.format,C.colorSpace),Bt=s.convert(C.type),Gt=b(C.internalFormat,zt,Bt,C.normalized,C.colorSpace),Ot=C.isVideoTexture!==!0,Vt=Rt.__version===void 0||Pt===!0,Et=mt.dataReady,wt=M(C,dt);_t(r.TEXTURE_CUBE_MAP,C);let Ht;if(C.isDepthTexture){if(Gt=y(C.format===Hr,C.type),Vt)if(Ot)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,Gt,dt.width,dt.height);else for(let At=0;At<6;At++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Gt,dt.width,dt.height,0,zt,Bt,null)}else if(kt){Ot&&Vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Gt,dt.width,dt.height);for(let At=0;At<6;At++){Ht=xt[At].mipmaps;for(let Zt=0;Zt<Ht.length;Zt++){let pe=Ht[Zt];C.format!==Wn?zt!==null?Ot?Et&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,0,0,pe.width,pe.height,zt,pe.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,Gt,pe.width,pe.height,0,pe.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?Et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,0,0,pe.width,pe.height,zt,Bt,pe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt,Gt,pe.width,pe.height,0,zt,Bt,pe.data)}}}else{if(Ht=C.mipmaps,Ot&&Vt){Ht.length>0&&wt++;let At=Lt(xt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,wt,Gt,At.width,At.height)}for(let At=0;At<6;At++)if(Z){Ot?Et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,xt[At].width,xt[At].height,zt,Bt,xt[At].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Gt,xt[At].width,xt[At].height,0,zt,Bt,xt[At].data);for(let Zt=0;Zt<Ht.length;Zt++){let he=Ht[Zt].image[At].image;Ot?Et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,0,0,he.width,he.height,zt,Bt,he.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,Gt,he.width,he.height,0,zt,Bt,he.data)}}else{Ot?Et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,zt,Bt,xt[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Gt,zt,Bt,xt[At]);for(let Zt=0;Zt<Ht.length;Zt++){let pe=Ht[Zt];Ot?Et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,0,0,zt,Bt,pe.image[At]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+At,Zt+1,Gt,zt,Bt,pe.image[At])}}}v(C)&&C.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),Rt.__version=mt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function B(F,C,rt,Pt,mt,Rt){let Dt=s.convert(rt.format,rt.colorSpace),at=s.convert(rt.type),yt=b(rt.internalFormat,Dt,at,rt.normalized,rt.colorSpace),kt=n.get(C),Z=n.get(rt);if(Z.__renderTarget=C,!kt.__hasExternalTextures){let xt=Math.max(1,C.width>>Rt),dt=Math.max(1,C.height>>Rt);mt===r.TEXTURE_3D||mt===r.TEXTURE_2D_ARRAY?e.texImage3D(mt,Rt,yt,xt,dt,C.depth,0,Dt,at,null):e.texImage2D(mt,Rt,yt,xt,dt,0,Dt,at,null)}e.bindFramebuffer(r.FRAMEBUFFER,F),Q(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Pt,mt,Z.__webglTexture,0,ut(C)):(mt===r.TEXTURE_2D||mt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Pt,mt,Z.__webglTexture,Rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function $(F,C,rt){if(r.bindRenderbuffer(r.RENDERBUFFER,F),C.depthBuffer){let Pt=C.depthTexture,mt=Pt&&Pt.isDepthTexture?Pt.type:null,Rt=y(C.stencilBuffer,mt),Dt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Q(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut(C),Rt,C.width,C.height):rt?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut(C),Rt,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,Rt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Dt,r.RENDERBUFFER,F)}else{let Pt=C.textures;for(let mt=0;mt<Pt.length;mt++){let Rt=Pt[mt],Dt=s.convert(Rt.format,Rt.colorSpace),at=s.convert(Rt.type),yt=b(Rt.internalFormat,Dt,at,Rt.normalized,Rt.colorSpace);Q(C)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut(C),yt,C.width,C.height):rt?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut(C),yt,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,yt,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Y(F,C,rt){let Pt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(C.depthTexture);mt.__renderTarget=C;let Rt=Pt?C.depthTexture.image[0]:C.depthTexture.image;(!mt.__webglTexture||Rt.width!==C.width||Rt.height!==C.height)&&(Rt.width=C.width,Rt.height=C.height,C.depthTexture.needsUpdate=!0),Pt?W(C.depthTexture,0):It(C.depthTexture,0);let Dt=mt.__webglTexture,at=ut(C),yt=Pt?r.TEXTURE_CUBE_MAP_POSITIVE_X+rt:r.TEXTURE_2D,kt=C.depthTexture.format===Hr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(C.depthTexture.format===Gr)Q(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,kt,yt,Dt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,kt,yt,Dt,0);else if(C.depthTexture.format===Hr)Q(C)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,kt,yt,Dt,0,at):r.framebufferTexture2D(r.FRAMEBUFFER,kt,yt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(F){let C=n.get(F),rt=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let Pt=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Pt){let mt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Pt.removeEventListener("dispose",mt)};Pt.addEventListener("dispose",mt),C.__depthDisposeCallback=mt}C.__boundDepthTexture=Pt}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(rt)for(let Pt=0;Pt<6;Pt++)Y(C.__webglFramebuffer[Pt],F,Pt);else F.texture.mipmaps.length>0?Y(C.__webglFramebuffer[0],F,0):Y(C.__webglFramebuffer,F,0);else if(rt){C.__webglDepthbuffer=[];for(let Pt=0;Pt<6;Pt++)if(e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[Pt]),C.__webglDepthbuffer[Pt]===void 0)C.__webglDepthbuffer[Pt]=r.createRenderbuffer(),$(C.__webglDepthbuffer[Pt],F,!1);else{let mt=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=C.__webglDepthbuffer[Pt];r.bindRenderbuffer(r.RENDERBUFFER,Rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,Rt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),$(C.__webglDepthbuffer,F,!1);else{let mt=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Rt=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,Rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function St(F,C,rt){let Pt=n.get(F);C!==void 0&&B(Pt.__webglFramebuffer,F,F.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),rt!==void 0&&ht(F)}function Tt(F){let C=F.texture,rt=n.get(F),Pt=n.get(C);F.addEventListener("dispose",P),A(F);let mt=F.textures,Rt=F.isWebGLCubeRenderTarget===!0,Dt=mt.length>1;if(Dt||(Pt.__webglTexture===void 0&&(Pt.__webglTexture=r.createTexture()),Pt.__version=C.version,o.memory.textures++),Rt){rt.__webglFramebuffer=[];for(let at=0;at<6;at++)if(C.mipmaps.length>0){rt.__webglFramebuffer[at]=[];for(let yt=0;yt<C.mipmaps.length;yt++)rt.__webglFramebuffer[at][yt]=r.createFramebuffer()}else rt.__webglFramebuffer[at]=r.createFramebuffer()}else{if(C.mipmaps.length>0){rt.__webglFramebuffer=[];for(let at=0;at<C.mipmaps.length;at++)rt.__webglFramebuffer[at]=r.createFramebuffer()}else rt.__webglFramebuffer=r.createFramebuffer();if(Dt)for(let at=0,yt=mt.length;at<yt;at++){let kt=n.get(mt[at]);kt.__webglTexture===void 0&&(kt.__webglTexture=r.createTexture(),o.memory.textures++)}if(F.samples>0&&Q(F)===!1){rt.__webglMultisampledFramebuffer=r.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let at=0;at<mt.length;at++){let yt=mt[at];rt.__webglColorRenderbuffer[at]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,rt.__webglColorRenderbuffer[at]);let kt=s.convert(yt.format,yt.colorSpace),Z=s.convert(yt.type),xt=b(yt.internalFormat,kt,Z,yt.normalized,yt.colorSpace,F.isXRRenderTarget===!0),dt=ut(F);r.renderbufferStorageMultisample(r.RENDERBUFFER,dt,xt,F.width,F.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,rt.__webglColorRenderbuffer[at])}r.bindRenderbuffer(r.RENDERBUFFER,null),F.depthBuffer&&(rt.__webglDepthRenderbuffer=r.createRenderbuffer(),$(rt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Rt){e.bindTexture(r.TEXTURE_CUBE_MAP,Pt.__webglTexture),_t(r.TEXTURE_CUBE_MAP,C);for(let at=0;at<6;at++)if(C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)B(rt.__webglFramebuffer[at][yt],F,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt);else B(rt.__webglFramebuffer[at],F,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);v(C)?S(r.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let at=0,yt=mt.length;at<yt;at++){let kt=mt[at],Z=n.get(kt),xt=r.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(xt,Z.__webglTexture),_t(xt,kt),B(rt.__webglFramebuffer,F,kt,r.COLOR_ATTACHMENT0+at,xt,0),v(kt)&&S(xt)}e.unbindTexture()}else{let at=r.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(at,Pt.__webglTexture),_t(at,C),C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)B(rt.__webglFramebuffer[yt],F,C,r.COLOR_ATTACHMENT0,at,yt);else B(rt.__webglFramebuffer,F,C,r.COLOR_ATTACHMENT0,at,0);v(C)?S(at):C.mipmaps.length>0&&r.texParameteri(at,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ht(F)}function E(F){let C=F.textures;for(let rt=0,Pt=C.length;rt<Pt;rt++){let mt=C[rt];if(v(mt)&&mt.mipmapsAutoUpdate===!0){let Rt=T(F),Dt=n.get(mt).__webglTexture;e.bindTexture(Rt,Dt),S(Rt),e.unbindTexture()}}}let tt=[];function et(F){if(F.samples>0){if(Q(F)===!1){let C=F.textures,rt=F.width,Pt=F.height,mt=r.COLOR_BUFFER_BIT,Rt=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Dt=n.get(F),at=C.length>1;if(at)for(let kt=0;kt<C.length;kt++)e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let kt=0;kt<C.length;kt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(mt|=r.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(mt|=r.STENCIL_BUFFER_BIT)),at){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[kt]);let Z=n.get(C[kt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Z,0)}r.blitFramebuffer(0,0,rt,Pt,0,0,rt,Pt,mt,r.NEAREST),l===!0&&(tt.length=0,tt.push(r.COLOR_ATTACHMENT0+kt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&tt.push(Rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),at)for(let kt=0;kt<C.length;kt++){e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.RENDERBUFFER,Dt.__webglColorRenderbuffer[kt]);let Z=n.get(C[kt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Dt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+kt,r.TEXTURE_2D,Z,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let C=F.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function ut(F){return Math.min(i.maxSamples,F.samples)}function Q(F){let C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Mt(F){let C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function vt(F,C){let rt=F.colorSpace,Pt=F.format,mt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||rt!==Ys&&rt!==hr&&(Te.getTransfer(rt)===Ne?(Pt!==Wn||mt!==Mi)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",rt)),C}function Lt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=D,this.getTextureUnits=st,this.setTextureUnits=Ct,this.setTexture2D=It,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=W,this.rebindTextures=St,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=B,this.useMultisampledRTT=Q,this.dispose=X}function gb(r,t){function e(n,i=hr){let s,o=Te.getTransfer(i);if(n===Mi)return r.UNSIGNED_BYTE;if(n===dh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ip)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===rp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ep)return r.BYTE;if(n===np)return r.SHORT;if(n===va)return r.UNSIGNED_SHORT;if(n===fh)return r.INT;if(n===zi)return r.UNSIGNED_INT;if(n===Hn)return r.FLOAT;if(n===dn)return r.HALF_FLOAT;if(n===sp)return r.ALPHA;if(n===op)return r.RGB;if(n===Wn)return r.RGBA;if(n===Gr)return r.DEPTH_COMPONENT;if(n===Hr)return r.DEPTH_STENCIL;if(n===mh)return r.RED;if(n===gh)return r.RED_INTEGER;if(n===xs)return r.RG;if(n===_h)return r.RG_INTEGER;if(n===xh)return r.RGBA_INTEGER;if(n===Yl||n===Zl||n===$l||n===Jl)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Yl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Yl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yh||n===vh||n===Sh||n===Mh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===Th||n===wh||n===Ah||n===Eh||n===Kl||n===Ch)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bh||n===Th)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===wh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ah)return s.COMPRESSED_R11_EAC;if(n===Eh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Kl)return s.COMPRESSED_RG11_EAC;if(n===Ch)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Fh||n===Uh||n===Oh||n===Bh||n===kh||n===zh||n===Gh||n===Vh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ph)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ih)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vh)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===Wh||n===Xh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Hh)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===Yh||n===Ql||n===Zh)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===qh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Yh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var _b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Al(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:_b,fragmentShader:xb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new We(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rp=class extends mr{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,m=typeof XRWebGLBinding<"u",g=new Cp,_={},x=e.getContextAttributes(),v=null,S=null,T=[],b=[],y=new Ft,M=null,A=null,w=new Un;w.viewport=new ze;let R=new Un;R.viewport=new ze;let P=[w,R],z=new ch,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let It=T[nt];return It===void 0&&(It=new la,T[nt]=It),It.getTargetRaySpace()},this.getControllerGrip=function(nt){let It=T[nt];return It===void 0&&(It=new la,T[nt]=It),It.getGripSpace()},this.getHand=function(nt){let It=T[nt];return It===void 0&&(It=new la,T[nt]=It),It.getHandSpace()};function J(nt){let It=b.indexOf(nt.inputSource);if(It===-1)return;let U=T[It];U!==void 0&&(U.update(nt.inputSource,nt.frame,c||o),U.dispatchEvent({type:nt.type,data:nt.inputSource}))}function H(){i.removeEventListener("select",J),i.removeEventListener("selectstart",J),i.removeEventListener("selectend",J),i.removeEventListener("squeeze",J),i.removeEventListener("squeezestart",J),i.removeEventListener("squeezeend",J),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",ot);for(let nt=0;nt<T.length;nt++){let It=b[nt];It!==null&&(b[nt]=null,T[nt].disconnect(It))}O=null,X=null,g.reset();for(let nt in _)delete _[nt];if(t.setRenderTarget(v),d=null,f=null,h=null,i=null,S=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),A!==null){let nt=A.camera;nt.fov=A.fov,nt.zoom=A.zoom,nt.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){s=nt,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(i,e)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(nt){if(i=nt,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",J),i.addEventListener("selectstart",J),i.addEventListener("selectend",J),i.addEventListener("squeeze",J),i.addEventListener("squeezestart",J),i.addEventListener("squeezeend",J),i.addEventListener("end",H),i.addEventListener("inputsourceschange",ot),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let U=null,G=null,W=null;x.depth&&(W=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,U=x.stencil?Hr:Gr,G=x.stencil?lo:zi);let it={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(it),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new An(f.textureWidth,f.textureHeight,{format:Wn,type:Mi,depthTexture:new ur(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,U),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let U={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,U),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new An(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ot(nt){for(let It=0;It<nt.removed.length;It++){let U=nt.removed[It],G=b.indexOf(U);G>=0&&(b[G]=null,T[G].disconnect(U))}for(let It=0;It<nt.added.length;It++){let U=nt.added[It],G=b.indexOf(U);if(G===-1){for(let it=0;it<T.length;it++)if(it>=b.length){b.push(U),G=it;break}else if(b[it]===null){b[it]=U,G=it;break}if(G===-1)break}let W=T[G];W&&W.connect(U)}}function K(nt,It){It===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(It.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(i===null)return;let It=nt.near,U=nt.far;g.texture!==null&&(g.depthNear>0&&(It=g.depthNear),g.depthFar>0&&(U=g.depthFar)),z.near=R.near=w.near=It,z.far=R.far=w.far=U,(O!==z.near||X!==z.far)&&(i.updateRenderState({depthNear:z.near,depthFar:z.far}),O=z.near,X=z.far),z.layers.mask=nt.layers.mask|6,w.layers.mask=z.layers.mask&-5,R.layers.mask=z.layers.mask&-3;let G=nt.parent,W=z.cameras;K(z,G);for(let it=0;it<W.length;it++)K(W[it],G);z.projectionMatrix.copy(w.projectionMatrix),z.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&nt.isPerspectiveCamera&&(A={camera:nt,fov:nt.fov,zoom:nt.zoom}),D(nt,z,G)};function D(nt,It,U){U===null?nt.matrix.copy(It.matrixWorld):(nt.matrix.copy(U.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(It.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(It.projectionMatrix),nt.projectionMatrixInverse.copy(It.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=oa*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(nt){l=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(nt){return _[nt]};let st=null;function Ct(nt,It){if(u=It.getViewerPose(c||o),p=It,u!==null){let U=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let G=!1;U.length!==z.cameras.length&&(z.cameras.length=0,G=!0);for(let gt=0;gt<U.length;gt++){let _t=U[gt],lt=null;if(d!==null)lt=d.getViewport(_t);else{let k=h.getViewSubImage(f,_t);lt=k.viewport,gt===0&&(t.setRenderTargetTextures(S,k.colorTexture,k.depthStencilTexture),t.setRenderTarget(S))}let V=P[gt];V===void 0&&(V=new Un,V.layers.enable(gt),V.viewport=new ze,P[gt]=V),V.matrix.fromArray(_t.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(_t.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(lt.x,lt.y,lt.width,lt.height),gt===0&&(z.matrix.copy(V.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),G===!0&&z.cameras.push(V)}let W=i.enabledFeatures;if(W&&W.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let gt=h.getDepthInformation(U[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,i.renderState)}if(W&&W.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let gt=0;gt<U.length;gt++){let _t=U[gt].camera;if(_t){let lt=_[_t];lt||(lt=new Al,_[_t]=lt);let V=h.getCameraImage(_t);lt.sourceTexture=V}}}}for(let U=0;U<T.length;U++){let G=b[U],W=T[U];G!==null&&W!==void 0&&W.update(G,It,c||o)}st&&st(nt,It),It.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:It}),p=null}let Ut=new A1;Ut.setAnimationLoop(Ct),this.setAnimationLoop=function(nt){st=nt},this.dispose=function(){}}},yb=new ue,U1=new fe;U1.set(-1,0,0,0,1,0,0,0,1);function vb(r,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,gp(r)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function i(g,_,x,v,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(g,_):_.isMeshLambertMaterial?(s(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(g,_),h(g,_)):_.isMeshPhongMaterial?(s(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(g,_),f(g,_),_.isMeshPhysicalMaterial&&d(g,_,S)):_.isMeshMatcapMaterial?(s(g,_),p(g,_)):_.isMeshDepthMaterial?s(g,_):_.isMeshDistanceMaterial?(s(g,_),m(g,_)):_.isMeshNormalMaterial?s(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?l(g,_,x,v):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Vn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Vn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let x=t.get(_),v=x.envMap,S=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(U1),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,x,v){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*x,g.scale.value=v*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function h(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function d(g,_,x){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Vn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,_){_.matcap&&(g.matcap.value=_.matcap)}function m(g,_){let x=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sb(r,t,e,n){let i={},s={};function o(x,v){let S=v.program;n.uniformBlockBinding(x,S,i[x.id])}function a(x,v){let S=i[x.id];S===void 0&&(p(x),S=l(x),i[x.id]=S,x.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(x,T);let b=t.render.frame;s[x.id]!==b&&(c(x),s[x.id]=b)}function l(x){let v=r.createBuffer(),S=x.__size,T=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,S,T),r.bindBuffer(r.UNIFORM_BUFFER,null),v}function c(x){let v=i[x.id],S=x.uniforms,T=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let b=0,y=S.length;b<y;b++){let M=S[b];if(Array.isArray(M))for(let A=0,w=M.length;A<w;A++)u(M[A],b,A,T);else u(M,b,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(x,v,S,T){if(f(x,v,S,T)===!0){let b=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let A=0;A<y.length;A++){let w=y[A],R=m(w,!0);h(w,x.__data,M),M+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,x.__data)}}function h(x,v,S){typeof x=="number"||typeof x=="boolean"?v[S]=x:x.isMatrix3?(v[S]=x.elements[0],v[S+1]=x.elements[1],v[S+2]=x.elements[2],v[S+3]=0,v[S+4]=x.elements[3],v[S+5]=x.elements[4],v[S+6]=x.elements[5],v[S+7]=0,v[S+8]=x.elements[6],v[S+9]=x.elements[7],v[S+10]=x.elements[8],v[S+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-S),S):x.toArray(v,S)}function f(x,v,S,T){let b=x.value,y=v+"_"+S;if(Array.isArray(b)){T[y]===void 0&&(T[y]=[]);let M=T[y],A=!1;for(let w=0;w<b.length;w++)d(b[w],M,w)===!0&&(A=!0);return A}return d(b,T,y)}function d(x,v,S){if(v[S]===void 0)return typeof x=="number"||typeof x=="boolean"?v[S]=x:ArrayBuffer.isView(x)?v[S]=x.slice():v[S]=x.clone(),!0;{let T=v[S];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return v[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let v=x.uniforms,S=0,T=16;for(let y=0,M=v.length;y<M;y++){let A=Array.isArray(v[y])?v[y]:[v[y]];for(let w=0,R=A.length;w<R;w++){let P=A[w],z=Array.isArray(P.value)?P.value:[P.value],O=Array.isArray(v[y])||Array.isArray(P.value),X=S;for(let H=0,ot=z.length;H<ot;H++){let K=z[H],D=m(K,O),st=S%T,Ct=st%D.boundary,Ut=st+Ct;S+=Ct,Ut!==0&&T-Ut<D.storage&&(S+=T-Ut),H===0&&(X=S),S+=D.storage}let J=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new J((S-X)/Float32Array.BYTES_PER_ELEMENT),P.__offset=X}}let b=S%T;return b>0&&(S+=T-b),x.__size=S,x.__cache={},this}function m(x,v){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):se("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(x){let v=x.target;v.removeEventListener("dispose",g),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function _(){for(let x in i)r.deleteBuffer(i[x]);i={},s={}}return{bind:o,update:a,dispose:_}}var Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vr=null;function bb(){return vr===null&&(vr=new Vr(Mb,16,16,xs,dn),vr.name="DFG_LUT",vr.minFilter=we,vr.magFilter=we,vr.wrapS=Ki,vr.wrapT=Ki,vr.generateMipmaps=!1,vr.needsUpdate=!0),vr}var Qh=class{constructor(t={}){let{canvas:e=Xg(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let m=d,g=new Set([xh,_h,gh]),_=new Set([Mi,zi,va,lo,dh,ph]),x=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,b=null,y=[],M=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,P=null,z=null,O=null,X=null;this._outputColorSpace=ve;let J=0,H=0,ot=null,K=-1,D=null,st=new ze,Ct=new ze,Ut=null,nt=new Wt(0),It=0,U=e.width,G=e.height,W=1,it=null,bt=null,gt=new ze(0,0,U,G),_t=new ze(0,0,U,G),lt=!1,V=new fs,k=new ku,I=!1,L=!1,B=new ue,$=new q,Y=new ze,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Tt(){return ot===null?W:1}let E=n;function tt(N,j){return e.getContext(N,j)}let et,ut,Q,Mt,vt,Lt,F,C,rt,Pt,mt,Rt,Dt,at,yt,kt,Z,xt,dt,zt,Bt,Gt,Ot;try{let N={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",At,!1),E===null){let j="webgl2";if(E=tt(j,N),E===null)throw tt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(N){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ce("WebGLRenderer: "+N.message),N}function Vt(){et=new NS(E),et.init(),Bt=new gb(E,et),ut=new bS(E,et,t,Bt),Q=new pb(E,et),ut.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),z=E.createFramebuffer(),O=E.createFramebuffer(),X=E.createFramebuffer(),Mt=new OS(E),vt=new tb,Lt=new mb(E,et,Q,vt,ut,Bt,Mt),F=new DS(w),C=new ky(E),Gt=new SS(E,C),rt=new FS(E,C,Mt,Gt),Pt=new kS(E,rt,C,Gt,Mt),xt=new BS(E,ut,Lt),yt=new TS(vt),mt=new jM(w,F,et,ut,Gt,yt),Rt=new vb(w,vt),Dt=new nb,at=new lb(et),Z=new vS(w,F,Q,Pt,p,l),kt=new db(w,Pt,ut),Ot=new Sb(E,Mt,ut,Q),dt=new MS(E,et,Mt),zt=new US(E,et,Mt),Mt.programs=mt.programs,w.capabilities=ut,w.extensions=et,w.properties=vt,w.renderLists=Dt,w.shadowMap=kt,w.state=Q,w.info=Mt}m!==Mi&&(A=new GS(m,e.width,e.height,a,i,s));let Et=new Rp(w,E);this.xr=Et,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let N=et.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=et.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(N){N!==void 0&&(W=N,this.setSize(U,G,!1))},this.getSize=function(N){return N.set(U,G)},this.setSize=function(N,j,pt=!0){if(Et.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}U=N,G=j,e.width=Math.floor(N*W),e.height=Math.floor(j*W),pt===!0&&(e.style.width=N+"px",e.style.height=j+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(U*W,G*W).floor()},this.setDrawingBufferSize=function(N,j,pt){U=N,G=j,W=pt,e.width=Math.floor(N*pt),e.height=Math.floor(j*pt),this.setViewport(0,0,N,j)},this.setEffects=function(N){if(m===Mi){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let j=0;j<N.length;j++)if(N[j].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(st)},this.getViewport=function(N){return N.copy(gt)},this.setViewport=function(N,j,pt,ct){N.isVector4?gt.set(N.x,N.y,N.z,N.w):gt.set(N,j,pt,ct),Q.viewport(st.copy(gt).multiplyScalar(Tt()).round())},this.getScissor=function(N){return N.copy(_t)},this.setScissor=function(N,j,pt,ct){N.isVector4?_t.set(N.x,N.y,N.z,N.w):_t.set(N,j,pt,ct),Q.scissor(Ct.copy(_t).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(N){Q.setScissorTest(lt=N)},this.setOpaqueSort=function(N){it=N},this.setTransparentSort=function(N){bt=N},this.getClearColor=function(N){return N.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,pt=!0){let ct=0;if(N){let ft=!1;if(ot!==null){let Yt=ot.texture.format;ft=g.has(Yt)}if(ft){let Yt=ot.texture.type,te=_.has(Yt),qt=Z.getClearColor(),Jt=Z.getClearAlpha(),re=qt.r,de=qt.g,Me=qt.b;te?(x[0]=re,x[1]=de,x[2]=Me,x[3]=Jt,E.clearBufferuiv(E.COLOR,0,x)):(v[0]=re,v[1]=de,v[2]=Me,v[3]=Jt,E.clearBufferiv(E.COLOR,0,v))}else ct|=E.COLOR_BUFFER_BIT}j&&(ct|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ct|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&E.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Z.dispose(),Dt.dispose(),at.dispose(),Lt.dispose(),vt.dispose(),F.dispose(),Pt.dispose(),rt.dispose(),Gt.dispose(),Ot.dispose(),mt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ee),Et.removeEventListener("sessionend",Ie),sn.stop()};function wt(N){N.preventDefault(),hp("WebGLRenderer: Context Lost."),R=!0}function Ht(){hp("WebGLRenderer: Context Restored."),R=!1;let N=Mt.autoReset,j=kt.enabled,pt=kt.autoUpdate,ct=kt.needsUpdate,ft=kt.type;Vt(),Mt.autoReset=N,kt.enabled=j,kt.autoUpdate=pt,kt.needsUpdate=ct,kt.type=ft}function At(N){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Zt(N){let j=N.target;j.removeEventListener("dispose",Zt),pe(j)}function pe(N){he(N),vt.remove(N)}function he(N){let j=vt.get(N).programs;j!==void 0&&(j.forEach(function(pt){mt.releaseProgram(pt)}),N.isShaderMaterial&&mt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,pt,ct,ft,Yt){j===null&&(j=ht);let te=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,qt=qi(N,j,pt,ct,ft);Q.setMaterial(ct,te);let Jt=pt.index,re=1;if(ct.wireframe===!0){if(Jt=rt.getWireframeAttribute(pt),Jt===void 0)return;re=2}let de=pt.drawRange,Me=pt.attributes.position,ee=de.start*re,be=(de.start+de.count)*re;Yt!==null&&(ee=Math.max(ee,Yt.start*re),be=Math.min(be,(Yt.start+Yt.count)*re)),Jt!==null?(ee=Math.max(ee,0),be=Math.min(be,Jt.count)):Me!=null&&(ee=Math.max(ee,0),be=Math.min(be,Me.count));let gn=be-ee;if(gn<0||gn===1/0)return;Gt.setup(ft,ct,qt,pt,Jt);let qe,He=dt;if(Jt!==null&&(qe=C.get(Jt),He=zt,He.setIndex(qe)),ft.isMesh)ct.wireframe===!0?(Q.setLineWidth(ct.wireframeLinewidth*Tt()),He.setMode(E.LINES)):He.setMode(E.TRIANGLES);else if(ft.isLine){let $n=ct.linewidth;$n===void 0&&($n=1),Q.setLineWidth($n*Tt()),ft.isLineSegments?He.setMode(E.LINES):ft.isLineLoop?He.setMode(E.LINE_LOOP):He.setMode(E.LINE_STRIP)}else ft.isPoints?He.setMode(E.POINTS):ft.isSprite&&He.setMode(E.TRIANGLES);if(ft.isBatchedMesh)if(et.get("WEBGL_multi_draw"))He.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let $n=ft._multiDrawStarts,ne=ft._multiDrawCounts,ci=ft._multiDrawCount,Le=Jt?C.get(Jt).bytesPerElement:1,Ps=vt.get(ct).currentProgram.getUniforms();for(let Jn=0;Jn<ci;Jn++)Ps.setValue(E,"_gl_DrawID",Jn),He.render($n[Jn]/Le,ne[Jn])}else if(ft.isInstancedMesh)He.renderInstances(ee,gn,ft.count);else if(pt.isInstancedBufferGeometry){let $n=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,ne=Math.min(pt.instanceCount,$n);He.renderInstances(ee,gn,ne)}else He.render(ee,gn)};function Ve(N,j,pt,ct){P!==null&&N.isNodeMaterial&&P.setObject(ct,N),I===!0&&yt.setState(N,pt,!1),N.transparent===!0&&N.side===Sn&&N.forceSinglePass===!1?(N.side=Vn,N.needsUpdate=!0,Ri(N,j,ct),N.side=_s,N.needsUpdate=!0,Ri(N,j,ct),N.side=Sn):Ri(N,j,ct)}this.compile=function(N,j,pt=null){pt===null&&(pt=N),P!==null&&P.renderStart(N,j,pt),b=at.get(pt),b.init(j),M.push(b),pt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(j.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),N!==pt&&N.traverseVisible(function(ft){ft.isLight&&ft.layers.test(j.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),L=this.localClippingEnabled,I=yt.init(this.clippingPlanes,L),I===!0&&yt.setGlobalState(this.clippingPlanes,j),P!==null&&kt.render(b.state.shadowsArray,pt,j);let ct=new Set;return N.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Yt=ft.material;if(Yt)if(Array.isArray(Yt))for(let te=0;te<Yt.length;te++){let qt=Yt[te];Ve(qt,pt,j,ft),ct.add(qt)}else Ve(Yt,pt,j,ft),ct.add(Yt)}),b=M.pop(),P!==null&&P.renderEnd(),ct},this.compileAsync=function(N,j,pt=null){let ct=this.compile(N,j,pt);return new Promise(ft=>{function Yt(){if(ct.forEach(function(te){let Jt=vt.get(te).currentProgram;(Jt===void 0||Jt.isReady())&&ct.delete(te)}),ct.size===0){ft(N);return}setTimeout(Yt,10)}et.get("KHR_parallel_shader_compile")!==null?Yt():setTimeout(Yt,10)})};let Ke=null;function Ue(N){Ke&&Ke(N)}function Ee(){sn.stop()}function Ie(){sn.start()}let sn=new A1;sn.setAnimationLoop(Ue),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(N){Ke=N,Et.setAnimationLoop(N),N===null?sn.stop():sn.start()},Et.addEventListener("sessionstart",Ee),Et.addEventListener("sessionend",Ie),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(N,j);let pt=Et.enabled===!0&&Et.isPresenting===!0,ct=A!==null&&(ot===null||pt)&&A.begin(w,ot);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(j),j=Et.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,j,ot),b=at.get(N,M.length),b.init(j),b.state.textureUnits=Lt.getTextureUnits(),M.push(b),B.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?k.setFromArrayCamera(j):V.setFromProjectionMatrix(B,Qi,j.reversedDepth),L=this.localClippingEnabled,I=yt.init(this.clippingPlanes,L),T=Dt.get(N,y.length),T.init(),y.push(T),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let te=w.xr.getDepthSensingMesh();te!==null&&Oe(te,j,-1/0,w.sortObjects)}Oe(N,j,0,w.sortObjects),T.finish(),P!==null&&P.updateLights(b.state.lightsArray),w.sortObjects===!0&&T.sort(it,bt),St=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,St&&Z.addToRenderList(T,N),this.info.autoReset===!0&&this.info.reset(),I===!0&&yt.beginShadows();let ft=b.state.shadowsArray;if(kt.render(ft,N,j),I===!0&&yt.endShadows(),(ct&&A.hasRenderPass())===!1){let te=T.opaque,qt=T.transmissive;if(b.setupLights(),j.isArrayCamera){let Jt=j.cameras;if(qt.length>0)for(let re=0,de=Jt.length;re<de;re++){let Me=Jt[re];Zn(te,qt,N,Me)}St&&Z.render(N);for(let re=0,de=Jt.length;re<de;re++){let Me=Jt[re];Mn(T,N,Me,Me.viewport)}}else qt.length>0&&Zn(te,qt,N,j),St&&Z.render(N),Mn(T,N,j)}ot!==null&&H===0&&(Lt.updateMultisampleRenderTarget(ot),Lt.updateRenderTargetMipmap(ot)),ct&&A.end(w),N.isScene===!0&&N.onAfterRender(w,N,j),Gt.resetDefaultState(),K=-1,D=null,M.pop(),M.length>0?(b=M[M.length-1],Lt.setTextureUnits(b.state.textureUnits),I===!0&&yt.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,P!==null&&P.renderEnd()};function Oe(N,j,pt,ct){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)pt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)b.pushLight(N),N.castShadow&&b.pushShadow(N);else if(N.isSprite){let te=j.isArrayCamera?k:V;if(!N.frustumCulled||N.intersectsFrustum(te)){ct&&Y.setFromMatrixPosition(N.matrixWorld).applyMatrix4(B);let qt=Pt.update(N),Jt=N.material;Jt.visible&&T.push(N,qt,Jt,pt,Y.z,null,j)}}else if(N.isMesh||N.isLine||N.isPoints){let te=j.isArrayCamera?k:V;if(!N.frustumCulled||N.intersectsFrustum(te)){let qt=Pt.update(N),Jt=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Y.copy(N.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),Y.copy(qt.boundingSphere.center)),Y.applyMatrix4(N.matrixWorld).applyMatrix4(B)),Array.isArray(Jt)){let re=qt.groups;for(let de=0,Me=re.length;de<Me;de++){let ee=re[de],be=Jt[ee.materialIndex];be&&be.visible&&T.push(N,qt,be,pt,Y.z,ee,j)}}else Jt.visible&&T.push(N,qt,Jt,pt,Y.z,null,j)}}}let Yt=N.children;for(let te=0,qt=Yt.length;te<qt;te++)Oe(Yt[te],j,pt,ct)}function Mn(N,j,pt,ct){let{opaque:ft,transmissive:Yt,transparent:te}=N;b.setupLightsView(pt),I===!0&&yt.setGlobalState(w.clippingPlanes,pt),ct&&Q.viewport(st.copy(ct)),ft.length>0&&$e(ft,j,pt),Yt.length>0&&$e(Yt,j,pt),te.length>0&&$e(te,j,pt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Zn(N,j,pt,ct){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ct.id]===void 0){let ee=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ct.id]=new An(1,1,{generateMipmaps:!0,type:ee?dn:Mi,minFilter:yr,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let Yt=b.state.transmissionRenderTarget[ct.id],te=ct.viewport||st;Yt.setSize(te.z*w.transmissionResolutionScale,te.w*w.transmissionResolutionScale);let qt=w.getRenderTarget(),Jt=w.getActiveCubeFace(),re=w.getActiveMipmapLevel();w.setRenderTarget(Yt),w.getClearColor(nt),It=w.getClearAlpha(),It<1&&w.setClearColor(16777215,.5),w.clear(),St&&Z.render(pt);let de=w.toneMapping;w.toneMapping=ji;let Me=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),b.setupLightsView(ct),I===!0&&yt.setGlobalState(w.clippingPlanes,ct),$e(N,pt,ct),Lt.updateMultisampleRenderTarget(Yt),Lt.updateRenderTargetMipmap(Yt),et.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let be=0,gn=j.length;be<gn;be++){let qe=j[be],{object:He,geometry:$n,material:ne,group:ci}=qe;if(ne.side===Sn&&He.layers.test(ct.layers)){let Le=ne.side;ne.side=Vn,ne.needsUpdate=!0,mn(He,pt,ct,$n,ne,ci),ne.side=Le,ne.needsUpdate=!0,ee=!0}}ee===!0&&(Lt.updateMultisampleRenderTarget(Yt),Lt.updateRenderTargetMipmap(Yt))}w.setRenderTarget(qt,Jt,re),w.setClearColor(nt,It),Me!==void 0&&(ct.viewport=Me),w.toneMapping=de}function $e(N,j,pt){let ct=j.isScene===!0?j.overrideMaterial:null;for(let ft=0,Yt=N.length;ft<Yt;ft++){let te=N[ft],{object:qt,geometry:Jt,group:re}=te,de=te.material;de.allowOverride===!0&&ct!==null&&(de=ct),qt.layers.test(pt.layers)&&mn(qt,j,pt,Jt,de,re)}}function mn(N,j,pt,ct,ft,Yt){P!==null&&ft.isNodeMaterial&&P.setObject(N,ft),N.onBeforeRender(w,j,pt,ct,ft,Yt),N.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),ft.onBeforeRender(w,j,pt,ct,N,Yt),ft.transparent===!0&&ft.side===Sn&&ft.forceSinglePass===!1?(ft.side=Vn,ft.needsUpdate=!0,w.renderBufferDirect(pt,j,ct,ft,N,Yt),ft.side=_s,ft.needsUpdate=!0,w.renderBufferDirect(pt,j,ct,ft,N,Yt),ft.side=Sn):w.renderBufferDirect(pt,j,ct,ft,N,Yt),N.onAfterRender(w,j,pt,ct,ft,Yt)}function bn(N){let j=0;for(let pt of N)pt.texture!==null&&j++;return j}function Ri(N,j,pt){j.isScene!==!0&&(j=ht);let ct=vt.get(N),ft=b.state.lights,Yt=b.state.shadowsArray,te=ft.state.version,qt=mt.getParameters(N,ft.state,Yt,j,pt,b.state.lightProbeGridArray),Jt=mt.getProgramCacheKey(qt),re=ct.programs;ct.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?j.environment:null,ct.fog=j.fog;let de=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ct.envMap=F.get(N.envMap||ct.environment,de),ct.envMapRotation=ct.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,re===void 0&&(N.addEventListener("dispose",Zt),re=new Map,ct.programs=re,ct.programVariants=new Map);let Me=re.get(Jt);if(Me!==void 0){if(ct.currentProgram===Me&&ct.lightsStateVersion===te)return on(N,qt),Me}else qt.uniforms=mt.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,pt,qt),N.onBeforeCompile(qt,w),Me=mt.acquireProgram(qt,Jt),re.set(Jt,Me),ct.uniforms=qt.uniforms;let ee=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ee.clippingPlanes=yt.uniform),on(N,qt),ct.needsLights=wc(N),ct.lightsStateVersion=te,ct.needsLights&&(ee.ambientLightColor.value=ft.state.ambient,ee.lightProbe.value=ft.state.probe,ee.sunLights.value=ft.state.sun,ee.sunLightShadows.value=ft.state.sunShadow,ee.directionalLights.value=ft.state.directional,ee.directionalLightShadows.value=ft.state.directionalShadow,ee.spotLights.value=ft.state.spot,ee.spotLightShadows.value=ft.state.spotShadow,ee.rectAreaLights.value=ft.state.rectArea,ee.ltc_1.value=ft.state.rectAreaLTC1,ee.ltc_2.value=ft.state.rectAreaLTC2,ee.pointLights.value=ft.state.point,ee.pointLightShadows.value=ft.state.pointShadow,ee.hemisphereLights.value=ft.state.hemi,ee.sunShadowMatrix.value=ft.state.sunShadowMatrix,ee.sunShadowCascade.value=ft.state.sunShadowCascade,ee.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,ee.spotLightMatrix.value=ft.state.spotLightMatrix,ee.spotLightMap.value=ft.state.spotLightMap,ee.pointShadowMatrix.value=ft.state.pointShadowMatrix),ct.numLightProbeGrids=bn(b.state.lightProbeGridArray),ct.currentProgram=Me,ct.uniformsList=null,Me}function Ao(N,j,pt,ct,ft){let Yt=vt.get(N),te=Yt.currentProgram.id+","+ct+","+ft,qt=Yt.programVariants.get(te);return qt===void 0?(qt=Ri(N,j,pt),Yt.programVariants.set(te,qt)):(Yt.currentProgram=qt,Yt.uniformsList=null,Yt.outputColorSpace=ct,Yt.toneMapping=ft),qt}function Tn(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Sa.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function on(N,j){let pt=vt.get(N);pt.outputColorSpace=j.outputColorSpace,pt.batching=j.batching,pt.batchingColor=j.batchingColor,pt.instancing=j.instancing,pt.instancingColor=j.instancingColor,pt.instancingMorph=j.instancingMorph,pt.skinning=j.skinning,pt.morphTargets=j.morphTargets,pt.morphNormals=j.morphNormals,pt.morphColors=j.morphColors,pt.morphTargetsCount=j.morphTargetsCount,pt.numClippingPlanes=j.numClippingPlanes,pt.numIntersection=j.numClipIntersection,pt.vertexAlphas=j.vertexAlphas,pt.vertexTangents=j.vertexTangents,pt.toneMapping=j.toneMapping}function qi(N,j,pt,ct,ft){j.isScene!==!0&&(j=ht),Lt.resetTextureUnits();let Yt=j.fog,te=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?j.environment:null,qt=ot===null?w.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Te.workingColorSpace,Jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,re=F.get(ct.envMap||te,Jt),de=ct.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Me=!!pt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ee=!!pt.morphAttributes.position,be=!!pt.morphAttributes.normal,gn=!!pt.morphAttributes.color,qe=ji;ct.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(qe=w.toneMapping);let He=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,$n=He!==void 0?He.length:0,ne=vt.get(ct),ci=b.state.lights;if(I===!0&&(L===!0||N!==D)){let Qe=N===D&&ct.id===K;yt.setState(ct,N,Qe)}let Le=!1,Ps=!1;ct.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==ci.state.version||ft.isBatchedMesh&&ne.batching===!1||!ft.isBatchedMesh&&ne.batching===!0||ft.isBatchedMesh&&ne.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&ne.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&ne.instancing===!1||!ft.isInstancedMesh&&ne.instancing===!0||ft.isSkinnedMesh&&ne.skinning===!1||!ft.isSkinnedMesh&&ne.skinning===!0||ft.isInstancedMesh&&ne.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&ne.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&ne.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&ne.instancingMorph===!1&&ft.morphTexture!==null||ne.envMap!==re||ct.fog===!0&&ne.fog!==Yt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==yt.numPlanes||ne.numIntersection!==yt.numIntersection)||ne.vertexAlphas!==de||ne.vertexTangents!==Me||ne.morphTargets!==ee||ne.morphNormals!==be||ne.morphColors!==gn||ne.morphTargetsCount!==$n||ne.numLightProbeGrids!==bn(b.state.lightProbeGridArray)?Le=!0:(ne.outputColorSpace!==qt||ne.toneMapping!==qe)&&(Ps=!0):(Le=!0,ne.__version=ct.version);let Jn=ne.currentProgram;(Le===!0||Ps===!0)&&(Jn=Ps===!0?Ao(ct,j,ft,qt,qe):Ri(ct,j,ft),P&&ct.isNodeMaterial&&P.onUpdateProgram(ct,Jn,ne));let Ac=!1,jr=!1,Is=!1,Ce=Jn.getUniforms(),kn=ne.uniforms;if(Q.useProgram(Jn.program)&&(Ac=!0,jr=!0,Is=!0),ct.id!==K&&(K=ct.id,jr=!0),Ac||D!==N){Q.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ce.setValue(E,"projectionMatrix",N.projectionMatrix),Ce.setValue(E,"viewMatrix",N.matrixWorldInverse);let Ln=Ce.map.cameraPosition;Ln!==void 0&&Ln.setValue(E,$.setFromMatrixPosition(N.matrixWorld)),ut.logarithmicDepthBuffer&&Ce.setValue(E,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ce.setValue(E,"isOrthographic",N.isOrthographicCamera===!0),D!==N&&(D=N,jr=!0,Is=!0)}if(ne.needsLights&&(ci.state.sunShadowMap.length>0&&Ce.setValue(E,"sunShadowMap",ci.state.sunShadowMap,Lt),ci.state.directionalShadowMap.length>0&&Ce.setValue(E,"directionalShadowMap",ci.state.directionalShadowMap,Lt),ci.state.spotShadowMap.length>0&&Ce.setValue(E,"spotShadowMap",ci.state.spotShadowMap,Lt),ci.state.pointShadowMap.length>0&&Ce.setValue(E,"pointShadowMap",ci.state.pointShadowMap,Lt)),ft.isSkinnedMesh){Ce.setOptional(E,ft,"bindMatrix"),Ce.setOptional(E,ft,"bindMatrixInverse");let Qe=ft.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ce.setValue(E,"boneTexture",Qe.boneTexture,Lt))}ft.isBatchedMesh&&(Ce.setOptional(E,ft,"batchingTexture"),Ce.setValue(E,"batchingTexture",ft._matricesTexture,Lt),Ce.setOptional(E,ft,"batchingIdTexture"),Ce.setValue(E,"batchingIdTexture",ft._indirectTexture,Lt),Ce.setOptional(E,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ce.setValue(E,"batchingColorTexture",ft._colorsTexture,Lt));let rr=pt.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&xt.update(ft,pt,Jn),(jr||ne.receiveShadow!==ft.receiveShadow)&&(ne.receiveShadow=ft.receiveShadow,Ce.setValue(E,"receiveShadow",ft.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&j.environment!==null&&(kn.envMapIntensity.value=j.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=bb()),jr){if(Ce.setValue(E,"toneMappingExposure",w.toneMappingExposure),ne.needsLights&&ka(kn,Is),Yt&&ct.fog===!0&&Rt.refreshFogUniforms(kn,Yt),Rt.refreshMaterialUniforms(kn,ct,W,G,b.state.transmissionRenderTarget[N.id]),ne.needsLights&&ne.numLightProbeGrids>0){let Qe=S,Ln=0;for(let Er of b.state.lightProbeGridArray)Er.texture!==null&&(Qe.textures[Ln]=Er.texture,Qe.min[Ln]=Er.boundingBox.min,Qe.max[Ln]=Er.boundingBox.max,Qe.resolution[Ln]=Er.resolution,Ln++);for(let Er in Qe)Qe[Er].length=Ln;kn.probesSH.value=Qe.textures,kn.probesMin.value=Qe.min,kn.probesMax.value=Qe.max,kn.probesResolution.value=Qe.resolution}Sa.upload(E,Tn(ne),kn,Lt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Sa.upload(E,Tn(ne),kn,Lt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ce.setValue(E,"center",ft.center),Ce.setValue(E,"modelViewMatrix",ft.modelViewMatrix),Ce.setValue(E,"normalMatrix",ft.normalMatrix),Ce.setValue(E,"modelMatrix",ft.matrixWorld),ct.uniformsGroups!==void 0){let Qe=ct.uniformsGroups;for(let Ln=0,Er=Qe.length;Ln<Er;Ln++){let L0=Qe[Ln];Ot.update(L0,Jn),Ot.bind(L0,Jn)}}return Jn}function ka(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.sunLights.needsUpdate=j,N.sunLightShadows.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function wc(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(N,j,pt){let ct=vt.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),vt.get(N.texture).__webglTexture=j,vt.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:pt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let pt=vt.get(N);pt.__webglFramebuffer=j,pt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(N,j=0,pt=0){ot=N,J=j,H=pt;let ct=null,ft=!1,Yt=!1;if(N){let qt=vt.get(N);if(qt.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(E.FRAMEBUFFER,qt.__webglFramebuffer),st.copy(N.viewport),Ct.copy(N.scissor),Ut=N.scissorTest,Q.viewport(st),Q.scissor(Ct),Q.setScissorTest(Ut),K=-1;return}else if(qt.__webglFramebuffer===void 0)Lt.setupRenderTarget(N);else if(qt.__hasExternalTextures)Lt.rebindTextures(N,vt.get(N.texture).__webglTexture,vt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let de=N.depthTexture;if(qt.__boundDepthTexture!==de){if(de!==null&&vt.has(de)&&(N.width!==de.image.width||N.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(N)}}let Jt=N.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Yt=!0);let re=vt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(re[j])?ct=re[j][pt]:ct=re[j],ft=!0):N.samples>0&&Lt.useMultisampledRTT(N)===!1?ct=vt.get(N).__webglMultisampledFramebuffer:Array.isArray(re)?ct=re[pt]:ct=re,st.copy(N.viewport),Ct.copy(N.scissor),Ut=N.scissorTest}else st.copy(gt).multiplyScalar(W).floor(),Ct.copy(_t).multiplyScalar(W).floor(),Ut=lt;if(pt!==0&&(ct=z),Q.bindFramebuffer(E.FRAMEBUFFER,ct)&&Q.drawBuffers(N,ct),Q.viewport(st),Q.scissor(Ct),Q.setScissorTest(Ut),ft){let qt=vt.get(N.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+j,qt.__webglTexture,pt)}else if(Yt){let qt=j;for(let Jt=0;Jt<N.textures.length;Jt++){let re=vt.get(N.textures[Jt]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Jt,re.__webglTexture,pt,qt)}}else if(N!==null&&pt!==0){let qt=vt.get(N.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,qt.__webglTexture,pt)}K=-1};function Qr(N){let j=vt.get(N);return(j.__readFormat!==N.format||j.__readType!==N.type)&&(j.__readFormat=N.format,j.__readType=N.type,j.__formatReadable=ut.textureFormatReadable(N.format),j.__typeReadable=ut.textureTypeReadable(N.type)),j}this.readRenderTargetPixels=function(N,j,pt,ct,ft,Yt,te,qt=0){if(!(N&&N.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=vt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&te!==void 0&&(Jt=Jt[te],Array.isArray(Jt)&&(Jt=Jt[0])),Jt){Q.bindFramebuffer(E.FRAMEBUFFER,Jt);try{let re=N.textures[qt],de=re.format,Me=re.type;N.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+qt);let ee=Qr(re);if(ee.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-ct&&pt>=0&&pt<=N.height-ft&&E.readPixels(j,pt,ct,ft,Bt.convert(de),Bt.convert(Me),Yt)}finally{let re=ot!==null?vt.get(ot).__webglFramebuffer:null;Q.bindFramebuffer(E.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(N,j,pt,ct,ft,Yt,te,qt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=vt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&te!==void 0&&(Jt=Jt[te],Array.isArray(Jt)&&(Jt=Jt[0])),Jt)if(j>=0&&j<=N.width-ct&&pt>=0&&pt<=N.height-ft){Q.bindFramebuffer(E.FRAMEBUFFER,Jt);let re=N.textures[qt],de=re.format,Me=re.type;N.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+qt);let ee=Qr(re);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,be),E.bufferData(E.PIXEL_PACK_BUFFER,Yt.byteLength,E.STREAM_READ),E.readPixels(j,pt,ct,ft,Bt.convert(de),Bt.convert(Me),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null);let gn=ot!==null?vt.get(ot).__webglFramebuffer:null;Q.bindFramebuffer(E.FRAMEBUFFER,gn);let qe=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Yg(E,qe,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,be),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Yt),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(be),E.deleteSync(qe),Yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,pt=0){let ct=Math.pow(2,-pt),ft=Math.floor(N.image.width*ct),Yt=Math.floor(N.image.height*ct),te=j!==null?j.x:0,qt=j!==null?j.y:0;Lt.setTexture2D(N,0),E.copyTexSubImage2D(E.TEXTURE_2D,pt,0,0,te,qt,ft,Yt),Q.unbindTexture()},this.copyTextureToTexture=function(N,j,pt=null,ct=null,ft=0,Yt=0){let te,qt,Jt,re,de,Me,ee,be,gn,qe=N.isCompressedTexture?N.mipmaps[Yt]:N.image;if(pt!==null)te=pt.max.x-pt.min.x,qt=pt.max.y-pt.min.y,Jt=pt.isBox3?pt.max.z-pt.min.z:1,re=pt.min.x,de=pt.min.y,Me=pt.isBox3?pt.min.z:0;else{let Ce=Math.pow(2,-ft);te=Math.floor(qe.width*Ce),qt=Math.floor(qe.height*Ce),N.isDataArrayTexture?Jt=qe.depth:N.isData3DTexture?Jt=Math.floor(qe.depth*Ce):Jt=1,re=0,de=0,Me=0}ct!==null?(ee=ct.x,be=ct.y,gn=ct.z):(ee=0,be=0,gn=0);let He=Bt.convert(j.format),$n=Bt.convert(j.type),ne;j.isData3DTexture?(Lt.setTexture3D(j,0),ne=E.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Lt.setTexture2DArray(j,0),ne=E.TEXTURE_2D_ARRAY):(Lt.setTexture2D(j,0),ne=E.TEXTURE_2D),Q.activeTexture(E.TEXTURE0),Q.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,j.flipY),Q.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Q.pixelStorei(E.UNPACK_ALIGNMENT,j.unpackAlignment);let ci=Q.getParameter(E.UNPACK_ROW_LENGTH),Le=Q.getParameter(E.UNPACK_IMAGE_HEIGHT),Ps=Q.getParameter(E.UNPACK_SKIP_PIXELS),Jn=Q.getParameter(E.UNPACK_SKIP_ROWS),Ac=Q.getParameter(E.UNPACK_SKIP_IMAGES);Q.pixelStorei(E.UNPACK_ROW_LENGTH,qe.width),Q.pixelStorei(E.UNPACK_IMAGE_HEIGHT,qe.height),Q.pixelStorei(E.UNPACK_SKIP_PIXELS,re),Q.pixelStorei(E.UNPACK_SKIP_ROWS,de),Q.pixelStorei(E.UNPACK_SKIP_IMAGES,Me);let jr=N.isDataArrayTexture||N.isData3DTexture,Is=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let Ce=vt.get(N),kn=vt.get(j),rr=vt.get(Ce.__renderTarget),Qe=vt.get(kn.__renderTarget);Q.bindFramebuffer(E.READ_FRAMEBUFFER,rr.__webglFramebuffer),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Ln=0;Ln<Jt;Ln++)jr&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.get(N).__webglTexture,ft,Me+Ln),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,vt.get(j).__webglTexture,Yt,gn+Ln)),E.blitFramebuffer(re,de,re+te,de+qt,ee,be,ee+te,be+qt,E.DEPTH_BUFFER_BIT,E.NEAREST);Q.bindFramebuffer(E.READ_FRAMEBUFFER,null),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(ft!==0||N.isRenderTargetTexture||vt.has(N)){let Ce=vt.get(N),kn=vt.get(j);Q.bindFramebuffer(E.READ_FRAMEBUFFER,O),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,X);for(let rr=0;rr<Jt;rr++)jr?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ce.__webglTexture,ft,Me+rr):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ce.__webglTexture,ft),Is?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,kn.__webglTexture,Yt,gn+rr):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,kn.__webglTexture,Yt),ft!==0?E.blitFramebuffer(re,de,re+te,de+qt,ee,be,ee+te,be+qt,E.COLOR_BUFFER_BIT,E.NEAREST):Is?E.copyTexSubImage3D(ne,Yt,ee,be,gn+rr,re,de,te,qt):E.copyTexSubImage2D(ne,Yt,ee,be,re,de,te,qt);Q.bindFramebuffer(E.READ_FRAMEBUFFER,null),Q.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Is?N.isDataTexture||N.isData3DTexture?E.texSubImage3D(ne,Yt,ee,be,gn,te,qt,Jt,He,$n,qe.data):j.isCompressedArrayTexture?E.compressedTexSubImage3D(ne,Yt,ee,be,gn,te,qt,Jt,He,qe.data):E.texSubImage3D(ne,Yt,ee,be,gn,te,qt,Jt,He,$n,qe):N.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Yt,ee,be,te,qt,He,$n,qe.data):N.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Yt,ee,be,qe.width,qe.height,He,qe.data):E.texSubImage2D(E.TEXTURE_2D,Yt,ee,be,te,qt,He,$n,qe);Q.pixelStorei(E.UNPACK_ROW_LENGTH,ci),Q.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Le),Q.pixelStorei(E.UNPACK_SKIP_PIXELS,Ps),Q.pixelStorei(E.UNPACK_SKIP_ROWS,Jn),Q.pixelStorei(E.UNPACK_SKIP_IMAGES,Ac),Yt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&E.generateMipmap(ne),Q.unbindTexture()},this.initRenderTarget=function(N){vt.get(N).__webglFramebuffer===void 0&&Lt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Lt.setTextureCube(N,0):N.isData3DTexture?Lt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Lt.setTexture2DArray(N,0):Lt.setTexture2D(N,0),Q.unbindTexture()},this.resetState=function(){J=0,H=0,ot=null,Q.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var ic=3.64,ef=.32;function Tb(r,t,e){let n=r*t,i=n-Math.floor(n);return 1+e*Math.cos(i*Math.PI*2-Math.PI)*.5}function O1(r){let t=new ke,e=[],n=[],i=[],s=640,o=160,a=30;for(let _=0;_<=s;_++){let x=_/s,v=oe.lerp(.399,ic,x),S=Math.sin(Math.PI*x)**2,T=Math.sin(Math.PI*Math.min(1,x*1.15))**2,b=oe.smootherstep(x,.6,.995),y=Tb(x,a,.0065)*(1-.55*b),M=(.139+.028*T+.021*b)*y,A=(.168+.052*T+(.16*1160/1500-.168)*b)*y;for(let w=0;w<=o;w++){let R=w/o*2*Math.PI,P=Math.cos(R),z=Math.sin(R),O=1/(S+(1-S)*Math.max(Math.abs(P),Math.abs(z))),X=M*z*O,J=A*P*O;e.push(v,X,J),n.push(w/o,x);let H=_*(o+1)+w;_&&w&&i.push(H-o-2,H-1,H,H-o-2,H,H-o-1)}}let l=new le;l.setAttribute("position",new Qt(e,3)),l.setAttribute("uv",new Qt(n,2)),l.setIndex(i),l.computeVertexNormals();let c=new Ye({side:Sn,uniforms:{arrival:{value:0}},vertexShader:`
      varying vec2 coord;
      varying vec3 N,V;
      void main(){
        coord=uv;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        V=-eye.xyz;
        N=normalMatrix*normal;
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      uniform float arrival;
      varying vec2 coord;
      varying vec3 N,V;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){
        float t=coord.y;
        float u=coord.x;
        vec3 n=normalize(N);
        vec3 v=normalize(V);
        float facing=abs(dot(n,v));
        float rim=1.-facing;
        // Long panel seams every quarter turn, softened by the pixel footprint.
        float rail=abs(fract(u*4.+.5)-.5);
        float seam=1.-smoothstep(.002,.016+fwidth(u)*2.,rail);
        // Warm work light at the container mouth, cool page light at the far end.
        float depth=smoothstep(0.,1.,t);
        vec3 warm=vec3(.62,.42,.20);
        vec3 cool=vec3(.34,.55,.66);
        vec3 light=mix(warm,cool,depth);
        // Soft pools of light down the passage, never strobing.
        float pool=.55+.45*cos(t*12.4+.6);
        // Ambient occlusion that darkens the web and the grazing walls.
        float ao=.42+.58*facing;
        vec3 base=vec3(.040,.055,.078);
        vec3 col=base+light*(.085+.17*facing)*(.30+.70*depth)*ao*(.72+.28*pool);
        col+=cool*.055*seam*(.35+.65*t);
        // Dust and handling grime, low frequency only.
        float grime=hash(floor(vec2(u*220.,t*160.)));
        col*= .92+.08*grime;
        // Faint bounce off the floor and ceiling.
        col+=vec3(.020,.028,.034)*smoothstep(.2,.9,n.y*.5+.5);
        // The page opening glows softly and the mouth fades to the liner.
        col+=vec3(.10,.155,.185)*pow(t,7.);
        col*=smoothstep(0.,.035,t);
        // Meet the page ground after exposure and the film curve.
        col=mix(col,vec3(.015,.024,.037),arrival);
        gl_FragColor=vec4(col,1.);
      }`});t.add(new ie(l,c));let u=document.createElement("canvas");u.width=u.height=256;let h=u.getContext("2d"),f=h.createRadialGradient(128,128,10,128,128,128);f.addColorStop(0,"rgba(196,226,245,.85)"),f.addColorStop(.45,"rgba(120,170,205,.28)"),f.addColorStop(1,"rgba(60,100,140,0)"),h.fillStyle=f,h.fillRect(0,0,256,256);let d=new Fe(u);d.colorSpace=ve;let p=new ie(new We(1.25,1.25),new En({map:d,transparent:!0,depthWrite:!1,blending:ki,fog:!1}));p.rotation.y=-Math.PI/2,p.position.x=ic-.004,t.add(p);let m=r.load("paper-pages/page-1.webp");m.colorSpace=ve,m.anisotropy=8;let g=new ie(new We(ef*1160/1500+.001,ef+.001),new En({map:m,color:13225682,fog:!1}));return g.rotation.y=-Math.PI/2,g.position.x=ic,t.add(g),{root:t,arrival:c.uniforms.arrival}}function rc(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296}function fo(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Ta(r,t=8){let e=new Fe(r);return e.colorSpace=ve,e.anisotropy=t,e}function wb(r){let e=fo(768,768),n=e.getContext("2d"),i=rc(r),s=n.createImageData(768,768),o=s.data;for(let a=0;a<o.length;a+=4){let l=206+i()*46;o[a]=l,o[a+1]=l,o[a+2]=l,o[a+3]=255}n.putImageData(s,0,0);for(let a=0;a<700;a++)n.fillStyle="rgba(8,22,48,"+i()*.11+")",n.fillRect(i()*768,i()*768,i()*4+1,i()*150+20);for(let a=0;a<2200;a++){let l=a%2;n.fillStyle=i()>.55?"rgba(20,25,38,.32)":"rgba(255,255,255,.42)";let c=l?i()**4*48:768-i()**4*48;n.fillRect(i()*768,c,i()*15+1,i()*4.5+1)}return Ta(e,8)}function Ab(){let e=fo(2048,720),n=e.getContext("2d"),i=rc(713),s=n.createLinearGradient(0,0,0,720);s.addColorStop(0,"#102344"),s.addColorStop(.18,"#183564"),s.addColorStop(.56,"#1a396c"),s.addColorStop(.88,"#132a50"),s.addColorStop(1,"#0d1d38"),n.fillStyle=s,n.fillRect(0,0,2048,720);let o=46,a=2048/o;for(let h=0;h<o;h++){let f=h*a,d=n.createLinearGradient(f,0,f+a,0);d.addColorStop(0,"rgba(166,210,255,.18)"),d.addColorStop(.18,"rgba(142,194,255,.10)"),d.addColorStop(.45,"rgba(18,38,76,.08)"),d.addColorStop(.68,"rgba(7,16,34,.42)"),d.addColorStop(.84,"rgba(12,26,52,.22)"),d.addColorStop(1,"rgba(166,210,255,.14)"),n.fillStyle=d,n.fillRect(f,0,a,720),n.fillStyle="rgba(196,228,255,.09)",n.fillRect(f+a*.18,0,2,720)}for(let h of[132,356,588]){n.fillStyle="rgba(7,16,34,.52)",n.fillRect(0,h,2048,3),n.fillStyle="rgba(148,198,255,.14)",n.fillRect(0,h+3,2048,2);for(let f=24;f<2048;f+=54)n.fillStyle="rgba(7,16,34,.48)",n.beginPath(),n.arc(f,h+14,3.2,0,7),n.fill(),n.fillStyle="rgba(180,218,255,.18)",n.beginPath(),n.arc(f-1.2,h+12.6,1.5,0,7),n.fill()}for(let h of[518,1036,1548])n.fillStyle="rgba(7,16,34,.45)",n.fillRect(h,0,3,720),n.fillStyle="rgba(148,198,255,.12)",n.fillRect(h+3,0,2,720);let l=n.createLinearGradient(0,0,0,720);l.addColorStop(0,"rgba(124,196,255,.26)"),l.addColorStop(.35,"rgba(124,196,255,.10)"),l.addColorStop(.75,"rgba(124,196,255,0)"),n.fillStyle=l,n.fillRect(0,0,2048,720),n.save(),n.globalAlpha=.28,n.fillStyle="#9ed4ff",n.font='800 86px "Arial Narrow", Arial, sans-serif',n.fillText("FCPT 347820 \xB7 45G1",1130,262),n.font="700 38px monospace",n.fillText("MAX 30 480 KG   TARE 3 800 KG",1134,314),n.fillRect(1134,330,456,5),n.font="700 30px monospace",n.fillText("COASTAL CHANNEL TRANSIT",1134,372),n.restore();for(let h=0;h<360;h++)n.fillStyle=i()>.5?"rgba(6,14,28,.12)":"rgba(164,210,255,.04)",n.fillRect(i()*2048,i()*720,1+i()*2,12+i()*75);let c=n.createLinearGradient(0,0,0,720);c.addColorStop(0,"rgba(1,8,20,.78)"),c.addColorStop(.09,"rgba(4,12,26,.24)"),c.addColorStop(.18,"rgba(4,12,26,0)"),c.addColorStop(.82,"rgba(4,12,26,0)"),c.addColorStop(.93,"rgba(4,12,26,.25)"),c.addColorStop(1,"rgba(1,8,20,.8)"),n.fillStyle=c,n.fillRect(0,0,2048,720);let u=n.createLinearGradient(0,0,2048,0);return u.addColorStop(0,"rgba(2,9,21,.52)"),u.addColorStop(.06,"rgba(2,9,21,0)"),u.addColorStop(.94,"rgba(2,9,21,0)"),u.addColorStop(1,"rgba(2,9,21,.52)"),n.fillStyle=u,n.fillRect(0,0,2048,720),Ta(e,16)}function Eb(){let e=fo(1024,448),n=e.getContext("2d"),i=rc(311);n.fillStyle="#142b52",n.fillRect(0,0,1024,448);let s=18,o=448/s;for(let c=0;c<s;c++){let u=c*o,h=n.createLinearGradient(0,u,0,u+o);h.addColorStop(0,"rgba(164,212,255,.16)"),h.addColorStop(.25,"rgba(124,184,248,.07)"),h.addColorStop(.62,"rgba(8,20,42,.32)"),h.addColorStop(.86,"rgba(5,12,28,.40)"),h.addColorStop(1,"rgba(164,212,255,.12)"),n.fillStyle=h,n.fillRect(0,u,1024,o)}for(let c of[256,512,768])n.fillStyle="rgba(7,16,34,.42)",n.fillRect(c,0,3,448),n.fillStyle="rgba(164,212,255,.12)",n.fillRect(c+3,0,2,448);for(let c of[448*.33,448*.67]){let u=n.createLinearGradient(0,c-62.720000000000006,0,c+62.720000000000006);u.addColorStop(0,"rgba(124,196,255,0)"),u.addColorStop(.45,"rgba(124,196,255,.45)"),u.addColorStop(.5,"rgba(226,244,255,.88)"),u.addColorStop(.55,"rgba(124,196,255,.45)"),u.addColorStop(1,"rgba(124,196,255,0)"),n.fillStyle=u,n.fillRect(0,c-448*.14,1024,448*.28)}for(let c=0;c<160;c++)n.fillStyle="rgba(8,18,38,"+i()*.14+")",n.fillRect(i()*1024,i()*448,2+i()*16,1+i()*2.5);let a=n.createLinearGradient(0,0,0,448);a.addColorStop(0,"rgba(3,10,22,.62)"),a.addColorStop(.16,"rgba(3,10,22,0)"),a.addColorStop(.84,"rgba(3,10,22,0)"),a.addColorStop(1,"rgba(3,10,22,.62)"),n.fillStyle=a,n.fillRect(0,0,1024,448);let l=n.createLinearGradient(0,0,1024,0);return l.addColorStop(0,"rgba(3,10,22,.48)"),l.addColorStop(.08,"rgba(3,10,22,0)"),l.addColorStop(.92,"rgba(3,10,22,0)"),l.addColorStop(1,"rgba(3,10,22,.48)"),n.fillStyle=l,n.fillRect(0,0,1024,448),Ta(e,16)}function Cb(){let e=fo(2048,896),n=e.getContext("2d"),i=rc(406),s=11,o=896/s;for(let u=0;u<s;u++){let h=u*o,f=(i()-.5)*26;n.fillStyle=`rgb(${142+f},${105+f*.82},${63+f*.6})`,n.fillRect(0,h,2048,o);for(let p=0;p<64;p++){let m=h+i()*o,g=i()*2048,_=60+i()*360;n.strokeStyle=i()>.5?"rgba(66,42,20,.15)":"rgba(228,190,136,.12)",n.lineWidth=.8+i()*2,n.beginPath(),n.moveTo(g,m),n.bezierCurveTo(g+_*.3,m+(i()-.5)*5,g+_*.7,m+(i()-.5)*5,g+_,m+(i()-.5)*3),n.stroke()}if(i()>.25){let p=160+i()*1728,m=h+o*(.3+i()*.4);for(let g=4;g>0;g--)n.strokeStyle="rgba(60,36,18,.28)",n.lineWidth=1.6,n.beginPath(),n.ellipse(p,m,g*7,g*3.2,0,0,Math.PI*2),n.stroke()}let d=i()>.4?[240+i()*2048*.34,1050+i()*2048*.32]:[520+i()*2048*.4];for(let p of d)n.fillStyle="rgba(34,22,10,.55)",n.fillRect(p,h,4,o),n.fillStyle="rgba(238,210,162,.16)",n.fillRect(p+4,h,2,o),n.fillStyle="rgba(24,18,12,.55)",n.beginPath(),n.arc(p-18,h+o*.2,3,0,7),n.arc(p+22,h+o*.8,3,0,7),n.fill(),n.fillStyle="rgba(240,214,170,.32)",n.beginPath(),n.arc(p-19,h+o*.2-1,1.2,0,7),n.arc(p+21,h+o*.8-1,1.2,0,7),n.fill();n.fillStyle="rgba(32,20,10,.62)",n.fillRect(0,h,2048,4),n.fillStyle="rgba(242,210,166,.15)",n.fillRect(0,h+4,2048,2)}let a=n.createLinearGradient(0,0,2048,0);a.addColorStop(0,"rgba(8,12,18,.34)"),a.addColorStop(.14,"rgba(255,228,186,.05)"),a.addColorStop(.48,"rgba(255,226,180,.16)"),a.addColorStop(.84,"rgba(255,226,180,.04)"),a.addColorStop(1,"rgba(8,12,18,.3)"),n.fillStyle=a,n.fillRect(0,0,2048,896);let l=n.createRadialGradient(2048*.48,896*.5,20,2048*.48,896*.5,2048*.42);l.addColorStop(0,"rgba(255,225,172,.18)"),l.addColorStop(.55,"rgba(255,225,172,.06)"),l.addColorStop(1,"rgba(255,225,172,0)"),n.save(),n.translate(0,0),n.scale(1,896/2048),n.fillStyle=l,n.fillRect(0,0,2048,2048),n.restore();for(let u of[896*.075,896*.925])n.save(),n.globalAlpha=.34,n.strokeStyle="#e9b45e",n.lineWidth=7,n.setLineDash([46,22]),n.beginPath(),n.moveTo(60,u),n.lineTo(1988,u),n.stroke(),n.restore();n.save(),n.translate(2048*.52,896*.44),n.globalAlpha=.16,n.fillStyle="#2c2116",n.font='800 68px "Arial Narrow", Arial, sans-serif',n.fillText("KEEP CLEAR \xB7 BERTH 04",-40,-4),n.font="700 34px monospace",n.fillText("FCPT 347820 \xB7 45G1",-40,42),n.restore();for(let u=0;u<420;u++)n.fillStyle="rgba(26,18,10,"+i()*.09+")",n.fillRect(i()*2048,i()*896,i()*32+4,i()*3.2+1);let c=n.createLinearGradient(0,0,0,896);for(let[u,h]of[[0,.82],[.1,.28],[.5,0],[.9,.28],[1,.82]])c.addColorStop(u,"rgba(2,8,18,"+h+")");return n.fillStyle=c,n.fillRect(0,0,2048,896),Ta(e,16)}function Rb(){let t=fo(512,512),e=t.getContext("2d"),n=rc(88);e.fillStyle="#b58d5d",e.fillRect(0,0,512,512);for(let s=0;s<5;s++){let o=s*512/5,a=(n()-.5)*20;e.fillStyle=`rgb(${186+a},${148+a*.8},${98+a*.6})`,e.fillRect(o+2,0,512/5-4,512);for(let l=0;l<20;l++)e.strokeStyle=n()>.5?"rgba(84,54,26,.15)":"rgba(244,214,170,.12)",e.lineWidth=1,e.beginPath(),e.moveTo(o+n()*512/5,0),e.lineTo(o+n()*512/5,512),e.stroke();e.fillStyle="rgba(58,38,20,.45)",e.fillRect(o,0,2,512)}e.fillStyle="#8f6c44";for(let[s,o,a,l]of[[0,0,512,34],[0,472,512,40],[0,0,32,512],[478,0,34,512]])e.fillRect(s,o,a,l);e.strokeStyle="rgba(50,32,16,.5)",e.lineWidth=2,e.strokeRect(16,16,480,480),e.fillStyle="rgba(36,26,18,.65)";for(let s of[12,500])for(let o of[12,500])e.beginPath(),e.arc(s,o,4.5,0,7),e.fill();e.save(),e.translate(512/2,512/2),e.rotate(-.045),e.globalAlpha=.75,e.fillStyle="#2c3a55",e.font='800 68px "Arial Narrow", Arial, sans-serif',e.textAlign="center",e.fillText("FCPT",0,-30),e.fillRect(-98,-12,196,5),e.font="700 28px monospace",e.fillText("FRAGILE \xB7 45G1",0,28),e.fillText("347820 1",0,64),e.restore();let i=e.createLinearGradient(0,0,0,512);return i.addColorStop(0,"rgba(255,242,212,.2)"),i.addColorStop(.35,"rgba(255,242,212,0)"),i.addColorStop(.72,"rgba(34,22,12,0)"),i.addColorStop(1,"rgba(34,22,12,.34)"),e.fillStyle=i,e.fillRect(0,0,512,512),Ta(t,8)}function Pb(){let e=fo(512,128),n=e.getContext("2d"),i=n.createLinearGradient(0,0,512,0);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.12,"rgba(255,255,255,.5)"),i.addColorStop(.5,"rgba(255,255,255,1)"),i.addColorStop(.88,"rgba(255,255,255,.5)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,512,128),n.globalCompositeOperation="destination-in";let s=n.createLinearGradient(0,0,0,128);s.addColorStop(0,"rgba(255,255,255,0)"),s.addColorStop(.5,"rgba(255,255,255,1)"),s.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=s,n.fillRect(0,0,512,128);let o=new Fe(e);return o.colorSpace=ve,o}function Ib(r,t,e,n="left"){let s=Math.round(512*e/t),o=fo(512,s),a=o.getContext("2d");a.clearRect(0,0,512,s);let l=(s-10)/r.length;return a.textAlign=n,a.textBaseline="middle",r.forEach((c,u)=>{let h=u===0,f=Math.min(l*(h?.86:.6),h?74:40);a.font=(h?"800 ":"600 ")+f+"px "+(h?'"Bricolage Grotesque", Arial, sans-serif':"monospace"),a.fillStyle=h?"rgba(240,238,228,.92)":"rgba(228,226,214,.72)";let d=n==="center"?512/2:8;a.fillText(c,d,5+(u+.5)*l,496)}),Ta(o,8)}function ho(r,t,e,n,i,s,o,a="z",l=!1){let c=Ib(t,s,o),u=new Kt({map:c,transparent:!0,depthWrite:!1,roughness:.62,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2}),h=new ie(new We(s,o),u);return a==="z"?(h.position.set(e,n,i),l&&(h.rotation.y=Math.PI)):a==="x+"?(h.position.set(e,n,i),h.rotation.y=Math.PI/2):(h.position.set(e,n,i),h.rotation.y=-Math.PI/2),r.add(h),h}var Xr=[[0,0],[.28,0],[.4,-1],[.78,-1],[.9,0],[1,0]];function Pp(r,t){let e=[],n=[],i=[],s=(a,l,c,u,h,f,d,p)=>{let m=[l[0]-a[0],l[1]-a[1],l[2]-a[2]],g=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],_=[m[1]*g[2]-m[2]*g[1],m[2]*g[0]-m[0]*g[2],m[0]*g[1]-m[1]*g[0]],x=Math.hypot(_[0],_[1],_[2])||1;_=_.map(v=>v/x),e.push(...a,...l,...c,...a,...c,...u);for(let v=0;v<6;v++)n.push(..._);i.push(h,f,d,f,d,p,h,f,d,p,h,p)};if(r==="side"){let{side:a,hx:l,hy:c,hzBase:u,ribs:h,depth:f}=t,d=-c,p=c,m=p-d;for(let g=0;g<h;g++)for(let _=0;_<Xr.length-1;_++){let[x,v]=Xr[_],[S,T]=Xr[_+1],b=(g+x)/h,y=(g+S)/h,M=-l+b*2*l,A=-l+y*2*l,w=a*(u+v*f),R=a*(u+T*f);a>0?s([M,d,w],[A,d,R],[A,p,R],[M,p,w],b,0,y,1):s([A,d,R],[M,d,w],[M,p,w],[A,p,R],1-y,0,1-b,1)}}else if(r==="roof"){let{hx:a,hz:l,yBase:c,ribs:u,depth:h}=t;for(let f=0;f<u;f++)for(let d=0;d<Xr.length-1;d++){let[p,m]=Xr[d],[g,_]=Xr[d+1],x=(f+p)/u,v=(f+g)/u,S=-a+x*2*a,T=-a+v*2*a,b=c+m*h,y=c+_*h;s([S,b,-l],[S,b,l],[T,y,l],[T,y,-l],x,0,v,1)}}else{let{xBase:a,hz:l,hy:c,ribs:u,depth:h}=t;for(let f=0;f<u;f++)for(let d=0;d<Xr.length-1;d++){let[p,m]=Xr[d],[g,_]=Xr[d+1],x=(f+p)/u,v=(f+g)/u,S=l-x*2*l,T=l-v*2*l,b=a+m*h,y=a+_*h;s([b,-c,S],[y,-c,T],[y,c,T],[b,c,S],x,0,v,1)}}let o=new le;return o.setAttribute("position",new Qt(e,3)),o.setAttribute("normal",new Qt(n,3)),o.setAttribute("uv",new Qt(i,2)),o}function B1(r,t){let e=new ke,n=[],i=[];r.add(e);let s=new Pe,o=new fn(.5,.5,1,12),a=wb(28),l=Cb(),c=new Kt({map:a,roughnessMap:a,roughness:.62,metalness:.32,bumpMap:a,bumpScale:34e-5,envMapIntensity:.8}),u=new Kt({roughness:.28,metalness:.82,envMapIntensity:1.2}),h=new Kt({map:Rb(),roughness:.74,metalness:.04,envMapIntensity:.45}),f=new En({fog:!1}),d=[c,u,h,f],p=new Map;function m(B,$,Y,ht,St,Tt,E,tt,et=0,ut=""){let Q=B.id+"-"+et+(ut?"round":"flat");p.has(Q)||p.set(Q,{parent:B,finish:et,axis:ut,parts:[]});let Mt=new ue;ut==="x"&&Mt.makeRotationZ(Math.PI/2),ut==="z"&&Mt.makeRotationX(Math.PI/2),Mt.scale(new q(St,Tt,E)),Mt.setPosition($,Y,ht),p.get(Q).parts.push([Mt,tt instanceof Wt?tt:new Wt(tt)])}let g=12044248,_=2837894,x=1848672,v=9347766,S=659741,T=.415,b=.148,y=.19,M=new Kt({map:a,color:_,roughness:.62,metalness:.32,envMapIntensity:.8});for(let B of[-1,1]){let $=Pp("side",{side:B,hx:T,hy:b,hzBase:y,ribs:15,depth:.0072}),Y=new ie($,M);Y.position.set(0,0,0),e.add(Y)}let A=new ie(Pp("roof",{hx:T,hz:.178,yBase:.152,ribs:13,depth:.006}),M);e.add(A);let w=new ie(Pp("front",{xBase:.424,hz:.178,hy:b,ribs:11,depth:.007}),M);e.add(w);let R=Ab(),P=new Kt({map:R,roughness:.44,metalness:.36,envMapIntensity:.8}),z=new Kt({map:Eb(),roughness:.42,metalness:.38,envMapIntensity:.8}),O=new Kt({color:1123655,roughness:.36,metalness:.62,envMapIntensity:.9}),X=new We(.806,.284),J=new We(.806,.284),H=new ie(J,P);H.position.set(0,0,.1685),H.rotation.y=Math.PI,e.add(H);let ot=new ie(X,P);ot.position.set(0,0,-.1685),e.add(ot);let K=new ie(new We(.806,.334),z);K.position.set(0,.1395,0),K.rotation.x=Math.PI/2,e.add(K);let D=new ie(new Pe(.812,.007,.337),O);D.position.set(0,-.1405,0),e.add(D);for(let B of[-1,1])m(e,0,-.13,B*.1645,.806,.018,.006,6188928),m(e,0,.129,B*.166,.806,.012,.004,5004396);for(let B of[-.25,-.015,.22])m(e,B,.1325,0,.016,.012,.332,9148318);m(e,0,.1355,0,.806,.008,.012,7832716);for(let B of[-1,1])for(let $ of[-1,1]){m(e,B*.412,0,$*.181,.02,.296,.02,x);for(let Y of[-1,1])m(e,B*.418,Y*.152,$*.186,.036,.028,.032,v,1),m(e,B*.437,Y*.152,$*.186,.002,.011,.017,S),m(e,B*.418,Y*.152,$*.203,.017,.011,.002,S)}for(let B of[-1,1]){m(e,0,.151,B*.186,.826,.013,.013,x),m(e,0,-.151,B*.186,.826,.015,.015,1912146);for(let $ of[-.21,.21])m(e,$,-.16,B*.1875,.105,.026,.005,S);for(let $ of[-.33,.33])for(let Y of[-1,0,1])m(e,$,.126+Y*.007,B*.1908,.03,.004,.002,S);for(let $ of[-.34,-.17,0,.17,.34])m(e,$,-.159,B*.1945,.014,.013,.006,v,1)}for(let B of[-1,1])m(e,B*.422,.151,0,.012,.013,.36,x),m(e,B*.422,-.151,0,.012,.015,.36,1912146);for(let B of[-.32,-.16,0,.16,.32])m(e,B,-.1575,0,.032,.018,.34,1713204);m(e,-.412,.156,0,.034,.036,.076,x);for(let B of[-.188,-.17,.17,.188])m(e,-.412,0,B,.034,.298,.016,x);m(e,-.408,-.156,0,.045,.02,.372,v),ho(e,["FORMCEPT","FCPT 347820 1 \xB7 45G1","MAX 30 480 KG   TARE 3 800 KG"],-.17,.055,.1928,.292,.084,"z"),ho(e,["FORMCEPT","FCPT 347820 1 \xB7 45G1","MAX 30 480 KG   TARE 3 800 KG"],-.17,.055,-.1928,.292,.084,"z",!0);let st=ho(e,["FCPT 347820","45G1 \xB7 BERTH 04"],.4298,.035,0,.22,.064,"x+"),Ct=Pb();ho(e,["INSPECTION PASSED","BERTH 04 \xB7 11 / 2026","FCPT 347820 \xB7 45G1"],.292,.078,-.167,.156,.064,"z"),ho(e,["CARE \xB7 HANDLE WITH CARE","BERTH 04 \xB7 45G1"],.292,.078,.167,.132,.038,"z",!0);let Ut=new En({color:new Wt(1.15,2.05,3.2),fog:!1}),nt=new En({map:Ct,color:8176895,transparent:!0,opacity:.58,blending:ki,depthWrite:!1,fog:!1});for(let B of[-.056,.056]){m(e,-.02,.1365,B,.765,.009,.027,1057346);let $=new ie(new Pe(.74,.004,.013),Ut);$.position.set(-.02,.1315,B),e.add($);let Y=new ie(new We(.79,.115),nt);Y.rotation.x=Math.PI/2,Y.position.set(-.02,.13,B),e.add(Y)}m(e,.401,.104,0,.012,.015,.225,1057346);let It=new ie(new Pe(.006,.006,.205),Ut);It.position.set(.397,.104,0),e.add(It);let U=O1(t);e.add(U.root);for(let B of[-1,1]){for(let $=0;$<16;$++){let Y=-.38+$*.05;m(e,Y,-.114,B*.164,.003,.003,.002,g,1,"z"),m(e,Y,.125,B*.163,.003,.003,.002,g,1,"z")}for(let $=0;$<5;$++){let Y=-.34+$*.17;m(e,Y,-.127,B*.157,.025,.017,.006,2307402),m(e,Y,-.125,B*.152,.016,.003,.004,g,1)}}for(let B=-8;B<=8;B++)m(e,-.42,-.144,B*.019,.021,.002,.006,5136502);for(let B of[-1,1]){let $=new ke;e.add($),$.position.set(-.438,0,B*.181),n.push([$,B]);let Y=B>0?-.004:-.012,ht=-B*.088,St=Y-.007;m($,Y,0,ht,.012,.294,.174,_),m($,St,0,ht,.003,.268,.156,2636652);for(let Tt=-2;Tt<=2;Tt++)m($,St-.002,Tt*.052,ht,.002,.036,.148,3031670);for(let Tt of[-.144,.144])m($,Y-.006,Tt,ht,.004,.006,.17,S);m($,Y-.006,0,-B*.174,.004,.288,.006,S),B>0&&m($,Y-.007,0,.003,.006,.288,.008,S),m($,Y+.0068,0,ht,.0016,.272,.154,11121334);for(let Tt of[-.052,0,.052])m($,Y+.0078,Tt,ht,.0012,.24,.012,9345698);for(let Tt of[-.12,0,.12])m($,.006,Tt,0,.02,.024,.018,g,1),m(e,-.444,Tt,B*.181,.012,.014,.012,v,1);for(let Tt of[0,1]){let E=-B*(Tt?.142:.03),tt=Y-.012;m($,tt,0,E,.008,.284,.008,g,1,"y");for(let ut of[-1,1])m($,tt,ut*.137,E,.014,.014,.026,v,1),m($,tt,ut*.145,E,.009,.012,.032,g,1),m($,tt,ut*.142,E+(B>0?.007:-.007),.006,.02,.008,S,1);for(let ut of[-.105,-.052,.028,.098])m($,tt-.004,ut,E,.01,.012,.018,v,1),m($,tt-.006,ut,E,.003,.005,.024,g,1);let et=new ke;et.position.set(tt-.006,Tt?-.062:-.028,E),$.add(et),i.push([et,B,Tt]),m(et,0,0,B*(Tt?-.018:.018),.006,.008,.052,g,1),m(et,0,0,B*(Tt?-.043:.043),.007,.011,.016,S,1),m(et,-.002,0,B*(Tt?-.026:.026),.004,.004,.03,v,1)}if(B<0)for(let Tt of[-1,1])m($,Y-.004,Tt*.145,-.008,.008,.024,.014,v,1);for(let Tt of[-.103,-.03,.044,.109])m($,Y-.004,Tt,0,.012,.032,.012,g,1,"y"),m($,Y-.002,Tt,-B*.013,.008,.012,.03,7704489,1);ho($,B<0?["IEEE AIEI","2027"]:["FCPT 347820","45G1","MAX 30 480 KG"],Y-.0114,.068,-B*.09,.098,.056,"x-"),ho($,B<0?["BERTH 04","45G1"]:["TARE 3 800 KG","CUBE 67.7 M3"],Y-.0114,-.092,-B*.09,.08,.036,"x-")}for(let{parent:B,finish:$,axis:Y,parts:ht}of p.values()){let St=new hn(Y?o:s,d[$],ht.length);ht.forEach(([Tt,E],tt)=>{St.setMatrixAt(tt,Tt),St.setColorAt(tt,E)}),B.add(St)}p.clear();let G=new to(12115455,0,.54,2);r.add(G);let W=new q(.1,.09,.02);e.traverse(B=>{B.layers.enable(2),B.isMesh&&!B.material.transparent&&(B.receiveShadow=!0)}),A.castShadow=!0;for(let[B]of n)B.traverse($=>{$.isInstancedMesh&&($.castShadow=!0)});e.name="Entry container";let it=new En({color:8646143}),bt=new Pe(.026,.007,.006),gt=new ke;for(let B of[-.39,.39])for(let $ of[-.19,.19]){let Y=new ie(bt,it);Y.position.set(B,.221,$),gt.add(Y)}e.add(gt);let _t=new q,lt=new q,V=new q,k=new ue,I=oe.smootherstep,L=oe.lerp;return(B,$,Y,ht)=>{ht.decompose(e.position,e.quaternion,e.scale),gt.visible=Y>=.2,it.color.setRGB(.14,1.1,.86).multiplyScalar(I(Y,.2,.218)),U.root.visible=Y>.445,U.arrival.value=I(Y,.914,1),st.visible=w.visible=!U.root.visible;for(let[Pt,mt,Rt]of i)Pt.rotation.y=mt*(Rt?-1:1)*1.46*I(Y,.437+Rt*.008,.486+Rt*.008);for(let[Pt,mt]of n){let Rt=mt<0?.482:.504;Pt.rotation.y=mt*2.06*oe.smootherstep(Y,Rt,Rt+.118)}if(G.intensity=.012*I(Y,.465,.594),!Y)return(B.near!==.15||B.far!==340)&&(B.near=.15,B.far=340,B.updateProjectionMatrix()),!1;e.updateMatrixWorld(),G.position.copy(W).applyMatrix4(e.matrixWorld),k.copy(e.matrixWorld).invert(),_t.copy(B.position).applyMatrix4(k),lt.copy($).applyMatrix4(k);let St=I(Y,0,.205),Tt=I(Y,.211,.365),E=I(Y,.235,.454),tt=I(Y,.33,.467),et=oe.smootherstep(Y,.592,1),ut=1-oe.smoothstep(B.aspect,.55,1.45),Q=L(Math.atan2(_t.z-lt.z,_t.x-lt.x),Math.PI,E),Mt=L(Math.hypot(_t.x-lt.x,_t.z-lt.z),4.05+1.7*ut,St);Mt=L(Mt,2.32+1.05*ut,Tt),Mt=L(Mt,.81+.34*ut,tt);let vt=L(_t.y-lt.y,1.24,St)*(1-I(Y,.19,.45));lt.lerp(V.set(0,.48,0),St),lt.y=L(lt.y,0,I(Y,.144,.315)),lt.x=L(lt.x,-.32,tt);let Lt=L(B.fov,36+22*ut,St);B.fov=L(Lt,34+26*ut,tt)+7*Math.sin(Math.PI*et)**2;let F=Math.min(.73,B.aspect*.99),C=ic-ef/(2*F*Math.tan(oe.degToRad(B.fov*.5)));_t.set(L(lt.x+Math.cos(Q)*Mt,C,et),lt.y+vt,lt.z+Math.sin(Q)*Mt),lt.x+=et*4.5;let rt=_t.x>-.416&&Y>.59;return B.position.copy(_t.applyMatrix4(e.matrixWorld)),V.set(0,1,0).applyQuaternion(e.quaternion),B.up.set(0,1,0).lerp(V,St),B.lookAt(lt.applyMatrix4(e.matrixWorld)),B.up.set(0,1,0),B.near=L(.15,.0025,et),B.far=L(340,12,et),B.updateProjectionMatrix(),rt}}function k1(r){let t=r.querySelector(".cargo-toggle"),e=r.querySelector(".cargo-index"),n=[...document.querySelectorAll("[data-atlas-select]")],i=!1;n.forEach(o=>{let a=document.createElement("button");a.type="button",a.innerHTML=o.innerHTML,a.addEventListener("click",()=>{s(!1),o.click(),o.focus({preventScroll:!0})}),e.append(a)});function s(o){i=o,r.classList.toggle("show-cargo",i),e.inert=!i,t.setAttribute("aria-expanded",String(i)),t.textContent=i?"Close projects \xD7":"Explore cargo \u2197"}r.querySelector("canvas").addEventListener("webglcontextlost",()=>s(!1)),t.hidden=!1,t.addEventListener("click",()=>s(!i)),r.addEventListener("sail",o=>{i&&o.detail>.09&&s(!1)}),document.addEventListener("keydown",o=>{o.key==="Escape"&&i&&(s(!1),t.focus())})}var nf=`
  const vec3 dawnSun = vec3(-0.767, 0.068, -0.638);

  vec3 skyRadiance(vec3 ray, sampler2D panorama, float dawn, vec3 haze, float daylight) {
    float h = max(ray.y, 0.0);
    float azimuth = atan(ray.z, ray.x) / 6.2831853 + 0.5;
    // Compress the vertical extent of the photographed sky to put its cloud
    // ceiling into the low-angle view from the water.
    vec2 uv = vec2(azimuth, 0.51 + asin(min(0.99, h * 2.15)) / 3.1415926);
    vec3 photo = texture2D(panorama, uv).rgb;
    float lum = dot(photo, vec3(0.2126, 0.7152, 0.0722));
    float cloud = smoothstep(0.30, 1.55, lum);
    vec3 day = mix(haze * 0.76, photo * daylight * 0.72, smoothstep(0.01, 0.22, h));
    vec3 horizon = vec3(0.23, 0.265, 0.36);
    vec3 highAir = vec3(0.014, 0.049, 0.077);
    vec3 twilight = mix(highAir, horizon, exp(-h * 14.0));
    twilight *= mix(0.70, 1.15, cloud);
    float facing = max(0.0, dot(ray.xz, dawnSun.xz));
    float glow = pow(facing, 12.0) * exp(-abs(h - dawnSun.y) * 10.0);
    twilight += vec3(0.42, 0.29, 0.21) * glow * mix(0.68, 1.25, cloud);
    twilight += vec3(0.042, 0.036, 0.062) * cloud * smoothstep(0.03, 0.19, h);
    float radius = length(ray - dawnSun);
    twilight += vec3(7.0, 3.3, 1.3) * (1.0 - smoothstep(0.009, 0.012, radius));
    twilight += vec3(0.59, 0.39, 0.24) * exp(-radius * 33.0);
    return mix(day, twilight, dawn);
  }
`;function z1(r,t,e){let n=e.uniforms.uDusk,i={value:0},s=new ie(new js(164,40,20),new Ye({side:Vn,depthWrite:!1,uniforms:{dusk:n,panorama:e.uniforms.uSkyEquirect,haze:e.uniforms.uFogColor,daylight:e.uniforms.uSkyIntensity},vertexShader:`
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
      }`,fragmentShader:`
      varying vec3 direction;
      uniform sampler2D panorama;
      uniform vec3 haze;
      uniform float dusk, daylight;
      ${nf}
      void main() {
        vec3 ray = normalize(direction);
        vec3 light = skyRadiance(ray, panorama, dusk, haze, daylight);
        gl_FragColor = vec4(light, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));s.renderOrder=-50,s.frustumCulled=!1,r.add(s);let o=new Ye({transparent:!0,blending:ki,depthWrite:!1,uniforms:{clock:i,dusk:n},vertexShader:`
      attribute float size;
      attribute vec3 lampColor;
      varying vec3 emission;
      varying float phase;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(size*18./max(1.,-v.z),2.,64.);
        phase=position.x*13.;
        emission=lampColor;
      }`,fragmentShader:`
      uniform float clock,dusk;
      varying float phase;
      varying vec3 emission;
      void main(){
        vec2 p=2.*gl_PointCoord-1.;
        float r=length(p);
        float glow=exp(-8.*r)*.6;
        vec3 c=emission*(glow+2.7*exp(-150.*r*r));
        gl_FragColor=vec4(c,dusk*(.92+.08*sin(clock*2.+phase)));
      }`});function a(d,p){let m=new le;m.setAttribute("position",new Qt(p.flatMap(x=>x.slice(0,3)),3)),m.setAttribute("size",new Qt(p.map(x=>x[3]),1));let g=p.flatMap((x,v)=>new Wt(v%4===0?12575999:16761218).toArray());m.setAttribute("lampColor",new Qt(g,3));let _=new $s(m,o);_.layers.enable(1),d.add(_)}let l=[];for(let d of[-42,-36,-29,-25.2,-21.4,-17.6,-13.8,-10,-6.2,-2.45,1.35,5.15,8.95,12.75,16.55,20.35,24.15,27.95,36,42])l.push([d,5.12,-2.22,18]);for(let d of[-6.2,-2.45,1.35,5.15]){for(let p of[-.45,.45])l.push([d+p,3.48,-2.04,32]);l.push([d+.62,2.99,-.99,24])}for(let d=-44;d<=44;d+=5.5)for(let p of[-.36,0,.36])l.push([d+p,4.44,-10.61,43]);for(let d=-45.5;d<=45.5;d+=6.5)l.push([d,.75,-1.36,18]);l.push([-19.6,6.95,-15,28],[-42,6.4,-27,26],[-1.2,2.2,-14.6,20]),a(r,l);let c=[[-3.82,2.68,0,25]];for(let d of[-1,1]){for(let p=0;p<13;p++)c.push([-4.2+p*.62,.69,d*.95,10]);for(let p=0;p<5;p++)c.push([-4.21+p*.17,1.8,d*.96,12])}a(t,c);let u=new no(11983343,1);u.position.set(4,6,9),r.add(u);let h=[-3.25,3.45].map(d=>{let p=new to(16762769,1,3.8,1.6);return p.position.set(d,1.58,1.25),t.add(p),p}),f=new Wt(5989506);return(d,p,m)=>{let g=1-.5*oe.smootherstep(p,.32,1);n.value=g,i.value=d,u.intensity=.58+g*.54;for(let _ of h)_.intensity=1.4*g;return r.fog.color.copy(e.uniforms.uFogColor.value).lerp(f,g),r.environmentIntensity=m.envIntensity*(1-.51*g),g}}function gi(r,t){let e=Math.sin(r*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Gi(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function Ip(r,t=2.4,e=!1){let n=r.width,i=r.height,s=r.getContext("2d").getImageData(0,0,n,i).data,o=Gi(n,i),a=o.getContext("2d"),l=a.createImageData(n,i),c=l.data,u=(f,d)=>{let p=e?(f%n+n)%n:Math.max(0,Math.min(n-1,f)),m=e?(d%i+i)%i:Math.max(0,Math.min(i-1,d));return s[(m*n+p)*4]/255};for(let f=0;f<i;f++)for(let d=0;d<n;d++){let p=u(d-1,f-1),m=u(d,f-1),g=u(d+1,f-1),_=u(d-1,f),x=u(d+1,f),v=u(d-1,f+1),S=u(d,f+1),T=u(d+1,f+1),b=g+2*x+T-(p+2*_+v),y=-(v+2*S+T-(p+2*m+g)),M=-b*t,A=-y*t,w=1,R=Math.hypot(M,A,w);M/=R,A/=R,w/=R;let P=(f*n+d)*4;c[P]=Math.round((M*.5+.5)*255),c[P+1]=Math.round((A*.5+.5)*255),c[P+2]=Math.round((w*.5+.5)*255),c[P+3]=255}a.putImageData(l,0,0);let h=new Fe(o);return h.colorSpace=hr,h.anisotropy=4,h}function G1(){let e=Gi(3072,768),n=Gi(3072,384*2),i=Gi(3072,384*2),s=e.getContext("2d"),o=n.getContext("2d"),a=i.getContext("2d"),l=f=>(.82-f)/1.42*384,c=s.createLinearGradient(0,0,0,l(0));c.addColorStop(0,"#3d6c9f"),c.addColorStop(.48,"#1d4a7b"),c.addColorStop(1,"#0b2340"),s.fillStyle=c,s.fillRect(0,0,3072,384),s.fillStyle="#b06b24",s.fillRect(0,l(.075),3072,384),s.fillStyle="#081a36",s.fillRect(0,l(.11),3072,l(.075)-l(.11));let u=a.createLinearGradient(0,l(.45),0,l(-.17));u.addColorStop(0,"#bebebe"),u.addColorStop(.58,"#979797"),u.addColorStop(.8,"#525252"),u.addColorStop(1,"#747474"),a.fillStyle=u,a.fillRect(0,0,3072,384),o.fillStyle="#808080",o.fillRect(0,0,3072,384);for(let f=0;f<9;f++){let d=f*48;for(let p=-1;p<22;p++){let m=p*148+f%2*74,g=gi(p,f+8);s.fillStyle=g<.45?"rgba(4,17,26,.055)":"rgba(210,226,223,.034)",s.fillRect(m+1,d+1,147,47),o.fillStyle="#959595",o.fillRect(m,d,2,48),o.fillRect(m,d,148,1),s.fillStyle="rgba(8,17,22,.22)",s.fillRect(m,d+1,147,1),s.fillRect(m+1,d+1,1,47)}}for(let f=0;f<1800;f++){let d=gi(f,19)*3072,p=l(.17)+(gi(f,20)-.5)*72;s.fillStyle=f%4?"rgba(194,186,159,.13)":"rgba(44,29,23,.27)",s.fillRect(d,p,1+20*gi(f,21)**4,.5+gi(f,22))}for(let f=0;f<50;f++){let d=.025+f*.019,p=l(.475+.28*oe.smoothstep(d,.78,.98)),m=d*3072,g=18+gi(f,9)*74,_=1.3+gi(f,13)*5,x=s.createLinearGradient(m,p,m,p+g);x.addColorStop(0,"rgba(102,52,33,.65)"),x.addColorStop(.22,"rgba(133,81,47,.39)"),x.addColorStop(1,"rgba(155,100,65,0)"),s.fillStyle=x,s.beginPath(),s.moveTo(m-_,p),s.lineTo(m+_*1.4,p),s.lineTo(m+1,p+g),s.closePath(),s.fill(),s.fillStyle="#192f3a",s.fillRect(m-_,p,_*2,2.4)}s.lineWidth=3,s.strokeStyle="#d3b985",s.beginPath();for(let f=0;f<=100;f++){let d=f/100,p=l(.39+.048*(1-oe.smoothstep(d,0,.16))+.28*oe.smoothstep(d,.78,.98));f===0?s.moveTo(0,p):s.lineTo(d*3072,p)}s.stroke();for(let f of[e,n,i])f.getContext("2d").drawImage(f,0,0,3072,384,0,384,3072,384);for(let f=0;f<2;f++){let d=(p,m,g)=>{s.save(),s.translate(3072*p,f*384+l(m)),s.scale(f?-1:1,1),g(),s.restore()};d(.166,.225,()=>{s.textAlign="center",s.font="bold 19px monospace",s.fillStyle="#c5ceca",s.fillText("IMO 9482710",0,0)}),d(.52,.155,()=>{s.strokeStyle="#e0ddca",s.lineWidth=2.4,s.beginPath(),s.arc(0,0,9,0,2*Math.PI),s.moveTo(-18,0),s.lineTo(20,0),s.moveTo(20,-8),s.lineTo(20,6),s.moveTo(20,-6),s.lineTo(31,-6),s.moveTo(20,5),s.lineTo(31,5),s.stroke()});for(let p of[.065,.9])d(p,.345,()=>{s.fillStyle="#e0ddca",s.font="bold 10px monospace";for(let m=0;m<6;m++)s.fillRect(0,m*13,5,1.4),s.fillText(String(12-m),7,m*13+2)})}let h=new Fe(e);return h.colorSpace=ve,h.anisotropy=8,{map:h,roughnessMap:new Fe(i),normalMap:Ip(n,1.25)}}function V1(r){let s=[["#78acb8","#245c79","#f7f4e8","MAERSK","MSKU 482761 4"],["#424957","#172131","#f2d21d","MSC","MSCU 638751 2"],["#142d70","#091a45","#f7f4e8","CMA CGM","CMAU 947261 5"],["#a6494d","#592731","#f7f4e8","HAPAG-LLOYD","HLXU 482715 6"],["#13806b","#0a473e","#f7f4e8","EVERGREEN","EISU 631452 8"],["#a53964","#6c113d","#f7f4e8","ONE","ONEU 729104 1"],["#414663","#091c41","#f7f4e8","COSCO SHIPPING","COSU 381264 9"],["#0d2a6b","#061538","#8fd3ff","FORMCEPT","FCPT 347820 1"]],o=Gi(1024,1024),a=Gi(1024,1024),l=o.getContext("2d"),c=a.getContext("2d");s.forEach(([d,p,m,g,_],x)=>{let v=x*128;l.save(),l.translate(0,v),l.fillStyle=d,l.fillRect(0,0,1024,128),c.fillStyle="#bababa",c.fillRect(0,v,1024,128);let S=l.createLinearGradient(0,0,0,128);S.addColorStop(0,"rgba(17,22,22,.38)"),S.addColorStop(.085,"rgba(240,231,205,.14)"),S.addColorStop(.65,"rgba(237,216,187,.02)"),S.addColorStop(1,"rgba(28,24,21,.29)"),l.fillStyle=S,l.fillRect(0,0,1e3,128),l.save(),l.translate(30,38),l.scale(1.63,1),l.fillStyle=m,l.beginPath(),l.moveTo(0,27),l.lineTo(14,0),l.lineTo(22,0),l.lineTo(8,27),l.closePath(),l.moveTo(13,27),l.lineTo(26,2),l.lineTo(29,11),l.lineTo(21,27),l.closePath(),l.fill(),l.font=g.length>9?"bold 25px Arial":"bold 30px Arial",l.fillText(g,36,26,212),l.restore(),l.fillStyle=m,l.font="bold 11px monospace",l.fillText(_,476,30,112),l.fillText("45G1",476,43),l.fillRect(477,50,27,1.5),l.font="8px monospace",l.fillText("MAX GR. 30 480 KG",464,97);for(let T of[14,587]){l.fillStyle=p,l.fillRect(T,11,12,16);for(let b=13;b<26;b+=3)l.fillStyle=d,l.fillRect(T+1,b,10,1)}l.fillStyle=p,l.fillRect(705,3,3,122);for(let T of[622,716]){l.strokeStyle=p,l.lineWidth=2;for(let b of[14,40,66,92])l.strokeRect(T,b,77,17)}l.fillStyle=m,l.font="bold 10px monospace",l.fillText(_.slice(0,4),732,34),l.fillText(_.slice(5),732,46),l.fillRect(636,91,18,15),l.fillStyle=p;for(let T=0;T<4;T++)l.fillRect(638,94+T*3,13,1);l.fillStyle="#aab0a7";for(let T of[634,684,724,777]){l.fillRect(T,5,3,118);for(let b of[8,35,87,119])l.fillRect(T-3,b,9,2)}for(let T=0;T<1150;T++){let b=gi(T,x+1)*999,y=gi(T,x+43)**2*29,M=T%2?y:128-y;l.fillStyle=T%4?"rgba(70,44,30,.38)":"rgba(235,220,193,.5)",l.fillRect(b,M,.6+gi(T,30)*5,1),T%9===0&&(l.fillStyle="rgba(74,40,24,.15)",l.fillRect(b,M,1.4,3+gi(T,51)*23))}l.fillStyle="#9ea8a5",l.fillRect(1e3,0,14,128),c.fillStyle="#757575",c.fillRect(1e3,v,14,128),l.fillStyle=p,l.fillRect(1014,0,10,128),l.restore()});let u=new Fe(o);u.colorSpace=ve,u.anisotropy=8;let h=new Fe(a);h.anisotropy=8;let f=r.load("assets/corrugated_nor.jpg");return f.wrapS=f.wrapT=Gn,f.repeat.set(3,8),f.anisotropy=8,{map:u,roughnessMap:h,normalMap:f}}function Lp(r="#cfd8e3",t=2,e=2){let i=Gi(512,512),s=Gi(512,512),o=i.getContext("2d"),a=s.getContext("2d");o.fillStyle=r,o.fillRect(0,0,512,512),a.fillStyle="#808080",a.fillRect(0,0,512,512);let l=4,c=4,u=512/l,h=512/c;for(let p=0;p<c;p++)for(let m=0;m<l;m++){let g=(gi(m+7,p+13)-.5)*14;o.fillStyle=g>=0?`rgba(255, 255, 255, ${(g/255).toFixed(3)})`:`rgba(16, 24, 38, ${(-g/140).toFixed(3)})`,o.fillRect(m*u+2,p*h+2,u-4,h-4),o.fillStyle="rgba(20, 28, 42, 0.14)",o.fillRect(m*u,p*h,u,2),o.fillRect(m*u,p*h,2,h),a.strokeStyle="#3c3c3c",a.lineWidth=3,a.strokeRect(m*u+1.5,p*h+1.5,u-3,h-3)}for(let p=0;p<36;p++){let m=gi(p,9)*512,g=gi(p,21)*512,_=18+gi(p,31)*48,x=o.createLinearGradient(0,g,0,g+_);x.addColorStop(0,"rgba(22, 32, 48, 0.08)"),x.addColorStop(1,"rgba(22, 32, 48, 0)"),o.fillStyle=x,o.fillRect(m,g,2,_)}let f=new Fe(i);f.colorSpace=ve,f.wrapS=f.wrapT=Gn,f.repeat.set(t,e),f.anisotropy=4;let d=Ip(s,1.9,!0);return d.wrapS=d.wrapT=Gn,d.repeat.set(t,e),{map:f,normalMap:d}}function Lb(){let e=Gi(2048,1024),n=e.getContext("2d");n.setTransform(2048/56,0,0,1024/13,0,0);let i=h=>h+28,s=h=>h+14.3,o=(h,f,d,p,m=.06,g="rgba(232,228,212,.62)")=>{n.strokeStyle=g,n.lineWidth=m,n.beginPath(),n.moveTo(i(h),s(f)),n.lineTo(i(d),s(p)),n.stroke()},a=(h,f,d,p,m)=>{n.fillStyle=m,n.fillRect(i(h),s(f),d-h,p-f)};a(-19,-12.5,-13.5,-10.8,"rgba(210,214,220,.07)"),a(6.5,-13.2,14,-11.1,"rgba(12,18,26,.08)"),a(-27,-8.9,-14,-8.1,"rgba(220,220,212,.05)"),a(15,-5.9,27,-5.2,"rgba(10,16,24,.07)");for(let h=-9;h<=9;h++){let f=h*1.55-.775;o(f,-4.83,f,-9.55,.03,"rgba(226,224,208,.34)")}for(let h=0;h<=6;h++){let f=-4.83-h*.78;o(-13.18,f,13.18,f,.03,"rgba(226,224,208,.34)")}n.fillStyle="rgba(216,178,74,.58)",n.font='700 0.46px "Martian Mono", monospace',n.textAlign="center",n.textBaseline="middle";for(let h=0;h<6;h++)n.fillText(String.fromCharCode(65+h),i(-14),s(-5.2-h*.78)),n.fillText(String(h+1).padStart(2,"0"),i(14),s(-5.2-h*.78));o(-28,-3.56,28,-3.56,.07,"rgba(234,230,214,.6)"),o(-28,-4.88,28,-4.88,.07,"rgba(234,230,214,.52)"),o(-28,-1.8,28,-1.8,.075,"rgba(216,178,74,.62)");for(let h=-27;h<28;h+=2.6)o(h,-4.22,h+1.35,-4.22,.075,"rgba(216,178,74,.66)");for(let h=-3.68;h>-4.82;h-=.25)a(8.1,h-.12,9.5,h,"rgba(236,232,218,.52)");let l=(h,f,d=1)=>{n.fillStyle="rgba(216,178,74,.72)",n.beginPath(),n.moveTo(i(h+d*.55),s(f)),n.lineTo(i(h+d*.08),s(f-.26)),n.lineTo(i(h+d*.08),s(f-.1)),n.lineTo(i(h-d*.48),s(f-.1)),n.lineTo(i(h-d*.48),s(f+.1)),n.lineTo(i(h+d*.08),s(f+.1)),n.lineTo(i(h+d*.08),s(f+.26)),n.closePath(),n.fill()};for(let h of[-24.5,-16.5,-2.6,3.6,15.2,23.4])l(h,-4.22,1);for(let h of[-20.5,10.8,19.4])l(h,-3.86,1);n.save(),n.fillStyle="rgba(234,230,216,.58)",n.textAlign="center",n.textBaseline="middle",n.font='800 0.58px "Bricolage Grotesque", Arial, sans-serif',n.fillText("BERTH 04",i(5.6),s(-2.64)),n.fillStyle="rgba(232,228,214,.4)",n.font='800 1.02px "Bricolage Grotesque", Arial, sans-serif',n.fillText("FORMCEPT TERMINAL",i(-1.4),s(-10.45)),n.fillStyle="rgba(216,178,74,.55)",n.font='700 0.4px "Martian Mono", monospace',n.fillText("KEEP CLEAR",i(-8.4),s(-2.64)),n.restore(),o(3,-2.98,8.2,-2.98,.045,"rgba(234,230,216,.45)"),o(-10.4,-2.86,-6.4,-2.86,.04,"rgba(216,178,74,.45)");for(let h=-24.5;h<=24.5;h+=5.45){n.fillStyle="rgba(11,16,22,.7)",n.fillRect(i(h-.22),s(-1.53),.44,.17),n.fillStyle="rgba(150,160,170,.35)";for(let f=0;f<4;f++)n.fillRect(i(h-.17+f*.1),s(-1.51),.035,.13)}for(let[h,f]of[[-22,-2.55],[-15.2,-11.6],[-6.4,-2.42],[1.9,-11.7],[11.4,-2.5],[19.2,-6.2],[24.8,-10.9]])n.strokeStyle="rgba(14,20,28,.55)",n.lineWidth=.045,n.beginPath(),n.arc(i(h),s(f),.3,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(14,20,28,.32)",n.lineWidth=.025,n.beginPath(),n.arc(i(h),s(f),.2,0,Math.PI*2),n.stroke(),o(h-.2,f,h+.2,f,.02,"rgba(14,20,28,.3)"),o(h,f-.2,h,f+.2,.02,"rgba(14,20,28,.3)");let c=(()=>{let h=1729;return()=>(h=h*16807%2147483647)/2147483647})();for(let h=0;h<46;h++){let f=-27+c()*54,d=-13.6+c()*12,p=.3+c()**2*1.5,m=.12+c()**2*.6;n.save(),n.translate(i(f),s(d)),n.rotate(c()*3.1),n.fillStyle=`rgba(8,12,18,${(.04+c()*.09).toFixed(3)})`,n.beginPath(),n.ellipse(0,0,p,m,0,0,Math.PI*2),n.fill(),n.restore()}for(let h=0;h<26;h++){let f=-3.78-c()*.8,d=-27+c()*50,p=1.2+c()*3.2;n.strokeStyle=`rgba(8,10,14,${(.04+c()*.05).toFixed(3)})`,n.lineWidth=.03+c()*.03,n.beginPath(),n.moveTo(i(d),s(f)),n.lineTo(i(d+p),s(f+(c()-.5)*.06)),n.stroke()}for(let h=0;h<18;h++){let f=-27+c()*54,d=-13.5+c()*11.5;n.strokeStyle="rgba(8,12,18,.22)",n.lineWidth=.018,n.beginPath(),n.moveTo(i(f),s(d));for(let p=0;p<5;p++)f+=(c()-.5)*1.3,d+=(c()-.5)*.7,n.lineTo(i(f),s(d));n.stroke()}n.globalCompositeOperation="destination-out";for(let h=0;h<900;h++){let f=-28+c()*56,d=-14.3+c()*13;n.fillStyle=`rgba(0,0,0,${(.15+c()*.55).toFixed(3)})`,n.beginPath(),n.ellipse(i(f),s(d),.02+c()**2*.16,.012+c()**2*.06,c()*3,0,Math.PI*2),n.fill()}n.globalCompositeOperation="source-over";let u=new Fe(e);return u.colorSpace=ve,u.anisotropy=8,u}function Db(){let e=Gi(1024,256),n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#a3abb4"),i.addColorStop(.28,"#7d8892"),i.addColorStop(.4,"#55635f"),i.addColorStop(.58,"#2c3b3a"),i.addColorStop(1,"#0e1a1d"),n.fillStyle=i,n.fillRect(0,0,1024,256);let s=(()=>{let l=99;return()=>(l=l*16807%2147483647)/2147483647})();for(let l=0;l<260;l++){let c=s()*1024,u=s()*256*.55,h=10+s()*70,f=2+s()*18;n.fillStyle=s()>.5?`rgba(228,234,240,${(s()*.07).toFixed(3)})`:`rgba(20,30,40,${(s()*.12).toFixed(3)})`,n.fillRect(c,u,h,f)}for(let l=0;l<1024;l+=128)n.fillStyle="rgba(10,16,22,.42)",n.fillRect(l,0,2,256),n.fillStyle="rgba(235,240,245,.16)",n.fillRect(l+2,0,1,256);n.fillStyle="rgba(10,16,22,.32)",n.fillRect(0,86,1024,2);for(let l=32;l<1024;l+=64)for(let c of[22,56])n.fillStyle="rgba(14,22,30,.5)",n.beginPath(),n.arc(l,c,3,0,Math.PI*2),n.fill(),n.fillStyle="rgba(210,96,60,.34)",n.fillRect(l-1,c,2,12+s()*26);for(let l=0;l<150;l++){let c=s()*1024,u=78+s()*70;n.fillStyle=s()>.45?`rgba(38,62,48,${(s()*.34).toFixed(3)})`:`rgba(96,96,68,${(s()*.26).toFixed(3)})`,n.beginPath(),n.ellipse(c,u,6+s()*30,2+s()*12,0,0,Math.PI*2),n.fill()}let o=n.createLinearGradient(0,62,0,110);o.addColorStop(0,"rgba(26,42,36,0)"),o.addColorStop(1,"rgba(18,30,28,.62)"),n.fillStyle=o,n.fillRect(0,62,1024,50);for(let l=0;l<22;l++){let c=s()*1024,u=6+s()*26,h=26+s()*56,f=n.createLinearGradient(c,u,c,u+h);f.addColorStop(0,`rgba(128,66,38,${(.26+s()*.3).toFixed(3)})`),f.addColorStop(1,"rgba(128,66,38,0)"),n.fillStyle=f,n.fillRect(c,u,2+s()*3,h)}n.save(),n.globalAlpha=.32,n.fillStyle="#eef2f4",n.font='800 66px "Bricolage Grotesque", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("04",310,46),n.fillText("04",822,46),n.restore();let a=new Fe(e);return a.colorSpace=ve,a.wrapS=Gn,a.anisotropy=8,a}function Nb(){let t=Gi(256,256),e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256);let n=(s,o,a,l,c=1)=>{e.save(),e.translate(s,o),e.scale(a/128,l/128);let u=e.createRadialGradient(0,0,12,0,0,128);u.addColorStop(0,`rgba(255,255,255,${c})`),u.addColorStop(.72,`rgba(255,255,255,${c*.86})`),u.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=u,e.beginPath(),e.arc(0,0,128,0,Math.PI*2),e.fill(),e.restore()};n(128,132,108,62),n(82,116,62,42,.9),n(176,148,68,40,.8),n(134,100,52,28,.7);let i=new Fe(t);return i.anisotropy=4,i}function Fb(){let t=Gi(128,128),e=t.getContext("2d"),n=e.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);n.addColorStop(0,"rgba(255,255,255,.9)"),n.addColorStop(.35,"rgba(255,255,255,.32)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,128,128);let i=new Fe(t);return i.colorSpace=ve,i}function H1(r){let t=r.load("assets/concrete_diff.jpg");t.colorSpace=ve,t.wrapS=t.wrapT=Gn,t.repeat.set(24,10),t.anisotropy=8;let e=r.load("assets/concrete_nor.jpg");e.wrapS=e.wrapT=Gn,e.repeat.set(24,10),e.anisotropy=4;let n=r.load("assets/corrugated_diff.jpg");n.colorSpace=ve,n.wrapS=n.wrapT=Gn,n.repeat.set(4,2);let i=r.load("assets/corrugated_nor.jpg");i.wrapS=i.wrapT=Gn,i.repeat.set(4,2);let s=Lp("#bcc7d4",2,2),o=Db();return o.repeat.set(12,1),o.wrapS=Gn,{map:t,normalMap:e,corrDiff:n,corrNor:i,steelMap:s.map,steelNor:s.normalMap,wallMap:o,yardDecal:Lb(),puddleMask:Nb(),glowTex:Fb()}}function W1(){let t=Gi(256,256),e=t.getContext("2d"),n=e.createImageData(256,256),i=n.data,s=[[2,3,.3,.4],[-4,2,.24,1.7],[5,-6,.18,2.8],[-7,-5,.14,.9],[9,4,.1,4.1],[-11,8,.08,2.2]],o=Math.PI*2;for(let l=0;l<256;l++){let c=l/256;for(let u=0;u<256;u++){let h=u/256,f=.5;for(let[m,g,_,x]of s)f+=Math.sin(o*(m*h+g*c)+x)*_*.45;let d=Math.max(0,Math.min(255,Math.round(f*255))),p=(l*256+u)*4;i[p]=i[p+1]=i[p+2]=d,i[p+3]=255}}e.putImageData(n,0,0);let a=Ip(t,2.3,!0);return a.wrapS=a.wrapT=Gn,a}var rf=class extends zl{constructor(t){super(t),this.type=dn}parse(t){let o=function(M,A){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(A||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(A||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(A||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(A||""))}},h=function(M,A,w){A=A||1024;let P=M.pos,z=-1,O=0,X="",J=String.fromCharCode.apply(null,new Uint16Array(M.subarray(P,P+128)));for(;0>(z=J.indexOf(`
`))&&O<A&&P<M.byteLength;)X+=J,O+=J.length,P+=128,J=String.fromCharCode.apply(null,new Uint16Array(M.subarray(P,P+128)));return-1<z?(w!==!1&&(M.pos+=O+z+1),X+J.slice(0,z)):!1},f=function(M){let A=/^#\?(\S+)/,w=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,z=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},X,J;for((M.pos>=M.byteLength||!(X=h(M)))&&o(1,"no header found"),(J=X.match(A))||o(3,"bad initial token"),O.valid|=1,O.programtype=J[1],O.string+=X+`
`;X=h(M),X!==!1;){if(O.string+=X+`
`,X.charAt(0)==="#"){O.comments+=X+`
`;continue}if((J=X.match(w))&&(O.gamma=parseFloat(J[1])),(J=X.match(R))&&(O.exposure=parseFloat(J[1])),(J=X.match(P))&&(O.valid|=2,O.format=J[1]),(J=X.match(z))&&(O.valid|=4,O.height=parseInt(J[1],10),O.width=parseInt(J[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||o(3,"missing format specifier"),O.valid&4||o(3,"missing image size specifier"),O},d=function(M,A,w){let R=A;if(R<8||R>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);R!==(M[2]<<8|M[3])&&o(3,"wrong scanline width");let P=new Uint8Array(4*A*w);P.length||o(4,"unable to allocate buffer space");let z=0,O=0,X=4*R,J=new Uint8Array(4),H=new Uint8Array(X),ot=w;for(;ot>0&&O<M.byteLength;){O+4>M.byteLength&&o(1),J[0]=M[O++],J[1]=M[O++],J[2]=M[O++],J[3]=M[O++],(J[0]!=2||J[1]!=2||(J[2]<<8|J[3])!=R)&&o(3,"bad rgbe scanline format");let K=0,D;for(;K<X&&O<M.byteLength;){D=M[O++];let Ct=D>128;if(Ct&&(D-=128),(D===0||K+D>X)&&o(3,"bad scanline data"),Ct){let Ut=M[O++];for(let nt=0;nt<D;nt++)H[K++]=Ut}else H.set(M.subarray(O,O+D),K),K+=D,O+=D}let st=R;for(let Ct=0;Ct<st;Ct++){let Ut=0;P[z]=H[Ct+Ut],Ut+=R,P[z+1]=H[Ct+Ut],Ut+=R,P[z+2]=H[Ct+Ut],Ut+=R,P[z+3]=H[Ct+Ut],z+=4}ot--}return P},p=function(M,A,w,R){let P=M[A+3],z=Math.pow(2,P-128)/255;w[R+0]=M[A+0]*z,w[R+1]=M[A+1]*z,w[R+2]=M[A+2]*z,w[R+3]=1},m=function(M,A,w,R){let P=M[A+3],z=Math.pow(2,P-128)/255;w[R+0]=us.toHalfFloat(Math.min(M[A+0]*z,65504)),w[R+1]=us.toHalfFloat(Math.min(M[A+1]*z,65504)),w[R+2]=us.toHalfFloat(Math.min(M[A+2]*z,65504)),w[R+3]=us.toHalfFloat(1)},g=new Uint8Array(t);g.pos=0;let _=f(g),x=_.width,v=_.height,S=d(g.subarray(g.pos),x,v),T,b,y;switch(this.type){case Hn:y=S.length/4;let M=new Float32Array(y*4);for(let w=0;w<y;w++)p(S,w*4,M,w*4);T=M,b=Hn;break;case dn:y=S.length/4;let A=new Uint16Array(y*4);for(let w=0;w<y;w++)m(S,w*4,A,w*4);T=A,b=dn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:v,data:T,header:_.string,gamma:_.gamma,exposure:_.exposure,type:b,colorSpace:Ys,minFilter:we,magFilter:we,generateMipmaps:!1,flipY:!0}}setDataType(t){return this.type=t,this}};var bi={0:{sunDir:new q(-.62,.24,-.74).normalize(),sunColor:new Wt(15660283),sunIntensity:2.1,fogColor:new Wt(10663636),fogDensity:.021,bgIntensity:.85,envIntensity:.92,hemiSky:new Wt(14412024),hemiGround:new Wt(1780810),hemiIntensity:1.25},1:{sunDir:new q(-.76,.14,-.63).normalize(),sunColor:new Wt(12900594),sunIntensity:1.75,fogColor:new Wt(3426412),fogDensity:.018,bgIntensity:.42,envIntensity:.65,hemiSky:new Wt(8165306),hemiGround:new Wt(1318187),hemiIntensity:.95},2:{sunDir:new q(-.48,.42,-.77).normalize(),sunColor:new Wt(16775922),sunIntensity:3.1,fogColor:new Wt(12900332),fogDensity:.017,bgIntensity:1.05,envIntensity:.93,hemiSky:new Wt(15134971),hemiGround:new Wt(1782873),hemiIntensity:1.02}};function Ub(r=256,t=128){let e=new Float32Array(r*t*4),n=bi[2].sunDir,i=new Wt(1785734),s=new Wt(12769778),o=new Wt(464434);for(let l=0;l<t;l++){let c=(l+.5)/t,u=Math.PI*(1-c),h=Math.sin(u),f=Math.cos(u);for(let d=0;d<r;d++){let p=(d+.5)/r,m=2*Math.PI*p,g=h*Math.sin(m),_=f,x=h*Math.cos(m),v=0,S=0,T=0;if(_>=0){let y=Math.pow(_,.55);v=s.r+(i.r-s.r)*y,S=s.g+(i.g-s.g)*y,T=s.b+(i.b-s.b)*y;let M=Math.max(0,g*n.x+_*n.y+x*n.z),A=Math.pow(M,18)*1.6+Math.pow(M,220)*9;v+=A,S+=A*.98,T+=A*.94}else{let y=Math.pow(-_,.45);v=s.r*.45+(o.r-s.r*.45)*y,S=s.g*.48+(o.g-s.g*.48)*y,T=s.b*.52+(o.b-s.b*.52)*y}let b=(l*r+d)*4;e[b]=v,e[b+1]=S,e[b+2]=T,e[b+3]=1}}let a=new Vr(e,r,t,Wn,Hn);return a.mapping=ao,a.magFilter=we,a.minFilter=we,a.needsUpdate=!0,a}function X1(r,t,e){let n=new Ma(r);n.compileEquirectangularShader();let i=Ub(),s=n.fromEquirectangular(i).texture;t.background=i,t.backgroundBlurriness=.02,t.environment=s;let o={equirect:i,pmremTex:s};return new rf().load(window.portfolioAssets?.["assets/coastal_sky_1k.hdr"]||"assets/coastal_sky_1k.hdr",l=>{l.mapping=ao,l.magFilter=we,l.minFilter=we;let c=n.fromEquirectangular(l).texture;o.equirect=l,o.pmremTex=c,t.background=l,t.environment=c,i.dispose(),s.dispose(),n.dispose(),e&&e(l)},void 0,()=>{n.dispose()}),o}var q1=`
  uniform sampler2D sceneDepth;
  uniform mat4 inverseProjection;
  uniform vec2 focalScale;
  uniform bool shadeContacts;

  vec3 surfaceAt(vec2 uv) {
    float depth = texture2D(sceneDepth, uv).r;
    vec4 view = inverseProjection * vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    return view.xyz / view.w;
  }

  float contactVisibility(vec2 uv) {
    vec3 p = surfaceAt(uv);
    vec3 n = cross(dFdx(p), dFdy(p));
    n *= inversesqrt(max(1e-12, dot(n,n)));
    if (-p.z > 96.0) return 1.0;
    float radius = clamp(-p.z * .043, .022, .62);
    vec2 extent = radius * focalScale / max(.01, -p.z);
    float occlusion = 0.0;
    // Six opposing pairs avoid a directional bias at railings and facades.
    vec2 dir = vec2(.924,.383);
    const mat2 turn = mat2(-.737,.676,-.676,-.737);
    for (int i=0; i<6; ++i) {
      float ring = .15 + float(i) * .145;
      for (int side=0; side<2; ++side) {
        vec2 tap = uv + (side==0 ? dir : -dir) * extent * ring;
        vec3 delta = surfaceAt(clamp(tap,0.0,1.0)) - p;
        float lengthSq = dot(delta,delta);
        float horizon = max(0., dot(n,delta) - .024 * radius) * inversesqrt(max(lengthSq,1e-10));
        occlusion += horizon * (1. - smoothstep(.12,1., lengthSq/(radius*radius)));
      }
      dir = turn * dir;
    }
    return clamp(1.0 - occlusion * .20, .48, 1.);
  }
`;function Y1(r,t,e){let n=r.getContext(),i=r.capabilities.isWebGL2,s=n.getExtension("WEBGL_debug_renderer_info"),o=s?String(n.getParameter(s.UNMASKED_RENDERER_WEBGL)||""):"",a=/swiftshader|llvmpipe|software/i.test(o),l=new An(t,e,{type:dn,format:Wn,minFilter:we,magFilter:we,depthBuffer:!0,stencilBuffer:!1,depthTexture:new ur(t,e,zi),samples:i&&!a?Math.min(4,r.capabilities.maxSamples):0}),c=Math.max(64,Math.floor(t*.25)),u=Math.max(64,Math.floor(e*.25)),h=new An(c,u,{type:dn,format:Wn,minFilter:we,magFilter:we,depthBuffer:!1}),f=new An(c,u,{type:dn,format:Wn,minFilter:we,magFilter:we,depthBuffer:!1}),d=new le;d.setAttribute("position",new Qt([-1,-1,0,3,-1,0,-1,3,0],3));let p=new Zs,m=new eo(-1,1,1,-1,0,1),g=new Ye({depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:l.texture},uThreshold:{value:1.15}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tScene;
      uniform float uThreshold;
      void main() {
        vec3 col = texture2D(tScene, vUv).rgb;
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        float soft = clamp((luma - uThreshold) / max(luma, 0.001), 0.0, 1.0);
        gl_FragColor = vec4(col * soft, 1.0);
      }
    `}),_=new Ye({depthTest:!1,depthWrite:!1,uniforms:{tTex:{value:h.texture},uTexel:{value:new Ft(1/c,1/u)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tTex;
      uniform vec2 uTexel;
      void main() {
        vec2 o = uTexel * 1.5;
        vec3 sum = texture2D(tTex, vUv).rgb * 0.28;
        sum += texture2D(tTex, vUv + vec2(o.x, o.y)).rgb * 0.18;
        sum += texture2D(tTex, vUv + vec2(-o.x, o.y)).rgb * 0.18;
        sum += texture2D(tTex, vUv + vec2(o.x, -o.y)).rgb * 0.18;
        sum += texture2D(tTex, vUv + vec2(-o.x, -o.y)).rgb * 0.18;
        gl_FragColor = vec4(sum, 1.0);
      }
    `}),x=new Ye({depthTest:!1,depthWrite:!1,uniforms:{tScene:{value:l.texture},tBloom:{value:f.texture},sceneDepth:{value:l.depthTexture},inverseProjection:{value:new ue},focalScale:{value:new Ft},shadeContacts:{value:!0},uBloomStrength:{value:.22},uTime:{value:0},uDofBlur:{value:0},uTexel:{value:new Ft(1/t,1/e)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = position.xy * 0.5 + 0.5;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D tScene;
      uniform sampler2D tBloom;
      uniform float uBloomStrength;
      uniform float uTime;
      uniform float uDofBlur;
      uniform vec2 uTexel;

      ${q1}

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      vec3 aces(vec3 x) {
        return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
      }

      void main() {
        vec3 col = texture2D(tScene, vUv).rgb;

        if (uDofBlur > 0.01) {
          float rad = smoothstep(0.25, 0.78, length(vUv - 0.5));
          vec2 off = uTexel * (uDofBlur * rad * 1.8);
          vec3 blurSample = (
            texture2D(tScene, vUv + off).rgb +
            texture2D(tScene, vUv - off).rgb +
            texture2D(tScene, vUv + vec2(off.x, -off.y)).rgb +
            texture2D(tScene, vUv + vec2(-off.x, off.y)).rgb
          ) * 0.25;
          col = mix(col, blurSample, rad * uDofBlur * 0.55);
        }

        if (shadeContacts) col *= contactVisibility(vUv);
        vec3 bloom = texture2D(tBloom, vUv).rgb;
        col += bloom * uBloomStrength;
        // Separate the quay and skyline with a cool marine layer. The sky
        // dome has no depth and the near-field vessel stays clear.
        float range = -surfaceAt(vUv).z;
        float mist = smoothstep(17., 42., range) * (1. - smoothstep(125., 160., range));
        col = mix(col, vec3(.070,.087,.109), mist*.48);
        float luma=dot(col,vec3(.2126,.7152,.0722));
        // Roll off bright paint and retain color in the shaded steel.
        col=mix(vec3(luma),col,.84);
        col += vec3(.002,.006,.005) * (1.-smoothstep(.0,.17,luma));
        col=aces(max(vec3(0.),col*vec3(.80,.83,.78)-.008));

        float vig = 1.0 - smoothstep(.30,.77,length(vUv-.5));
        col *= mix(0.87, 0.96, vig);

        float grain = (hash12(gl_FragCoord.xy + fract(uTime) * 137.0) - 0.5) * 0.005;
        col = clamp(col + grain, 0.0, 1.0);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `}),v=new ie(d,x);p.add(v);function S(y,M,A){A==="low"&&l.samples&&(l.dispose(),l.samples=0);let w=Math.max(2,Math.floor(y)),R=Math.max(2,Math.floor(M));l.setSize(w,R);let P=Math.max(64,Math.floor(w*.25)),z=Math.max(64,Math.floor(R*.25));h.setSize(P,z),f.setSize(P,z),_.uniforms.uTexel.value.set(1/P,1/z),x.uniforms.uTexel.value.set(1/w,1/R)}function T(y,M,A,w,R,P){r.toneMapping=ji,r.setRenderTarget(l),r.clear(),r.render(y,M),A==="high"&&(v.material=g,r.setRenderTarget(h),r.render(p,m),v.material=_,r.setRenderTarget(f),r.render(p,m)),x.uniforms.uBloomStrength.value=A==="high"?R:0,x.uniforms.shadeContacts.value=A!=="low",x.uniforms.inverseProjection.value.copy(M.projectionMatrixInverse);let z=M.projectionMatrix.elements;x.uniforms.focalScale.value.set(.5*z[0],.5*z[5]),x.uniforms.uTime.value=w,x.uniforms.uDofBlur.value=P,v.material=x,r.setRenderTarget(null),r.render(p,m)}function b(){l.dispose(),h.dispose(),f.dispose(),d.dispose(),g.dispose(),_.dispose(),x.dispose()}return{setSize:S,render:T,dispose:b}}function Z1(r=!1){let e=typeof navigator<"u"&&navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2?"low":r?"medium":"high",n=16,i=0;function s(){let a=typeof window<"u"&&window.devicePixelRatio||1;return e==="high"?Math.min(Math.max(a,1.35),2):e==="medium"?Math.min(a,1.25):1}function o(a,l){a<=0||a>250||(n=n*.92+a*.08,e==="high"&&n>39?(i++,i>45&&(e="medium",i=0,l(e))):e==="medium"&&n>52?(i++,i>45&&(e="low",i=0,l(e))):i=Math.max(0,i-1))}return{get tier(){return e},maxDpr:s,sample:o}}function sf(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new le;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let h=r[u],f=0,d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,h=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=r[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=$1(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let m=0;m<o[u].length;++m)d.push(o[u][m][f]);let p=$1(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function $1(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new Re(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let h=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let m=u.getComponent(f,p);a.setComponent(f+h,p,m)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var J1=`
  vec3 pressureWave(vec2 p, float bow, float beam, float spread, float decay) {
    float aft = bow - p.x;
    if (aft <= 0. || aft > 30.) return vec3(0.);
    float run = min(aft, 1.);
    float gain = run*run*(3.-2.*run);
    float falloff = exp(-decay*aft);
    float width = beam + .026*aft;
    float lateral = abs(p.y) - beam - spread*aft;
    float t = lateral / width;
    if (abs(t) > 5.) return vec3(0.);
    float crest = exp(-t*t);
    float trough = .42*exp(-.72*(t+1.65)*(t+1.65));
    float wave = (crest-trough)*falloff;
    float slope = (-2.*t*crest + 1.44*(t+1.65)*trough)*gain*falloff/width;
    float dx = slope*(spread+.026*t) + wave*(decay*gain-6.*run*(1.-run));
    return vec3(wave*gain, dx, slope*sign(p.y));
  }
`;var Dp=[[.88,.47,.16,15,.11],[.62,-.78,.14,9.6,.072],[-.45,.89,.11,6.2,.045],[.94,-.34,.1,4,.03],[-.78,-.62,.08,2.5,.017],[.25,.97,.07,1.5,.01],[-.92,.39,.06,.9,.006],[.52,-.85,.05,.55,.004]];function Ob(r,t,e){let n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}function po(r,t,e,n=1){let i=Ob(-1.4,3.8,t),s=0;for(let o=0;o<4;o++){let[a,l,,c,u]=Dp[o],h=Math.PI*2/c,f=Math.sqrt(9.81/h),d=h*(a*r+l*t)-h*f*e;s+=u*n*i*Math.sin(d)}return s}function Bb(r=128){let t=(r+1)*(r+1),e=new Float32Array(t*3),n=[],i=0;for(let o=0;o<=r;o++){let a=o/r*2-1,l=a*16+Math.sign(a)*Math.pow(Math.abs(a),3.1)*90+10+280*a**13;for(let c=0;c<=r;c++){let u=c/r*2-1,h=u*18+Math.sign(u)*Math.pow(Math.abs(u),3.1)*95+280*u**13;e[i++]=h,e[i++]=0,e[i++]=l}}for(let o=0;o<r;o++)for(let a=0;a<r;a++){let l=o*(r+1)+a,c=l+1,u=l+(r+1),h=u+1;n.push(l,u,c,c,u,h)}let s=new le;return s.setAttribute("position",new Re(e,3)),s.setIndex(n),s}function K1(r,t){let e=Dp.map(([A,w,R,P])=>{let z=Math.hypot(A,w);return new ze(A/z,w/z,R,P)}),n=Dp.map(A=>A[4]),i=new An(512,320,{type:dn,minFilter:we,magFilter:we,depthBuffer:!0}),s={uTime:{value:0},uChop:{value:1},uSpeed:{value:1},uVesselCenter:{value:new Ft(0,14)},uVesselHeading:{value:0},uPilot:{value:new Ft},uWaves:{value:e},uAmps:{value:n},uCapillaryMap:{value:r},uSkyEquirect:{value:t},uDusk:{value:1},uSkyIntensity:{value:.9},uPlanarRefl:{value:i.texture},uUsePlanar:{value:0},uReflectionViewProjection:{value:new ue},uSunDir:{value:new q(-.5,.35,-.75).normalize()},uSunColor:{value:new Wt(16054267)},uFogColor:{value:new Wt(10663636)},uFogDensity:{value:.024},uDeepColor:{value:new Wt(532777)},uShallowColor:{value:new Wt(1462870)},uSssColor:{value:new Wt(3772296)}},o=new Ye({uniforms:s,vertexShader:`
      uniform float uTime;
      uniform float uChop;
      uniform float uSpeed, uVesselHeading;
      uniform vec2 uVesselCenter, uPilot;
      ${J1}
      uniform mat4 uReflectionViewProjection;
      uniform vec4 uWaves[8];
      uniform float uAmps[8];

      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec3 vTangentX;
      varying vec3 vTangentZ;
      varying float vWaveHeight;
      varying vec4 vReflCoord;

      void main() {
        vec4 baseWorld = modelMatrix * vec4(position, 1.0);
        float shelter = smoothstep(-1.4, 3.8, baseWorld.z);

        vec3 disp = vec3(0.0);
        vec3 tx = vec3(1.0, 0.0, 0.0);
        vec3 tz = vec3(0.0, 0.0, 1.0);

        for (int i = 0; i < 8; i++) {
          vec4 w = uWaves[i];
          float k = 6.2831853 / w.w;
          float c = sqrt(9.81 / k);
          float a = uAmps[i] * uChop * shelter;
          float q = w.z / max(k * a * 8.0, 0.0001);
          vec2 d = w.xy;
          float phase = k * dot(d, baseWorld.xz) - k * c * uTime;
          float s = sin(phase);
          float co = cos(phase);

          disp.x += q * a * d.x * co;
          disp.y += a * s;
          disp.z += q * a * d.y * co;

          float wa = k * a;
          tx += vec3(-q * wa * d.x * d.x * s, wa * d.x * co, -q * wa * d.x * d.y * s);
          tz += vec3(-q * wa * d.x * d.y * s, wa * d.y * co, -q * wa * d.y * d.y * s);
        }

        vec3 displaced = baseWorld.xyz + disp;
        float cs = cos(uVesselHeading), sn = sin(uVesselHeading);
        mat2 localFrame = mat2(cs, sn, -sn, cs);
        vec3 pressure = .108 * pressureWave(localFrame*(displaced.xz-uVesselCenter), 5.36, .20, .29, .13)
                      + .044 * pressureWave(localFrame*(displaced.xz-uPilot), 1.10, .144, .265, .42);
        pressure *= uSpeed * uSpeed;
        vec2 slope = transpose(localFrame) * pressure.yz;
        displaced.y += pressure.x;
        tx.y += dot(slope, tx.xz);
        tz.y += dot(slope, tz.xz);
        vWorldPos = displaced;
        vTangentX = normalize(tx);
        vTangentZ = normalize(tz);
        vNormal = normalize(cross(vTangentZ, vTangentX));
        vWaveHeight = disp.y;

        vec4 clipPos = projectionMatrix * viewMatrix * vec4(displaced, 1.0);
        vReflCoord = uReflectionViewProjection * vec4(displaced.x, 0.0, displaced.z, 1.0);
        gl_Position = clipPos;
      }
    `,fragmentShader:`
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying vec3 vTangentX;
      varying vec3 vTangentZ;
      varying float vWaveHeight;
      varying vec4 vReflCoord;

      uniform float uTime;
      uniform vec2 uPilot;
      uniform float uSpeed;
      uniform vec2 uVesselCenter;
      uniform float uVesselHeading;
      uniform sampler2D uCapillaryMap;
      uniform sampler2D uSkyEquirect;
      uniform float uSkyIntensity, uDusk;
      uniform sampler2D uPlanarRefl;
      uniform float uUsePlanar;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSssColor;

      float hash(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      // Hull half-beam envelope matching 10.8u sleek vessel
      float hullWidth(float dx) {
        float u = clamp((dx + 5.4) / 10.8, 0.0, 1.0);
        if (u < 0.22) return 0.93 * (0.48 + 0.52 * sin(1.5708 * u / 0.22));
        if (u <= 0.68) return 0.93;
        return 0.93 * pow(max(0.0, cos(1.5708 * (u - 0.68) / 0.32)), 0.72);
      }

      ${nf}

      void main() {
        vec3 toCam = cameraPosition - vWorldPos;
        float dist = length(toCam);
        vec3 V = toCam / max(dist, 0.001);

        // Multi-directional rotated capillary micro-ripples
        float capAtten = mix(0.52,1.0,smoothstep(-1.1,5.5,vWorldPos.z)) / (1.0 + dist * 0.037);
        mat2 rot1 = mat2(0.92, 0.39, -0.39, 0.92);
        mat2 rot2 = mat2(0.79, -0.61, 0.61, 0.79);
        vec2 uv1 = (rot1 * vWorldPos.xz) * 0.22 + vec2(uTime * 0.024, -uTime * 0.018);
        vec2 uv2 = (rot2 * vWorldPos.xz) * 0.54 + vec2(-uTime * 0.032, uTime * 0.021);
        vec3 n1 = texture2D(uCapillaryMap, uv1).xyz * 2.0 - 1.0;
        vec3 n2 = texture2D(uCapillaryMap, uv2).xyz * 2.0 - 1.0;
        vec3 capN = normalize(vec3((n1.xy + n2.xy) * 0.32 * capAtten, 1.0));

        mat3 tbn = mat3(normalize(vTangentX), normalize(vTangentZ), normalize(vNormal));
        vec3 N = normalize(tbn * capN);
        if (N.y < 0.0) N.y = -N.y;

        float NoV = max(dot(N, V), 0.0);
        float fresnel = 0.02 + 0.98 * pow(1.0 - NoV, 5.0);

        // Reflect real coastal HDRI sky + local planar reflection
        vec3 R = reflect(-V, N);
        R.y = abs(R.y);
        vec3 skyRefl = skyRadiance(R, uSkyEquirect, uDusk, uFogColor, uSkyIntensity);
        vec3 keyDir = normalize(mix(uSunDir, dawnSun, uDusk));
        float sunRefl = max(0.0, dot(R, keyDir));
        skyRefl += mix(uSunColor, vec3(1.0, 0.60, 0.30), uDusk) * pow(sunRefl, 850.0) * 2.8;

        if (uUsePlanar > 0.001) {
          vec2 uv = 0.5 + 0.5 * vReflCoord.xy / vReflCoord.w;
          vec2 uvDistorted = uv + N.xz * vec2(0.027, 0.047) / (1.0 + dist * 0.013);
          vec4 local = texture2D(uPlanarRefl, uvDistorted);
          vec2 edgeFade = smoothstep(vec2(0.), vec2(0.035), min(uvDistorted, 1.0 - uvDistorted));
          vec2 shipSpace = vWorldPos.xz - uVesselCenter;
          float ch = cos(uVesselHeading), sh = sin(uVesselHeading);
          vec2 localSpace = mat2(ch, sh, -sh, ch) * shipSpace;
          float distanceFromHull = length(localSpace);
          float waterClarity = mix(.18, .74, 1.0 - smoothstep(4.0, 8.0, distanceFromHull));
          float coverage = edgeFade.x * edgeFade.y * uUsePlanar * waterClarity;
          skyRefl = skyRefl * (1.0 - local.a * coverage) + local.rgb * coverage;
        }

        // Beer-Lambert depth absorption + crest subsurface scatter
        float depth = mix(1.6, 16.0, smoothstep(-1.4, 5.0, vWorldPos.z));
        vec3 transmit = exp(-vec3(0.46, 0.16, 0.09) * depth);
        vec3 bodyCol = mix(uDeepColor, uShallowColor, transmit.g);

        float sss = pow(max(0.0, dot(V, normalize(-uSunDir + N * 0.4))), 3.0)
                  * smoothstep(-0.02, 0.16, vWaveHeight);
        bodyCol += uSssColor * sss * 0.55;

        bodyCol *= mix(vec3(1.0), vec3(0.42, 0.66, 0.94), uDusk);
        vec3 col = mix(bodyCol, skyRefl, clamp(0.11 + fresnel * 0.89, 0.0, 0.97));

        // Work in ship space so both bow shoulders and the screw wash follow the turn.
        float cH = cos(uVesselHeading);
        float sH = sin(uVesselHeading);
        vec2 rel = vWorldPos.xz - uVesselCenter;
        vec2 d = mat2(cH, sH, -sH, cH) * rel;

        float wBeam = hullWidth(d.x);
        float edge = abs(d.y);
        float hullDist = max(abs(d.x) - 5.45, edge - wBeam);
        col *= 0.48 + 0.52 * smoothstep(-0.14, 0.65, hullDist);

        vec2 flow = vec2(d.x + uTime * 0.84, d.y);
        float eddy = noise(flow * vec2(1.7, 3.6));
        float broken = noise(flow * vec2(8.0, 13.0) + eddy * 1.8);
        float bubbles = noise(flow * vec2(22.0, 36.0) + broken);
        float froth = smoothstep(0.26, 0.79, eddy * 0.32 + broken * 0.43 + bubbles * 0.25);
        float aft = max(0.0, 5.36 - d.x);
        float collar = (1.0 - smoothstep(0.02, 0.20, abs(edge - wBeam)))
                     * smoothstep(-5.55, -4.72, d.x) * (1.0 - smoothstep(5.25, 5.54, d.x));
        float apex = 0.20 + 0.29 * aft;
        float armDist = edge - apex + (eddy - 0.5) * 0.15;
        float bowWave = exp(-abs(armDist) / (0.065 + aft * 0.034))
                      * smoothstep(0.06, 1.2, aft) * exp(-aft * 0.12);
        float waveTrain = 0.5 + 0.5 * cos(armDist * 19.0 - aft * 0.67 + eddy * 1.3);
        float troughs = pow(waveTrain, 5.0) * exp(-abs(armDist + 0.24) * 2.8) * exp(-aft * 0.19);
        float stern = max(0.0, -5.1 - d.x);
        float propWash = (1.0 - smoothstep(0.10, 0.48 + stern * 0.15, edge + (eddy - 0.5) * 0.38))
                       * smoothstep(0.0, 0.48, stern) * exp(-stern * 0.19);
        float foam = clamp(collar * 0.60 + bowWave * 0.95 + troughs * 0.26
                         * smoothstep(0.15, 0.9, aft) + propWash * 0.94, 0.0, 1.0);
        foam *= uSpeed * (0.18 + 0.82 * froth);
        // A thin stationary fringe remains along the hull even after berthing.
        float scum=exp(-abs(hullDist-.02-.045*eddy)*26.)*smoothstep(.3,.67,broken);
        foam=max(foam,scum*.42);
        vec2 boat = mat2(cH, sH, -sH, cH) * (vWorldPos.xz - uPilot);
        float trail = max(0.0, 1.10 - boat.x);
        float ridge = abs(abs(boat.y) - min(0.35, trail * 0.46) - trail * 0.18);
        float pilotBow = exp(-ridge / (0.034 + trail * 0.026)) * exp(-trail * .39)
                       * smoothstep(0.0, .35, trail);
        float pilotWash = exp(-abs(boat.y + .08 * (eddy-.5)) / (.16 + trail * .04))
                        * exp(-max(0., trail-2.15) * .44) * smoothstep(2.1, 2.4, trail);
        foam = max(foam,(pilotBow + pilotWash) * (.18 + .82*froth) * uSpeed);
        col *= mix(.68,1.,smoothstep(.08,.56,length(boat * vec2(.32,1.))));
        // Aerated water persists below the white crests of both wakes.
        float churn = max(propWash, pilotWash) + .45*bowWave;
        float lace = noise(flow * vec2(48., 83.) + 3.1*bubbles);
        col = mix(col, vec3(.07,.28,.26), clamp(churn*uSpeed*(.13+.34*broken),0.,.55));
        foam *= mix(.56,1.24,smoothstep(.18,.78,lace));
        vec3 foamCol = mix(vec3(0.40, 0.55, 0.66), vec3(0.85, 0.90, 0.92), bubbles);
        col = mix(col, foamCol, clamp(foam * (1.0 - 0.30 * uDusk), 0.0, 0.91));

        float fogAmt = 1.0 - exp(-dist * dist * uFogDensity * uFogDensity);
        vec3 haze = mix(uFogColor, vec3(0.21, 0.24, 0.38), uDusk);
        col = mix(col, haze, clamp(fogAmt, 0.0, 1.0));

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),a=new ie(Bb(320),o);a.frustumCulled=!1;let l=260,c=new le,u=new Float32Array(l*4),h=new Float32Array(l*3);for(let A=0;A<l;A++)u[A*4+0]=Math.random(),u[A*4+1]=(Math.random()-.5)*2,u[A*4+2]=.5+Math.random()*.8,u[A*4+3]=.65+Math.random()*.9;c.setAttribute("position",new Re(h,3)),c.setAttribute("aSeed",new Re(u,4));let f={uTime:{value:0},uSpeed:{value:1},uVesselCenter:s.uVesselCenter,uVesselHeading:s.uVesselHeading,uPixelRatio:{value:1.5},uFogColor:s.uFogColor,uFogDensity:s.uFogDensity},d=new Ye({uniforms:f,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aSeed;
      uniform float uTime;
      uniform float uSpeed;
      uniform vec2 uVesselCenter;
      uniform float uVesselHeading;
      uniform float uPixelRatio;
      uniform float uFogDensity;
      varying float vLife;
      varying float vFog;

      void main() {
        float life = fract(uTime * 0.9 + aSeed.x);
        vLife = life;
        float side = aSeed.y >= 0.0 ? 1.0 : -1.0;
        vec3 localEmit = vec3(5.28 - abs(aSeed.y) * 0.35, 0.06, side * 0.14);
        vec3 vel = vec3(
          -0.95 * aSeed.z,
          (1.35 + 0.65 * abs(aSeed.y)) * aSeed.z,
          side * (0.72 + 0.78 * abs(aSeed.y)) * aSeed.z
        ) * clamp(uSpeed, 0.05, 1.0);

        float t = life * 0.85;
        vec3 pLocal = localEmit + vel * t + vec3(0.0, -2.7 * t * t, 0.0);

        float c = cos(uVesselHeading);
        float s = sin(uVesselHeading);
        vec3 pWorld = vec3(
          uVesselCenter.x + pLocal.x * c + pLocal.z * s,
          pLocal.y,
          uVesselCenter.y - pLocal.x * s + pLocal.z * c
        );

        vec4 mvPos = viewMatrix * vec4(pWorld, 1.0);
        float dist = length(mvPos.xyz);
        vFog = 1.0 - exp(-pow(dist * uFogDensity, 1.45));

        gl_PointSize = (20.0 * aSeed.w * (0.5 + life * 1.4) * uPixelRatio) / max(-mvPos.z, 0.6);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      varying float vLife;
      varying float vFog;
      uniform float uSpeed;
      uniform vec3 uFogColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r = length(c);
        if (r > 0.5) discard;
        float edge = smoothstep(0.5, 0.02, r);
        float alpha = edge * edge * sin(vLife * 3.14159) * 0.28 * smoothstep(0.06, 0.45, uSpeed);
        vec3 col = mix(vec3(0.90, 0.94, 0.98), uFogColor, clamp(vFog, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),p=new $s(c,d);p.frustumCulled=!1;let m=new Un,g=new q(0,1,0),_=new q,x=new Fi,v=new ze,S=new ze,T=new Wt;function b(A,w,R){m.position.copy(R.position).reflect(g),_.set(0,0,-1).applyQuaternion(R.quaternion).reflect(g).add(m.position),m.up.set(0,1,0).applyQuaternion(R.quaternion).reflect(g),m.lookAt(_),m.updateMatrixWorld(),m.layers.set(1),m.projectionMatrix.copy(R.projectionMatrix),s.uReflectionViewProjection.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),x.set(g,-.004).applyMatrix4(m.matrixWorldInverse),v.set(x.normal.x,x.normal.y,x.normal.z,x.constant);let P=m.projectionMatrix.elements;S.set((Math.sign(v.x)+P[8])/P[0],(Math.sign(v.y)+P[9])/P[5],-1,(1+P[10])/P[14]),v.multiplyScalar(2/v.dot(S)),P[2]=v.x,P[6]=v.y,P[10]=v.z+1,P[14]=v.w;let z=A.getRenderTarget(),O=A.shadowMap.autoUpdate,X=w.background,J=A.getClearAlpha();A.getClearColor(T),A.shadowMap.autoUpdate=!1,w.background=null,A.setClearColor(0,0),A.setRenderTarget(i),A.render(w,m),A.setRenderTarget(z),A.setClearColor(T,J),w.background=X,A.shadowMap.autoUpdate=O}function y(A,w){let R=Math.min(.8,1728/Math.max(A,w));i.setSize(Math.max(2,Math.round(A*R)),Math.max(2,Math.round(w*R)))}function M(){i.dispose(),a.geometry.dispose(),o.dispose(),c.dispose(),d.dispose()}return{mesh:a,spray:p,uniforms:s,sprayUniforms:f,renderPlanarReflection:b,resizeReflection:y,dispose:M}}function Q1(){let r=new ke,t=new Map,e=new Se,n=new Pe,i=new fn(1,1,1,12),s=new ri(.076,.025,8,22),o=new q(0,1,0),a=(A,w,R=.15)=>new Kt({color:A,roughness:w,metalness:R}),l=a(865604,.27,.38),c=a(14970661,.34),u=a(15984073,.43),h=a(8545097,.78),f=a(1909799,.84,.03),d=a(12699839,.32,.72),p=new Bl({color:1587528,metalness:.42,roughness:.12,clearcoat:1}),m=new Kt({color:16769191,emissive:16758122,emissiveIntensity:2.8});function g(A,w,R,P,z,O=1,X=1,J=1,H){e.position.set(R,P,z),e.scale.set(O,X,J),H?.isQuaternion?e.quaternion.copy(H):e.rotation.set(...H||[0,0,0]),e.updateMatrix();let ot=A.clone().applyMatrix4(e.matrix);t.has(w)||t.set(w,[]),t.get(w).push(ot.index?ot.toNonIndexed():ot)}function _(A,w,R,P=d){let z=new q(...A),O=new q(...w),X=O.clone().sub(z),J=X.length(),H=new vn().setFromUnitVectors(o,X.normalize());g(i,P,...z.lerp(O,.5).toArray(),R,J,R,H)}function x(A,w,R,P,z){let O=new le;O.setAttribute("position",new Qt([...w,...R,...P,...w,...P,...z],3)),O.setAttribute("uv",new Qt([0,0,1,0,1,1,0,0,1,1,0,1],2)),O.computeVertexNormals(),g(O,A,0,0,0)}let v=[[-1.18,.25,.19],[-1.04,.33,.2],[-.69,.363,.215],[-.22,.37,.227],[.28,.365,.25],[.63,.31,.284],[.91,.202,.326],[1.16,.018,.38]];for(let A=1;A<v.length;A++){let[w,R,P]=v[A-1],[z,O,X]=v[A];for(let J of[-1,1]){let H=(D,st,Ct)=>[[D,-.18,0],[D,-.055,st*.83*J],[D,Ct-.079,st*J],[D,Ct-.05,st*J],[D,Ct,st*.98*J]],ot=H(w,R,P),K=H(z,O,X);[l,l,u,l].forEach((D,st)=>{J>0?x(D,ot[st],K[st],K[st+1],ot[st+1]):x(D,K[st],ot[st],ot[st+1],K[st+1])}),_(ot[4],K[4],.027,f)}x(h,[w,P,R*.98],[z,X,O*.98],[z,X,-O*.98],[w,P,-R*.98])}x(l,[-1.18,-.12,-.21],[-1.18,-.12,.21],[-1.18,.19,.25],[-1.18,.19,-.25]);let S=(A,w,R,P,z,O,X)=>g(n,A,w,R,P,z,O,X);S(u,-.02,.324,0,1.04,.185,.57);let T=[-.48,.38],b=[-.53,.56];for(let A of[-1,1]){let w=(P,z)=>[oe.lerp(oe.lerp(...b,P),oe.lerp(...T,P),z),.4+z*.31,A*(.281-z*.046)],R=(P,z,O,X,J)=>{let H=P===p?A*.003:0,ot=[z,O,X,J].map(([K,D])=>{let st=w(K,D);return st[2]+=H,st});A<0&&ot.reverse(),x(P,...ot)};R(c,[0,0],[1,0],[1,1],[0,1]);for(let P=0;P<4;P++)R(p,[P/4+.022,.14],[(P+1)/4-.022,.14],[(P+1)/4-.022,.89],[P/4+.022,.89]);for(let P of[-.82,-.43,-.04,.73]){let z=P>.7?.275:.356;g(s,f,P,.137,A*(z+.014),.83,1,.9,[.1*A,0,-.2]),_([P-.035,.225,A*z],[P,.185,A*(z+.03)],.009)}for(let P of[-1.02,-.78,.62,.88]){let z=P>.8?.203:P>.6?.293:.31;_([P,.239,A*z],[P,.4,A*z],.009)}_([.62,.4,A*.293],[.88,.4,A*.203],.009),_([-.78,.4,A*.31],[-1.02,.4,A*.31],.009)}for(let[A,w]of[[.56,.38],[-.53,-.48]]){let R=[[A,.4,-.28],[A,.4,.28],[w,.71,.235],[w,.71,-.235]];A>0&&R.reverse(),x(p,...R);for(let P of[-.28,0,.28])_([A,.4,P],[w,.71,P*.84],.014,c)}S(u,-.05,.725,0,.96,.044,.53),S(c,-.77,.25,0,.32,.073,.44);for(let A=0;A<6;A++)S(f,-.9+A*.046,.289,0,.016,.008,.32);_([-.25,.75,0],[-.31,1.02,0],.021),_([-.31,1.02,0],[-.34,1.28,0],.005),S(m,-.31,1.032,0,.041,.048,.04);let y=new ie(new Pe(.055,.038,.285),u);y.position.set(-.29,.968,0),r.add(y);for(let[A,w]of t){let R=new ie(sf(w),A);R.castShadow=R.receiveShadow=!0,R.layers.enable(1),r.add(R)}function M(A,w,R,P,z,O){let X=oe.smootherstep(w,0,.9),J=2.05+3.1*X,H=2.25+.13*Math.sin(A*.23)-.35*X,ot=R+J*Math.cos(z)+H*Math.sin(z),K=P-J*Math.sin(z)+H*Math.cos(z),D=(It,U)=>po(ot+It,K+U,A,O),st=Math.cos(z),Ct=-Math.sin(z),Ut=Math.atan2(D(st,Ct)-D(-st,-Ct),2),nt=Math.atan2(D(Ct*.32,-st*.32)-D(-Ct*.32,st*.32),.64);r.position.set(ot,D(0,0),K),r.rotation.set(nt,z,Ut,"YXZ"),y.rotation.y=A*2.4}return{group:r,update:M}}function j1(){let r=new ke,t=new Pe,e=new ri(1,.23,6,12),n=new Map,i=new Se,s=new Kt({color:5265749,roughness:.46,metalness:.7}),o=new Kt({color:2239794,roughness:.65}),a=new Kt({color:2370346,roughness:.22,metalness:.23}),l=new Kt({color:14459977,roughness:.53,metalness:.12});function c(g,_,x,v,S,T,b,y,M=0,A=0,w=0){let R=n.get(_);R||n.set(_,R=new Map);let P=R.get(g);P||R.set(g,P=[]),i.position.set(x,v,S),i.scale.set(T,b,y),i.rotation.set(M,A,w),i.updateMatrix(),P.push(i.matrix.clone())}for(let g=-38;g<=38;g+=4){c(t,o,g,.12,-1.06,.45,.37,.21),c(t,s,g,.12,-.936,.61,.49,.062);for(let _=0;_<5;_++){let x=g+(_-2)*.118;c(t,o,x,.163,-.89,.109,.37,.045),c(t,a,x,-.066,-.889,.109,.08,.046);for(let v of[.047,.275])c(t,s,x,v,-.864,.018,.018,.012)}for(let _ of[-1,1]){c(t,l,g+_*.255,.372,-.923,.1,.035,.063);for(let x=0;x<10;x++){let v=x/9;c(e,s,g+_*(.26+v*.22),.213+.2*v*v,-.936-.213*v,.018,.03,.019,0,x%2?1.4:.25,-_*.6)}}}for(let[g,_]of n)for(let[x,v]of _){let S=new hn(x,g,v.length);v.forEach((T,b)=>S.setMatrixAt(b,T)),S.castShadow=S.receiveShadow=!0,r.add(S)}let u=document.createElement("canvas");u.width=u.height=128;let h=u.getContext("2d"),f=h.createRadialGradient(64,64,0,64,64,63);f.addColorStop(0,"rgba(255,225,170,.28)"),f.addColorStop(.34,"rgba(244,206,152,.20)"),f.addColorStop(1,"rgba(234,194,155,0)"),h.fillStyle=f,h.fillRect(0,0,128,128);let d=new Fe(u);d.colorSpace=ve;let p=new En({map:d,transparent:!0,depthWrite:!1,blending:ki}),m=new hn(new We,p,7);for(let g=0;g<7;g++)i.position.set((g-3)*11,.452,-8.5),i.rotation.set(-Math.PI/2,0,-.16),i.scale.set(5.1,5.9,1),i.updateMatrix(),m.setMatrixAt(g,i.matrix);return r.add(m),r}function t_({addPart:r,addRod:t,addBox:e,steel:n,enamel:i,dark:s,orange:o}){let a=new ri(.047,.012,8,32),l=new ri(.047,.0127,8,5,Math.PI*.15);for(let c of[-1,1]){for(let f of[-3.42,-4.27]){let d=c*.735;r(a,o,f,1.155,d);for(let p=0;p<4;p++)r(l,i,f,1.155,d,0,0,p*Math.PI/2+.15)}let u=c*.958;for(let f of[.316,.444]){e(n,-2.66,f,u,1.32,.018,.025);for(let d of[-3.22,-2.1])e(s,d,f,u-c*.014,.066,.049,.046)}for(let f=0;f<=17;f++)t(n,[-3.29+f*.074,.327,u],[-3.27+f*.074,.433,u],.006);for(let f of[.52,.557]){let d=[[-3.12,f,c*.873],[-.48,f,c*.873],[-.43,f,c*.896],[-.29,f,c*.896],[-.24,f,c*.873],[2.32,f,c*.873]];for(let p=1;p<d.length;p++)t(n,d[p-1],d[p],.012);for(let p=-2.9;p<2.3;p+=.32)e(s,p,f-.01,c*.873,.022,.036,.035)}let h=new ri(.017,.0048,6,12);for(let f=0;f<21;f++){let d=f/20;r(h,n,4.37+.48*d,.784-.016*d,c*(.299-.081*d),f%2?.3:1.42,0,0,1.25,.78,1)}}}function e_(){let r=new Ye({transparent:!0,depthWrite:!1,uniforms:{clock:{value:0},throttle:{value:1}},vertexShader:`
      uniform float clock,throttle;
      varying vec2 coord;
      varying float age,seed;
      void main(){
        float id=float(gl_InstanceID);
        seed=fract(id*.61803);
        age=fract(clock*.18+id/40.);
        float bend=age*age;
        vec3 offset=vec3(-age*(1.2+throttle*.75)-bend*.62,
          age*.89+.035*sin(clock+id)*age, (mod(id,2.)-.5)*.186+age*.1*sin(id*7.+age*5.));
        vec4 center=modelViewMatrix*vec4(offset,1.);
        float size=.074+age*.71;
        center.xy+=position.xy*size*vec2(1.35,1.);
        coord=uv*2.-1.;
        gl_Position=projectionMatrix*center;
      }`,fragmentShader:`
      varying vec2 coord;
      varying float age,seed;
      float hash(vec2 p){return fract(sin(dot(p,vec2(43.71,17.13)))*4375.32);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 p=coord*2.+seed*14.+age;
        float wisps=.68*noise(p)+.32*noise(p*2.7);
        float density=1.-smoothstep(.12,.97,length(coord)+(wisps-.5)*.8);
        float alpha=density*.115*smoothstep(0.,.09,age)*(1.-smoothstep(.15,1.,age));
        gl_FragColor=vec4(mix(vec3(.084,.089,.102),vec3(.32,.31,.29),wisps),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),t=new Xl().copy(new We(1,1));t.instanceCount=40;let e=new ie(t,r);return e.position.set(-4.64,2.37,0),e.frustumCulled=!1,{mesh:e,update(n,i){r.uniforms.clock.value=n,r.uniforms.throttle.value=i}}}function mo(r,t,e){let n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)}function kb(r){return r<.22?.93*(.48+.52*Math.sin(Math.PI*.5*r/.22)):r<=.68?.93:.93*Math.pow(Math.cos(Math.PI*.5*(r-.68)/.32),.72)}function ys(r,t,e){let n=-5.4+10.8*r,i=kb(r),s=.48+.05*(1-mo(0,.16,r))+.28*mo(.78,.98,r),o=-.6+.42*(1-mo(.02,.2,r)),a=4.6*mo(0,.24,r)*(1-.66*mo(.68,.98,r))+1.35,l=Math.pow(Math.max(0,1-Math.pow(1-t,a)),1/a),c=Math.pow(t,1.12),u=.22*t*t*mo(.68,.96,r)*(1-mo(.96,1,r)),h=e*(i*l+u),f=o+(s-o)*c;if(r>.89&&t>.04&&t<.55){let d=(r-.89)/.11,p=Math.exp(-Math.pow((t-.24)/.14,2)),m=Math.sin(Math.PI*d)*p;n+=.42*m,h+=e*.11*m}return[n,f,h]}function zb(r=104,t=26){let e=[],n=[],i=[],s=t+1;for(let l of[1,-1]){let c=e.length/3;for(let u=0;u<=r;u++){let h=u/r;for(let f=0;f<=t;f++){let d=f/t,[p,m,g]=ys(h,d,l);e.push(p,m,g);let _=Math.max(.01,Math.min(.99,(m+.6)/1.42));n.push(h,_*.5+(l>0?.5:0))}}for(let u=0;u<r;u++)for(let h=0;h<t;h++){let f=c+u*s+h,d=c+(u+1)*s+h,p=c+(u+1)*s+(h+1),m=c+u*s+(h+1);l>0?i.push(f,d,m,d,p,m):i.push(f,m,d,d,m,p)}}let o=e.length/3;for(let l=0;l<=t;l++){let c=l/t,u=ys(0,c,1),h=ys(0,c,-1),f=Math.max(.01,Math.min(.99,(u[1]+.6)/1.42));e.push(u[0],u[1],u[2],h[0],h[1],h[2]),n.push(.012,.5+f*.5,.024,.5+f*.5)}for(let l=0;l<t;l++){let c=o+l*2,u=o+l*2+1,h=o+(l+1)*2+1,f=o+(l+1)*2;i.push(c,f,u,u,f,h)}let a=new le;return a.setAttribute("position",new Qt(e,3)),a.setAttribute("uv",new Qt(n,2)),a.setIndex(i),a.computeVertexNormals(),a}function Gb(r=104){let t=[],e=[],n=[];for(let s=0;s<=r;s++){let o=s/r,a=ys(o,1,1),l=ys(o,1,-1);t.push(a[0],a[1],a[2],l[0],l[1],l[2]),e.push(o,1,o,0)}for(let s=0;s<r;s++){let o=s*2,a=o+1,l=(s+1)*2+1,c=(s+1)*2;n.push(o,c,a,a,c,l)}let i=new le;return i.setAttribute("position",new Qt(t,3)),i.setAttribute("uv",new Qt(e,2)),i.setIndex(n),i.computeVertexNormals(),i}function n_(r){let t=[],e=[],n=[],i=0;for(let h of r){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.applyMatrix4(h.matrix);let d=f.getAttribute("position"),p=f.getAttribute("normal"),m=f.getAttribute("uv");t.push(d.array),e.push(p.array),n.push(m?m.array:new Float32Array(d.count*2)),i+=d.count}let s=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i*2),l=0,c=0;for(let h=0;h<t.length;h++)s.set(t[h],l),o.set(e[h],l),a.set(n[h],c),l+=t[h].length,c+=n[h].length;let u=new le;return u.setAttribute("position",new Re(s,3)),u.setAttribute("normal",new Re(o,3)),u.setAttribute("uv",new Re(a,2)),u}function i_(r){let t=new ke,e=new Kt({map:r.map,normalMap:r.normalMap,normalScale:new Ft(.52,.52),roughnessMap:r.roughnessMap,roughness:1,metalness:.28,envMapIntensity:1.15}),n=new Kt({color:3557211,roughness:.78,metalness:.2}),i=Lp("#e6e4da",2,1),s=new Kt({map:i.map,normalMap:i.normalMap,normalScale:new Ft(.45,.45),color:16777215,roughness:.56,metalness:.16,envMapIntensity:.9}),o=new Kt({color:10135221,roughness:.34,metalness:.75,envMapIntensity:1.25}),a=new Kt({color:1449771,roughness:.56,metalness:.48}),l=new Kt({color:1849944,roughness:.14,metalness:.38,envMapIntensity:1.85}),c=new Kt({color:9992515,roughness:.3,metalness:.88}),u=new Kt({color:16054524,emissive:14478327,emissiveIntensity:1.8,roughness:.2}),h=new Kt({color:11561764,roughness:.62,metalness:.15}),f=new Kt({color:2841251,roughness:.44,metalness:.3,envMapIntensity:.95}),d=new Kt({color:14071684,emissive:16364129,emissiveIntensity:.75,roughness:.28,metalness:.15}),p=new Kt({color:2444147,roughness:.63,metalness:.23,side:Sn}),m=new En({color:new Wt(2.1,.035,.014)}),g=new En({color:new Wt(.02,1.6,.42)}),_=new ie(zb(),e);_.castShadow=!0,_.receiveShadow=!0,_.layers.enable(1),t.add(_);let x=new Map,v=(I,L,B=0,$=0,Y=0,ht=0,St=0,Tt=0,E=1,tt=1,et=1)=>{let ut=new Se;ut.position.set(B,$,Y),ut.rotation.set(ht,St,Tt),ut.scale.set(E,tt,et),ut.updateMatrix(),x.has(L)||x.set(L,[]),x.get(L).push({geometry:I,matrix:ut.matrix.clone()})},S=new Pe(1,1,1),T=new fn(1,1,1,10),b=(I,L,B,$,Y,ht,St,Tt=0,E=0,tt=0)=>v(S,I,L,B,$,Tt,E,tt,Y,ht,St),y=(I,L,B,$)=>{let Y=new q(...L),ht=new q(...B),St=ht.clone().sub(Y),Tt=St.length();if(Tt<1e-4)return;let E=Y.add(ht).multiplyScalar(.5),tt=new vn().setFromUnitVectors(new q(0,1,0),St.normalize()),et=new Ui().setFromQuaternion(tt);v(T,I,E.x,E.y,E.z,et.x,et.y,et.z,$,Tt,$)};v(Gb(),n,0,.002,0);for(let I=0;I<7;I++){let L=-2.45+I*.96;b(a,L,.51,0,.88,.06,1.56),b(o,L,.55,0,.86,.025,1.52)}for(let I=0;I<6;I++){let L=-1.97+I*.96;for(let B of[-.84,-.42,0,.42,.84])b(o,L,.94,B,.032,.78,.032);b(o,L,.92,0,.04,.025,1.72),b(o,L,1.28,0,.04,.025,1.72)}for(let I of[-1,1]){let L=[],B=[];for(let Y=0;Y<55;Y++){let ht=Y/55,[St,Tt,E]=ys(ht,1,I),[tt,et,ut]=ys((Y+1)/55,1,I);if(Y<6||Y>=46){let Q=L.length/3,Mt=Y===2||Y===49||Y===52?.07:0;L.push(St,Tt+Mt,E,tt,et+Mt,ut,St,Tt+.153,E*.988,tt,et+.153,ut*.988),I>0?B.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2):B.push(Q,Q+2,Q+1,Q+1,Q+2,Q+3),y(o,[St,Tt+.153,E*.988],[tt,et+.153,ut*.988],.012),Y%2===0&&Y<54&&y(n,[St,Tt+.14,E*.974],[St,Tt,E*.9],.018)}else{for(let[Q,Mt,vt]of[[.015,.014,a],[.11,.006,o],[.2,.009,s]])y(vt,[St,Tt+Q,E],[tt,et+Q,ut],Mt);Y%2===0&&y(s,[St,Tt,E],[St,Tt+.2,E],.009)}}let $=new le;$.setAttribute("position",new Qt(L,3)),$.setIndex(B),$.computeVertexNormals(),v($,p);for(let Y=0;Y<6;Y++){let ht=-1.97+Y*.96,St=I*.838;y(o,[ht,.55,St],[ht,1.26,St*.54],.013);for(let Tt of[-.038,.038])b(o,ht+Tt,.88,St,.009,.64,.009);for(let Tt=0;Tt<6;Tt++)b(o,ht,.61+Tt*.105,St,.085,.009,.012)}}b(a,3.85,.74,0,.06,.34,1.32,0,0,-.18),b(o,3.86,.92,0,.08,.03,1.34);let M=(I,L,B=.08)=>{let $=new Ks;return $.moveTo(-I/2,-L/2),$.lineTo(I/2-B,-L/2),$.lineTo(I/2,-L/2+B),$.lineTo(I/2,L/2-B),$.lineTo(I/2-B,L/2),$.lineTo(-I/2,L/2),$.closePath(),new da($,{depth:.28,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:2})},A=M(1.06,1.48);A.rotateX(-Math.PI/2),v(A,s,-3.96,.5,0);let w=M(.98,1.36);w.rotateX(-Math.PI/2),v(w,s,-3.92,.8,0);let R=M(.9,1.24);R.rotateX(-Math.PI/2),v(R,s,-3.88,1.1,0);let P=M(.84,1.14);P.rotateX(-Math.PI/2),v(P,s,-3.84,1.4,0),b(s,-3.76,1.693,0,.84,.085,2.08),b(l,-3.76,1.81,0,.78,.16,1.83),b(s,-3.74,1.917,0,.9,.044,2.14),b(a,-3.74,1.891,0,.88,.014,2.13);for(let I of[-1,1]){y(s,[-3.82,1.44,I*.58],[-3.76,1.68,I*.98],.025),b(I>0?g:m,-3.54,1.748,I*1.036,.06,.044,.023);for(let L of[-.33,-.14,.05,.24,.36])b(s,-3.76+L,1.81,I*.917,.017,.163,.016)}b(l,-3.36,1.78,0,.02,.13,1.88,0,0,-.18),b(u,-3.41,1.75,0,.02,.02,1.48);for(let I=-.84;I<=.84;I+=.21)b(s,-3.35,1.78,I,.025,.14,.018,0,0,-.18);for(let I=0;I<4;I++){let L=-3.96+I*.04+[1.06,.98,.9,.84][I]/2,B=.5+I*.3,$=1.48-I*.115;b(s,L+.022,B+.268,0,.11,.025,$),b(n,L+.04,B+.282,0,.07,.008,$-.018);for(let Y=-2;Y<=2;Y++){let ht=Y*.2;b(a,L+.017,B+.16,ht,.016,.1,.115),b((I+Y+3)%5===0?d:l,L+.03,B+.16,ht,.01,.07,.09)}if(I<3){y(s,[L+.069,B+.36,-.5],[L+.069,B+.36,.5],.007);for(let Y of[-.5,0,.5])b(o,L+.069,B+.32,Y,.012,.075,.012)}}for(let I of[-1,1])for(let L=0;L<4;L++){let B=-3.96+L*.04,$=.5+L*.3,Y=[.74,.68,.62,.57][L];b(s,B,$+.272,I*(Y+.034),1.04-L*.056,.023,.1),b(n,B,$+.288,I*(Y+.033),1.04-L*.056,.008,.095);for(let ht=0;ht<5;ht++){let St=B-.36+ht*.162,Tt=(ht+L*3+I+1)%7<2;b(a,St,$+.16,I*(Y+.015),.107,.097,.015),b(Tt?d:l,St,$+.16,I*(Y+.025),.085,.068,.009)}if(L<3){let ht=I*(Y+.062);for(let St=0;St<7;St++)b(o,B-.41+St*.032,$+.043*St,ht,.044,.012,.075);y(s,[B-.43,$+.076,ht+I*.034],[B-.2,$+.376,ht+I*.034],.008)}}y(s,[-4.86,.62,-.45],[-4.86,.62,.45],.009),b(a,-4.65,.58,0,.24,.14,.36);let z=I=>-4.43-(I-1.3)*.2,O=new fn(1,1,1,8,1,!1,Math.PI/8),X=(I,L,B,$,Y)=>{let ht=(L+B)/2;v(O,I,z(ht),ht,0,0,0,.196,$,(B-L)*1.02,Y)};X(s,.55,1.62,.263,.265),X(f,1.62,1.99,.255,.255),X(h,1.99,2.045,.256,.256),X(s,2.045,2.11,.256,.256),X(a,2.11,2.24,.259,.258);for(let I of[-.093,.093])v(T,o,z(2.27),2.27,I,0,0,.14,.064,.12,.064),v(T,a,z(2.35),2.35,I,0,0,.14,.051,.063,.051);y(o,[-3.82,1.92,0],[-3.82,2.75,0],.028),y(o,[-4.05,2.48,0],[-3.58,2.48,0],.015),b(u,-3.82,2.78,0,.045,.045,.045);for(let I of[-1,1])y(s,[-3.99,1.94,I*.16],[-3.82,2.59,0],.018),y(a,[-4.55,2.2,I*.18],[-3.82,2.73,0],.005);y(o,[-3.82,2.52,0],[-3.82,2.52,.22],.016);let J=new js(.085,16,12);for(let I of[-.46,.46])v(T,o,-4.12,1.98,I,0,0,0,.045,.12,.045),v(J,s,-4.12,2.08,I,0,0,0,1,.92,1);let H=[];for(let I=0;I<=14;I++){let L=I/14;H.push(new Ft(Math.max(.002,Math.sin(Math.PI*L)*.095),(L-.5)*.58))}let ot=new Ol(H,16);ot.rotateZ(Math.PI/2);for(let I of[-1,1]){v(ot,h,-3.96,.9,I*.86,0,0,0,1.12,1.05,.96),b(h,-4.02,.981,I*.86,.27,.076,.12),b(l,-4.02,.993,I*.922,.2,.028,.008),b(a,-3.96,.88,I*.95,.34,.012,.009);for(let L of[-4.16,-3.76])y(o,[L,.52,I*.72],[L,1.02,I*.82],.014),y(o,[L,1.02,I*.82],[L,1.02,I*.92],.012)}let K=new ri(.07,.012,6,20);for(let I of[-1,1]){let L=I*.3;b(a,4.28,.72,L,.32,.06,.24),v(T,a,4.28,.806,L,Math.PI/2,0,0,.067,.19,.067);for(let St of[-.093,-.055,-.025,.005,.035,.065,.093]){let Tt=Math.abs(St)>.08,E=Tt?.092:.072;v(T,Tt?h:o,4.28,.806,L+St,Math.PI/2,0,0,E,.014,E)}y(a,[4.34,.77,L],[4.86,.76,I*.218],.015);let[B,$,Y]=ys(.94,.79,I),ht=I>0?.57:Math.PI-.57;v(K,o,B,$,Y+I*.01,0,ht,.12,1,.9,1),y(a,[B,$+.02,Y+I*.025],[B-.064,$-.16,Y+I*.043],.025);for(let St of[-.086,.086])y(a,[B-.064,$-.16,Y+I*.043],[B-.064+St,$-.093,Y+I*(.045-St*.52)],.03);for(let St of[3.99,-5.08]){let Tt=St>0?.647:.526,E=I*(St>0?.46:.39);b(a,St,Tt+.015,E,.26,.032,.135);for(let tt of[-.066,.066])v(T,o,St+tt,Tt+.071,E,0,0,0,.036,.105,.036),v(T,a,St+tt,Tt+.127,E,0,0,0,.043,.018,.043)}}y(s,[4.62,.72,0],[4.62,1.56,0],.021),y(o,[4.62,1.38,-.19],[4.62,1.38,.19],.009);for(let I of[-1,1])y(a,[4.62,1.43,0],[4.35,.77,.32*I],.004);b(u,4.62,1.58,0,.045,.046,.045),b(a,-5.18,-.34,0,.26,.36,.045);let D=new Ks;D.moveTo(0,0),D.quadraticCurveTo(-.06,.065,-.044,.133),D.quadraticCurveTo(-.025,.176,.022,.136),D.lineTo(.014,.018),D.closePath();let st=new da(D,{depth:.009,bevelEnabled:!1,curveSegments:4});st.rotateY(Math.PI/2.7);let Ct=new fn(.038,.042,.12,12);Ct.rotateZ(Math.PI/2);let Ut=[{geometry:Ct,matrix:new ue}];for(let I=0;I<5;I++)Ut.push({geometry:st,matrix:new ue().makeRotationX(I*Math.PI*.4)});let nt=new ie(n_(Ut),c);nt.position.set(-4.95,-.36,0),t.add(nt),t_({addPart:v,addRod:y,addBox:b,steel:o,enamel:s,dark:a,orange:h});let It=e_();t.add(It.mesh);for(let[I,L]of x){let B=n_(L),$=new ie(B,I);$.castShadow=!0,$.receiveShadow=!0,(I===s||I===a)&&$.layers.enable(1),t.add($)}let U=new ie(new Pe(.04,.032,.32),s);U.position.set(-3.82,2.66,0);let G=new ie(new Pe(.032,.026,.2),s);G.position.set(-3.82,2.52,.22),t.add(U,G);let W=new We(1,1,14,2),it=document.createElement("canvas");it.width=64,it.height=32;let bt=it.getContext("2d");bt.fillStyle="#1b46e0",bt.fillRect(0,0,64,32),bt.fillStyle="#f6e7c5",bt.fillRect(16,0,16,32);let gt=new Fe(it);gt.colorSpace=ve;let _t=new ie(W,new Kt({map:gt,side:Sn,roughness:.95,metalness:0}));_t.position.set(-3.82,2.7,-.014),_t.frustumCulled=!1,t.add(_t);let lt=W.attributes.position,V=W.attributes.uv;lt.setUsage(Wr);function k(I,L=.4){It.update(I,L);for(let B=0;B<lt.count;B++){let $=V.getX(B),Y=V.getY(B),ht=$*8.2-I*4.4+.55*Y;lt.setXYZ(B,-$*.49,(Y-.5)*(.133-.099*$)-.075*$+Math.sin(ht*.84)*.017*$,Math.sin(ht)*.067*$)}lt.needsUpdate=!0,W.computeVertexNormals(),U.rotation.y=I*2.2,G.rotation.y=-I*3.1,nt.rotation.x=I*(3.5+L*11)}return{group:t,update:k}}var of=new q(1.39,1.043,.63);function Vb(){let o=[],a=[],l=[],c=(p,m,g,_,x,v,S)=>{o.push(...p,...m,...g),a.push(..._,..._,..._),l.push(...x,...v,...S)},u=(p,m,g,_,x,v,S,T)=>{let b=[m[0]-p[0],m[1]-p[1],m[2]-p[2]],y=[g[0]-p[0],g[1]-p[1],g[2]-p[2]],M=[b[1]*y[2]-b[2]*y[1],b[2]*y[0]-b[0]*y[2],b[0]*y[1]-b[1]*y[0]],A=Math.hypot(M[0],M[1],M[2])||1;M[0]/=A,M[1]/=A,M[2]/=A,c(p,m,g,M,[x,v],[S,v],[S,T]),c(p,g,_,M,[x,v],[S,T],[x,T])};for(let p of[1,-1])for(let m=0;m<15;m++){let g=[[0,.003],[.35,.003],[.48,-.005],[.86,-.005],[1,.003]];for(let _=0;_<g.length-1;_++){let[x,v]=g[_],[S,T]=g[_+1],b=(m+x)/15,y=(m+S)/15,M=-.43+b*.86,A=-.43+y*.86,w=p*(.19+v),R=p*(.19+T),P=-.155+.009,z=.155-.009;p>0?u([M,P,w],[A,P,R],[A,z,R],[M,z,w],.005+.585*b,.02,.005+.585*y,.98):u([A,P,R],[M,P,w],[M,z,w],[A,z,R],.59-.585*y,.02,.59-.585*b,.98)}}for(let p=0;p<10;p++){let m=p/10,g=(p+1)/10,_=-.43+m*.86,x=-.43+g*.86,v=p%2===0?.006:0,S=(p+1)%2===0?.006:0;u([_,.155+v,.19],[x,.155+S,.19],[x,.155+S,-.19],[_,.155+v,-.19],.79+m*.18,.02,.79+g*.18,.98)}u([-.43,-.155,-.19],[.43,-.155,-.19],[.43,-.155,.19],[-.43,-.155,.19],0,0,.1,1),u([.43,-.155,.19],[.43,-.155,-.19],[.43,.155,-.19],[.43,.155,.19],.6,.005,.783,.995),u([-.43,-.155,-.19],[-.43,-.155,.19],[-.43,.155,.19],[-.43,.155,-.19],.6,.005,.783,.995);let f=(p,m,g,_,x,v,S,T)=>{let b=p-_/2,y=p+_/2,M=m-x/2,A=m+x/2,w=g-v/2,R=g+v/2;u([b,M,R],[y,M,R],[y,A,R],[b,A,R],S,0,T,.15),u([y,M,w],[b,M,w],[b,A,w],[y,A,w],S,0,T,.15),u([y,M,R],[y,M,w],[y,A,w],[y,A,R],S,0,T,.15),u([b,M,w],[b,M,R],[b,A,R],[b,A,w],S,0,T,.15),u([b,A,R],[y,A,R],[y,A,w],[b,A,w],S,0,T,.15)};for(let p of[-1,1])for(let m of[-1,1])for(let g of[-1,1])f(p*(.43-.014),m*(.155-.014),g*(.19-.014),.034,.027,.032,.992,.996);for(let p of[-1,1]){for(let m of[-.155+.006,.155-.006])f(0,m,p*(.19+.002),.86,.015,.013,.004,.59);for(let m of[-.43+.009,.43-.009])f(m,0,p*(.19+.002),.018,.31-.02,.013,.993,.997);for(let m of[-.132,-.047,.047,.132])f(p*(.43+.001),0,m,.004,.31*.9,.004,.979,.987)}for(let p of[-1,1]){let m=p*.4335;for(let g of[-.128,-.044,.044,.128]){f(m,0,g,.005,.31-.026,.005,.979,.987);for(let _ of[-.155+.03,.155-.03])f(m+p*.0015,_,g,.009,.013,.011,.992,.996);f(m+p*.0025,-.004,g,.006,.011,.017,.992,.996)}f(p*(.43+.0015),-.155+.004,0,.007,.009,.38-.014,.979,.987),f(p*(.43+.0015),.155-.0035,0,.007,.007,.38-.014,.979,.987)}let d=new le;return d.setAttribute("position",new Qt(o,3)),d.setAttribute("normal",new Qt(a,3)),d.setAttribute("uv",new Qt(l,2)),d}function r_(r){let t=Vb(),e=[],n=[];for(let x=0;x<7;x++)for(let v=0;v<4;v++){let S=-2.45+x*.96,T=(v-1.5)*.42,b=x===6?v===1||v===2?2:1:x===0&&v===3?2:2+((x+v)%3===0?1:0);for(let y=0;y<b;y++){let M=.72+y*.323;if(x===4&&v===3&&y===b-1)continue;let w=x===0&&v===3&&y===b-1?7:(x*3+v*2+y*5)%8,R={localPos:new q(S,M,T),scale:new q(1,1,1),livery:w,rust:(x+v+y)%4*.18,isShip:!0};n.push(R)}}e.push(...n);let i=94,s=()=>(i=i*16807%2147483647)/2147483647;for(let x=0;x<6;x++)for(let v=-8;v<=8;v++){let S=Math.floor(s()*4);for(let T=0;T<S;T++){let b=Math.floor(s()*8),y=.975+s()*.05;e.push({localPos:new q(v*1.55,.72+T*.56,-5.2-x*.78),scale:new q(1.68*y,1.76,1.7*y),livery:b,rust:s()*.45,isShip:!1})}}let o=e.length,a=new Float32Array(o*4);for(let x=0;x<o;x++)a[x*4+0]=e[x].livery,a[x*4+1]=e[x].rust;t.setAttribute("aVariant",new hs(a,4));let l=new Kt({map:r.map,normalMap:r.normalMap,normalScale:new Ft(.42,.42),roughnessMap:r.roughnessMap,roughness:.66,metalness:.34,envMapIntensity:1.3});l.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aVariant;
varying vec4 vVariant;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vVariant = aVariant;
        vVariant.z = smoothstep(-.155,-.095,position.y);
        vVariant.w = 1.0-smoothstep(.389,.431,abs(position.x));`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vVariant;`).replace("#include <map_fragment>",`#ifdef USE_MAP
           vec2 atlasUv = vec2(vMapUv.x, (7.0 - vVariant.x + clamp(vMapUv.y, .009, .991)) / 8.0);
           vec4 sampledDiffuseColor = texture2D(map, atlasUv);
           sampledDiffuseColor.rgb *= mix(1.0, 0.86, vVariant.y * (1.0 - vMapUv.y));
           sampledDiffuseColor.rgb *= (.65+.35*vVariant.z)*(.80+.20*vVariant.w);
           diffuseColor *= sampledDiffuseColor;
         #endif`).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor = roughness;
        #ifdef USE_ROUGHNESSMAP
          roughnessFactor *= texture2D(roughnessMap, atlasUv).g;
        #endif`)};let c=new hn(t,l,o);c.instanceMatrix.setUsage(Wr);let u=new Pe(.86,.31,.38),h=u.attributes.uv;for(let x=0;x<h.count;x++){let[v,S]=x<8?[.6,.183]:x<16?[.79,.18]:[.005,.585];h.setX(x,v+h.getX(x)*S)}u.setAttribute("aVariant",t.getAttribute("aVariant"));let f=new hn(u,l,o);f.instanceMatrix=c.instanceMatrix,f.layers.set(1),f.frustumCulled=!1,c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1;let d=new Se,p=n.length;for(let x=p;x<o;x++)d.position.copy(e[x].localPos),d.rotation.set(0,0,0),d.scale.copy(e[x].scale),d.updateMatrix(),c.setMatrixAt(x,d.matrix);c.instanceMatrix.needsUpdate=!0;let m=n.map(x=>new ue().makeTranslation(...x.localPos.toArray())),g=new ue;function _(x){for(let v=0;v<p;v++)c.setMatrixAt(v,g.multiplyMatrices(x,m[v]));c.instanceMatrix.addUpdateRange(0,p*16),c.instanceMatrix.needsUpdate=!0}return{mesh:c,reflection:f,updateShipContainers:_}}function s_(r){r.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vEnamelPos; varying vec3 vEnamelNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vEnamelPos = position;
        #ifdef USE_INSTANCING
          vEnamelPos.x += instanceMatrix[3].x;
        #endif
        vEnamelNormal = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vEnamelPos;
        varying vec3 vEnamelNormal;
        float finishHash(vec2 p) {
          vec3 q = fract(vec3(p.xyx)*.1031);
          q += dot(q,q.yzx+33.33);
          return fract((q.x+q.y)*q.z);
        }
        float finishNoise(vec2 p) {
          vec2 i=floor(p), f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(finishHash(i),finishHash(i+vec2(1,0)),f.x),
                     mix(finishHash(i+vec2(0,1)),finishHash(i+1.),f.x),f.y);
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 panelN=normalize(vEnamelNormal);
        float run = vEnamelPos.x + vEnamelPos.z * .87;
        float rain=finishNoise(vec2(run*23.,vEnamelPos.y*2.6));
        float coarse=finishNoise(vec2(run*2.8,vEnamelPos.y*3.2));
        float grit=smoothstep(.55,.94,rain)*smoothstep(.40,.77,coarse);
        float top=max(0.,panelN.y);
        float fade=.035+.085*top+.055*coarse;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.48,.49),fade);
        diffuseColor.rgb*=.89+.14*coarse;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.145,.081,.047),grit*.53);
        diffuseColor.rgb*=mix(.84,1.,smoothstep(.46,1.70,vEnamelPos.y));`)}}function o_(r){let n=new Float32Array(r.length*6*8*6),i=new le,s=new Re(n,3).setUsage(Wr);i.setAttribute("position",s);let o=new bl(i,new ua({color:1516080}));o.frustumCulled=!1;function a(l,c){let h=(c- -4.18)/6,f=Math.sqrt(Math.max(.019,.79*.79-h*h))*.43,d=r[l]-.54,p=l*6*8*2;for(let m=0;m<6;m++){let g=3.13,_=-4.18+m*h;for(let x=1;x<=8;x++){let v=x/8,S=3.13-f*4*v*(1-v),T=-4.18+(m+v)*h;s.setXYZ(p++,d,g,_),s.setXYZ(p++,d,S,T),g=S,_=T}}l===r.length-1&&(s.needsUpdate=!0)}return{mesh:o,update:a}}var _i=3697001,wa=2177086,xi=14804452,Xn=7112358,tn=1451066,Np=1120288,tr=10906146,l_=4154232,a_=new Pe,Hb=new fn(1,1,1,8),Wb=new q(0,1,0);function sc(){let r=[],t=new Se,e=new Wt;function n(a,l,c,u,h){let f=a.clone();t.position.set(...c),t.scale.set(...u),h?.isQuaternion?t.quaternion.copy(h):t.rotation.set(...h||[0,0,0]),t.updateMatrix(),f.applyMatrix4(t.matrix);let d=new Float32Array(f.attributes.position.count*3);e.setHex(l);for(let p=0;p<d.length;p+=3)e.toArray(d,p);f.setAttribute("color",new Re(d,3)),r.push(f)}function i(a,l,c,u,h,f=a_){let d=new q(...a),p=new q(...l),m=p.clone().sub(d),g=m.length(),_=new vn().setFromUnitVectors(Wb,m.normalize());n(f,h,d.lerp(p,.5).toArray(),[c,g,u],_)}return{box:(a,l,c,u,h,f,d,p)=>n(a_,a,[l,c,u],[h,f,d],p),beam:i,rod:(a,l,c,u)=>i(a,l,c,c,u,Hb),finish:()=>sf(r)}}function af(){let{box:r,beam:t,rod:e,finish:n}=sc();for(let s of[-1,1]){let o=s*.62;for(let l of[-3.45,-1.85]){r(tn,o,.59,l,.47,.13,.2);for(let c of[-.18,-.07,.07,.18])e([o+c,.51,l-.068],[o+c,.51,l+.068],.053,Np);r(tr,o,.67,l,.3,.07,.22),t([o,.7,l],[o*.88,3.19,l<-2?-3.14:-2.04],.158,.19,_i),r(xi,o*.98,1,l<-2?l+.04:l-.02,.166,.16,.199)}t([o,1.44,-3.35],[o,1.44,-1.9],.114,.084,wa),t([o,1.45,-3.35],[o*.88,3.1,-2.03],.068,.069,_i),t([o,1.45,-1.9],[o*.88,3.1,-3.16],.068,.069,_i);let a=[o*.75,4.98,-2.22];t([o,3.14,-2],a,.12,.13,_i),t([o,3.14,-3.37],a,.087,.09,wa);for(let l of[-.065,.065])e([a[0]+l,4.95,-2.21],[o+l,3.52,-4.36],.014,tn);for(let l of[-4.45,-2])r(xi,o,3.29,l,.14,.3,.15);r(_i,o,3.17,-3.225,.15,.17,2.45),r(xi,o,3.48,-3.225,.08,.07,2.45);for(let l=0;l<6;l++){let c=-4.45+l*.405;t([o,l%2?3.46:3.18,c],[o,l%2?3.18:3.46,c+.405],.048,.047,xi)}}r(wa,0,3.16,-2,1.4,.21,.23),r(wa,0,3.16,-3.35,1.4,.21,.23),r(_i,0,4.95,-2.22,1.14,.17,.21);for(let s of[-.45,.45])e([s-.074,4.99,-2.22],[s+.074,4.99,-2.22],.128,tn);r(tn,0,3.27,-3.53,1.04,.12,1.46),r(xi,0,3.56,-3.53,.98,.46,1.31),r(_i,0,3.75,-3.53,1.06,.13,1.42);for(let s=0;s<7;s++)r(Xn,.499,3.55,-3.95+s*.104,.014,.24,.054);for(let s of[-.28,.28])r(Xn,s,3.87,-3.67,.28,.15,.46);let i=.75;for(let s=0;s<4;s++){let o=.71+s*.615,a=s%2?-3.22:-2.22,l=s%2?-2.22:-3.22;for(let c of[i,i+.16])t([c,o,a],[c,o+.615,l],.035,.04,tn),t([c,o+.18,a],[c,o+.795,l],.016,.017,tr),e([c,o,a],[c,o+.18,a],.011,tr);for(let c=0;c<9;c++)r(Xn,i+.08,o+c/9*.615,a+(l-a)*c/9,.21,.023,.1);r(tn,i+.08,o,a,.24,.055,.28)}return n()}function Aa(r){let{box:t,beam:e,rod:n,finish:i}=sc(),s=r?.84:0,o=Math.cos(s),a=Math.sin(s),l=(h,f,d)=>[h,3.16+f*o+d*a,-2+d*o-f*a],c=3.87;for(let h of[-.62,.62]){e(l(h,0,0),l(h,0,c),.115,.13,_i),e(l(h,.34,0),l(h,.34,c),.074,.08,xi);for(let d=0;d<10;d++){let p=c*d/10,m=p+c/10;e(l(h,d%2?.34:0,p),l(h,d%2?0:.34,m),.046,.042,d>7?_i:xi),d%2===0&&e(l(h,0,p),l(h,.34,p),.042,.043,wa)}for(let d of[-.048,.048])n([h*.75+d,4.99,-2.22],l(h+d,.33,2.2),.012,tn),n([h*.75+d,4.99,-2.22],l(h+d,.33,c-.1),.014,Xn);let f=h+Math.sign(h)*.09;e(l(f,.04,0),l(f,.04,c),.12,.035,tn);for(let d of[.12,.215])n(l(f,.04+d,0),l(f,.04+d,c),.008,tr);for(let d=0;d<c;d+=.42)n(l(f,.04,d),l(f,.26,d),.009,tr)}for(let h=0;h<=5;h++){let f=c*h/5;e(l(-.62,0,f),l(.62,0,f),.09,.075,_i),h<5&&e(l(-.59,.03,f),l(.59,.03,f+c/5),.034,.034,xi)}let u=l(0,.12,c);t(_i,...u,1.39,.28,.15,[-s,0,0]);for(let h=0;h<5;h++){let f=l(-.5+h*.25,.12,c+.079);t(xi,...f,.11,.262,.012,[-s,0,0])}return i()}function c_(){let{box:r,rod:t,finish:e}=sc();r(tn,0,.025,0,1.19,.115,.48);for(let n of[-.34,.34])for(let i of[-.15,.15])t([n-.045,-.035,i],[n+.045,-.035,i],.064,Xn),t([n-.051,-.035,i],[n+.051,-.035,i],.031,tn);for(let n of[-.44,.44])r(tr,n,.1,0,.2,.15,.39),t([n-.105,.16,.03],[n+.105,.16,.03],.09,Xn);r(xi,.43,-.16,0,.28,.32,.32),r(l_,.43,-.13,0,.29,.165,.329);for(let n of[.301,.559])for(let i of[-.158,.158])r(tn,n,-.13,i,.012,.18,.012);return r(_i,.43,-.31,0,.32,.07,.36),e()}function u_(){let{box:r,rod:t,finish:e}=sc();for(let n of[-.158,.158]){r(tn,0,.005,n,.56,.047,.032);let i=Math.sign(n);for(let s of[-.34,.34])t([s,.029,n],[s,.068,n],.019,Xn),t([s-.032,.039,n],[s+.032,.039,n],.009,tn),r(Xn,s,.016,n,.082,.017,.061),r(tn,s,-.017,n,.092,.024,.054),r(_i,s,-.011,n+i*.034,.049,.041,.006);t([-.26,.041,n],[.26,.041,n],.009,Xn);for(let s of[-.418,.418])r(tn,s,-.032,n,.056,.05,.067),t([s,-.05,n+i*.025],[s,-.068,n+i*.025],.012,Xn);for(let s=-5;s<=5;s++)r(s%2?tn:xi,s*.042,0,i*.18,.021,.041,.004,[0,0,-.3])}for(let n of[-.395,.395]){r(tn,n,.008,0,.068,.061,.345);for(let i=-5;i<=5;i++)r(i%2?9487871:2571098,n+Math.sign(n)*.035,.008,i*.027,.005,.048,.015,[.35,0,0]);for(let i of[-.115,.115])t([n,.036,i],[n,.052,i],.012,Xn)}for(let n of[-.14,.14]){r(tr,0,0,n,.79,.066,.057);for(let i of[-.39,.39])r(tn,i,-.025,n,.065,.056,.069),t([i,-.045,n],[i,-.06,n],.017,Xn)}for(let n of[-.382,0,.382])r(tr,n,.006,0,.059,.065,.34);r(tn,0,.048,0,.28,.055,.145);for(let n of[-1,1]){let i=n*.093;t([-.246,.064,i],[.028,.064,i],.022,_i),t([.032,.064,i],[.254,.064,i],.013,Xn);for(let s of[-.24,.025,.24])r(tn,s,.054,i,.037,.046,.054),t([s-.008,.064,i],[s+.008,.064,i],.027,xi);for(let s of[-1,1]){let o=[[.09,.083,.04],[.13,.097,.063],[.165,.097,.081],[.197,.079,.094],[.22,.07,.121],[.246,.074,.137],[.26,.085,.144]];for(let l=1;l<o.length;l++){let c=([u,h,f])=>[u*s,h,f*n];t(c(o[l-1]),c(o[l]),.006,Np)}let a=s*.342;for(let l of[-.027,.027])r(tr,a+l,.054,n*.151,.016,.068,.05),t([a+l-.012,.072,n*.151],[a+l+.012,.072,n*.151],.021,Xn);t([a-.042,.072,n*.151],[a+.042,.072,n*.151],.012,tn),r(tr,s*.419,.004,n*.158,.063,.043,.076);for(let l of[-.016,.016])for(let c of[-.022,.022])r(Xn,s*.419+l,.029,n*.158+c,.009,.006,.009)}}for(let n=0;n<5;n++)r(Xn,-.094+n*.043,.084,0,.031,.023,.078),r(tn,-.094+n*.043,.102,.014,.015,.012,.024);return e()}function h_(){let{box:r,rod:t,finish:e}=sc();r(tn,-.1,0,0,1.12,.08,.26),r(_i,.3,.13,0,.29,.25,.32),r(l_,.31,.245,0,.279,.13,.327),r(xi,.3,.322,0,.32,.035,.35);for(let n of[.18,.44])for(let i of[-.158,.158])r(xi,n,.25,i,.018,.155,.018);r(tr,.462,.059,0,.04,.056,.32);for(let n of[-.54,-.36,.32])for(let i of[-1,1]){let s=.155*i;t([n,-.055,s-.035],[n,-.055,s+.035],.078,Np),t([n,-.055,s+i*.035],[n,-.055,s+i*.039],.037,Xn)}for(let n of[-.11,.11])r(xi,.473,.12,n,.014,.033,.04);for(let n of[-.145,.145])r(wa,-.27,.068,n,.78,.036,.034);for(let n of[-.63,.1])r(tr,n,.065,0,.05,.05,.34);return e()}function lf(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function uf(r){return()=>(r=r*16807%2147483647)/2147483647}function cf(r){let t=new Fe(r);return t.wrapS=t.wrapT=Gn,t.colorSpace=ve,t.anisotropy=4,t}function oc(r,t,e,n,i,s,o,a={}){let l=a.litChance??.15,c=a.frame??"#4b4f52",u=a.frameW??2.5,h=o()<l,f=o()<.26;r.fillStyle="rgba(50,44,40,.22)",r.fillRect(e-u-1.5,n-u-1.5,i+u*2+3,s+u*2+3),r.fillStyle=c,r.fillRect(e-u,n-u,i+u*2,s+u*2),r.fillStyle="rgba(238,232,220,.55)",r.fillRect(e-u-2,n+s+u,i+u*2+4,2);let d=r.createLinearGradient(e,n,e+i*.35,n+s);if(h?f?(d.addColorStop(0,"#eef4ef"),d.addColorStop(.55,"#c3d8d8"),d.addColorStop(1,"#8ba6ab")):(d.addColorStop(0,"#ffe7b6"),d.addColorStop(.55,"#f1be7a"),d.addColorStop(1,"#b67f4b")):(d.addColorStop(0,"#8299ac"),d.addColorStop(.45,"#566d83"),d.addColorStop(1,"#334a60")),r.fillStyle=d,r.fillRect(e,n,i,s),r.save(),r.beginPath(),r.rect(e,n,i,s),r.clip(),r.fillStyle="rgba(205,225,242,.14)",r.beginPath(),r.moveTo(e+i*.12,n),r.lineTo(e+i*.44,n),r.lineTo(e+i*.12,n+s),r.lineTo(e-i*.1,n+s),r.closePath(),r.fill(),h||(r.fillStyle="rgba(18,26,38,.35)",r.fillRect(e,n+s*.62,i,s*.38)),h&&o()<.65?(r.fillStyle="rgba(72,48,30,.30)",r.fillRect(e,n,i*.2,s),r.fillRect(e+i*.82,n,i*.18,s),o()<.4&&r.fillRect(e+i*.42,n+s*.55,i*.16,s*.45)):!h&&o()<.4&&(r.fillStyle="rgba(210,214,200,.12)",r.fillRect(e,n,i*.28,s)),r.restore(),a.mullion!==!1&&(r.fillStyle=c,r.fillRect(e+i*.5-(i>44?2:1),n,i>44?4:2,s),a.cross!==!1&&r.fillRect(e,n+s*.4-1,i,2)),a.shutters&&o()<.5){let p=i*.3;r.fillStyle="rgba(112,94,74,.88)",r.fillRect(e-u-p,n-u,p,s+u*2),r.fillRect(e+i+u,n-u,p,s+u*2),r.fillStyle="rgba(60,48,36,.4)";for(let m=n+3;m<n+s;m+=5)r.fillRect(e-u-p+2,m,p-4,1.5),r.fillRect(e+i+u+2,m,p-4,1.5)}if(a.ac&&o()<.35){let p=Math.min(i*.62,34),m=15,g=e+(i-p)*.5,_=n+s+7;r.fillStyle="rgba(40,36,32,.3)",r.fillRect(g+2,_+m,p,3),r.fillStyle="#c9c8c2",r.fillRect(g,_,p,m),r.fillStyle="rgba(70,74,78,.55)";for(let x=3;x<p-3;x+=4)r.fillRect(g+x,_+3,2,m-6);r.fillStyle="rgba(60,62,64,.5)",r.fillRect(g,_,p,2)}if(h){let p=t.createLinearGradient(e,n,e,n+s),m=f?.5:.82;p.addColorStop(0,f?`rgba(200,224,226,${m})`:`rgba(255,206,140,${m})`),p.addColorStop(.6,f?`rgba(150,185,192,${m*.8})`:`rgba(232,164,92,${m*.8})`),p.addColorStop(1,f?"rgba(70,96,104,.35)":"rgba(128,80,40,.32)"),t.fillStyle=p,t.fillRect(e,n,i,s),o()<.6&&(t.fillStyle="rgba(0,0,0,.55)",t.fillRect(e,n,i*.18,s),t.fillRect(e+i*.84,n,i*.16,s)),t.fillStyle="rgba(0,0,0,.5)",t.fillRect(e+i*.5-2,n,4,s)}}function Fp(r,t,e,n,i=.06){for(let o=0;o<70;o++){let a=n()*t,l=4+n()*26,c=20+n()*140,u=n()*e;r.fillStyle=n()<.5?`rgba(82,74,62,${n()*i})`:`rgba(255,252,244,${n()*i})`,r.fillRect(a,u,l,c)}let s=r.createLinearGradient(0,e*.78,0,e);s.addColorStop(0,"rgba(70,62,52,0)"),s.addColorStop(1,`rgba(70,62,52,${i*1.8})`),r.fillStyle=s,r.fillRect(0,e*.78,t,e*.22)}function Xb(r,t,e,n,i){r.fillStyle="#f0ece3",r.fillRect(0,0,e,n),Fp(r,e,n,i,.065);let s=e/4,o=n/4;for(let a=0;a<4;a++){let l=n-(a+1)*o,c=l+o;r.fillStyle="rgba(72,64,56,.22)",r.fillRect(0,c-6,e,3),r.fillStyle="rgba(248,244,236,.4)",r.fillRect(0,c-3,e,4);for(let u=0;u<4;u++){let h=u*s;if(i()<.62){r.fillStyle="rgba(58,52,46,.16)",r.fillRect(h+5,l+o*.34,s-10,o*.62),r.fillStyle="rgba(58,54,50,.55)",r.fillRect(h+5,l+o*.66,s-10,2.5);for(let m=10;m<s-8;m+=7)r.fillRect(h+m,l+o*.66,1.6,o*.3);r.fillStyle="rgba(255,250,240,.3)",r.fillRect(h+1,l+o*.22,s*.16,o*.76);let d=s*.46,p=o*.38;if(oc(r,t,h+s*.38,l+o*.29,d,p,i,{litChance:.15,cross:i()<.5,shutters:i()<.35,ac:!1}),i()<.35){let m=h+12+i()*(s-34);r.fillStyle="rgba(104,68,48,.8)",r.fillRect(m,l+o*.84,12,9),r.fillStyle="rgba(64,104,66,.85)",r.beginPath(),r.ellipse(m+6,l+o*.78,11,9,0,0,7),r.fill()}if(i()<.16){r.strokeStyle="rgba(70,62,56,.45)",r.lineWidth=1.5,r.beginPath(),r.moveTo(h+8,l+o*.44),r.lineTo(h+s-8,l+o*.48),r.stroke();let m=["rgba(176,84,72,.8)","rgba(72,116,158,.8)","rgba(232,208,150,.85)","rgba(92,140,120,.8)"];for(let g=0;g<4;g++)r.fillStyle=m[Math.floor(i()*m.length)],r.fillRect(h+18+g*(s-40)/4,l+o*.46,12,24+i()*10)}}else{let d=s*.48,p=o*.42;oc(r,t,h+s*.26,l+o*.27,d,p,i,{litChance:.17,cross:!0,shutters:i()<.4,ac:!0}),r.fillStyle="rgba(70,62,54,.3)",r.fillRect(h+s*.16,l+o*.2,s*.68,4),r.fillStyle="rgba(250,246,238,.35)",r.fillRect(h+s*.16,l+o*.2-2,s*.68,2)}r.fillStyle=`rgba(80,72,62,${.03+i()*.05})`,r.fillRect(h+s-3,l,3,o)}}r.fillStyle="rgba(70,62,54,.35)",r.fillRect(0,0,e,5),r.fillStyle="rgba(252,248,240,.4)",r.fillRect(0,5,e,5)}function qb(r,t,e,n,i){r.fillStyle="#f2efe8",r.fillRect(0,0,e,n),Fp(r,e,n,i,.035);let s=e/4,o=n/4;for(let a=0;a<4;a++){let l=n-(a+1)*o,c=l+o;r.fillStyle="rgba(66,64,62,.28)",r.fillRect(0,c-8,e,8),r.fillStyle="rgba(255,253,248,.5)",r.fillRect(0,c-10,e,3);for(let u=0;u<4;u++){let h=u*s;(u+a)%4===0&&(r.fillStyle="rgba(52,56,62,.24)",r.fillRect(h,l,s*.2,o),r.fillStyle="rgba(255,252,244,.28)",r.fillRect(h+s*.2-4,l,4,o));let f=s*.6,d=o*.56;oc(r,t,h+s*.24,l+o*.18,f,d,i,{litChance:.19,frame:"#454b50",frameW:2.2,cross:!1,mullion:!0});let p=l+o*.78;r.fillStyle="rgba(152,186,204,.34)",r.fillRect(h+5,p,s-10,o*.2),r.fillStyle="rgba(240,248,252,.4)",r.fillRect(h+5,p,s-10,2),r.fillStyle="rgba(44,50,56,.55)";for(let m=4;m<=s-4;m+=s/4)r.fillRect(h+m-1,p,2,o*.2);r.fillStyle="rgba(52,58,64,.45)",r.fillRect(h+4,l+o*.34,3,o*.46),r.fillRect(h+s-7,l+o*.34,3,o*.46),i()<.3&&(r.fillStyle="rgba(255,224,170,.55)",r.fillRect(h+s*.22,l+o*.13,s*.56,2))}}r.fillStyle="rgba(64,62,60,.32)",r.fillRect(0,0,e,4),r.fillStyle="rgba(255,253,248,.45)",r.fillRect(0,4,e,5)}function Yb(r,t,e,n,i){r.fillStyle="#ebe7de",r.fillRect(0,0,e,n),Fp(r,e,n,i,.05);let s=e/4,o=n/4;r.strokeStyle="rgba(90,84,74,.10)",r.lineWidth=1;for(let a=8;a<n;a+=16)r.beginPath(),r.moveTo(0,a),r.lineTo(e,a),r.stroke();for(let a=0;a<4;a++){let l=n-(a+1)*o,c=l+o;r.fillStyle="rgba(68,62,54,.36)",r.fillRect(0,c-9,e,6),r.fillStyle="rgba(252,248,240,.5)",r.fillRect(0,c-12,e,3);for(let u=0;u<4;u++){let h=u*s;r.fillStyle="rgba(255,252,244,.35)",r.fillRect(h,l+4,11,o-12),r.fillStyle="rgba(60,54,48,.28)",r.fillRect(h+11,l+4,4,o-12);let f=s*.24,d=o*.52,p=l+o*.24;oc(r,t,h+s*.26,p,f,d,i,{litChance:.14,frame:"#36383d",frameW:3,cross:!1}),oc(r,t,h+s*.52,p,f,d,i,{litChance:.14,frame:"#36383d",frameW:3,cross:!1}),r.fillStyle="rgba(62,56,50,.4)",r.fillRect(h+s*.2,p+d+6,s*.6,4),r.fillStyle="rgba(252,248,240,.4)",r.fillRect(h+s*.2,p-8,s*.6,4)}}r.fillStyle="rgba(64,58,52,.35)",r.fillRect(0,0,e,6)}function Zb(r,t,e,n,i){let s=r.createLinearGradient(0,0,e,n);s.addColorStop(0,"#cdd9e2"),s.addColorStop(.45,"#a9bdcc"),s.addColorStop(1,"#8ba3b6"),r.fillStyle=s,r.fillRect(0,0,e,n);let o=e/4,a=n/4;r.fillStyle="rgba(238,246,252,.16)",r.beginPath(),r.moveTo(0,n*.1),r.lineTo(e,0),r.lineTo(e,n*.16),r.lineTo(0,n*.34),r.closePath(),r.fill(),r.fillStyle="rgba(24,40,58,.12)",r.beginPath(),r.moveTo(0,n*.58),r.lineTo(e,n*.4),r.lineTo(e,n*.62),r.lineTo(0,n*.82),r.closePath(),r.fill();for(let l=0;l<4;l++){let c=n-(l+1)*a;r.fillStyle="rgba(30,44,60,.42)",r.fillRect(0,c+a*.76,e,a*.24),r.fillStyle="rgba(224,236,244,.2)",r.fillRect(0,c+a*.76,e,2);let u=i()<.12;for(let h=0;h<4;h++){let f=h*o,d=i();if(r.fillStyle=d<.5?`rgba(235,245,252,${.05+d*.12})`:`rgba(18,32,48,${(d-.5)*.22})`,r.fillRect(f+3,c+3,o-6,a*.72),i()<.32&&(r.fillStyle="rgba(228,222,206,.28)",r.fillRect(f+3,c+3,o-6,a*(.12+i()*.18))),u||i()<.09){let p=i()<.55,m=u?.55:.42;r.fillStyle=p?`rgba(196,222,232,${m})`:`rgba(255,214,152,${m})`,r.fillRect(f+4,c+4,o-8,a*.7),t.fillStyle=p?`rgba(148,190,206,${m*.8})`:`rgba(232,170,96,${m*.85})`,t.fillRect(f+4,c+4,o-8,a*.7),r.fillStyle="rgba(40,54,68,.32)",r.fillRect(f+4,c+a*.34,o-8,3)}r.fillStyle="rgba(24,36,50,.55)",r.fillRect(f-1.5,c,3,a)}}for(let l=0;l<=4;l++){let c=n-l*a;r.fillStyle="rgba(20,32,46,.6)",r.fillRect(0,c-3,e,4),r.fillStyle="rgba(216,232,242,.22)",r.fillRect(0,c-5,e,2)}r.fillStyle="rgba(22,34,48,.55)",r.fillRect(0,0,5,n)}var $b={plaster:Xb,modern:qb,stone:Yb,glass:Zb},f_=[["SAGAR TEA","#1b46e0","#f7eede","CHAI \xB7 SNACKS \xB7 SINCE 1978"],["VIJAYA BAKERY","#7c2d2a","#f7eede","BREAD \xB7 BISCUITS \xB7 CAKES"],["COASTAL BOOKS","#0b6353","#f7eede","STATIONERY \xB7 NOVELS \xB7 MAPS"],["KRISHNA MASALA","#b06b24","#fff4de","SPICES \xB7 PICKLES \xB7 DHALL"],["BLUE WAVE","#12234f","#8fd3ff","FISH \xB7 RICE \xB7 HOMESTYLE"],["FRESH FRUITS","#2f6b3f","#f7eede","MANGOES \xB7 COCONUTS \xB7 JUICE"],["CITY PHARMA","#f7eede","#7c2d2a","MEDICINES \xB7 24 HOURS"],["SRI CAFE","#8f5a16","#fff4de","FILTER COFFEE \xB7 TIFFINS"],["PALM TAILORS","#5a3b6e","#f7eede","STITCHING \xB7 ALTERATIONS"],["SEA BREEZE","#1e5f7a","#f7eede","FISH CURRY \xB7 BIRYANI"],["GOPI STORES","#a33b2c","#fff4de","PROVISIONS \xB7 GENERAL STORE"],["LOTUS SWEETS","#7a5a12","#fff4de","LADDU \xB7 HALWA \xB7 JALEBI"]];function Jb(r,t,e,n,i,s,o){let[a,l,c,u]=o;r.fillStyle=s()<.5?"#d9d0bf":"#cfc4b0",r.fillRect(e,0,n,256),r.fillStyle="rgba(40,34,28,.24)",r.fillRect(e,0,7,256),r.fillRect(e+n-5,0,5,256),r.fillStyle="rgba(255,250,240,.28)",r.fillRect(e+7,0,4,240);let h=e+15,f=8,d=n-30,p=52;r.fillStyle="rgba(24,20,16,.4)",r.fillRect(h+3,f+4,d,p),r.fillStyle=l,r.fillRect(h,f,d,p),r.strokeStyle="rgba(255,236,196,.55)",r.lineWidth=2,r.strokeRect(h+3,f+3,d-6,p-6),r.fillStyle=c,r.textAlign="center",r.textBaseline="middle";let m=26;for(r.font=`800 ${m}px "Arial Narrow", Arial, sans-serif`;r.measureText(a).width>d-26&&m>14;)m-=1,r.font=`800 ${m}px "Arial Narrow", Arial, sans-serif`;r.fillText(a,e+n*.5,f+23),r.globalAlpha=.85,r.font="600 10px Arial, sans-serif",r.fillText(u,e+n*.5,f+42),r.globalAlpha=1,t.fillStyle="rgba(255,226,178,.16)",t.fillRect(h+4,f+4,d-8,p-8),t.fillStyle="rgba(255,228,186,.5)",t.textAlign="center",t.textBaseline="middle",t.font=`800 ${m}px "Arial Narrow", Arial, sans-serif`,t.fillText(a,e+n*.5,f+23),r.fillStyle="rgba(30,26,22,.5)",r.fillRect(e+10,f+p+2,n-20,4);let g=e+22,_=96,x=n-44,v=138,S=s();if(r.save(),r.beginPath(),r.rect(g,_,x,v),r.clip(),S<.42){let T=r.createLinearGradient(0,_,0,_+v);T.addColorStop(0,"#241d18"),T.addColorStop(.35,"#5a3d26"),T.addColorStop(.8,"#c98a45"),T.addColorStop(1,"#8a5a2e"),r.fillStyle=T,r.fillRect(g,_,x,v);let b=["#c6543c","#d9a441","#4e8f74","#3f6f9e","#e7d9b8","#8b5a9a","#d17b4a"];for(let M=0;M<3;M++){let A=_+28+M*34;r.fillStyle="rgba(40,28,18,.75)",r.fillRect(g+6,A+18,x-12,4);for(let w=0;w<9;w++){r.fillStyle=b[Math.floor(s()*b.length)];let R=8+s()*12,P=8+s()*14;r.fillRect(g+10+w*(x-20)/9,A+18-P,R,P)}}r.fillStyle="rgba(26,20,16,.85)",r.fillRect(g+x*.08,_+v-26,x*.84,26);for(let M=0;M<3;M++){let A=g+x*(.25+M*.25),w=_+18+M%2*6;r.fillStyle="#ffe2ae",r.beginPath(),r.arc(A,w,4,0,7),r.fill(),t.fillStyle="rgba(255,208,140,.95)",t.beginPath(),t.arc(A,w,5,0,7),t.fill()}let y=t.createLinearGradient(0,_,0,_+v);y.addColorStop(0,"rgba(150,90,40,.25)"),y.addColorStop(.6,"rgba(255,184,104,.85)"),y.addColorStop(1,"rgba(210,130,66,.6)"),t.fillStyle=y,t.fillRect(g,_,x,v);for(let M of b.slice(0,4))t.fillStyle="rgba(0,0,0,.45)",t.fillRect(g+s()*x*.7,_+50+s()*40,20+s()*20,24)}else if(S<.7){let T=r.createLinearGradient(0,_,0,_+v);T.addColorStop(0,"#4a4e52"),T.addColorStop(.48,"#7c8184"),T.addColorStop(.5,"#3a2a1e"),T.addColorStop(.75,"#b57c44"),T.addColorStop(1,"#6c4a2a"),r.fillStyle=T,r.fillRect(g,_,x,v),r.fillStyle="rgba(30,32,34,.4)";for(let b=_+4;b<_+v*.48;b+=7)r.fillRect(g,b,x,2);r.fillStyle="rgba(240,236,224,.25)",r.fillRect(g,_+v*.48,x,3),t.fillStyle="rgba(236,160,86,.55)",t.fillRect(g,_+v*.52,x,v*.48),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(g,_+v*.52,x,v*.12)}else if(S<.88){let T=r.createLinearGradient(g,_,g+x,_+v);T.addColorStop(0,"#8b9094"),T.addColorStop(.5,"#6e7479"),T.addColorStop(1,"#8d9294"),r.fillStyle=T,r.fillRect(g,_,x,v),r.fillStyle="rgba(34,38,42,.36)";for(let b=_+3;b<_+v;b+=7)r.fillRect(g,b,x,2);r.fillStyle="rgba(255,250,236,.2)";for(let b=_+6;b<_+v;b+=14)r.fillRect(g,b,x,1.5);r.fillStyle="rgba(214,176,78,.75)",r.fillRect(g+x*.2,_+v*.3,x*.24,v*.34),r.fillStyle="rgba(150,68,48,.8)",r.fillRect(g+x*.22,_+v*.34,x*.2,v*.1),t.fillStyle="rgba(255,232,196,.06)",t.fillRect(g,_,x,v)}else{let T=r.createLinearGradient(g,_,g+x,_+v);T.addColorStop(0,"#a9c4d2"),T.addColorStop(.45,"#5d7a8c"),T.addColorStop(1,"#354c5e"),r.fillStyle=T,r.fillRect(g,_,x,v),r.fillStyle="rgba(228,240,248,.28)",r.beginPath(),r.moveTo(g+x*.1,_),r.lineTo(g+x*.36,_),r.lineTo(g+x*.14,_+v),r.lineTo(g-x*.08,_+v),r.closePath(),r.fill(),r.fillStyle="rgba(32,40,48,.72)",r.fillRect(g+x*.18,_+v*.66,x*.16,v*.34),r.fillRect(g+x*.58,_+v*.58,x*.2,v*.42),r.fillStyle="#d9b36c",r.beginPath(),r.arc(g+x*.26,_+v*.5,8,0,7),r.fill(),r.fillStyle="#b34e3c",r.fillRect(g+x*.62,_+v*.36,x*.1,v*.2),r.fillStyle="#2a3038",r.fillRect(g+x*.5-2,_,4,v),t.fillStyle="rgba(150,196,214,.36)",t.fillRect(g+x*.1,_+v*.12,x*.8,v*.8)}if(r.restore(),r.strokeStyle="rgba(44,36,30,.75)",r.lineWidth=5,r.strokeRect(g,_,x,v),r.fillStyle="rgba(40,36,32,.5)",r.fillRect(g-4,_+v,x+8,5),s()<.5){let T=e+14,b=n-28,y=66,M=24,A=[["#f7eede","#c2513a"],["#f7eede","#1b46e0"],["#f2d089","#8f5a16"],["#e9e4d6","#0b6353"],["#f7eede","#2f6b3f"]][Math.floor(s()*5)],w=10;for(let R=0;R<w;R++)r.fillStyle=A[R%2],r.fillRect(T+R*b/w,y,b/w+1,M);r.fillStyle="rgba(30,24,18,.3)",r.fillRect(T,y+M,b,5);for(let R=0;R<w;R++)r.fillStyle=A[R%2],r.beginPath(),r.arc(T+(R+.5)*b/w,y+M,b/w*.5,0,Math.PI),r.fill()}r.fillStyle="rgba(48,44,40,.5)",r.fillRect(e,240,n,16),r.fillStyle="rgba(255,250,240,.12)",r.fillRect(e,240,n,2)}function d_(){let e=lf(1024,256),n=lf(1024,256),i=e.getContext("2d"),s=n.getContext("2d");i.fillStyle="#d6cdbc",i.fillRect(0,0,1024,256),s.fillStyle="#000",s.fillRect(0,0,1024,256);let o=uf(8801),a=f_.map((l,c)=>c);for(let l=a.length-1;l>0;l--){let c=Math.floor(o()*(l+1));[a[l],a[c]]=[a[c],a[l]]}for(let l=0;l<4;l++)Jb(i,s,l*256,256,1024,o,f_[a[l]]);return{map:cf(e),emissiveMap:cf(n)}}function p_(){let r=[["plasterA","plaster",101],["plasterB","plaster",207],["modernA","modern",311],["modernB","modern",419],["stone","stone",631],["glass","glass",523]],t={};for(let[e,n,i]of r){let a=lf(512,512),l=lf(512,512),c=a.getContext("2d"),u=l.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,512,512),$b[n](c,u,512,512,uf(i)),t[e]={map:cf(a),emissiveMap:cf(l)}}return t}var lc=(r,t)=>[[-r/2,t/2],[r/2,t/2],[r/2,-t/2],[-r/2,-t/2]],Kb=(r,t,e)=>{let n=Math.min(e,r*.3,t*.3);return[[-r/2+n,t/2],[r/2-n,t/2],[r/2,t/2-n],[r/2,-t/2+n],[r/2-n,-t/2],[-r/2+n,-t/2],[-r/2,-t/2+n],[-r/2,t/2-n]]},Qb=(r,t,e=14)=>Array.from({length:e},(n,i)=>{let s=i/e*Math.PI*2;return[Math.sin(s)*r/2,Math.cos(s)*t/2]}),Bp=(r,t,e)=>Math.min(e,Math.max(t,r)),Ea=(r,t,e)=>{let n=Bp((e-r)/(t-r),0,1);return n*n*(3-2*n)};function jb(r){return 27+13*Math.sin(r*.013+.7)+8.5*Math.sin(r*.029+2.1)+5*Math.sin(r*.061+.4)+2.6*Math.sin(r*.131+1.9)}function ac(r,t){let e=(-t-90)/60;if(e<=0)return 0;let n=Ea(0,.68,e)*(1-.18*Ea(.8,1.45,e)),i=jb(r)*(.84+.16*Math.sin(r*.047+t*.05)),s=2.4*Math.sin(r*.09+t*.11)*Ea(.05,.4,e);return Math.max(0,i*n+s)}function tT(){let r=new Map;function t(e){let n=r.get(e);return n||(n={pos:[],col:[],uv:e!=="detail"&&e!=="glow"?[]:null},r.set(e,n)),n}return{map:r,get:t}}var m_=new Map,hf=new Wt;function Nt(r,t=1){let e=r+":"+t,n=m_.get(e);return n||(hf.setHex(r),n=[hf.r*t,hf.g*t,hf.b*t],m_.set(e,n)),n}function Mr(r,t,e){return[r[0]+(t[0]-r[0])*e,r[1]+(t[1]-r[1])*e,r[2]+(t[2]-r[2])*e]}function Ca(r,t,e,n,i,s,o,a){r.pos.push(t[0],t[1],t[2],e[0],e[1],e[2],n[0],n[1],n[2]),r.col.push(a[0],a[1],a[2],a[0],a[1],a[2],a[0],a[1],a[2]),r.uv&&r.uv.push(i[0],i[1],s[0],s[1],o[0],o[1])}function df(r,t,e,n,i,s,o,a,l,c){Ca(r,t,e,n,s,o,a,c),Ca(r,t,n,i,s,a,l,c)}function kp(r,t,e,n,i,s,o,a,l,c,u,h){let f=Math.cos(n),d=Math.sin(n),p=a;for(let m=0;m<i.length;m++){let g=i[m],_=i[(m+1)%i.length],x=t+g[0]*f-g[1]*d,v=e+g[0]*d+g[1]*f,S=t+_[0]*f-_[1]*d,T=e+_[0]*d+_[1]*f,b=Math.hypot(S-x,T-v);if(b<.01)continue;let y=b/l;df(r,[x,s,v],[S,s,T],[S,o,T],[x,o,v],[p,c],[p+y,c],[p+y,u],[p,u],h),p+=y}}function zp(r,t,e,n,i,s,o){let a=Math.cos(n),l=Math.sin(n),c=i.map(([h,f])=>[t+h*a-f*l,s,e+h*l+f*a]),u=[0,0];for(let h=1;h<c.length-1;h++)Ca(r,c[0],c[h],c[h+1],u,u,u,o)}function Xt(r,t,e,n,i,s,o,a,l=0,c=!1){let u=lc(i,o);kp(r,t,n,l,u,e,e+s,0,1,0,1,a),c&&zp(r,t,n,l,u,e+s,a)}function Bn(r,t,e,n,i,s,o,a,l){let c=p=>Array.from({length:a},(m,g)=>{let _=g/a*Math.PI*2;return[Math.sin(_)*p,Math.cos(_)*p]}),u=c(i),h=c(s);for(let p=0;p<a;p++){let m=(p+1)%a,g=[t+u[p][0],e,n+u[p][1]],_=[t+u[m][0],e,n+u[m][1]],x=[t+h[m][0],e+o,n+h[m][1]],v=[t+h[p][0],e+o,n+h[p][1]],S=[0,0];df(r,g,_,x,v,S,S,S,S,l)}let f=h.map(([p,m])=>[t+p,e+o,n+m]),d=[0,0];for(let p=1;p<f.length-1;p++)Ca(r,f[0],f[p],f[p+1],d,d,d,l)}function eT(r,t,e,n,i,s,o,a,l){let c=Math.cos(o),u=Math.sin(o),h=(P,z,O)=>[t+P*c-O*u,z,n+P*u+O*c],f=i/2+.45,d=s/2+.5,p=e+s*.24+.35,m=[0,0],g=h(-f,e-.04,d),_=h(f,e-.04,d),x=h(-f,p,0),v=h(f,p,0);df(r,g,_,v,x,m,m,m,m,a);let S=h(f,e-.04,-d),T=h(-f,e-.04,-d);df(r,S,T,x,v,m,m,m,m,a);let b=h(-i/2,e,s/2),y=h(i/2,e,s/2),M=h(0,p-.05,s/2);Ca(r,b,y,M,m,m,m,l);let A=h(i/2,e,-s/2),w=h(-i/2,e,-s/2),R=h(0,p-.05,-s/2);Ca(r,A,w,R,m,m,m,l)}var Up=[15784100,15452026,14723164,14391914,13728607,13199450,15251871,15326404,15919576,14074780,12372894,9943453,7644826,10273227,8826055,11974351,14207968,13480338],g_=[15656920,14472386,12830924,11123391,15127986,10468295,13482390,14599330,11056812,15327179,13161682,12044492,14731688],nT=[6198187,5211033,7316149,4618639,5934758,8103860],ff=[11057853,12174269,10203313,12696746,10924980,13222059,10861243,12041647],iT=[1787616,9394710,746323,12079932,15260866,3107647],rT=[12083010,10900026,12676688,9849400],Op=[1,1,1];function qr(r,t){r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
#ifdef USE_FOG
vFogDepth *= ${t.toFixed(2)};
#endif`)},r.customProgramCacheKey=()=>"cityfog"+t.toFixed(2)+(r.map?"m":"p")}function __(){let r=new ke;r.name="Waterfront district",r.position.y=.44;let t=uf(9041),e=tT(),n=e.get("detail"),i=e.get("glow"),s=U=>U[Math.floor(t()*U.length)],o=(U,G)=>U+t()*(G-U),a=p_(),l=d_(),c=[],u={};for(let[U,G]of Object.entries(a)){let W=U==="glass",it=new Kt({map:G.map,emissiveMap:G.emissiveMap,emissive:16777215,emissiveIntensity:.85,vertexColors:!0,roughness:W?.34:.86,metalness:W?.26:.02,envMapIntensity:W?.95:.45,fog:!0});it.userData.baseEmissive=W?.72:.95,qr(it,.36),u[U]=it,c.push(it)}let h=new Kt({map:l.map,emissiveMap:l.emissiveMap,emissive:16777215,emissiveIntensity:.85,roughness:.82,metalness:.02,envMapIntensity:.38,fog:!0});h.userData.baseEmissive=.9,qr(h,.36);let f=new Kt({vertexColors:!0,roughness:.88,metalness:.02,envMapIntensity:.35,side:Sn,fog:!0});qr(f,.36);let d=new En({vertexColors:!0,fog:!0,toneMapped:!1});qr(d,.36);let p=Nt(5525836),m=Nt(10262156);function g(U,G,W,it,bt){let gt=Math.cos(W),_t=Math.sin(W);return[U+it*gt-bt*_t,G+it*_t+bt*gt]}function _(U,G,W,it,bt,gt,_t){let lt=Nt(_t??gt);if((U.roof??"flat")==="gable"){let B=Nt(gt);eT(n,U.x,G,U.z,W,it,bt,Nt(s(rT)),B);return}let k=Mr(lt,Nt(15328214),.28),I=G+.42;zp(n,U.x,U.z,bt,lc(W,it),G+.12,p);let L=g(U.x,U.z,bt,0,it/2-.06);if(Xt(n,L[0],G,L[1],W+.26,.56,.2,k,bt),L=g(U.x,U.z,bt,0,-it/2+.06),Xt(n,L[0],G,L[1],W+.26,.56,.2,k,bt),L=g(U.x,U.z,bt,W/2-.06,0),Xt(n,L[0],G,L[1],.2,.56,it,k,bt),L=g(U.x,U.z,bt,-W/2+.06,0),Xt(n,L[0],G,L[1],.2,.56,it,k,bt),!U.plain&&t()<.6){let B=(t()<.5?-1:1)*W*o(.12,.26),$=(t()<.5?-1:1)*it*o(.08,.2),Y=g(U.x,U.z,bt,B,$),ht=Mr(lt,m,.4);Xt(n,Y[0],G+.1,Y[1],o(1.7,2.6),o(1.1,1.5),o(1.5,2.2),ht,bt,!0)}if(!U.plain&&t()<.5){let B=(t()<.5?-1:1)*W*o(.22,.36),$=it*o(-.22,.22),Y=g(U.x,U.z,bt,B,$),ht=t()<.38,St=Nt(ht?13619918:2898247);Xt(n,Y[0],G+.56,Y[1],.72,.24,.72,m,bt),Bn(n,Y[0],G+.8,Y[1],.46,.46,.95,8,St)}if(!U.plain&&t()<.24){let B=(t()<.5?-1:1)*W*o(.14,.3),$=it*o(.02,.24),Y=g(U.x,U.z,bt,B,$);Xt(n,Y[0],G+.18,Y[1],o(1.1,1.8),.5,.16,Nt(2637140),bt)}if(!U.plain&&((U.floorsTotal??0)>=9||t()<.12)){let B=g(U.x,U.z,bt,o(-W*.22,W*.22),0);Xt(n,B[0],G+.5,B[1],.09,o(1.8,3.2),.09,Nt(7239036),bt),Xt(i,B[0],G+3.25,B[1],.16,.16,.16,Nt(16733762))}}function x(U){let G=U.yaw??0,W=U.x,it=U.z,bt=U.levels||[{floors:U.floors,w:U.w,d:U.d,key:U.key,tint:U.tint,shape:U.shape}],gt=U.baseY??0,_t=U.base===!1?gt:3.1;if(U.base!==!1){let k=lc(U.w,U.d);kp(e.get("storefront"),W,it,G,k,0,3.1,t()*7,12,0,1,Op),Xt(n,W,3.07,it,U.w+.26,.16,U.d+.26,Mr(Nt(U.tint),m,.45),G,!0),gt=3.1}let lt=null,V=bt.reduce((k,I)=>k+I.floors,0);for(let k=0;k<bt.length;k++){let I=bt[k],L=I.tint??U.tint,B=I.w??U.w,$=I.d??U.d,Y=I.yaw??G,ht;I.pts?ht=I.pts:I.shape==="chamfer"?ht=Kb(B,$,I.chamfer??Math.min(B,$)*.17):I.shape==="ellipse"?ht=Qb(B,$,16):ht=lc(B,$);let St=I.floors*3;kp(e.get(I.key??U.key),W,it,Y,ht,gt,gt+St,t()*7,12,0,I.floors/4,Nt(L)),k>0&&(zp(n,W,it,Y,lc(B+.35,$+.35),gt+.18,m),Xt(n,W,gt-.18,it,B+.42,.22,$+.42,m,Y)),gt+=St,lt={w:B,d:$,yaw:Y,tint:L}}if(U.balconies&&bt.length===1){let k=bt[0],I=k.w??U.w,L=k.d??U.d,B=Mr(Nt(U.tint),Op,.45),$=Mr(Nt(U.tint),m,.55);for(let Y=1;Y<k.floors;Y++){let ht=_t+Y*3-.02,St=t()<.5?-1:1,Tt=I*o(.34,.48),E=St*I*.2,tt=g(W,it,G,E,L/2+.34);Xt(n,tt[0],ht,tt[1],Tt,.1,.68,$,G);let et=g(W,it,G,E,L/2+.66);Xt(n,et[0],ht+.1,et[1],Tt,.62,.06,B,G);let ut=g(W,it,G,E-Tt/2,L/2+.34);Xt(n,ut[0],ht+.1,ut[1],.06,.62,.68,B,G);let Q=g(W,it,G,E+Tt/2,L/2+.34);Xt(n,Q[0],ht+.1,Q[1],.06,.62,.68,B,G)}}if(U.awning){let k=Nt(s(iT)),I=U.w*o(.55,.76),L=o(-.1,.1)*U.w,B=g(W,it,G,L,U.d/2+.44);Xt(n,B[0],2.86,B[1],I,.07,.86,k,G);let $=g(W,it,G,L,U.d/2+.87);Xt(n,$[0],2.68,$[1],I,.22,.05,Mr(k,Op,.55),G)}return U.floorsTotal=V+(U.base===!1?0:1),_(U,gt,lt.w,lt.d,lt.yaw,U.tint,lt.tint),gt}function v(){let _t=[],lt=[],V=[],k=Nt(7311196),I=Nt(5733968),L=Nt(4680779),B=Nt(8693096),$=Nt(9415072);for(let Tt=0;Tt<=19;Tt++){let E=Tt/19,tt=-91+-117*E;for(let et=0;et<=104;et++){let Q=-410+820*(et/104),Mt=ac(Q,tt),vt=Mt-.15;_t.push(Q,vt,tt);let Lt=.5+.5*Math.sin(Q*.07+tt*.09)*Math.sin(Q*.031-tt*.05),F=Mr(k,I,Bp(Mt/36,0,1));F=Mr(F,L,Ea(.55,.95,Lt)*.45),F=Mr(F,B,Ea(.2,.9,Math.sin(Q*.17+tt*.23)*.5+.5)*.3),F=Mr(F,$,Ea(.15,.95,E)*.42),lt.push(F[0],F[1],F[2])}}for(let Tt=0;Tt<19;Tt++)for(let E=0;E<104;E++){let tt=Tt*105+E,et=tt+1,ut=tt+104+1,Q=ut+1;V.push(tt,ut,et,et,ut,Q)}let Y=new le;Y.setAttribute("position",new Qt(_t,3)),Y.setAttribute("color",new Qt(lt,3)),Y.setIndex(V),Y.computeVertexNormals();let ht=new Kt({vertexColors:!0,roughness:.97,metalness:0,envMapIntensity:.35,emissive:2574650,emissiveIntensity:.5,fog:!0});qr(ht,.3);let St=new ie(Y,ht);return St.name="Eastern Ghats",St.frustumCulled=!1,St}let S=[],T=[];function b(U,G,W,it=1){S.push([U,G,W,it,t()*6.28,s([5077573,5933646,4419649,6787930,4024382])])}function y(U,G,W,it,bt=0,gt=0){T.push([U,G,W,it,bt,gt||t()*6.28])}function M(){let U=new Ul(1,1),G=new Kt({color:16777215,roughness:.94,metalness:0,envMapIntensity:.35,emissive:1848098,emissiveIntensity:.5,fog:!0});qr(G,.34);let W=new hn(U,G,S.length);W.name="Trees";let it=new Se,bt=new Wt;return S.forEach(([gt,_t,lt,V,k,I],L)=>{let B=V*o(.85,1.3);it.position.set(gt,_t+B*.95,lt),it.rotation.set(o(-.15,.15),k,o(-.15,.15)),it.scale.set(B*o(1,1.35),B*o(.85,1.15),B*o(1,1.35)),it.updateMatrix(),W.setMatrixAt(L,it.matrix),bt.setHex(I),W.setColorAt(L,bt)}),W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),W.frustumCulled=!1,W}function A(){let U=new ke;U.name="Palms";let G=new fn(.085,.15,1,6,1,!1);G.translate(0,.5,0);let W=new Kt({color:7364684,roughness:.95,fog:!0});qr(W,.4);let it=new hn(G,W,T.length),bt=[],gt=[],_t=[Nt(3037756),Nt(3959623),Nt(2575669),Nt(3498816)];for(let $=0;$<9;$++){let Y=$/9*Math.PI*2+.3,ht=Math.sin(Y),St=Math.cos(Y),Tt=Math.cos(Y),E=-Math.sin(Y),tt=$%3===0?2.55:2.15,et=_t[$%_t.length],ut=4,Q=null,Mt=null;for(let vt=0;vt<=ut;vt++){let Lt=vt/ut,F=.12+Lt*tt,C=.12+Math.sin(Lt*Math.PI*.62)*.72-Lt*Lt*1.35,rt=.34*Math.sin(Math.PI*Math.min(1,Lt*1.12))+.03,Pt=[ht*F,C,St*F],mt=[Pt[0]-Tt*rt,C-.06,Pt[2]-E*rt],Rt=[Pt[0]+Tt*rt,C-.06,Pt[2]+E*rt];if(vt>0){bt.push(...Q,...Mt,...Rt,...Q,...Rt,...mt);for(let Dt=0;Dt<6;Dt++)gt.push(et[0],et[1],et[2])}Q=mt,Mt=Rt}}let lt=new le;lt.setAttribute("position",new Qt(bt,3)),lt.setAttribute("color",new Qt(gt,3)),lt.computeVertexNormals();let V=new Kt({vertexColors:!0,roughness:.88,metalness:0,side:Sn,emissive:1716256,emissiveIntensity:.45,fog:!0});qr(V,.34);let k=new hn(lt,V,T.length),I=new Se,L=new Ui,B=new q;return T.forEach(([$,Y,ht,St,Tt,E],tt)=>{L.set(0,E,Tt,"XYZ"),I.position.set($,Y,ht),I.rotation.copy(L),I.scale.set(1,St,1),I.updateMatrix(),it.setMatrixAt(tt,I.matrix),B.set(0,1,0).applyEuler(L).multiplyScalar(St),I.position.set($+B.x,Y+B.y,ht+B.z),I.rotation.set(0,E*1.7+tt*.6,0),I.scale.setScalar(o(.92,1.14)),I.updateMatrix(),k.setMatrixAt(tt,I.matrix)}),it.instanceMatrix.needsUpdate=!0,k.instanceMatrix.needsUpdate=!0,it.frustumCulled=!1,k.frustumCulled=!1,U.add(it,k),U}function w(U,G){let W=new le;return W.setAttribute("position",new Qt(U.pos,3)),W.setAttribute("color",new Qt(U.col,3)),W.computeVertexNormals(),new ie(W,G)}function R(){Xt(n,0,-.05,-30.8,700,.22,14.6,Nt(9209982)),Xt(n,0,.135,-25.9,700,.08,2.8,Nt(12037274)),Xt(n,0,.14,-35.2,700,.08,2.2,Nt(11050637)),Xt(n,0,.155,-30.45,700,.06,6.5,Nt(3948875)),Xt(n,0,.185,-28.02,700,.05,.18,Nt(14077371)),Xt(n,0,.185,-32.88,700,.05,.18,Nt(14077371));for(let G=-338;G<338;G+=6.4)Xt(n,G,.195,-29.35,2.7,.014,.09,Nt(14275261)),Xt(n,G+2.1,.195,-32.28,2.7,.014,.09,Nt(14275261));let U=0;for(let G=-334;G<=334;G+=8.2)Xt(n,G,.17,-27.32,.1,3.15,.1,Nt(3029316)),Xt(n,G,3.3,-27.58,.08,.08,.62,Nt(3029316)),Xt(n,G,3.22,-27.88,.36,.09,.2,Nt(3687506)),Xt(i,G,3.13,-27.88,.26,.06,.14,Nt(16765331)),U%2===0&&b(G+2.6,.17,-28.32,.6),U++;for(let G=-334;G<336;G+=11.6)y(G+o(-1.8,1.8),.17,-26.35+o(-.4,.4),o(6.2,9.4),o(.02,.11));for(let G=-336;G<336;G+=14.5)Xt(n,G,.42,-25.55,6.8,.42,.55,Nt(3626810))}function P(U,G){let W=ac(U,G)-.35;Bn(n,U,W,G,3.2,2.8,1.4,10,Nt(14275266)),Bn(n,U,W+1.3,G,1.05,.78,9.2,10,Nt(15789024)),Bn(n,U,W+5.2,G,1.01,.98,1.7,10,Nt(11747375)),Bn(n,U,W+7.9,G,.88,.84,1.5,10,Nt(11747375)),Bn(n,U,W+10.4,G,1.28,1.28,.28,12,Nt(9278104)),Bn(n,U,W+10.65,G,.72,.72,1.35,10,Nt(3095368)),Bn(n,U,W+10.7,G,.55,.55,1.15,10,Nt(16769702)),Bn(n,U,W+12,G,1.02,.12,1.35,10,Nt(9387053)),Xt(i,U,W+11.35,G,.9,.75,.9,Nt(16766608));for(let it=0;it<4;it++){let bt=it*1.57+.5;b(U+Math.cos(bt)*o(4.5,7),W+.6,G+Math.sin(bt)*o(4,6),o(1.4,2.2))}}function z(U,G){let W=ac(U,G)-.3;Xt(n,U,W,G,7.6,1.6,7.6,Nt(14208696)),Xt(n,U,W+1.6,G,6.4,.5,6.4,Nt(15195332));let it=[[5.4,2.3,15327176],[4.6,2.2,14996662],[3.8,2.1,15655624],[3,2,14469284],[2.2,1.9,15524036]],bt=W+2.1;for(let[gt,_t,lt]of it)Xt(n,U,bt,G,gt,_t,gt,Nt(lt)),Xt(n,U,bt+_t-.16,G,gt+.3,.18,gt+.3,Nt(12883788)),bt+=_t;Bn(n,U,bt,G,.72,.2,1.5,8,Nt(13081422)),Bn(n,U,bt+1.5,G,.12,.02,1.1,6,Nt(14266972)),Xt(i,U,bt+2.5,G,.24,.24,.24,Nt(16765562));for(let gt=0;gt<7;gt++){let _t=gt*.9+.4;b(U+Math.cos(_t)*o(6.5,10),W+.7,G+Math.sin(_t)*o(5.5,8),o(1.3,2.1))}}function O(U,G){let W=Nt(10196364),it=Nt(14672864);Bn(n,U,.44,G,.18,.12,7.5,6,W),Bn(n,U,7.9,G,1.9,2.05,2.3,10,it),Bn(n,U,10.2,G,2.05,.2,.9,10,Nt(9214628)),Xt(i,U,8.4,G,.16,.16,.16,Nt(16738895))}let X=[],J=[];function H(U){let G=x({...U,balconies:!1});return X.push({...U,top:G}),J.push({x:U.x,z:U.z,r:Math.max(U.w,U.d)*.5+2}),G}{let W=H({x:-46,z:-72,w:19,d:13.5,tint:14274233,base:!0,levels:[{floors:2,w:19,d:13.5,key:"modernB",tint:14274233},{floors:9,w:13,d:10.5,key:"modernA",tint:15129540,shape:"chamfer"},{floors:3,w:9,d:7.6,key:"modernB",tint:13616301,shape:"chamfer"}]});Xt(n,-46,W,-72,6.6,.8,5.6,m),Xt(n,-46,W+.8,-72,4.4,1.3,3.8,Nt(12432546)),Xt(n,-46,W+2.1,-72,.16,4.6,.16,Nt(8094087)),Xt(i,-46,W+6.8,-72,.24,.24,.24,Nt(16733762)),Xt(i,-46,W+.3,-72+2.86,3.4,.22,.14,Nt(16766875))}{let W=H({x:-88,z:-76,w:13.5,d:13.5,tint:13616820,base:!0,levels:[{floors:2,w:13.5,d:13.5,key:"stone",tint:13616820},{floors:13,w:10.4,d:10.4,key:"glass",tint:8823732,shape:"ellipse"}]});Bn(n,-88,W,-76,4.4,4.1,.5,14,m),Bn(n,-88,W+.5,-76,2.6,2.2,1.5,12,Nt(10135211)),Xt(n,-88,W+2,-76,.14,4,.14,Nt(8094087)),Xt(i,-88,W+6.1,-76,.24,.24,.24,Nt(12575999))}{let W=H({x:-18,z:-84,w:13.5,d:12.5,tint:13945532,base:!0,levels:[{floors:2,w:13.5,d:12.5,key:"modernB",tint:13945532,shape:"chamfer"},{floors:14,w:9.8,d:9,key:"glass",tint:8231856,shape:"chamfer"}]});Xt(n,-18,W,-84,7.6,.6,6.9,m),Xt(n,-18,W+.6,-84,5.6,2.1,5,Nt(10463405)),Xt(n,-18,W+1.2,-84,5.72,.42,5.12,Nt(1787616)),Xt(i,-18,W+2.85,-84,2.4,.2,2.2,Nt(9425919)),Xt(n,-18,W+2.7,-84,.13,3.6,.13,Nt(8094087))}{let W=H({x:-120,z:-67,w:13,d:11,tint:13353390,base:!0,levels:[{floors:3,w:13,d:11,key:"stone",tint:13353390},{floors:5,w:10.4,d:8.8,key:"stone",tint:14077112,shape:"chamfer"},{floors:2,w:7.2,d:6.4,key:"stone",tint:12432287,shape:"chamfer"}]});Xt(n,-120,W,-67,5.4,.5,4.8,m),Bn(n,-120,W+.5,-67,2,1.5,2.2,10,Nt(13682094)),Bn(n,-120,W+2.7,-67,1.3,.25,1.6,10,Nt(9402978)),Xt(i,-120,W+4.4,-67,.2,.2,.2,Nt(16765562))}{let U=H({x:44,z:-78,w:17,d:13,tint:14207144,base:!0,levels:[{floors:2,w:17,d:13,key:"modernA",tint:14207144},{floors:7,w:12.5,d:10,key:"modernB",tint:14140320,shape:"chamfer"},{floors:2,w:8.5,d:7.2,key:"modernA",tint:13218702,shape:"chamfer"}]});Xt(n,44,U,-78,5,.8,4.2,m),Xt(i,44,U+1,-78,.2,.2,.2,Nt(16733762))}let ot=[{x:98,z:-84,w:13,d:12,pf:2,sf:11,key:"glass",tint:7837098,shape:"chamfer"},{x:158,z:-80,w:15,d:12,pf:2,sf:8,key:"modernB",tint:13813422},{x:226,z:-84,w:13,d:12,pf:2,sf:10,key:"glass",tint:7310756,shape:"chamfer"},{x:296,z:-80,w:15,d:12,pf:2,sf:8,key:"modernA",tint:14141870},{x:358,z:-82,w:12,d:11,pf:2,sf:9,key:"glass",tint:8165805,shape:"chamfer"},{x:-164,z:-82,w:13,d:12,pf:2,sf:11,key:"glass",tint:7573927,shape:"chamfer"},{x:-224,z:-78,w:15,d:12,pf:2,sf:9,key:"modernB",tint:13616302},{x:-286,z:-84,w:13,d:12,pf:2,sf:10,key:"glass",tint:8231340,shape:"chamfer"},{x:-348,z:-80,w:14,d:12,pf:2,sf:8,key:"modernA",tint:13944752}];for(let U of ot){let G=H({x:U.x,z:U.z,w:U.w,d:U.d,tint:U.tint,base:!0,levels:[{floors:U.pf,w:U.w,d:U.d,key:"modernB",tint:13616306,shape:"chamfer"},{floors:U.sf,w:U.w*.72,d:U.d*.74,key:U.key,tint:U.tint,shape:U.shape||"chamfer"}]});U.key==="glass"&&(Xt(n,U.x,G,U.z,U.w*.6,.9,U.d*.6,m),Xt(i,U.x,G+1,U.z,.2,.2,.2,Nt(16733762)))}function K(){let U=new Kt({vertexColors:!0,roughness:.55,metalness:.18,envMapIntensity:.45,fog:!0});qr(U,.36);function G(_t){let lt={pos:[],col:[]};return Xt(lt,0,.42,0,4,.66,1.6,Nt(_t)),Xt(lt,-.25,1.08,0,2,.52,1.44,Nt(2766659)),Xt(lt,-.25,1.58,0,1.86,.08,1.38,Nt(_t)),Xt(lt,2.01,.72,.52,.05,.18,.32,Nt(16771266)),Xt(lt,2.01,.72,-.52,.05,.18,.32,Nt(16771266)),Xt(lt,-2.01,.74,.55,.05,.16,.3,Nt(14173487)),Xt(lt,-2.01,.74,-.55,.05,.16,.3,Nt(14173487)),lt}function W(){let _t={pos:[],col:[]};return Xt(_t,0,.36,0,2.5,.72,1.36,Nt(14660156)),Xt(_t,-.1,1.08,0,2.15,.78,1.32,Nt(2436148)),Xt(_t,1.02,.98,0,.5,.42,1.3,Nt(3753555)),Xt(_t,1.27,.68,0,.05,.16,.9,Nt(16771266)),Xt(_t,-1.27,.7,0,.05,.16,.8,Nt(14173487)),_t}function it(_t,lt){let V={pos:[],col:[]};Xt(V,0,.4,0,8.8,2.3,2.26,Nt(_t)),Xt(V,0,.95,0,8.82,.42,2.28,Nt(lt)),Xt(V,0,2.68,0,8.5,.14,2.1,Nt(12172991));for(let k=0;k<6;k++){let I=-3.4+k*1.36;Xt(V,I,1.85,1.13,1.02,.62,.03,Nt(2636620)),Xt(V,I,1.85,-1.13,1.02,.62,.03,Nt(2636620)),Xt(V,I,1.9,1.15,.8,.42,.02,Nt(16767392)),Xt(V,I,1.9,-1.15,.8,.42,.02,Nt(16767392))}return Xt(V,4.41,.82,.72,.05,.22,.4,Nt(16771266)),Xt(V,4.41,.82,-.72,.05,.22,.4,Nt(16771266)),Xt(V,-4.41,.85,.72,.05,.2,.36,Nt(14173487)),Xt(V,-4.41,.85,-.72,.05,.2,.36,Nt(14173487)),V}let gt=[{batch:it(15656918,746323),lane:-28.85,dir:1,start:-44,speed:4.6},{batch:it(14472900,1787616),lane:-32.72,dir:-1,start:16,speed:4.1},{batch:W(),lane:-28.85,dir:1,start:-12,speed:5.4},{batch:W(),lane:-28.85,dir:1,start:-74,speed:5},{batch:G(14672608),lane:-32.72,dir:-1,start:-26,speed:6.2},{batch:G(11881016),lane:-32.72,dir:-1,start:-66,speed:5.8},{batch:G(4877448),lane:-32.72,dir:-1,start:8,speed:5.5},{batch:G(14141864),lane:-28.85,dir:1,start:-98,speed:5.2}].map(_t=>{let lt=w(_t.batch,U);return lt.position.set(_t.start,.2,_t.lane),lt.rotation.y=_t.dir>0?0:Math.PI,lt.castShadow=!1,r.add(lt),{..._t,mesh:lt}});return _t=>{for(let lt of gt){let V=lt.start+lt.dir*lt.speed*_t;V=((V+352)%704+704)%704-352,lt.mesh.position.x=V}}}function D(U,G,W,it,bt,gt){let _t=Nt(5001560);for(let V of[-it*.28,it*.28]){let k=g(U,W,bt,V,0);Xt(n,k[0],G+.1,k[1],.14,2.3,.14,_t,bt)}let lt=g(U,W,bt,0,0);Xt(n,lt[0],G+.2,lt[1],it*.74,1.95,.14,Nt(gt),bt),Xt(n,lt[0],G+1,lt[1],it*.52,.3,.18,Nt(16248542),bt),Xt(n,lt[0],G+.48,lt[1],it*.34,.16,.18,Nt(16248542),bt)}function st(U,G,W,it,bt=2){return J.some(gt=>Math.abs(U-gt.x)<W*.5+gt.r+bt&&Math.abs(G-gt.z)<it*.5+9+bt)}function Ct(U){let G=t();for(let[W,it]of U)if(G-=it,G<=0)return W;return U[0][0]}function Ut(U){let G=U.x0;for(;G<U.x1;){if(t()<(U.gapChance??0)){let B=o(U.gapMin??4,U.gapMax??9),$=G+B*.5,Y=U.zBase+o(-(U.zJit??.5),U.zJit??.5);U.skip&&U.skip($,Y,B,4)||(b($+o(-1,1),.55,Y+o(-1.2,1.2),o(1.15,1.85)),b($+o(-B*.28,B*.28),.55,Y+o(-2,2),o(1,1.6)),t()<.55&&b($+o(-B*.3,B*.3),.55,Y+o(-2.4,2.4),o(1.2,1.8)),t()<.5&&y($+o(-1,1),.1,Y+o(-1.6,1.6),o(5.4,7.8),o(.02,.1))),G+=B;continue}let W=o(U.wMin,U.wMax),it=o(U.dMin,U.dMax),bt=G+W*.5;G+=W+o(U.seamMin??.3,U.seamMax??.9);let gt=U.zBase+o(-(U.zJit??0),U.zJit??0);if(U.skip&&U.skip(bt,gt,W,it))continue;let _t=Ct(U.styles),lt=Math.max(1,Math.round(o(U.fMin,U.fMax)+(t()<(U.bonusChance??.1)?U.bonus??2:0)));_t==="glass"&&(lt=Math.max(lt,U.glassMin??7)),lt>10&&(lt=10);let V=s(_t==="glass"?nT:U.haze?ff:(_t==="modernA"||_t==="modernB")&&t()<.45?g_:U.palette),k={x:bt,z:gt,w:W,d:it,floors:lt,key:_t,tint:V,yaw:o(-(U.yawJit??.02),U.yawJit??.02),balconies:t()<(U.balconyChance??0),awning:U.awnings?t()<(U.awnChance??.5):!1,roof:"flat"};if(lt<=(U.gableMax??1)&&t()<(U.gableChance??0)&&(k.roof="gable"),U.setbackChance&&lt>=4&&t()<U.setbackChance){let B=1+(t()<.4?1:0);k.levels=[{floors:lt-B,w:W,d:it,key:_t,tint:V},{floors:B,w:W*o(.64,.8),d:it*o(.7,.84),key:_t,tint:_t==="glass"?V:s(U.haze?ff:U.palette),shape:"chamfer"}]}let L=x(k);U.billboardChance&&lt<=5&&W>6.5&&t()<U.billboardChance&&D(bt,L,gt+it*.3,W,k.yaw,s([1787616,9394710,746323,12079932,8138026,3107647])),U.plazaChance&&t()<U.plazaChance&&b(bt+o(-W*.3,W*.3),.55,gt+it/2+o(1.2,2.2),o(.9,1.5))}}R(),Ut({x0:-352,x1:356,zBase:-38.4,zJit:.45,wMin:4.8,wMax:9.8,dMin:5.2,dMax:7.2,seamMin:.16,seamMax:.34,yawJit:.012,fMin:.8,fMax:2.9,bonusChance:.07,bonus:1,palette:Up,styles:[["plasterA",.32],["plasterB",.3],["modernA",.18],["modernB",.12],["stone",.08]],awnings:!0,awnChance:.46,balconyChance:.6,gableMax:2,gableChance:.26,billboardChance:.15}),Ut({x0:-352,x1:356,zBase:-48.9,zJit:1.3,wMin:8,wMax:14.5,dMin:6.8,dMax:9.2,seamMin:.4,seamMax:1.2,yawJit:.025,gapChance:.17,gapMin:4.5,gapMax:9,fMin:2,fMax:4.4,bonusChance:.14,bonus:2,palette:Up,styles:[["plasterA",.25],["plasterB",.23],["modernA",.24],["modernB",.18],["stone",.1]],balconyChance:.36,gableMax:2,gableChance:.08,plazaChance:.18,setbackChance:.12,billboardChance:.08}),Ut({x0:-352,x1:356,zBase:-64.2,zJit:2.5,wMin:10,wMax:17.5,dMin:8.4,dMax:11.4,seamMin:.7,seamMax:2,yawJit:.035,gapChance:.28,gapMin:5,gapMax:12,fMin:3,fMax:6.3,bonusChance:.15,bonus:2,glassMin:6,palette:g_,styles:[["modernA",.24],["modernB",.2],["plasterA",.13],["plasterB",.11],["stone",.1],["glass",.22]],gableMax:0,plazaChance:.15,setbackChance:.2,skip:(U,G,W,it)=>st(U,G,W,it,3)}),Ut({x0:-352,x1:356,zBase:-84.5,zJit:3.5,wMin:12,wMax:19.5,dMin:9,dMax:12.8,seamMin:1.2,seamMax:3.4,yawJit:.04,gapChance:.38,gapMin:8,gapMax:16,fMin:3.5,fMax:6.4,bonusChance:.14,bonus:2.5,glassMin:6,palette:ff,haze:!0,styles:[["modernA",.24],["modernB",.2],["plasterA",.13],["plasterB",.11],["glass",.32]],skip:(U,G,W,it)=>st(U,G,W,it,4)});for(let U of X){let G=Math.max(U.w,U.d)*.5+o(3.2,5.2);for(let W=0;W<3;W++){let it=o(0,6.28);b(U.x+Math.cos(it)*G,.6,U.z+Math.abs(Math.sin(it))*G*.6+1,o(1.2,2.2))}t()<.45&&y(U.x-G*.7,.15,U.z+G*.55,o(5.5,8),o(.02,.09))}P(27,-120),z(-112,-134),Xt(n,12,.44,-47.5,4.4,3.2,4.2,Nt(15721676)),Xt(n,12,3.64,-47.5,3.2,1.5,3,Nt(15127732)),Xt(n,12,5.14,-47.5,2.1,1.4,2,Nt(15720642)),Xt(n,12,6.54,-47.5,1.1,1.5,1,Nt(14066254)),Xt(n,12,8.04,-47.5,.5,.9,.5,Nt(14266972));let nt=0;for(let U=0;U<900&&nt<175;U++){let G=o(-345,348),W=o(-138,-100.5),it=ac(G,W);if(it<2.2||it>24)continue;let bt=o(4.2,8.2),gt=o(3.6,6.2),_t=1+Math.floor(t()*2.5),lt=s(["plasterA","plasterB","plasterA","modernA"]),V=s(t()<.72?Up:ff);x({x:G,z:W,w:bt,d:gt,floors:_t,key:lt,tint:V,yaw:o(-.38,.38),base:!1,baseY:it-.55,plain:!0,roof:t()<.28?"gable":"flat"}),nt++,t()<.5&&b(G+o(-6.5,6.5),it+.4,W+o(-4,4),o(1.3,2.2)),t()<.2&&y(G+o(-5,5),it-.1,W+o(-3,3),o(4.8,7.6),o(.02,.1))}for(let U=0;U<460;U++){let G=o(-404,404),W=o(-192,-98),it=ac(G,W);it<.7||b(G,it-.15,W,o(1.2,2.6))}r.add(v()),r.add(M()),r.add(A());for(let[U,G]of e.map){if(!G.pos.length)continue;let W=new le;W.setAttribute("position",new Qt(G.pos,3)),W.setAttribute("color",new Qt(G.col,3)),G.uv&&W.setAttribute("uv",new Qt(G.uv,2)),W.computeVertexNormals();let it;U==="storefront"?it=h:U==="detail"?it=f:U==="glow"?it=d:it=u[U];let bt=new ie(W,it);bt.name="City "+U,bt.frustumCulled=!1,bt.castShadow=!1,bt.receiveShadow=!1,r.add(bt)}let It=K();return{group:r,update(U,G){let W=Bp(G??.7,.4,1.1);for(let it of c)it.emissiveIntensity=it.userData.baseEmissive*(.62+.52*W);h.emissiveIntensity=h.userData.baseEmissive*(.52+.55*W),It(U)}}}function x_(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function y_(r){let t=[],e=[],n=[],i=0;for(let h of r){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.applyMatrix4(h.matrix);let d=f.getAttribute("position"),p=f.getAttribute("normal"),m=f.getAttribute("uv");t.push(d.array),e.push(p.array),n.push(m?m.array:new Float32Array(d.count*2)),i+=d.count}let s=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i*2),l=0,c=0;for(let h=0;h<t.length;h++)s.set(t[h],l),o.set(e[h],l),a.set(n[h],c),l+=t[h].length,c+=n[h].length;let u=new le;return u.setAttribute("position",new Re(s,3)),u.setAttribute("normal",new Re(o,3)),u.setAttribute("uv",new Re(a,2)),u}function v_(){let r=new Map,t=new Pe(1,1,1),e=new fn(1,1,1,10),n=(a,l,c,u,h)=>{let f=new Se;f.position.set(...c),u&&f.rotation.set(...u),f.scale.set(...h),f.updateMatrix(),r.has(l)||r.set(l,[]),r.get(l).push({geometry:a,matrix:f.matrix.clone()})};return{buckets:r,box:(a,l,c,u,h,f,d,p=0,m=0,g=0)=>n(t,a,[l,c,u],[p,m,g],[h,f,d]),cyl:(a,l,c,u,h,f,d=0,p=0,m=0)=>n(e,a,[l,c,u],[d,p,m],[h,f,h]),torus:(a,l,c,u,h,f)=>{let d=new ri(h,f,6,16);n(d,a,[l,c,u],[-Math.PI/2,0,0],[1,1,1])},push:n,unitBox:t,unitCyl:e}}function sT(){let r=x_(256,128),t=r.getContext("2d");t.fillStyle="#f0eee7",t.fillRect(0,0,256,128);for(let i=0;i<256;i+=16){let s=t.createLinearGradient(i,0,i+16,0);s.addColorStop(0,"rgba(10,18,28,.30)"),s.addColorStop(.28,"rgba(255,255,255,.16)"),s.addColorStop(.62,"rgba(255,255,255,.05)"),s.addColorStop(1,"rgba(8,14,24,.30)"),t.fillStyle=s,t.fillRect(i,0,16,128)}t.fillStyle="rgba(8,14,24,.36)",t.fillRect(0,0,256,9),t.fillRect(0,119,256,9),t.fillStyle="rgba(232,228,214,.30)",t.fillRect(0,9,256,2),t.fillStyle="rgba(8,14,24,.24)";for(let i of[8,62,118,178,236])t.fillRect(i,22,16,84);t.fillStyle="rgba(240,235,218,.50)",t.font="bold 22px Arial",t.fillText("45G1",24,58),t.font="9px monospace",t.fillText("MAX GROSS 30 480 KG",24,72);let e=t.createLinearGradient(0,96,0,128);e.addColorStop(0,"rgba(110,58,34,0)"),e.addColorStop(1,"rgba(110,58,34,.34)"),t.fillStyle=e,t.fillRect(0,96,256,32);let n=new Fe(r);return n.colorSpace=ve,n.anisotropy=4,n}function oT(r,t){let e=x_(512,84),n=e.getContext("2d");n.fillStyle="#071632",n.fillRect(0,0,512,84),n.fillStyle="#1b46e0",n.fillRect(0,0,16,84),n.fillStyle="#8fd3ff",n.fillRect(16,0,496,3),n.fillStyle="#f7eede",n.font='700 30px "Bricolage Grotesque", Arial, sans-serif',n.textBaseline="middle",n.fillText(r,36,34),n.fillStyle="#8fd3ff",n.font='600 14px "Martian Mono", monospace',n.fillText(t,37,62);let i=new Fe(e);return i.colorSpace=ve,i.anisotropy=4,i}function aT(r){let t=new ke,{body:e,stripe:n,glass:i,rubber:s,steel:o,lamp:a}=r,l=v_(),c=l.box,u=l.cyl;c(e,0,.26,0,1.2,.3,.46),c(n,0,.16,0,1.22,.075,.472),c(e,-.42,.37,0,.34,.16,.44),c(i,-.42,.4,0,.3,.12,.452),c(i,.06,.18,0,.64,.14,.468),c(o,0,.415,0,.92,.035,.4),c(i,.28,.4,0,.42,.11,.448);for(let h of[-.36,.36])for(let f of[-.22,.22])u(s,h,.11,f,.112,.07,Math.PI/2,0,0),u(o,h,.11,f+Math.sign(f)*.04,.055,.025,Math.PI/2,0,0);c(a,-.2,.32,.225,.14,.07,.02),c(a,-.2,.32,-.225,.14,.07,.02);for(let[h,f]of l.buckets){let d=new ie(y_(f),h);d.castShadow=!0,d.receiveShadow=!0,t.add(d)}return t}function S_(r){let t=new ke,e=__();t.add(e.group);let n=new Kt({color:1787616,roughness:.46,metalness:.28,envMapIntensity:.9}),i=new Kt({color:662333,roughness:.5,metalness:.32}),s=new Kt({color:10203337,roughness:.42,metalness:.52,envMapIntensity:.9}),o=new Kt({color:1516602,roughness:.52,metalness:.48}),a=new Kt({color:11561764,roughness:.58,metalness:.18}),l=new Kt({color:16248542,roughness:.66,metalness:.1}),c=new Kt({color:1251876,roughness:.82,metalness:.08}),u=new Kt({color:2244452,roughness:.16,metalness:.4,envMapIntensity:1.4}),h=new Kt({color:16761482,emissive:16747069,emissiveIntensity:1.6,roughness:.35}),f=new Kt({color:15332607,emissive:10475263,emissiveIntensity:1.8,roughness:.22}),d=new Kt({color:16756896,emissive:16735037,emissiveIntensity:1.7,roughness:.35});r.wallMap.repeat.set(22,1);let p=new Kt({map:r.wallMap,color:14082286,roughness:.9,metalness:.05}),m=new ie(new We(668,1.68),p);m.position.set(0,-.4,-1.148),m.receiveShadow=!0,t.add(m);let g=new Kt({map:r.yardDecal,transparent:!0,roughness:.92,metalness:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=new ie(new We(56,13),g);_.rotation.x=-Math.PI/2,_.position.set(0,.444,-7.8),_.receiveShadow=!0,t.add(_);let x=new Kt({color:1585754,roughness:.045,metalness:.55,transparent:!0,opacity:.58,alphaMap:r.puddleMask,depthWrite:!1,envMapIntensity:1.7,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),v=[[-22.4,-3.02,3.1,1.5,.18],[-13.2,-2.62,2.2,1.2,-.4],[-7.4,-10.25,3.4,1.7,.1],[1.3,-2.58,2.7,1.35,.32],[7.8,-10.6,2.9,1.5,-.16],[15.9,-2.82,3,1.5,.24],[21.6,-10.15,2.4,1.3,-.28],[-24.6,-10.45,2.8,1.4,.42],[26.2,-3.1,2.5,1.25,-.12],[12.4,-12.2,2.6,1.3,.2],[-3.6,-12.35,3.2,1.4,-.2],[-30.5,-4.1,2.8,1.4,.15],[31.5,-9.6,3.2,1.5,-.28]],S=new We(1,1);for(let[k,I,L,B,$]of v){let Y=new ie(S,x);Y.rotation.x=-Math.PI/2,Y.rotation.z=$,Y.position.set(k,.448,I),Y.scale.set(L,B,1),t.add(Y)}let T=[1787616,864110,2912158,746323,11102764,4483485,14274486,2444956,9394710,14075554,1324127,3963048,7031330],b=[],y=733,M=()=>(y=y*16807%2147483647)/2147483647,A=[0,1,1,2,2,2,3,3,4],w=(k,I)=>{let L=A[Math.floor(M()*A.length)];for(let B=0;B<L;B++)b.push({x:k,y:.71+B*.56,z:I,liv:T[Math.floor(M()*T.length)],shade:.82+M()*.28})},R=(k,I)=>{for(let L of k)for(let B of I)w(L,B)},P=(k,I)=>Array.from({length:I},(L,B)=>k+B*1.55),z=[-5.2,-5.98,-6.76,-7.54,-8.32];R(P(-26.4,6),z),R(P(17.8,6),z);for(let k of[-9.92,-10.73,-11.54])for(let I=-10;I<=10;I++)I===-7||I===0||I===7||w(I*1.55,k);R(P(-27.95,5),[-11.45,-12.23,-13.01]),R(P(19.65,5),[-11.45,-12.23,-13.01]),R(P(-43.4,10),[-5.2,-5.98,-6.76,-7.54]),R(P(29.3,10),[-5.2,-5.98,-6.76,-7.54]);for(let k of[-293,-257,-221,-185,-149,-117,-95,-73,-58,47,63,85,107,129,165,201,237,273,309])R(P(k,7),[-5.2,-5.98,-6.76,-8.32,-9.1]),R(P(k+1.55,5),[-11.45,-12.23,-13.01]);let O=new Pe(1.45,.54,.65),X=new Kt({map:sT(),roughness:.62,metalness:.25,envMapIntensity:.8}),J=new Map;for(let k of b){let I=`${Math.floor((k.x+46)/18)}:${Math.floor((-k.z-4)/5.2)}`;J.has(I)||J.set(I,[]),J.get(I).push(k)}let H=new Se,ot=new Wt;for(let k of J.values()){let I=new hn(O,X,k.length);k.forEach((L,B)=>{H.position.set(L.x,L.y,L.z),H.rotation.set(0,0,0),H.scale.set(1,1,1),H.updateMatrix(),I.setMatrixAt(B,H.matrix),ot.setHex(L.liv).multiplyScalar(L.shade),I.setColorAt(B,ot)}),I.instanceMatrix.needsUpdate=!0,I.instanceColor&&(I.instanceColor.needsUpdate=!0),I.castShadow=!1,I.receiveShadow=k.some(L=>L.z>-9),I.frustumCulled=!0,t.add(I)}let K=v_(),{box:D,cyl:st,torus:Ct}=K;for(let k of[-41,-33.5,-26,-18.5,-11.5,-4.6,2.8,9.6,16.8,24.2,31.5,38.8]){D(o,k-.14,.16,-1.1,.045,.32,.045),D(o,k+.14,.16,-1.1,.045,.32,.045);for(let I=.02;I<=.28;I+=.13)D(o,k,I,-1.1,.3,.035,.04)}for(let k=-317;k<=317;k+=13)D(o,k,.58,-1.44,.11,.3,.11),D(f,k,.755,-1.44,.085,.085,.085);let Ut=new ri(.14,.035,6,16);for(let k of[-20.5,-8.8,4.4,17.6,30.2])K.push(Ut,a,[k,.82,-1.16],[0,0,0],[1,1,1]);for(let k of[-11.8,-3.9,6.25,18.35,30.4])Ct(l,k,.475,-1.62,.17,.035);for(let k of[-10.5,9.8]){D(l,k,1.9,-12.92,11.4,.08,.72);for(let I of[-5.2,-2.6,0,2.6,5.2])D(o,k+I,1.58,-12.62,.06,.62,.06)}[[-16.1,-12.5,.55,.5,.7,0],[-15.4,-12.2,.45,.42,.5,1],[-15.65,-12.35,.38,.34,.42,.52],[15,-12.55,.6,.54,.68,0],[14.3,-12.25,.44,.4,.5,0],[14.62,-12.42,.36,.32,.4,.5],[-28.4,-11.5,.65,.6,.75,0],[27.6,-12.4,.58,.52,.7,0]].forEach(([k,I,L,B,$,Y],ht)=>{D(ht%3===0?l:a,k,.44+Y+B/2,I,L,B,$,0,ht%2?.16:-.12,0)});let It=[[-10.5,2.13,"FORMCEPT TERMINAL","BERTH 04 \xB7 QUAYSIDE"],[9.8,2.13,"BERTH 04","STS 04-07 \xB7 65 t"]];for(let[k,I,L,B]of It){let $=new Kt({map:oT(L,B),roughness:.58,metalness:.15}),Y=new ie(new We(4.2,.68),$);Y.position.set(k,I,-13.3+2.9+.035),Y.position.z=-13.23,t.add(Y)}let U=-19.6,G=-15.2;D(l,U,1.86,G,1.25,2.84,1.25),D(n,U,1.02,G,1.31,.62,1.31),D(i,U,3.46,G,1.56,.16,1.56),D(u,U,3.78,G,1.62,.48,1.62),D(l,U,4.1,G,1.78,.14,1.78),D(o,U,4.24,G,1,.16,1),D(l,U,4.58,G,.62,.52,.62),st(s,U,5.35,G,.045,1.1),D(d,U,6,G,.11,.14,.11),D(s,U-.8,3.6,G,.04,.55,.04),D(s,U+.8,3.6,G,.04,.55,.04),D(s,U,3.88,G-.8,1.64,.045,.045),D(s,U,3.88,G+.8,1.64,.045,.045);let W=(k,I,L=1)=>{for(let $ of[-.2,.22])for(let Y of[-.21,.21])st(c,k+$*L,.44+.115,I+Y,.115,.075,Math.PI/2,0,0),st(s,k+$*L,.44+.115,I+Y+Math.sign(Y)*.045,.055,.022,Math.PI/2,0,0);D(n,k,.44+.29,I,.66,.26,.4),D(a,k-.34*L,.44+.34,I,.26,.3,.42),D(l,k-.04*L,.44+.66,I,.34,.3,.36),D(u,k-.04*L,.44+.68,I,.3,.21,.372),D(s,k+.25*L,.44+.72,I,.1,.92,.34),D(o,k+.33*L,.44+.52,I,.1,.16,.36);for(let $ of[-.1,.1])D(s,k+.46*L,.44+.2,I+$,.42,.035,.07);D(h,k-.04*L,.44+.83,I,.06,.05,.06)};W(-28.6,-6.1,1),W(28.9,-4.33,-1),W(16.9,-12.15,1),W(-24.9,-12.2,-1);let it=(k,I,L,B)=>{for(let Y of[-.32,.32])for(let ht of[-.21,.21])st(c,k+Y,.44+.12,I+ht,.12,.075,Math.PI/2,0,0);D(L,k,.44+.38,I,1.02,.44,.44),D(B,k,.44+.3,I,1.04,.09,.452),D(u,k+.36,.44+.48,I,.24,.18,.455),D(u,k-.42,.44+.58,I,.3,.05,.33),D(l,k,.44+.61,I,1.04,.035,.4)};it(-12.8,-12.35,l,n),it(11.6,-12.4,n,l),it(-21.8,-3.02,a,l);for(let k of[-104,-84,-64,56,74,98]){D(o,k,1.12,-17.8,7.2,1.34,3.48),D(s,k,1.86,-17.8,7.52,.2,3.75);for(let I=-2;I<=2;I++)D(l,k+I*1.32,1.08,-16.04,.92,1.04,.061),D(i,k+I*1.32,.972,-16.002,.8,.81,.045),D(f,k+I*1.32,1.58,-15.98,.24,.043,.073);it(k+2.1,-14.96,l,n),W(k-2.2,-14.35,1)}for(let k of[-126,-122,119,123])st(l,k,1.75,-19.3,1.63,2.62),st(s,k,3.13,-19.3,1.69,.15),st(o,k,3.35,-19.3,.24,.48);for(let[k,I]of K.buckets){let L=new ie(y_(I),k);L.castShadow=!1,L.receiveShadow=!0,t.add(L)}let bt=new ie(new Pe(.56,.045,.055),s);bt.position.set(U,6.02,G),t.add(bt);let gt=aT({body:l,stripe:n,glass:u,rubber:c,steel:s,lamp:h});gt.position.set(-6,.44,-10.28),t.add(gt);let _t=0,lt=6;function V(k,I,L){let B=L===void 0?Math.max(0,Math.min(.1,k-_t)):L;_t=k,lt+=B*(I===1?0:I===0?.45:1),gt.position.x=oe.euclideanModulo(lt*2.8+10,74)-37,bt.rotation.y=k*.85;let Y=Math.pow(Math.max(0,Math.sin(k*2.1+.6)),5);d.emissiveIntensity=1.1+Y*3.4,h.emissiveIntensity=1.2+.5*Math.sin(k*1.7),f.emissiveIntensity=I===1?2.1:1.5+.25*Math.sin(k*1.2)}return{group:t,update:V,updateCity:e.update}}function M_(r){let t=[],e=[],n=[],i=0;for(let h of r){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.applyMatrix4(h.matrix);let d=f.getAttribute("position"),p=f.getAttribute("normal"),m=f.getAttribute("uv");t.push(d.array),e.push(p.array),n.push(m?m.array:new Float32Array(d.count*2)),i+=d.count}let s=new Float32Array(i*3),o=new Float32Array(i*3),a=new Float32Array(i*2),l=0,c=0;for(let h=0;h<t.length;h++)s.set(t[h],l),o.set(e[h],l),a.set(n[h],c),l+=t[h].length,c+=n[h].length;let u=new le;return u.setAttribute("position",new Re(s,3)),u.setAttribute("normal",new Re(o,3)),u.setAttribute("uv",new Re(a,2)),u}function lT(){let r=new Map,t=new Pe(1,1,1),e=new fn(1,1,1,10),n=(o,a,l,c,u)=>{let h=new Se;h.position.set(...l),c&&h.rotation.set(...c),h.scale.set(...u),h.updateMatrix(),r.has(a)||r.set(a,[]),r.get(a).push({geometry:o,matrix:h.matrix.clone()})};return{buckets:r,box:(o,a,l,c,u,h,f,d=0,p=0,m=0)=>n(t,o,[a,l,c],[d,p,m],[u,h,f]),cyl:(o,a,l,c,u,h,f=0,d=0,p=0)=>n(e,o,[a,l,c],[f,d,p],[u,h,u]),push:n}}function cT(r){let t=r.length,e=document.createElement("canvas");e.width=512,e.height=128*t;let n=e.getContext("2d"),i=[];r.forEach((o,a)=>{let l=a*128;n.fillStyle="#f7eede",n.fillRect(0,l,512,128),n.fillStyle="#1b46e0",n.fillRect(0,l,19,128),n.fillStyle="#0a1b3d",n.font="bold 88px Arial",n.fillText(String(a+1).padStart(2,"0"),34,l+99),n.fillRect(164,l+22,4,82),n.font="bold 38px Arial",n.fillText("QUAYSIDE",187,l+60),n.font="24px monospace",n.fillText("STS  /  65 t",188,l+96);let c=new We(1.09,.268),u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setY(h,(t-1-a+.015+.97*u.getY(h))/t);i.push({geometry:c,matrix:new ue().makeTranslation(o,3.2,-1.87)})});let s=new Fe(e);return s.colorSpace=ve,s.anisotropy=4,new ie(M_(i),new Kt({map:s,roughness:.72}))}function b_(r){let t=new ke,e=[-6.2,-2.45,of.x,5.15],n=[-39,-32,-20.6,-15.8,12,17.6,30.4],i=[-97,-91,-68,-52,45,52,79,86],s=[...n,...e].sort((k,I)=>k-I),o=new Kt({map:r.map,normalMap:r.normalMap,normalScale:new Ft(.75,.75),color:12371928,roughness:.88,metalness:.05}),a=new Kt({map:r.steelMap,normalMap:r.steelNor,normalScale:new Ft(.55,.55),color:16777215,roughness:.48,metalness:.42,envMapIntensity:.95}),l=new Kt({color:5664922,roughness:.88,metalness:.12}),c=new Kt({color:1319480,roughness:.48,metalness:.58}),u=new Kt({color:1787616,roughness:.42,metalness:.28}),h=new Kt({map:r.corrDiff,normalMap:r.corrNor,color:6059416,roughness:.65,metalness:.35}),f=new Kt({color:16054267,emissive:13624575,emissiveIntensity:2.6,roughness:.2}),{buckets:d,box:p,cyl:m}=lT();p(o,0,.16,-52.3,668,.56,102.2),p(c,0,-.58,-1.36,668,1,.42),p(a,0,.43,-1.32,668,.04,.2);for(let k of[-28,-24.5,-21,21,24.5])m(l,k,1.65,-23.5,1.35,2.6);for(let[k,I,L]of[[-26,4,3.9],[-10.6,3,2.75],[23,5,3.3]]){let $=.44+L;for(let Y=0;Y<I;Y++){let ht=k+1.02*(Y-(I-1)*.5);m(a,ht,.44+L/2,-3.76,.483,L);for(let St of[$-.44,$-.15,$])m(c,ht,St,-3.76,.49,.038);m(l,ht,$+.105,-3.76,.19,.21);for(let St of[-1,1])p(c,ht+St*.32,$+.28,-3.76,.04,.56,.055)}p(h,k,$+.61,-3.76,I+.36,.24,.39),p(o,k-I*.5,$-.28,-3.76,.62,2.38,.88),p(c,k-I*.5,$+.93,-3.76,.73,.09,1),p(f,k-I*.5,$+.56,-3.76+.45,.45,.12,.04);for(let Y of[-.24,.24]){p(a,k,$+.9,-3.76+Y,I,.03,.03);for(let ht=0;ht<I*2;ht++)p(c,k-I*.5+ht*.5,$+.8,-3.76+Y,.018,.22,.018)}}for(let k=-330;k<=330;k+=4)m(c,k,.47,-1.12,.11,.46),p(c,k,.46,-1.46,.18,.04,.18),m(c,k-.045,.52,-1.46,.035,.11),m(c,k+.045,.52,-1.46,.035,.11);for(let k of[-1.85,-3.45])p(c,0,.45,k,664,.055,.09);for(let k of[-10.5,9.8]){p(h,k,1.65,-16.2,12.6,2.45,5.8),p(a,k,2.92,-16.2,12.9,.14,6.1),p(f,k,2.52,-13.28,10.6,.1,.04);for(let I=-4.5;I<=4.5;I+=2.25)p(c,k+I,1.08,-13.27,1.35,1.25,.05)}let g=[];for(let k=-308;k<=308;k+=11)g.push(k);for(let k of g){p(c,k,.56,-10.8,.34,.28,.34),m(a,k,2.55,-10.8,.055,4),p(a,k,4.58,-10.8,1.02,.08,.09);for(let L of[-.36,0,.36])p(c,k+L,4.5,-10.8+.06,.22,.14,.18,.38,0,0),p(f,k+L,4.44,-10.8+.12,.17,.03,.12,.38,0,0)}for(let[k,I]of d){let L=new ie(M_(I),k);L.castShadow=!0,L.receiveShadow=!0,(k===o||k===h)&&L.layers.enable(1),t.add(L)}let _=new Kt({vertexColors:!0,roughness:.58,metalness:.24,envMapIntensity:.85});s_(_);let x=o_(e);t.add(x.mesh);let v=new Se;function S(k,I,L,B=!1){let $=new hn(k,I,L);return $.castShadow=!0,$.receiveShadow=!0,B&&($.instanceMatrix.setUsage(Wr),$.frustumCulled=!1),t.add($),$}function T(k,I,L=!0){let B=S(k,_,I.length);I.forEach(($,Y)=>B.setMatrixAt(Y,new ue().makeTranslation($,0,0))),B.frustumCulled=!L,B.castShadow=L}T(af(),e),T(Aa(!1),e.slice(0,3)),T(Aa(!0),e.slice(3)),T(af(),n,!1),T(Aa(!0),[-39,-20.6,12,30.4],!1),T(Aa(!1),[-32,-15.8,17.6],!1);let b=af(),y=Aa(!0);T(b,i.slice(0,4),!1),T(b,i.slice(4),!1),T(y,i.slice(0,4),!1),T(y,i.slice(4),!1),t.add(cT(s));let M=S_(r);t.add(M.group);let A=S(c_(),_,4,!0),w=S(new fn(.0085,.0085,1,8),c,16,!0),R=S(u_(),_,4,!0),P=new El(2.1,4.8,10,1,!0);P.translate(0,-2.4,0);let z=new Ye({uniforms:{uOpacity:{value:.14},uColor:{value:new Wt(13360368)}},transparent:!0,depthWrite:!1,blending:ki,side:Sn,vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix * instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      uniform float uOpacity;
      uniform vec3 uColor;
      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        float edge = pow(abs(dot(normalize(vNormalW), V)), 1.8);
        float vFade = smoothstep(0.0, 0.85, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
        gl_FragColor = vec4(uColor, edge * vFade * uOpacity);
      }
    `}),O=new hn(P,z,g.length);g.forEach((k,I)=>{v.position.set(k,4.44,-10.65),v.rotation.set(-.42,0,0),v.scale.set(1,1,1),v.updateMatrix(),O.setMatrixAt(I,v.matrix)}),O.instanceMatrix.needsUpdate=!0,t.add(O);let X=new hn(new Pe(1.75,.32,.08),u,e.length);e.forEach((k,I)=>{v.position.set(k,.68,-1.42),v.rotation.set(0,0,0),v.scale.set(1,1,1),v.updateMatrix(),X.setMatrixAt(I,v.matrix)}),X.instanceMatrix.needsUpdate=!0,X.visible=!1,t.add(X);let J=S(h_(),_,6,!0),H=[[-.34,-.15],[.34,-.15],[-.34,.15],[.34,.15]],ot=new q,K=new q,D=new ue,st=.22,Ct=new ue().makeTranslation(0,-st,0),Ut=new vn,nt=new vn,It=new vn,U=new q(0,1,0),G=new q(1,0,0),W=new q,it=new q,bt=new q,gt=new ue,_t=0,lt;function V(k,I,L,B){let $=lt===void 0?0:oe.clamp(k-lt,0,.1);lt=k,_t+=$*(I===1?0:I===0?.35:1.25);for(let tt=0;tt<6;tt++){let et=tt%2?-1:1,ut=oe.euclideanModulo(_t*et+tt*12.5+42,75)-37.5;v.position.set(ut,.575,et<0?-4.46:-3.97),v.rotation.set(0,et<0?Math.PI:0,0),v.scale.set(1,1,1),v.updateMatrix(),J.setMatrixAt(tt,v.matrix)}J.instanceMatrix.needsUpdate=!0,X.visible=I===1,O.visible=I!==2,z.uniforms.uOpacity.value=I===1?.13:.085,M.update(k,I,$),Ut.setFromRotationMatrix(L),K.copy(of),K.y+=st,K.applyMatrix4(L);let ht=oe.smootherstep(B,0,.098),St=oe.smootherstep(B,.075,.2),Tt=oe.smootherstep(B,.225,.367),E=B>=.2;return e.forEach((tt,et)=>{let ut=1-Math.abs(oe.euclideanModulo(_t*.19+et*.58,2)-1),Q=oe.smoothstep(ut,.25,.75),Mt=oe.smoothstep(ut,0,.26)-oe.smoothstep(ut,.74,1),vt=et===3?-2.85:-2.82+Q*2.92;ot.set(tt,et===3?2.59:1.61+.75*Mt,vt),v.quaternion.identity();let Lt=et===3?0:.016*Math.sin(2*Math.PI*Q);if(et===2&&(Lt=0,ot.set(tt,2.47,oe.lerp(-1.48,K.z,ht)),ot.x=oe.lerp(tt,K.x,St),ot.y=oe.lerp(2.47,K.y,St),v.quaternion.copy(nt).slerp(Ut,St),E)){let C=oe.smootherstep(B,.302,.419);ot.copy(K).lerp(W.set(tt,2.27,K.z),Tt),ot.z-=.39*C,Lt=.034*Math.sin(C*2*Math.PI)*Math.sin(C*Math.PI),v.quaternion.copy(Ut).slerp(nt,Tt)}let F=ot.z;x.update(et,F),ot.z+=Math.sin(Lt)*.9,v.quaternion.multiply(It.setFromAxisAngle(G,Lt)),v.scale.set(1,1,1),v.position.copy(ot),v.updateMatrix(),gt.copy(v.matrix),R.setMatrixAt(et,gt),et===2&&(E?D.multiplyMatrices(gt,Ct):D.makeTranslation(...of.toArray()).premultiply(L)),v.rotation.set(0,0,0),v.position.set(tt,3.09,F),v.updateMatrix(),A.setMatrixAt(et,v.matrix);for(let C=0;C<H.length;C++){let[rt,Pt]=H[C];W.set(tt+rt,3.08,F+Pt),it.set(rt,.059,Pt).applyMatrix4(gt),bt.subVectors(W,it);let mt=bt.length();v.position.copy(it).lerp(W,.5),v.quaternion.setFromUnitVectors(U,bt.multiplyScalar(1/mt)),v.scale.set(1,mt,1),v.updateMatrix(),w.setMatrixAt(et*4+C,v.matrix)}}),A.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,R.instanceMatrix.needsUpdate=!0,D}return{group:t,update:V,updateCity:M.updateCity}}function Yr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function L_(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var Ei={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},pc={duration:.5,overwrite:!1,delay:0},n0,qn,Je,nr=1e8,Ge=1/nr,Zp=Math.PI*2,uT=Zp/4,hT=0,D_=Math.sqrt,fT=Math.cos,dT=Math.sin,In=function(t){return typeof t=="string"},ln=function(t){return typeof t=="function"},$r=function(t){return typeof t=="number"},wf=function(t){return typeof t>"u"},wr=function(t){return typeof t=="object"},Ai=function(t){return t!==!1},i0=function(){return typeof window<"u"},pf=function(t){return ln(t)||In(t)},N_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ai=Array.isArray,pT=/random\([^)]+\)/g,mT=/,\s*/g,T_=/(?:-?\.?\d|\.)+/gi,r0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,yo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Gp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,s0=/[+-]=-?[.\d]+/,gT=/[^,'"\[\]\s]+/gi,_T=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,nn,br,$p,o0,Hi={},xf={},F_,U_=function(t){return(xf=Pa(t,Hi))&&li},Af=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},mc=function(t,e){return!e&&console.warn(t)},O_=function(t,e){return t&&(Hi[t]=e)&&xf&&(xf[t]=e)||Hi},gc=function(){return 0},xT={suppressEvents:!0,isStart:!0,kill:!1},mf={suppressEvents:!0,kill:!1},yT={suppressEvents:!0},a0={},Ss=[],Jp={},B_,Ti={},Vp={},w_=30,gf=[],l0="",c0=function(t){var e=t[0],n,i;if(wr(e)||ln(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=gf.length;i--&&!gf[i].targetTest(e););n=gf[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new d0(t[i],n)))||t.splice(i,1);return t},Ms=function(t){return t._gsap||c0(ir(t))[0]._gsap},u0=function(t,e,n){return(n=t[e])&&ln(n)?t[e]():wf(n)&&t.getAttribute&&t.getAttribute(e)||n},yi=function(t,e){return(t=t.split(",")).forEach(e)||t},cn=function(t){return Math.round(t*1e5)/1e5||0},en=function(t){return Math.round(t*1e7)/1e7||0},vo=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},vT=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},yf=function(){var t=Ss.length,e=Ss.slice(0),n,i;for(Jp={},Ss.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},h0=function(t){return!!(t._initted||t._startAt||t.add)},k_=function(t,e,n,i){Ss.length&&!qn&&yf(),t.render(e,n,i||!!(qn&&e<0&&h0(t))),Ss.length&&!qn&&yf()},z_=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(gT).length<2?e:In(t)?t.trim():t},G_=function(t){return t},Wi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},ST=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},Pa=function(t,e){for(var n in e)t[n]=e[n];return t},A_=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=wr(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},vf=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},hc=function(t){var e=t.parent||nn,n=t.keyframes?ST(ai(t.keyframes)):Wi;if(Ai(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},MT=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},V_=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},Ef=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},bs=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},go=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},bT=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Kp=function(t,e,n,i){return t._startAt&&(qn?t._startAt.revert(mf):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},TT=function r(t){return!t||t._ts&&r(t.parent)},E_=function(t){return t._repeat?Ia(t._tTime,t=t.duration()+t._rDelay)*t:0},Ia=function(t,e){var n=Math.floor(t=en(t/e));return t&&n===t?n-1:n},Sf=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Cf=function(t){return t._end=en(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ge)||0))},Rf=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=en(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Cf(t),n._dirty||go(n,t)),t},H_=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Sf(t.rawTime(),e),(!e._dur||vc(0,e.totalDuration(),n)-e._tTime>Ge)&&e.render(n,!0)),go(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-Ge}},Tr=function(t,e,n,i){return e.parent&&bs(e),e._start=en(($r(n)?n:!n&&Mf(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==nn?er(t,n,e):t._time)+e._delay),e._end=en(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),V_(t,e,"_first","_last",t._sort?"_start":0),Mf(e)||(t._recent=e),i||H_(t,e),t._ts<0&&Rf(t,t._tTime),t},W_=function(t,e){return(Hi.ScrollTrigger||Af("scrollTrigger",e))&&Hi.ScrollTrigger.create(e,t)},X_=function(t,e,n,i,s){if(g0(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!qn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&B_!==wi.frame)return Ss.push(t),t._lazy=[s,i],1},wT=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},Mf=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},AT=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&wT(t)&&!(!t._initted&&Mf(t))||(t._ts<0||t._dp._ts<0)&&!Mf(t))?0:1,a=t._rDelay,l=0,c,u,h;if(a&&t._repeat&&(l=vc(0,t._tDur,e),u=Ia(l,a),t._yoyo&&u&1&&(o=1-o),u!==Ia(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||qn||i||t._zTime===Ge||!e&&t._zTime){if(!t._initted&&X_(t,e,i,n,l))return;for(h=t._zTime,t._zTime=e||(n?Ge:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&Kp(t,e,n,!0),t._onUpdate&&!n&&Vi(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Vi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&bs(t,1),!n&&!qn&&(Vi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},ET=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},La=function(t,e,n,i){var s=t._repeat,o=en(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:en(o*(s+1)+t._rDelay*s):o,a>0&&!i&&Rf(t,t._tTime=t._tDur*a),t.parent&&Cf(t),n||go(t.parent,t),t},C_=function(t){return t instanceof oi?go(t):La(t,t._dur)},CT={_start:0,endTime:gc,totalDuration:gc},er=function r(t,e,n){var i=t.labels,s=t._recent||CT,o=t.duration()>=nr?s.endTime(!1):t._dur,a,l,c;return In(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(ai(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},fc=function(t,e,n){var i=$r(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ai(l.vars.inherit)&&l.parent;o.immediateRender=Ai(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new pn(e[0],o,e[s+1])},Ts=function(t,e){return t||t===0?e(t):e},vc=function(t,e,n){return n<t?t:n>e?e:n},Yn=function(t,e){return!In(t)||!(e=_T.exec(t))?"":e[1]},RT=function(t,e,n){return Ts(n,function(i){return vc(t,e,i)})},Qp=[].slice,q_=function(t,e){return t&&wr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&wr(t[0]))&&!t.nodeType&&t!==br},PT=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return In(i)&&!e||q_(i,1)?(s=n).push.apply(s,ir(i)):n.push(i)})||n},ir=function(t,e,n){return Je&&!e&&Je.selector?Je.selector(t):In(t)&&!n&&($p||!Da())?Qp.call((e||o0).querySelectorAll(t),0):ai(t)?PT(t,n):q_(t)?Qp.call(t,0):t?[t]:[]},jp=function(t){return t=ir(t)[0]||mc("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return ir(e,n.querySelectorAll?n:n===t?mc("Invalid scope")||o0.createElement("div"):t)}},Y_=function(t){return t.sort(function(){return .5-Math.random()})},Z_=function(t){if(ln(t))return t;var e=wr(t)?t:{each:t},n=_o(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,h=i;return In(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,p){var m=(p||e).length,g=o[m],_,x,v,S,T,b,y,M,A;if(!g){if(A=e.grid==="auto"?0:(e.grid||[1,nr])[1],!A){for(y=-nr;y<(y=p[A++].getBoundingClientRect().left)&&A<m;);A<m&&A--}for(g=o[m]=[],_=l?Math.min(A,m)*u-.5:i%A,x=A===nr?0:l?m*h/A-.5:i/A|0,y=0,M=nr,b=0;b<m;b++)v=b%A-_,S=x-(b/A|0),g[b]=T=c?Math.abs(c==="y"?S:v):D_(v*v+S*S),T>y&&(y=T),T<M&&(M=T);i==="random"&&Y_(g),g.max=y-M,g.min=M,g.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(A>m?m-1:c?c==="y"?m/A:A:Math.max(A,m/A))||0)*(i==="edges"?-1:1),g.b=m<0?s-m:s,g.u=Yn(e.amount||e.each)||0,n=n&&m<0?HT(n):n}return m=(g[f]-g.min)/g.max||0,en(g.b+(n?n(m):m)*g.v)+g.u}},t0=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=en(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+($r(n)?0:Yn(n))}},$_=function(t,e){var n=ai(t),i,s;return!n&&wr(t)&&(i=n=t.radius||nr,t.values?(t=ir(t.values),(s=!$r(t[0]))&&(i*=i)):t=t0(t.increment)),Ts(e,n?ln(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=nr,u=0,h=t.length,f,d;h--;)s?(f=t[h].x-a,d=t[h].y-l,f=f*f+d*d):f=Math.abs(t[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?t[u]:o,s||u===o||$r(o)?u:u+Yn(o)}:t0(t))},J_=function(t,e,n,i){return Ts(ai(t)?!e:n===!0?!!(n=0):!i,function(){return ai(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},IT=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},LT=function(t,e){return function(n){return t(parseFloat(n))+(e||Yn(n))}},DT=function(t,e,n){return Q_(t,e,0,1,n)},K_=function(t,e,n){return Ts(n,function(i){return t[~~e(i)]})},NT=function r(t,e,n){var i=e-t;return ai(t)?K_(t,r(0,t.length),e):Ts(n,function(s){return(i+(s-t)%i)%i+t})},FT=function r(t,e,n){var i=e-t,s=i*2;return ai(t)?K_(t,r(0,t.length-1),e):Ts(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},Na=function(t){return t.replace(pT,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(mT);return J_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Q_=function(t,e,n,i,s){var o=e-t,a=i-n;return Ts(s,function(l){return n+((l-t)/o*a||0)})},UT=function r(t,e,n,i){var s=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!s){var o=In(t),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(ai(t)&&!ai(e)){for(u=[],h=t.length,f=h-2,c=1;c<h;c++)u.push(r(t[c-1],t[c]));h--,s=function(p){p*=h;var m=Math.min(f,~~p);return u[m](p-m)},n=e}else i||(t=Pa(ai(t)?[]:{},t));if(!u){for(l in e)p0.call(a,t,l,"get",e[l]);s=function(p){return y0(p,a)||(o?t.p:t)}}}return Ts(n,s)},R_=function(t,e,n){var i=t.labels,s=nr,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Vi=function(t,e,n){var i=t.vars,s=i[e],o=Je,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Ss.length&&yf(),a&&(Je=a),u=l?s.apply(c,l):s.call(c),Je=o,u},cc=function(t){return bs(t),t.scrollTrigger&&t.scrollTrigger.kill(!!qn),t.progress()<1&&Vi(t,"onInterrupt"),t},Ra,j_=[],t2=function(t){if(t)if(t=!t.name&&t.default||t,i0()||t.headless){var e=t.name,n=ln(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:gc,render:y0,add:p0,kill:jT,modifier:QT,rawVars:0},o={targetTest:0,get:0,getSetter:Pf,aliases:{},register:0};if(Da(),t!==i){if(Ti[e])return;Wi(i,Wi(vf(t,s),o)),Pa(i.prototype,Pa(s,vf(t,o))),Ti[i.prop=e]=i,t.targetTest&&(gf.push(i),a0[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}O_(e,i),t.register&&t.register(li,i,vi)}else j_.push(t)},Xe=255,uc={aqua:[0,Xe,Xe],lime:[0,Xe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xe],navy:[0,0,128],white:[Xe,Xe,Xe],olive:[128,128,0],yellow:[Xe,Xe,0],orange:[Xe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xe,0,0],pink:[Xe,192,203],cyan:[0,Xe,Xe],transparent:[Xe,Xe,Xe,0]},Hp=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Xe+.5|0},e2=function(t,e,n){var i=t?$r(t)?[t>>16,t>>8&Xe,t&Xe]:0:uc.black,s,o,a,l,c,u,h,f,d,p;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),uc[t])i=uc[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Xe,i&Xe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Xe,t&Xe]}else if(t.substr(0,3)==="hsl"){if(i=p=t.match(T_),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Hp(l+1/3,s,o),i[1]=Hp(l,s,o),i[2]=Hp(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(r0),n&&i.length<4&&(i[3]=1),i}else i=t.match(T_)||uc.transparent;i=i.map(Number)}return e&&!p&&(s=i[0]/Xe,o=i[1]/Xe,a=i[2]/Xe,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},n2=function(t){var e=[],n=[],i=-1;return t.split(Zr).forEach(function(s){var o=s.match(yo)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},P_=function(t,e,n){var i="",s=(t+i).match(Zr),o=e?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return t;if(s=s.map(function(f){return(f=e2(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=n2(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(Zr,"1").split(yo),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(Zr),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},Zr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in uc)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),OT=/hsl[a]?\(/,f0=function(t){var e=t.join(" "),n;if(Zr.lastIndex=0,Zr.test(e))return n=OT.test(e),t[1]=P_(t[1],n),t[0]=P_(t[0],n,n2(t[1])),!0},_c,wi=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,p=function m(g){var _=r()-i,x=g===!0,v,S,T,b;if((_>t||_<0)&&(n+=_-e),i+=_,T=i-n,v=T-o,(v>0||x)&&(b=++h.frame,f=T-h.time*1e3,h.time=T=T/1e3,o+=v+(v>=s?0:s-v),S=1),x||(l=c(m)),S)for(d=0;d<a.length;d++)a[d](T,f,b,g)};return h={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(g){return f/(1e3/(g||60))},wake:function(){F_&&(!$p&&i0()&&(br=$p=window,o0=br.document||{},Hi.gsap=li,(br.gsapVersions||(br.gsapVersions=[])).push(li.version),U_(xf||br.GreenSockGlobals||!br.gsap&&br||{}),j_.forEach(t2)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(g){return setTimeout(g,o-h.time*1e3+1|0)},_c=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),_c=0,c=gc},lagSmoothing:function(g,_){t=g||1/0,e=Math.min(_||33,t)},fps:function(g){s=1e3/(g||240),o=h.time*1e3+s},add:function(g,_,x){var v=_?function(S,T,b,y){g(S,T,b,y),h.remove(v)}:g;return h.remove(g),a[x?"unshift":"push"](v),Da(),v},remove:function(g,_){~(_=a.indexOf(g))&&a.splice(_,1)&&d>=_&&d--},_listeners:a},h})(),Da=function(){return!_c&&wi.wake()},Ae={},BT=/^[\d.\-M][\d.\-,\s]/,kT=/["']/g,zT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(kT,"").trim():+c,i=l.substr(a+1).trim();return e},GT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},VT=function(t){var e=(t+"").split("("),n=Ae[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[zT(e[1])]:GT(t).split(",").map(z_)):Ae._CE&&BT.test(t)?Ae._CE("",t):n},HT=function(t){return function(e){return 1-t(1-e)}},_o=function(t,e){return t&&(ln(t)?t:Ae[t]||VT(t))||e},So=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return yi(t,function(a){Ae[a]=Hi[a]=s,Ae[o=a.toLowerCase()]=n;for(var l in s)Ae[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ae[a+"."+l]=s[l]}),s},i2=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Wp=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Zp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*dT((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:i2(a);return s=Zp/s,l.config=function(c,u){return r(t,c,u)},l},Xp=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:i2(n);return i.config=function(s){return r(t,s)},i};yi("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;So(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ae.Linear.easeNone=Ae.none=Ae.Linear.easeIn;So("Elastic",Wp("in"),Wp("out"),Wp());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};So("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);So("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});So("Circ",function(r){return-(D_(1-r*r)-1)});So("Sine",function(r){return r===1?1:-fT(r*uT)+1});So("Back",Xp("in"),Xp("out"),Xp());Ae.SteppedEase=Ae.steps=Hi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-Ge;return function(a){return((i*vc(0,o,a)|0)+s)*n}}};pc.ease=Ae["quad.out"];yi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return l0+=r+","+r+"Params,"});var d0=function(t,e){this.id=hT++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:u0,this.set=e?e.getSetter:Pf},xc=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,La(this,+e.duration,1,1),this.data=e.data,Je&&(this._ctx=Je,Je.data.push(this)),_c||wi.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,La(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(Da(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Rf(this,n),!s._dp||s.parent||H_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Tr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ge||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),k_(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+E_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+E_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ia(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ge?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Sf(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ge?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(vc(-Math.abs(this._delay),a,s),i!==!1),Cf(this),bT(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Da(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Ge,o;if(s)for(this._tTime-=Ge,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ge){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=en(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Tr(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(Ai(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Sf(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=yT);var i=qn;return qn=n,h0(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),qn=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,C_(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,C_(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(er(this,n),Ai(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ai(i)),this._dur||(this._zTime=-Ge),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ge:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ge,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Ge)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=ln(n)?n:G_,l=function(){var u=i.then;i.then=null,s&&s(),ln(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){cc(this)},r})();Wi(xc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ge,_prom:0,_ps:!1,_rts:1});var oi=(function(r){L_(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ai(n.sortChildren),nn&&Tr(n.parent||nn,Yr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&W_(Yr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return fc(0,arguments,this),this},e.from=function(i,s,o){return fc(1,arguments,this),this},e.fromTo=function(i,s,o,a){return fc(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,hc(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new pn(i,s,er(this,o),1),this},e.call=function(i,s,o){return Tr(this,pn.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new pn(i,o,er(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,hc(o).immediateRender=Ai(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,hc(a).immediateRender=Ai(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:en(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,p,m,g,_,x,v,S,T,b,y;if(this!==nn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,S=this._start,v=this._ts,_=!v,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,g=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,s,o);if(f=en(u%g),u===l?(m=this._repeat,f=c):(T=en(u/g),m=~~T,m&&m===T&&(f=c,m--),f>c&&(f=c)),T=Ia(this._tTime,g),!a&&this._tTime&&T!==m&&this._tTime-T*g-this._dur<=0&&(T=m),b&&m&1&&(f=c-f,y=1),m!==T&&!this._lock){var M=b&&T&1,A=M===(b&&m&1);if(m<T&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(y?0:en(m*g)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Vi(this,"onRepeat"),this.vars.repeatRefresh&&!y&&(this.invalidate()._lock=1,T=m),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!y&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=ET(this,en(a),en(f)),x&&(u-=f-(f=x._start))),this._tTime=u,this._time=f,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!T&&(Vi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(p=d._next,(d._act||f>=d._start)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!_){x=0,p&&(u+=this._zTime=-Ge);break}}d=p}else{d=this._last;for(var w=i<0?i:f;d;){if(p=d._prev,(d._act||w<=d._end)&&d._ts&&x!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,s,o||qn&&h0(d)),f!==this._time||!this._ts&&!_){x=0,p&&(u+=this._zTime=w?-Ge:Ge);break}}d=p}}if(x&&!s&&(this.pause(),x.render(f>=a?0:-Ge)._zTime=f>=a?1:-1,this._ts))return this._start=S,Cf(this),this.render(i,s,o);this._onUpdate&&!s&&Vi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&bs(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(Vi(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if($r(s)||(s=er(this,s,i)),!(i instanceof xc)){if(ai(i))return i.forEach(function(a){return o.add(a,s)}),this;if(In(i))return this.addLabel(i,s);if(ln(i))i=pn.delayedCall(0,i);else return this}return this!==i?Tr(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-nr);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof pn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return In(i)?this.removeLabel(i):ln(i)?this.killTweensOf(i):(i.parent===this&&Ef(this,i),i===this._recent&&(this._recent=this._last),go(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=en(wi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=er(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=pn.delayedCall(0,s||gc,o);return a.data="isPause",this._hasPause=1,Tr(this,a,er(this,i))},e.removePause=function(i){var s=this._first;for(i=er(this,i);s;)s._start===i&&s.data==="isPause"&&bs(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)vs!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=ir(i),l=this._first,c=$r(s),u;l;)l instanceof pn?vT(l._targets,a)&&(c?(!vs||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=er(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,p=pn.to(o,Wi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ge,onStart:function(){if(o.pause(),!d){var g=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==g&&La(p,g,0,1).render(p._time,!0,!0),d=1}u&&u.apply(p,h||[])}},s));return f?p.render(0):p},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,Wi({startAt:{time:er(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),R_(this,er(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),R_(this,er(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ge)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=en(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return go(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),go(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=nr,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Tr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=en(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;La(o,o===nn&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(nn._ts&&(k_(nn,Sf(i,nn)),B_=wi.frame),wi.frame>=w_){w_+=Ei.autoSleep||120;var s=nn._first;if((!s||!s._ts)&&Ei.autoSleep&&wi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||wi.sleep()}}},t})(xc);Wi(oi.prototype,{_lock:0,_hasPause:0,_forcing:0});var WT=function(t,e,n,i,s,o,a){var l=new vi(this._pt,t,e,0,1,x0,null,s),c=0,u=0,h,f,d,p,m,g,_,x;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=Na(i)),o&&(x=[n,i],o(x,t,e),n=x[0],i=x[1]),f=n.match(Gp)||[];h=Gp.exec(i);)p=h[0],m=i.substring(c,h.index),d?d=(d+1)%5:m.substr(-5)==="rgba("&&(d=1),p!==f[u++]&&(g=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:m||u===1?m:",",s:g,c:p.charAt(1)==="="?vo(g,p)-g:parseFloat(p)-g,m:d&&d<4?Math.round:0},c=Gp.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(s0.test(i)||_)&&(l.e=0),this._pt=l,l},p0=function(t,e,n,i,s,o,a,l,c,u){ln(i)&&(i=i(s||0,t,o));var h=t[e],f=n!=="get"?n:ln(h)?c?t[e.indexOf("set")||!ln(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():h,d=ln(h)?c?$T:s2:_0,p;if(In(i)&&(~i.indexOf("random(")&&(i=Na(i)),i.charAt(1)==="="&&(p=vo(f,i)+(Yn(f)||0),(p||p===0)&&(i=p))),!u||f!==i||e0)return!isNaN(f*i)&&i!==""?(p=new vi(this._pt,t,e,+f||0,i-(f||0),typeof h=="boolean"?KT:o2,0,d),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!h&&!(e in t)&&Af(e,i),WT.call(this,t,e,f,i,d,l||Ei.stringFilter,c))},XT=function(t,e,n,i,s){if(ln(t)&&(t=dc(t,s,e,n,i)),!wr(t)||t.style&&t.nodeType||ai(t)||N_(t))return In(t)?dc(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=dc(t[a],s,e,n,i);return o},m0=function(t,e,n,i,s,o){var a,l,c,u;if(Ti[t]&&(a=new Ti[t]).init(s,a.rawVars?e[t]:XT(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new vi(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==Ra))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},vs,e0,g0=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,p=t._dur,m=t._startAt,g=t._targets,_=t.parent,x=_&&_.data==="nested"?_.vars.targets:g,v=t._overwrite==="auto"&&!n0,S=t.timeline,T=i.easeReverse||h,b,y,M,A,w,R,P,z,O,X,J,H,ot;if(S&&(!f||!s)&&(s="none"),t._ease=_o(s,pc.ease),t._rEase=T&&(_o(T)||t._ease),t._from=!S&&!!i.runBackwards,t._from&&(t.ratio=1),!S||f&&!i.stagger){if(z=g[0]?Ms(g[0]).harness:0,H=z&&i[z.prop],b=vf(i,a0),m&&(m._zTime<0&&m.progress(1),e<0&&u&&a&&!d?m.render(-1,!0):m.revert(u&&p?mf:xT),m._lazy=0),o){if(bs(t._startAt=pn.set(g,Wi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!m&&Ai(l),startAt:null,delay:0,onUpdate:c&&function(){return Vi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(qn||!a&&!d)&&t._startAt.revert(mf),a&&p&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&p&&!m){if(e&&(a=!1),M=Wi({overwrite:!1,data:"isFromStart",lazy:a&&!m&&Ai(l),immediateRender:a,stagger:0,parent:_},b),H&&(M[z.prop]=H),bs(t._startAt=pn.set(g,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(qn?t._startAt.revert(mf):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,Ge,Ge);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Ai(l)||l&&!p,y=0;y<g.length;y++){if(w=g[y],P=w._gsap||c0(g)[y]._gsap,t._ptLookup[y]=X={},Jp[P.id]&&Ss.length&&yf(),J=x===g?y:x.indexOf(w),z&&(O=new z).init(w,H||b,t,J,x)!==!1&&(t._pt=A=new vi(t._pt,w,O.name,0,1,O.render,O,0,O.priority),O._props.forEach(function(K){X[K]=A}),O.priority&&(R=1)),!z||H)for(M in b)Ti[M]&&(O=m0(M,b,t,J,w,x))?O.priority&&(R=1):X[M]=A=p0.call(t,w,M,"get",b[M],J,x,0,i.stringFilter);t._op&&t._op[y]&&t.kill(w,t._op[y]),v&&t._pt&&(vs=t,nn.killTweensOf(w,X,t.globalTime(e)),ot=!t.parent,vs=0),t._pt&&l&&(Jp[P.id]=1)}R&&v0(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!ot,f&&e<=0&&S.render(nr,!0,!0)},qT=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,h,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(u=f[d][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return e0=1,t.vars[e]="+=0",g0(t,a),e0=0,l?mc(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=cn(n)+Yn(h.e)),h.b&&(h.b=u.s+Yn(h.b))},YT=function(t,e){var n=t[0]?Ms(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=Pa({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},ZT=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(ai(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},dc=function(t,e,n,i,s){return ln(t)?t.call(e,n,i,s):In(t)&&~t.indexOf("random(")?Na(t):t},bf=l0+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",r2={};yi(bf+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return r2[r]=1});bf=bf.split(",");var pn=(function(r){L_(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:hc(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,p=l.keyframes,m=l.defaults,g=l.scrollTrigger,_=i.parent||nn,x=(ai(n)||N_(n)?$r(n[0]):"length"in i)?[n]:ir(n),v,S,T,b,y,M,A,w;if(a._targets=x.length?c0(x):mc("GSAP target "+n+" not found. https://gsap.com",!Ei.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||f||pf(c)||pf(u)){i=a.vars;var R=i.easeReverse||i.yoyoEase;if(v=a.timeline=new oi({data:"nested",defaults:m||{},targets:_&&_.data==="nested"?_.vars.targets:x}),v.kill(),v.parent=v._dp=Yr(a),v._start=0,f||pf(c)||pf(u)){if(b=x.length,A=f&&Z_(f),wr(f))for(y in f)~bf.indexOf(y)&&(w||(w={}),w[y]=f[y]);for(S=0;S<b;S++)T=vf(i,r2),T.stagger=0,R&&(T.easeReverse=R),w&&Pa(T,w),M=x[S],T.duration=+dc(c,Yr(a),S,M,x),T.delay=(+dc(u,Yr(a),S,M,x)||0)-a._delay,!f&&b===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),v.to(M,T,A?A(S,M,x):0),v._ease=Ae.none;v.duration()?c=u=0:a.timeline=0}else if(p){hc(Wi(v.vars.defaults,{ease:"none"})),v._ease=_o(p.ease||i.ease||"none");var P=0,z,O,X;if(ai(p))p.forEach(function(J){return v.to(x,J,">")}),v.duration();else{T={};for(y in p)y==="ease"||y==="easeEach"||ZT(y,p[y],T,p.easeEach);for(y in T)for(z=T[y].sort(function(J,H){return J.t-H.t}),P=0,S=0;S<z.length;S++)O=z[S],X={ease:O.e,duration:(O.t-(S?z[S-1].t:0))/100*c},X[y]=O.v,v.to(x,X,P),P+=X.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||a.duration(c=v.duration())}else a.timeline=0;return d===!0&&!n0&&(vs=Yr(a),nn.killTweensOf(x),vs=0),Tr(_,Yr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!p&&a._start===en(_._time)&&Ai(h)&&TT(Yr(a))&&_.data!=="nested")&&(a._tTime=-Ge,a.render(Math.max(0,-u)||0)),g&&W_(Yr(a),g),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Ge&&!u?l:i<Ge?0:i,f,d,p,m,g,_,x,v;if(!c)AT(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,v=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(m*100+i,s,o);if(f=en(h%m),h===l?(p=this._repeat,f=c):(g=en(h/m),p=~~g,p&&p===g?(f=c,p--):f>c&&(f=c)),_=this._yoyo&&p&1,_&&(f=c-f),g=Ia(this._tTime,m),f===a&&!o&&this._initted&&p===g)return this._tTime=h,this;p!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==m&&this._initted&&(this._lock=o=1,this.render(en(m*p),!0).invalidate()._lock=0)}if(!this._initted){if(X_(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==g))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var S=f<a;if(S!==this._inv){var T=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(S?-1:1)/T:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!g&&(Vi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(x,d.d),d=d._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Kp(this,i,s,o),Vi(this,"onUpdate")),this._repeat&&p!==g&&this.vars.onRepeat&&!s&&this.parent&&Vi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Kp(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&bs(this,1),!s&&!(u&&!a)&&(h||a||_)&&(Vi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){_c||wi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||g0(this,c),u=this._ease(c/this._dur),qT(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Rf(this,0),this.parent||V_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?cc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!qn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,vs&&vs.vars.overwrite!==!0)._first||cc(this),this.parent&&o!==this.timeline.totalDuration()&&La(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?ir(i):a,c=this._ptLookup,u=this._pt,h,f,d,p,m,g,_;if((!s||s==="all")&&MT(a,l))return s==="all"&&(this._pt=0),cc(this);for(h=this._op=this._op||[],s!=="all"&&(In(s)&&(m={},yi(s,function(x){return m[x]=1}),s=m),s=YT(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){f=c[_],s==="all"?(h[_]=s,p=f,d={}):(d=h[_]=h[_]||{},p=s);for(m in p)g=f&&f[m],g&&((!("kill"in g.d)||g.d.kill(m)===!0)&&Ef(this,g,"_pt"),delete f[m]),d!=="all"&&(d[m]=1)}return this._initted&&!this._pt&&u&&cc(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return fc(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return fc(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return nn.killTweensOf(i,s,o)},t})(xc);Wi(pn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});yi("staggerTo,staggerFrom,staggerFromTo",function(r){pn[r]=function(){var t=new oi,e=Qp.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var _0=function(t,e,n){return t[e]=n},s2=function(t,e,n){return t[e](n)},$T=function(t,e,n,i){return t[e](i.fp,n)},JT=function(t,e,n){return t.setAttribute(e,n)},Pf=function(t,e){return ln(t[e])?s2:wf(t[e])&&t.setAttribute?JT:_0},o2=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},KT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},x0=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},y0=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},QT=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},jT=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?Ef(this,e,"_pt"):e.dep||(n=1),e=i;return!n},t4=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},v0=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},vi=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||o2,this.d=l||this,this.set=c||_0,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=t4,this.m=n,this.mt=s,this.tween=i},r})();yi(l0+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return a0[r]=1});Hi.TweenMax=Hi.TweenLite=pn;Hi.TimelineLite=Hi.TimelineMax=oi;nn=new oi({sortChildren:!1,defaults:pc,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Ei.stringFilter=f0;var xo=[],_f={},e4=[],I_=0,n4=0,qp=function(t){return(_f[t]||e4).map(function(e){return e()})},yc=function(){var t=Date.now(),e=[];t-I_>2&&(qp("matchMediaInit"),xo.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=br.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),qp("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),I_=t,qp("matchMedia"))},a2=(function(){function r(e,n){this.selector=n&&jp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=n4++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){ln(n)&&(s=i,i=n,n=ln);var o=this,a=function(){var c=Je,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=jp(s)),Je=o,h=i.apply(o,arguments),ln(h)&&o._r.push(h),Je=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===ln?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Je;Je=null,n(this),Je=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof pn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof oi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof pn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=xo.length;o--;)xo[o].id===this.id&&xo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(yc):a.removeEventListener("change",yc)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),i4=(function(){function r(e){this.contexts=[],this.scope=e,Je&&Je.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){wr(n)||(n={matches:n});var o=new a2(0,s||this.scope),a=o.conditions={},l,c,u;Je&&!o.selector&&(o.selector=Je.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=br.matchMedia(n[c]),l&&(xo.indexOf(o)<0&&xo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(yc):l.addEventListener("change",yc),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Tf={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return t2(i)})},timeline:function(t){return new oi(t)},getTweensOf:function(t,e){return nn.getTweensOf(t,e)},getProperty:function(t,e,n,i){In(t)&&(t=ir(t)[0]);var s=Ms(t||{}).get,o=n?G_:z_;return n==="native"&&(n=""),t&&(e?o((Ti[e]&&Ti[e].get||s)(t,e,n,i)):function(a,l,c){return o((Ti[a]&&Ti[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=ir(t),t.length>1){var i=t.map(function(u){return li.quickSetter(u,e,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}t=t[0]||{};var o=Ti[e],a=Ms(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var h=new o;Ra._pt=0,h.init(t,n?u+n:u,Ra,0,[t]),h.render(1,h),Ra._pt&&y0(1,Ra)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=li.to(t,Wi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return nn.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=_o(t.ease,pc.ease)),A_(pc,t||{})},config:function(t){return A_(Ei,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ti[a]&&!Hi[a]&&mc(e+" effect requires "+a+" plugin.")}),Vp[e]=function(a,l,c){return n(ir(a),Wi(l||{},s),c)},o&&(oi.prototype[e]=function(a,l,c){return this.add(Vp[e](a,wr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ae[t]=_o(e)},parseEase:function(t,e){return arguments.length?_o(t,e):Ae},getById:function(t){return nn.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new oi(t),i,s;for(n.smoothChildTiming=Ai(t.smoothChildTiming),nn.remove(n),n._dp=0,n._time=n._tTime=nn._time,i=nn._first;i;)s=i._next,(e||!(!i._dur&&i instanceof pn&&i.vars.onComplete===i._targets[0]))&&Tr(n,i,i._start-i._delay),i=s;return Tr(nn,n,0),n},context:function(t,e){return t?new a2(t,e):Je},matchMedia:function(t){return new i4(t)},matchMediaRefresh:function(){return xo.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||yc()},addEventListener:function(t,e){var n=_f[t]||(_f[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=_f[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:NT,wrapYoyo:FT,distribute:Z_,random:J_,snap:$_,normalize:DT,getUnit:Yn,clamp:RT,splitColor:e2,toArray:ir,selector:jp,mapRange:Q_,pipe:IT,unitize:LT,interpolate:UT,shuffle:Y_},install:U_,effects:Vp,ticker:wi,updateRoot:oi.updateRoot,plugins:Ti,globalTimeline:nn,core:{PropTween:vi,globals:O_,Tween:pn,Timeline:oi,Animation:xc,getCache:Ms,_removeLinkedListItem:Ef,reverting:function(){return qn},context:function(t){return t&&Je&&(Je.data.push(t),t._ctx=Je),Je},suppressOverwrites:function(t){return n0=t}}};yi("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Tf[r]=pn[r]});wi.add(oi.updateRoot);Ra=Tf.to({},{duration:0});var r4=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},s4=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=r4(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},Yp=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(In(s)&&(l={},yi(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}s4(a,s)}}}},li=Tf.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)qn?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},Yp("roundProps",t0),Yp("modifiers"),Yp("snap",$_))||Tf;pn.version=oi.version=li.version="3.15.1";F_=1;i0()&&Da();var o4=Ae.Power0,a4=Ae.Power1,l4=Ae.Power2,c4=Ae.Power3,u4=Ae.Power4,h4=Ae.Linear,f4=Ae.Quad,d4=Ae.Cubic,p4=Ae.Quart,m4=Ae.Quint,g4=Ae.Strong,_4=Ae.Elastic,x4=Ae.Back,y4=Ae.SteppedEase,v4=Ae.Bounce,S4=Ae.Sine,M4=Ae.Expo,b4=Ae.Circ;var l2,ws,Ua,A0,wo,T4,c2,E0,w4=function(){return typeof window<"u"},Kr={},To=180/Math.PI,Oa=Math.PI/180,Fa=Math.atan2,u2=1e8,C0=/([A-Z])/g,A4=/(left|right|width|margin|padding|x)/i,E4=/[\s,\(]\S/,Ar={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},M0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},C4=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},R4=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},P4=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},I4=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},x2=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},y2=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},L4=function(t,e,n){return t.style[e]=n},D4=function(t,e,n){return t.style.setProperty(e,n)},N4=function(t,e,n){return t._gsap[e]=n},F4=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},U4=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},O4=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},rn="transform",Ci=rn+"Origin",B4=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Kr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=Ar[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Jr(i,a)}):this.tfm[t]=o.x?o[t]:Jr(i,t),t===Ci&&(this.tfm.zOrigin=o.zOrigin);else return Ar.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(rn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Ci,e,"")),t=rn}(s||e)&&this.props.push(t,e,s[t])},v2=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},k4=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(C0,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=E0(),(!s||!s.isStart)&&!n[rn]&&(v2(n),i.zOrigin&&n[Ci]&&(n[Ci]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},S2=function(t,e){var n={target:t,props:[],revert:k4,save:B4};return t._gsap||li.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},M2,b0=function(t,e){var n=ws.createElementNS?ws.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ws.createElement(t);return n&&n.style?n:ws.createElement(t)},Xi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(C0,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,Ba(e)||e,1)||""},h2="O,Moz,ms,Ms,Webkit".split(","),Ba=function(t,e,n){var i=e||wo,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(h2[o]+t in s););return o<0?null:(o===3?"ms":o>=0?h2[o]:"")+t},T0=function(){w4()&&window.document&&(l2=window,ws=l2.document,Ua=ws.documentElement,wo=b0("div")||{style:{}},T4=b0("div"),rn=Ba(rn),Ci=rn+"Origin",wo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",M2=!!Ba("perspective"),E0=li.core.reverting,A0=1)},f2=function(t){var e=t.ownerSVGElement,n=b0("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),Ua.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),Ua.removeChild(n),s},d2=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},b2=function(t){var e,n;try{e=t.getBBox()}catch{e=f2(t),n=1}return e&&(e.width||e.height)||n||(e=f2(t)),e&&!e.width&&!e.x&&!e.y?{x:+d2(t,["x","cx","x1"])||0,y:+d2(t,["y","cy","y1"])||0,width:0,height:0}:e},T2=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&b2(t))},Es=function(t,e){if(e){var n=t.style,i;e in Kr&&e!==Ci&&(e=rn),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(C0,"-$1").toLowerCase())):n.removeAttribute(e)}},As=function(t,e,n,i,s,o){var a=new vi(t._pt,e,n,0,1,o?y2:x2);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},p2={deg:1,rad:1,turn:1},z4={grid:1,flex:1},Cs=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=wo.style,l=A4.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",p,m,g,_;if(i===o||!s||p2[i]||p2[o])return s;if(o!=="px"&&!f&&(s=r(t,e,n,"px")),_=t.getCTM&&T2(t),(d||o==="%")&&(Kr[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[u],cn(d?s/p*h:s/100*p);if(a[l?"width":"height"]=h+(f?o:i),m=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===ws||!m.appendChild)&&(m=ws.body),g=m._gsap,g&&d&&g.width&&l&&g.time===wi.time&&!g.uncache)return cn(s/g.width*h);if(d&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=h+i,p=t[u],x?t.style[e]=x:Es(t,e)}else(d||o==="%")&&!z4[Xi(m,"display")]&&(a.position=Xi(t,"position")),m===t&&(a.position="static"),m.appendChild(wo),p=wo[u],m.removeChild(wo),a.position="absolute";return l&&d&&(g=Ms(m),g.time=wi.time,g.width=m[u]),cn(f?p*s/h:p&&s?h/p*s:0)},Jr=function(t,e,n,i){var s;return A0||T0(),e in Ar&&e!=="transform"&&(e=Ar[e],~e.indexOf(",")&&(e=e.split(",")[0])),Kr[e]&&e!=="transform"?(s=bc(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Lf(Xi(t,Ci))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=If[e]&&If[e](t,e,n)||Xi(t,e)||u0(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Cs(t,e,s,n)+n:s},G4=function(t,e,n,i){if(!n||n==="none"){var s=Ba(e,t,1),o=s&&Xi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Xi(t,"borderTopColor"))}var a=new vi(this._pt,t.style,e,0,1,x0),l=0,c=0,u,h,f,d,p,m,g,_,x,v,S,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Xi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=t.style[e],t.style[e]=i,i=Xi(t,e)||i,m?t.style[e]=m:Es(t,e)),u=[n,i],f0(u),n=u[0],i=u[1],f=n.match(yo)||[],T=i.match(yo)||[],T.length){for(;h=yo.exec(i);)g=h[0],x=i.substring(l,h.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),g!==(m=f[c++]||"")&&(d=parseFloat(m)||0,S=m.substr((d+"").length),g.charAt(1)==="="&&(g=vo(d,g)+S),_=parseFloat(g),v=g.substr((_+"").length),l=yo.lastIndex-v.length,v||(v=v||Ei.units[e]||S,l===i.length&&(i+=v,a.e+=v)),S!==v&&(d=Cs(t,e,m,v)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:d,c:_-d,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?y2:x2;return s0.test(i)&&(a.e=0),this._pt=a,a},m2={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},V4=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=m2[n]||n,e[1]=m2[i]||i,e.join(" ")},H4=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Kr[a]&&(l=1,a=a==="transformOrigin"?Ci:rn),Es(n,a);l&&(Es(n,rn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",bc(n,1),o.uncache=1,v2(i)))}},If={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new vi(t._pt,e,n,0,0,H4);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Mc=[1,0,0,1,0,0],w2={},A2=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},g2=function(t){var e=Xi(t,rn);return A2(e)?Mc:e.substr(7).match(r0).map(cn)},R0=function(t,e){var n=t._gsap||Ms(t),i=t.style,s=g2(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Mc:s):(s===Mc&&!t.offsetParent&&t!==Ua&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,Ua.appendChild(t)),s=g2(t),l?i.display=l:Es(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):Ua.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},w0=function(t,e,n,i,s,o){var a=t._gsap,l=s||R0(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],p=l[1],m=l[2],g=l[3],_=l[4],x=l[5],v=e.split(" "),S=parseFloat(v[0])||0,T=parseFloat(v[1])||0,b,y,M,A;n?l!==Mc&&(y=d*g-p*m)&&(M=S*(g/y)+T*(-m/y)+(m*x-g*_)/y,A=S*(-p/y)+T*(d/y)-(d*x-p*_)/y,S=M,T=A):(b=b2(t),S=b.x+(~v[0].indexOf("%")?S/100*b.width:S),T=b.y+(~(v[1]||v[0]).indexOf("%")?T/100*b.height:T)),i||i!==!1&&a.smooth?(_=S-c,x=T-u,a.xOffset=h+(_*d+x*m)-_,a.yOffset=f+(_*p+x*g)-x):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=T,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[Ci]="0px 0px",o&&(As(o,a,"xOrigin",c,S),As(o,a,"yOrigin",u,T),As(o,a,"xOffset",h,a.xOffset),As(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",S+" "+T)},bc=function(t,e){var n=t._gsap||new d0(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Xi(t,Ci)||"0",u,h,f,d,p,m,g,_,x,v,S,T,b,y,M,A,w,R,P,z,O,X,J,H,ot,K,D,st,Ct,Ut,nt,It;return u=h=f=m=g=_=x=v=S=0,d=p=1,n.svg=!!(t.getCTM&&T2(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[rn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[rn]!=="none"?l[rn]:"")),i.scale=i.rotate=i.translate="none"),y=R0(t,n.svg),n.svg&&(n.uncache?(ot=t.getBBox(),c=n.xOrigin-ot.x+"px "+(n.yOrigin-ot.y)+"px",H=""):H=!e&&t.getAttribute("data-svg-origin"),w0(t,H||c,!!H||n.originIsAbsolute,n.smooth!==!1,y)),T=n.xOrigin||0,b=n.yOrigin||0,y!==Mc&&(R=y[0],P=y[1],z=y[2],O=y[3],u=X=y[4],h=J=y[5],y.length===6?(d=Math.sqrt(R*R+P*P),p=Math.sqrt(O*O+z*z),m=R||P?Fa(P,R)*To:0,x=z||O?Fa(z,O)*To+m:0,x&&(p*=Math.abs(Math.cos(x*Oa))),n.svg&&(u-=T-(T*R+b*z),h-=b-(T*P+b*O))):(It=y[6],Ut=y[7],D=y[8],st=y[9],Ct=y[10],nt=y[11],u=y[12],h=y[13],f=y[14],M=Fa(It,Ct),g=M*To,M&&(A=Math.cos(-M),w=Math.sin(-M),H=X*A+D*w,ot=J*A+st*w,K=It*A+Ct*w,D=X*-w+D*A,st=J*-w+st*A,Ct=It*-w+Ct*A,nt=Ut*-w+nt*A,X=H,J=ot,It=K),M=Fa(-z,Ct),_=M*To,M&&(A=Math.cos(-M),w=Math.sin(-M),H=R*A-D*w,ot=P*A-st*w,K=z*A-Ct*w,nt=O*w+nt*A,R=H,P=ot,z=K),M=Fa(P,R),m=M*To,M&&(A=Math.cos(M),w=Math.sin(M),H=R*A+P*w,ot=X*A+J*w,P=P*A-R*w,J=J*A-X*w,R=H,X=ot),g&&Math.abs(g)+Math.abs(m)>359.9&&(g=m=0,_=180-_),d=cn(Math.sqrt(R*R+P*P+z*z)),p=cn(Math.sqrt(J*J+It*It)),M=Fa(X,J),x=Math.abs(M)>2e-4?M*To:0,S=nt?1/(nt<0?-nt:nt):0),n.svg&&(H=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!A2(Xi(t,rn)),H&&t.setAttribute("transform",H))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(d*=-1,x+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=cn(d),n.scaleY=cn(p),n.rotation=cn(m)+a,n.rotationX=cn(g)+a,n.rotationY=cn(_)+a,n.skewX=x+a,n.skewY=v+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[Ci]=Lf(c)),n.xOffset=n.yOffset=0,n.force3D=Ei.force3D,n.renderTransform=n.svg?X4:M2?E2:W4,n.uncache=0,n},Lf=function(t){return(t=t.split(" "))[0]+" "+t[1]},S0=function(t,e,n){var i=Yn(e);return cn(parseFloat(e)+parseFloat(Cs(t,"x",n+"px",i)))+i},W4=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,E2(t,e)},Mo="0deg",Sc="0px",bo=") ",E2=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,p=n.scaleX,m=n.scaleY,g=n.transformPerspective,_=n.force3D,x=n.target,v=n.zOrigin,S="",T=_==="auto"&&t&&t!==1||_===!0;if(v&&(h!==Mo||u!==Mo)){var b=parseFloat(u)*Oa,y=Math.sin(b),M=Math.cos(b),A;b=parseFloat(h)*Oa,A=Math.cos(b),o=S0(x,o,y*A*-v),a=S0(x,a,-Math.sin(b)*-v),l=S0(x,l,M*A*-v+v)}g!==Sc&&(S+="perspective("+g+bo),(i||s)&&(S+="translate("+i+"%, "+s+"%) "),(T||o!==Sc||a!==Sc||l!==Sc)&&(S+=l!==Sc||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+bo),c!==Mo&&(S+="rotate("+c+bo),u!==Mo&&(S+="rotateY("+u+bo),h!==Mo&&(S+="rotateX("+h+bo),(f!==Mo||d!==Mo)&&(S+="skew("+f+", "+d+bo),(p!==1||m!==1)&&(S+="scale("+p+", "+m+bo),x.style[rn]=S||"translate(0, 0)"},X4=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,p=n.xOrigin,m=n.yOrigin,g=n.xOffset,_=n.yOffset,x=n.forceCSS,v=parseFloat(o),S=parseFloat(a),T,b,y,M,A;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Oa,c*=Oa,T=Math.cos(l)*h,b=Math.sin(l)*h,y=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=Oa,A=Math.tan(c-u),A=Math.sqrt(1+A*A),y*=A,M*=A,u&&(A=Math.tan(u),A=Math.sqrt(1+A*A),T*=A,b*=A)),T=cn(T),b=cn(b),y=cn(y),M=cn(M)):(T=h,M=f,b=y=0),(v&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(v=Cs(d,"x",o,"px"),S=Cs(d,"y",a,"px")),(p||m||g||_)&&(v=cn(v+p-(p*T+m*y)+g),S=cn(S+m-(p*b+m*M)+_)),(i||s)&&(A=d.getBBox(),v=cn(v+i/100*A.width),S=cn(S+s/100*A.height)),A="matrix("+T+","+b+","+y+","+M+","+v+","+S+")",d.setAttribute("transform",A),x&&(d.style[rn]=A)},q4=function(t,e,n,i,s){var o=360,a=In(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?To:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*u2)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*u2)%o-~~(c/o)*o)),t._pt=f=new vi(t._pt,e,n,i,c,C4),f.e=u,f.u="deg",t._props.push(n),f},_2=function(t,e){for(var n in e)t[n]=e[n];return t},Y4=function(t,e,n){var i=_2({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[rn]=e,a=bc(n,1),Es(n,rn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[rn],o[rn]=e,a=bc(n,1),o[rn]=c);for(l in Kr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Yn(c),p=Yn(u),h=d!==p?Cs(n,l,c,p):parseFloat(c),f=parseFloat(u),t._pt=new vi(t._pt,a,l,h,f-h,M0),t._pt.u=p||0,t._props.push(l));_2(a,i)};yi("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});If[t>1?"border"+r:r]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(p){return Jr(a,p,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(p,m){return d[p]=f[m]=f[m]||f[(m-1)/2|0]}),a.init(l,d,h)}});var P0={name:"css",register:T0,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,h,f,d,p,m,g,_,x,v,S,T,b,y,M,A;A0||T0(),this.styles=this.styles||S2(t),M=this.styles.props,this.tween=n;for(m in e)if(m!=="autoRound"&&(u=e[m],!(Ti[m]&&m0(m,e,n,i,t,s)))){if(d=typeof u,p=If[m],d==="function"&&(u=u.call(n,i,t,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=Na(u)),p)p(this,t,m,u,n)&&(y=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(m)+"").trim(),u+="",Zr.lastIndex=0,Zr.test(c)||(g=Yn(c),_=Yn(u),_?g!==_&&(c=Cs(t,m,c,_)+_):g&&(u+=g)),this.add(a,"setProperty",c,u,i,s,0,0,m),o.push(m),M.push(m,0,a[m]);else if(d!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(n,i,t,s):l[m],In(c)&&~c.indexOf("random(")&&(c=Na(c)),Yn(c+"")||c==="auto"||(c+=Ei.units[m]||Yn(Jr(t,m))||""),(c+"").charAt(1)==="="&&(c=Jr(t,m))):c=Jr(t,m),f=parseFloat(c),x=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),h=parseFloat(u),m in Ar&&(m==="autoAlpha"&&(f===1&&Jr(t,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,a.visibility),As(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),m!=="scale"&&m!=="transform"&&(m=Ar[m],~m.indexOf(",")&&(m=m.split(",")[0]))),v=m in Kr,v){if(this.styles.save(m),A=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=Xi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=u,u=Xi(t,"perspective"),w?t.style.perspective=w:Es(t,"perspective")}h=parseFloat(u)}if(S||(T=t._gsap,T.renderTransform&&!e.parseTransform||bc(t,e.parseTransform),b=e.smoothOrigin!==!1&&T.smooth,S=this._pt=new vi(this._pt,a,rn,0,1,T.renderTransform,T,0,-1),S.dep=1),m==="scale")this._pt=new vi(this._pt,T,"scaleY",T.scaleY,(x?vo(T.scaleY,x+h):h)-T.scaleY||0,M0),this._pt.u=0,o.push("scaleY",m),m+="X";else if(m==="transformOrigin"){M.push(Ci,0,a[Ci]),u=V4(u),T.svg?w0(t,u,0,b,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==T.zOrigin&&As(this,T,"zOrigin",T.zOrigin,_),As(this,a,m,Lf(c),Lf(u)));continue}else if(m==="svgOrigin"){w0(t,u,1,b,0,this);continue}else if(m in w2){q4(this,T,m,f,x?vo(f,x+u):u);continue}else if(m==="smoothOrigin"){As(this,T,"smooth",T.smooth,u);continue}else if(m==="force3D"){T[m]=u;continue}else if(m==="transform"){Y4(this,u,t);continue}}else m in a||(m=Ba(m)||m);if(v||(h||h===0)&&(f||f===0)&&!E4.test(u)&&m in a)g=(c+"").substr((f+"").length),h||(h=0),_=Yn(u)||(m in Ei.units?Ei.units[m]:g),g!==_&&(f=Cs(t,m,c,_)),this._pt=new vi(this._pt,v?T:a,m,f,(x?vo(f,x+h):h)-f,!v&&(_==="px"||m==="zIndex")&&e.autoRound!==!1?I4:M0),this._pt.u=_||0,v&&A!==u?(this._pt.b=c,this._pt.e=A,this._pt.r=P4):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=R4);else if(m in a)G4.call(this,t,m,c,x?x+u:u);else if(m in t)this.add(t,m,c||t[m],x?x+u:u,i,s);else if(m!=="parseTransform"){Af(m,u);continue}v||(m in a?M.push(m,0,a[m]):typeof t[m]=="function"?M.push(m,2,t[m]()):M.push(m,1,c||t[m])),o.push(m)}}y&&v0(this)},render:function(t,e){if(e.tween._time||!E0())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Jr,aliases:Ar,getSetter:function(t,e,n){var i=Ar[e];return i&&i.indexOf(",")<0&&(e=i),e in Kr&&e!==Ci&&(t._gsap.x||Jr(t,"x"))?n&&c2===n?e==="scale"?F4:N4:(c2=n||{})&&(e==="scale"?U4:O4):t.style&&!wf(t.style[e])?L4:~e.indexOf("-")?D4:Pf(t,e)},core:{_removeProperty:Es,_getMatrix:R0}};li.utils.checkPrefix=Ba;li.core.getStyleSaver=S2;(function(r,t,e,n){var i=yi(r+","+t+","+e,function(s){Kr[s]=1});yi(t,function(s){Ei.units[s]="deg",w2[s]=1}),Ar[i[13]]=r+","+t,yi(n,function(s){var o=s.split(":");Ar[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");yi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Ei.units[r]="px"});li.registerPlugin(P0);var un=li.registerPlugin(P0)||li,KE=un.core.Tween;var Rs=[{key:"ShipmentDelay",headline:"Heavy fog <mark>delayed the vessel\u2019s arrival</mark> by six hours.",dockTarget:.18,loadingTarget:0,bloomStrength:.24,speedBias:.38},{key:"FacilityHalt",headline:"A strike <mark>shut down the entire container terminal</mark>.",dockTarget:.44,loadingTarget:0,bloomStrength:.28,speedBias:.1},{key:"NoEvent",headline:"Crews unloaded the ship <mark>on schedule</mark> this morning.",dockTarget:1,loadingTarget:1,bloomStrength:.18,speedBias:.04}];function C2({scene:r,sun:t,hemi:e,seaUniforms:n}){let i=2,s={dock:Rs[2].dockTarget,loading:Rs[2].loadingTarget,bloomStrength:Rs[2].bloomStrength,speedBias:Rs[2].speedBias,fogDensity:bi[2].fogDensity,sunIntensity:bi[2].sunIntensity,hemiIntensity:bi[2].hemiIntensity,envIntensity:bi[2].envIntensity,bgIntensity:bi[2].bgIntensity,tweenProgress:1},o={sunDir:bi[2].sunDir.clone(),sunColor:bi[2].sunColor.clone(),fogColor:bi[2].fogColor.clone(),hemiSky:bi[2].hemiSky.clone(),hemiGround:bi[2].hemiGround.clone()},a=null;function l(u){let h=bi[u],f=Rs[u];i=u,r.fog.color.copy(h.fogColor),r.fog.density=h.fogDensity,r.backgroundIntensity=h.bgIntensity,r.environmentIntensity=h.envIntensity,t.color.copy(h.sunColor),t.intensity=h.sunIntensity,e.color.copy(h.hemiSky),e.groundColor.copy(h.hemiGround),e.intensity=h.hemiIntensity,n.uSunDir.value.copy(h.sunDir),n.uSunColor.value.copy(h.sunColor),n.uFogColor.value.copy(h.fogColor),n.uFogDensity.value=h.fogDensity,n.uSkyIntensity.value=h.bgIntensity,s.dock=f.dockTarget,s.loading=f.loadingTarget,s.bloomStrength=f.bloomStrength,s.speedBias=f.speedBias,s.fogDensity=h.fogDensity,s.sunIntensity=h.sunIntensity,s.hemiIntensity=h.hemiIntensity,s.envIntensity=h.envIntensity,s.bgIntensity=h.bgIntensity}function c(u,h=!1){if(h){a?.kill(),l(u);return}i=u;let f=bi[u],d=Rs[u];o.sunDir.copy(n.uSunDir.value),o.sunColor.copy(n.uSunColor.value),o.fogColor.copy(n.uFogColor.value),o.hemiSky.copy(e.color),o.hemiGround.copy(e.groundColor),a&&a.kill(),s.tweenProgress=0,a=un.to(s,{duration:1.25,ease:"power2.inOut",dock:d.dockTarget,loading:d.loadingTarget,bloomStrength:d.bloomStrength,speedBias:d.speedBias,fogDensity:f.fogDensity,sunIntensity:f.sunIntensity,hemiIntensity:f.hemiIntensity,envIntensity:f.envIntensity,bgIntensity:f.bgIntensity,tweenProgress:1,onUpdate:()=>{let p=s.tweenProgress;r.fog.color.copy(o.fogColor).lerp(f.fogColor,p),r.fog.density=s.fogDensity,r.backgroundIntensity=s.bgIntensity,r.environmentIntensity=s.envIntensity,t.color.copy(o.sunColor).lerp(f.sunColor,p),t.intensity=s.sunIntensity,e.color.copy(o.hemiSky).lerp(f.hemiSky,p),e.groundColor.copy(o.hemiGround).lerp(f.hemiGround,p),e.intensity=s.hemiIntensity,n.uSunDir.value.copy(o.sunDir).lerp(f.sunDir,p).normalize(),n.uSunColor.value.copy(t.color),n.uFogColor.value.copy(r.fog.color),n.uFogDensity.value=s.fogDensity,n.uSkyIntensity.value=s.bgIntensity}})}return l(2),{state:s,get activeIndex(){return i},transitionTo:c}}function R2(){let r=document.querySelector(".hero"),t=document.querySelector(".harbor"),e=t?.parentElement,n=t?.querySelector("canvas");if(!r||!t||!e||!n)return null;let i=n.getContext("webgl2",{antialias:!1,powerPreference:"high-performance"});if(!i)return r.dataset.webglStatus="fallback",null;let s=i.getExtension("WEBGL_debug_renderer_info"),o=s&&/swiftshader|llvmpipe|software/i.test(i.getParameter(s.UNMASKED_RENDERER_WEBGL)),a=Z1(o),l=new Qh({canvas:n,context:i,antialias:!1});l.setClearColor(9414344,1),l.shadowMap.enabled=!0,l.shadowMap.type=io,l.setPixelRatio(a.maxDpr());let c=new Zs;c.fog=new vl(10663636,.024);let u=new Un(36,1,.15,340),h=!0,f=new pa(()=>{h=!0});location.protocol==="file:"&&f.setURLModifier(E=>window.portfolioAssets?.[E]||E);let d=new Gl(f),p=G1(),m=V1(d),g=H1(d),_=W1(),x=K1(_,null),v=X1(l,c,E=>{x.uniforms.uSkyEquirect.value=E,h=!0});x.uniforms.uSkyEquirect.value=v.equirect,c.add(x.mesh,x.spray);let S=new Vl(14412024,1780810,1.25);c.add(S);let T=new no(15660283,2.1);T.position.set(-10,14,-8),T.castShadow=!0,Object.assign(T.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:1,far:48});let b=a.tier==="low"?1024:o?2048:4096;T.shadow.mapSize.setScalar(Math.min(b,l.capabilities.maxTextureSize)),T.shadow.normalBias=.006,T.shadow.bias=-14e-5,c.add(T,T.target);let y=i_(p),M=Q1();c.add(y.group,M.group,j1());let A=r_(m);c.add(A.mesh,A.reflection);let w=B1(c,d),R=0,P=2,z=b_(g);c.add(z.group);let O=z1(c,y.group,x);c.traverse(E=>{E.isLight&&(E.layers.enable(1),E.layers.enable(P))});let X=Y1(l,Math.max(2,t.clientWidth),Math.max(2,t.clientHeight)),J=C2({scene:c,sun:T,hemi:S,seaUniforms:x.uniforms}),H=new Js([new q(5.85,3.55,14.45),new q(6.1,3.22,13.3),new q(5.9,3.85,12.7),new q(4.6,5.4,12.1),new q(3.1,6.4,11.25),new q(3.4,4.55,11.55)]),ot=new Js([new q(0,1.05,0),new q(.15,1.1,0),new q(.31,1.22,-.16),new q(.42,1.34,-.36),new q(.35,1.3,-.42),new q(.28,1.37,0)]),K=window.matchMedia("(prefers-reduced-motion: reduce)"),D=0,st=!0,Ct=!1,Ut=Math.max(.4,(t.clientWidth||1440)/(t.clientHeight||900)),nt=-1,It=-1,U=-1/0,G=-1/0,W=-1,it=-1,bt=performance.now(),gt=0;k1(r);let _t=new Ft,lt=new Ft,V=r.querySelector(".freeze");V&&(V.hidden=!1,V.addEventListener("click",()=>{Ct=!Ct,V.toggleAttribute("data-paused",Ct),h=!0,V.textContent=Ct?"Play motion":"Pause motion"})),r.addEventListener("pointermove",E=>{if(E.pointerType!=="mouse")return;let tt=t.getBoundingClientRect();_t.set((E.clientX-tt.left)/Math.max(1,tt.width)-.5,(E.clientY-tt.top)/Math.max(1,tt.height)-.5),Ct||(h=!0)}),r.addEventListener("pointerleave",()=>_t.set(0,0));let k=()=>{let E=Math.max(2,t.clientWidth),tt=Math.max(2,t.clientHeight);Ut=E/tt;let et=o?11e5:a.tier==="high"?4608e3:a.tier==="medium"?2073600:11e5,ut=Math.min(a.maxDpr(),Math.sqrt(et/(E*tt)));l.setPixelRatio(ut),l.setSize(E,tt,!1),X.setSize(E*ut,tt*ut,a.tier),x.resizeReflection(E*ut,tt*ut),G=-1/0,x.sprayUniforms.uPixelRatio.value=ut,u.aspect=Ut,u.updateProjectionMatrix(),h=!0};new ResizeObserver(k).observe(t),k(),new IntersectionObserver(([E])=>{st=E.isIntersecting,st&&(h=!0)},{threshold:0}).observe(r),r.addEventListener("sail",E=>{D=E.detail,h=!0}),e.addEventListener("scenario",()=>{let E=Number(e.dataset.example||0);Ct&&V&&V.click(),h=!0,J.transitionTo(E,K.matches)});let I=new q,L=new q,B=new q,$=new q,Y=new q(-.767,.23,-.59).normalize(),ht=new Wt(16761998),St=new Ft;function Tt(E){let tt=Math.min(80,Math.max(0,E-bt));if(bt=E,!st||document.hidden||n.hidden||r.dataset.stageOccluded==="1")return;let et=Number(r.dataset.dive||0);if((Ct||K.matches)&&!h)return;h=!1,!Ct&&!K.matches&&(gt+=Math.min(50,tt)*.001),(o||D>.2)&&a.sample(tt,$e=>{k(),$e==="low"&&(T.shadow.mapSize.set(1024,1024),T.shadow.map&&(T.shadow.map.dispose(),T.shadow.map=null),U=-1/0)});let ut=K.matches,Q=ut?.78:Math.max(0,Math.min(1,D)),Mt=ut?0:gt,vt=J.state,Lt=ut?0:et,F=oe.lerp(vt.dock,1,oe.smootherstep(Lt,0,.095)),C=J.activeIndex,rt=1-Math.exp(-.006*tt);lt.lerp(ut?St:_t,rt);let Pt=Ut<.86,mt=Math.min(1,Q/.73),Rt=mt*(1+mt-mt*mt),Dt=1-Rt,at=-13*Dt**3-25.5*Dt**2*Rt-12*Dt*Rt**2,yt=8.4*Dt**3+14.55*Dt**2*Rt+5.4*Dt*Rt**2+1.8*Rt**3,kt=4.5*Dt**2+9*Dt*Rt+4*Rt**2,Z=Math.atan2(3.55*Dt**2+6.1*Dt*Rt,kt),xt=oe.smootherstep(Q,.694,1),dt=oe.lerp(yt,oe.lerp(1.8,.105,F),xt),zt=1-.66*oe.smoothstep(Q,.16,.92),Bt=po(at+Math.cos(Z)*4.2,dt-Math.sin(Z)*4.2,Mt,zt),Gt=po(at-Math.cos(Z)*4.2,dt+Math.sin(Z)*4.2,Mt,zt),Ot=po(at-Math.sin(Z)*.85,dt-Math.cos(Z)*.85,Mt,zt),Vt=po(at+Math.sin(Z)*.85,dt+Math.cos(Z)*.85,Mt,zt),Et=(Bt+Gt+Ot+Vt)*.25,wt=Math.sin(Rt*Math.PI)*.018,Ht=-Math.sin(Rt*Math.PI)*.036,At=Math.atan2(Bt-Gt,8.4)*.85+wt,Zt=Math.atan2(Ot-Vt,1.7)*.7+Ht;y.group.position.set(at,Et,dt),y.group.rotation.set(Zt,Z,At),y.group.updateMatrixWorld(!0);let pe=oe.lerp(1.05,vt.speedBias,oe.smootherstep(Q,.28,.74));y.update(Mt,pe),M.update(Mt,Q,at,dt,Z,zt),x.uniforms.uPilot.value.set(M.group.position.x,M.group.position.z),x.uniforms.uTime.value=Mt,x.uniforms.uChop.value=zt,x.uniforms.uSpeed.value=pe,x.uniforms.uVesselCenter.value.set(at,dt),x.uniforms.uVesselHeading.value=Z,x.sprayUniforms.uTime.value=Mt,x.sprayUniforms.uSpeed.value=pe;let he=z.update(Mt,C,y.group.matrixWorld,Lt);A.updateShipContainers(y.group.matrixWorld);let Ve=Q+.11*Math.sin(Q*Math.PI);H.getPoint(Ve,I),ot.getPoint(Ve,L);let Ke=1-oe.smootherstep(Q,0,.34);L.y+=Ke*(Pt?2.28:2.02);let Ue=1-oe.smoothstep(Ut,.55,1.45);I.z+=Ue*(10.15-1.55*Ke),I.y+=Ue*.78,L.y+=Ue*(.74-1.23*Q),I.add(y.group.position),L.add(y.group.position),I.x+=lt.x*(Pt?.35:.75),I.y-=lt.y*.32,u.fov=36+Ue*26+3*Math.sin(Math.PI*Q)**2,u.updateProjectionMatrix(),u.position.copy(I),u.lookAt(L);let Ee=O(Mt,Q,vt);z.updateCity(Mt,Ee),B.set(at*(1-xt),.6,dt*(1-xt)-1.2*xt),T.target.position.copy(B),$.copy(x.uniforms.uSunDir.value).lerp(Y,Ee).normalize(),T.position.copy(B).addScaledVector($,20),T.color.copy(x.uniforms.uSunColor.value).lerp(ht,Ee),T.intensity=vt.sunIntensity*(1-.25*Ee),S.intensity=vt.hemiIntensity*(1-.5*Ee);let sn=!w(u,L,Lt,he);u.layers.set(sn?R:P);let Oe=E-U>=31||Math.abs(Q-nt)>.038||Math.abs(Lt-It)>.031;l.shadowMap.autoUpdate=!1;let Mn=sn&&Oe;Mn&&(U=E,nt=Q,It=Lt);let Zn=!o&&a.tier!=="low"&&Lt<.29;x.uniforms.uUsePlanar.value=Zn?1-oe.smoothstep(Lt,.15,.29):0,Zn&&(E-G>=31||Math.abs(Q-W)>.025||Math.abs(Lt-it)>.025)&&(x.renderPlanarReflection(l,c,u),G=E,W=Q,it=Lt),l.shadowMap.needsUpdate=Mn,X.render(c,u,a.tier,Mt,vt.bloomStrength,0)}return n.addEventListener("webglcontextlost",E=>{E.preventDefault(),r.querySelector(".cargo-toggle").hidden=!0,V&&(V.hidden=!0),n.hidden=!0,r.dataset.webglStatus="fallback",st=!1}),r.dataset.webglStatus="active",{tick:Tt,dispose:()=>{x.dispose(),X.dispose(),l.dispose()}}}un.registerPlugin(ae);function P2(r,t){let e=window.matchMedia("(prefers-reduced-motion: reduce)"),n=!1;window.addEventListener("scroll",()=>ae.update(),{passive:!0}),un.ticker.add(()=>{r&&r(performance.now())}),un.ticker.lagSmoothing(0),e.addEventListener("change",()=>{ae.refresh()});function i(c,u){let h=typeof c=="string"?document.querySelector(c):c;if(!h)return null;let f=t.destination(h),d=f??h.getBoundingClientRect().top+window.scrollY;return{top:Math.max(0,d+u),inChapter:f!==null}}function s(c,u=0){let h=i(c,u);h&&(window.scrollTo({top:h.top,behavior:e.matches||h.inChapter?"instant":"smooth"}),t.draw())}function o(){n||(n=!0,document.documentElement.style.overflow="hidden")}function a(){n&&(n=!1,document.documentElement.style.overflow="")}function l(c,u=0){let h=i(c,u);h&&(window.scrollTo({top:h.top,behavior:"instant"}),t.draw())}return{seek:l,scrollTo:s,pause:o,resume:a,reduced:e}}function I2(r,t){r&&(r.textContent=t)}function L2(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=document.querySelector(".hero-role");t&&un.fromTo(t,{clipPath:"inset(0 100% 0 0)",x:-16,opacity:0},{clipPath:"inset(0 0% 0 0)",x:0,opacity:1,duration:.85,ease:"power4.out",delay:.04})}un.registerPlugin(ae);function D2(r,t){let e=document.querySelector(".hero"),n=e?.querySelector(".hero-shell"),i=e?.querySelector(".report"),s=e?.querySelector(".voyage");if(!e||!n)return;let o=matchMedia("(min-height: 521px)"),a=window.matchMedia("(prefers-reduced-motion: reduce)"),l=-1,c=0;function u(w){if(l===w)return;l=w;let R=a.matches,P=!R&&e.dataset.webglStatus==="active"&&o.matches,z=P?Math.min(1,Math.max(0,(w-.415)/(1-.415))):0;e.dataset.dive=z,e.style.setProperty("--dive",z),P&&(w=Math.min(1,w/.403));let O=R||w>=(P?.88:.56);e.classList.toggle("arrived",O),i&&(i.inert=!O||z>.08),s&&(s.inert=O||w>=.22),e.style.setProperty("--sail",w.toFixed(4)),e.dispatchEvent(new CustomEvent("sail",{detail:w}))}let h=0,f=0,d=!1;function p(w,R){let P=Math.min(50,R)*.001,z=h-f;f+=Math.sign(z)*Math.min(1.35*P,Math.abs(z)*(1-Math.exp(-13*P))),Math.abs(h-f)<8e-5&&(f=h,d=!1,un.ticker.remove(p)),u(f)}function m(w,R=!1){h=a.matches?1:w;let P=document.querySelector("main")?.classList.contains("is-stepping");R||c||P||a.matches||document.hidden||e.getBoundingClientRect().bottom<=0?(un.ticker.remove(p),d=!1,u(f=h)):d||(d=!0,un.ticker.add(p,!1,!0))}let g=ae.create({trigger:e,start:"top top",end:()=>{let w=parseFloat(getComputedStyle(e).getPropertyValue("--chapter-hold"))||0;return"+="+Math.max(1,e.offsetHeight-n.offsetHeight-w)},onUpdate:w=>m(w.progress)});function _(){l=-1,m(g.progress,!0)}a.addEventListener("change",_),window.addEventListener("resize",_),_();function x(){c&&(cancelAnimationFrame(c),c=0,e.classList.remove("in-transit"))}function v(w){x();let R=window.scrollY,P=w-R;if(a.matches||Math.abs(P)<2){window.scrollTo(0,w);return}let z=g.end,O=g.start+(z-g.start)*.415,X=Ec(R,w,O,z);e.classList.add("in-transit");let J=performance.now(),H=ot=>{let K=ot-J;window.scrollTo(0,X.position(K)),ae.update(),t?.draw?.(),K<X.duration?c=requestAnimationFrame(H):(x(),window.scrollTo(0,w),ae.update(),t?.draw?.())};c=requestAnimationFrame(H)}for(let w of["wheel","touchstart","pointerdown","keydown"])window.addEventListener(w,R=>{R.target.closest?.(".transit-skip")||x()},{passive:!0});e.querySelector(".transit-skip")?.addEventListener("click",x);let S=e.querySelector('.voyage a[href="#arrival"]');S&&S.addEventListener("click",w=>{if(w.ctrlKey||w.metaKey||w.shiftKey||(w.preventDefault(),t?.sailHero?.()))return;let R=document.getElementById("publication"),P=t?.destination?t.destination(R):null;if(P===null){let z=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);P=R?Math.min(z,R.getBoundingClientRect().top+window.scrollY):typeof g.end=="number"&&g.end>0?g.end:null}P!==null&&v(P)});let T=e.querySelector('.voyage a[href="#publication"]');T&&T.addEventListener("click",w=>{w.ctrlKey||w.metaKey||w.shiftKey||(w.preventDefault(),r.scrollTo("#publication"))});let b=document.querySelector(".port"),y=b?.querySelector(".scenarios"),M=b?.querySelector(".caption p"),A=b?.querySelector(".caption strong");if(b&&y){y.hidden=!1;let w=Array.from(y.querySelectorAll("button"));w.forEach((R,P)=>{R.addEventListener("click",()=>{let z=Rs[P];z&&(w.forEach(O=>O.setAttribute("aria-pressed",String(O===R))),M&&(M.innerHTML=`\u201C${z.headline}\u201D`),A&&I2(A,z.key,420),b.dataset.example=String(P),b.dispatchEvent(new Event("scenario")),!a.matches&&M&&un.fromTo(M,{clipPath:"inset(0 100% 0 0)",opacity:.2,y:8},{clipPath:"inset(0 0% 0 0)",opacity:1,y:0,duration:.48,ease:"power3.out"}))})})}}function N2(){let r=window.matchMedia("(hover: hover) and (pointer: fine)"),t=window.matchMedia("(prefers-reduced-motion: reduce)");if(!r.matches||t.matches)return;let e=document.createElement("div");e.className="custom-cursor",e.setAttribute("aria-hidden","true"),document.body.appendChild(e);let n=un.quickTo(e,"x",{duration:.24,ease:"power3.out"}),i=un.quickTo(e,"y",{duration:.24,ease:"power3.out"});window.addEventListener("pointermove",o=>{e.classList.add("is-active"),n(o.clientX),i(o.clientY)},{passive:!0}),document.addEventListener("pointerleave",()=>e.classList.remove("is-active"));let s="a, button, summary, [data-magnetic]";document.addEventListener("pointerover",o=>{o.target.closest(s)&&e.classList.add("is-hover")}),document.addEventListener("pointerout",o=>{o.target.closest(s)&&e.classList.remove("is-hover")}),document.querySelectorAll(".freeze, .scenarios button, .copy-email-btn, .btn-solid, .btn-line").forEach(o=>{o.addEventListener("pointermove",a=>{let l=o.getBoundingClientRect(),c=((a.clientX-l.left)/l.width-.5)*8,u=((a.clientY-l.top)/l.height-.5)*6;un.to(o,{x:c,y:u,duration:.28,ease:"power2.out"})}),o.addEventListener("pointerleave",()=>{un.to(o,{x:0,y:0,duration:.4,ease:"elastic.out(1, 0.5)"})})})}function F2(){let r=[...document.querySelectorAll("[data-atlas-select]")],t=r.map(_=>document.querySelector(_.hash)).filter(Boolean),e=document.querySelector(".project-index");if(!r.length||t.length!==r.length)return;let n=-1,i=document.querySelector(".project-back"),s=document.querySelector(".project-forward");function o(_,x=!1){_<0||_>=t.length||(n=_,r.forEach((v,S)=>{S===_?v.setAttribute("aria-current","true"):v.removeAttribute("aria-current")}),t.forEach((v,S)=>{v.hidden=S!==_,v.classList.toggle("is-active",S===_)}),i&&(i.disabled=_===0),s&&(s.disabled=_===t.length-1),x&&t[_].focus({preventScroll:!0}))}r.forEach((_,x)=>{_.addEventListener("click",v=>{v.ctrlKey||v.metaKey||v.shiftKey||v.altKey||(v.preventDefault(),o(x,v.detail===0))})});function a(_){let x=n+_;x<0||x>=t.length||o(x,!0)}for(let[_,x]of[[i,-1],[s,1]])_&&(_.hidden=!1,_.addEventListener("click",()=>a(x)));e&&e.addEventListener("keydown",_=>{["ArrowLeft","ArrowRight"].includes(_.key)&&(_.preventDefault(),a(_.key==="ArrowLeft"?-1:1),r[n]?.focus({preventScroll:!0}))});let l=['<small>Sample report \xB7 choose a phrase</small><blockquote>\u201C<button>Heavy fog</button> <button>delayed</button> the vessel\u2019s arrival by <span style="white-space:nowrap"><button>six hours</button>.\u201D</span></blockquote><output></output>','<small>Azure Kubernetes \xB7 test results</small><div class="choice"><button>Delete a pod</button><button>60 requests/s</button><button>Data drift</button></div><strong></strong><output></output>','<small>Booking example \xB7 one seat</small><strong>Seat 01</strong><button class="run">Send both requests \u2197</button><output>Two requests waiting.</output>','<small>Sample invoice \xB7 check the claim</small><label>Invoice amount <b>\u20B918,000</b></label><label>Generated amount <b>\u20B9<input type="number" aria-label="Generated amount in rupees" min="0" value="18600"></b></label><output></output><button class="run">Use invoice amount \u2197</button>'],c=t.map((_,x)=>{let v=document.createElement("div");v.className="case-copy",v.append(..._.children);let S=document.createElement("div");return S.className="sample",S.innerHTML=l[x],S.querySelector("output").setAttribute("aria-live","polite"),_.append(v,S),S});function u(_,x,v=0){let S=c[_],T=S.querySelectorAll("button");T.forEach((b,y)=>{b.onclick=()=>{T.forEach((w,R)=>w.setAttribute("aria-pressed",String(R===y)));let[M,A]=x[y];M&&(S.querySelector("strong").textContent=M),S.querySelector("output").textContent=A}}),T[v].click()}u(0,[["","Cause  /  Heavy fog"],["","Event  /  Shipment delay"],["","Duration  /  6 hours"]],1),u(1,[["~10 s","Kubernetes replaced the deleted pod. No requests dropped."],["2 \u2192 6","The service scaled from two replicas to six with no errors."],["0.835","ROC-AUC after recovery, up from 0.671 under synthetic drift."]]);let h=c[2],f=h.querySelector("button"),d=!1;f.onclick=()=>{d=!d,h.querySelector("strong").textContent=d?"Full":"Seat 01",h.querySelector("output").textContent=d?"A booked the seat. B found no seats left.":"Two requests waiting.",f.textContent=d?"Reset example \u21BA":"Send both requests \u2197"};let p=c[3],m=p.querySelector("input");function g(){let _=m.valueAsNumber-18e3;p.querySelector("output").textContent=!Number.isFinite(_)||!m.validity.valid?"Enter a whole number of rupees.":_?"Rejected \xB7 \u20B9"+Math.abs(_).toLocaleString("en-IN")+(_>0?" over":" under")+" the invoice amount.":"Amount verified against the invoice."}m.oninput=g,g(),p.querySelector("button").onclick=()=>{m.value=18e3,g()},o(0)}function U2({publication:r,stage:t,sheet:e,controls:n,url:i,select:s,zoom:o}){let a=document.createElement("div");a.className="book",a.hidden=!0;let l=[0,1].map(()=>{let _=document.createElement("button");return _.type="button",_.className="leaf",_.innerHTML='<img alt="">',_.addEventListener("click",()=>{s(Number(_.dataset.page)),o()}),a.append(_),_});e.after(a);let c=document.createElement("button");c.type="button",c.className="book-toggle",n.after(c);let u=matchMedia("(prefers-reduced-motion: no-preference)"),h=!1,f=1;function d(_){let x=l[_].cloneNode(!0);return x.inert=!0,x.setAttribute("aria-hidden","true"),x.classList.add("turning"),x.classList.toggle("right",_===1),x}function p(_,x,v){a.querySelectorAll(".turning").forEach(z=>z.remove());let S=x?1:0,T=x?-1:1,b=v?null:_[1-S],y=v?d(0):_[S];y.classList.toggle("right",S===1);let M=d(1-S);b&&a.append(b),a.append(y,M);let A={duration:v?860:690,easing:"cubic-bezier(.32,.04,.21,1)",fill:"both"},w=(z,O,X)=>z.animate([{transform:"rotateY("+O+"deg)",filter:"brightness(1)"},{transform:"rotateY("+(O+X)/2+"deg)",filter:"brightness(.65)"},{transform:"rotateY("+X+"deg)",filter:"brightness(1)"}],A),R=w(y,0,T*180),P=w(M,-T*180,0);R.startTime!==null&&(P.startTime=R.startTime),P.onfinish=()=>{b?.remove(),y.remove(),M.remove()}}function m(_,x=!1){let v=f;if(f=2*Math.floor((_-1)/2)+1,c.textContent=h?"Close book":"Open book",c.setAttribute("aria-expanded",String(h)),!h)return;let S=u.matches&&(x||v!==f),T=S&&!x?[d(0),d(1)]:null;for(let[b,y]of l.entries()){let M=f+b;y.disabled=M>7,y.dataset.page=M,y.setAttribute("aria-label",M>7?"End of paper":"Enlarge page "+M);let A=y.firstElementChild;A.hidden=M>7,M<=7&&(A.src=i(M))}S&&p(T,f>v||x,x)}function g(_,x){h=_,r.classList.toggle("book-open",h),e.hidden=h,a.hidden=!h,m(x,h),h&&c.focus({preventScroll:!0}),t.closest(".chapter-deck")||requestAnimationFrame(()=>r.scrollIntoView({block:"start",behavior:"instant"}))}return{display:m,setOpen:g,get opened(){return h},get first(){return f},toggle:c}}var $4=[{id:"chunk",label:"01 \xB7 Chunker",stat:"260 words / chunk (~338 tokens)",detail:"Splits raw news documents into fixed-length chunks inside DistilBERT\u2019s 512-token context window."},{id:"triage",label:"02 \xB7 DistilBERT Triage",stat:"8.17 ms/chunk \xB7 94.74% F1 \xB7 100% Recall",detail:"Filters out non-disruption text early, returning a NoEvent payload and cutting mixed-stream T4 runtime by 36.9% (5\xD7 workload drop at 20% event density)."},{id:"lora",label:"03 \xB7 Qwen2.5-1.5B + LoRA",stat:"18.46M trained params (1.2%) \xB7 3.40 GB VRAM",detail:"Adapts the 1.54B model to supply-chain disruption schemas, then merges adapter weights back into the base model for zero runtime overhead."},{id:"fsm",label:"04 \xB7 Outlines FSM Decoding",stat:"100% Draft-07 Schema Validity",detail:"Compiles the oneOf discriminator JSON Schema into a finite-state token mask, eliminating malformed JSON and invalid enum values."},{id:"ground",label:"05 \xB7 Grounding & Self-Correction",stat:"26.92% Pass-2 trigger rate (down 60%)",detail:"Verifies free-text arguments against source chunk tokens, validates ISO-8601 dates, and asks the model to retry only the fields without supporting text."}],Tc=["01 \xB7 Abstract & Intro","02 \xB7 Pipeline Fig. 1","03 \xB7 Layered Arch & Data","04 \xB7 FSM & CPU Profiling","05 \xB7 Table III Results","06 \xB7 Ablations & Classes","07 \xB7 Sensitivity & Refs"],J4={chunk:2,triage:2,lora:3,fsm:4,ground:3},O2={arch:2,table:5,classes:6},K4={1:"arch",2:"arch",3:"arch",4:"arch",5:"table",6:"classes",7:"classes"};function B2(){Q4();let r=document.getElementById("paper-stage");if(!r)return;let t=document.getElementById("publication-page"),e=r.querySelector(".publication-sheet"),n=document.getElementById("publication-prev"),i=document.getElementById("publication-next"),s=document.getElementById("publication-count"),o=r.querySelector(".publication-controls"),a=document.getElementById("paper-chapters"),l=document.getElementById("paper-zoom-btn"),c=document.getElementById("paper-dialog"),u=document.getElementById("paper-dialog-img"),h=document.getElementById("paper-dialog-caption"),f=document.getElementById("paper-dialog-close");if(!t||!e||!a)return;let d=document.getElementById("publication"),p=document.getElementById("inspect-results"),m=document.getElementById("back-cover"),g=document.getElementById("paper-lab");function _(V){nt.opened&&nt.setOpen(!1,v),d.classList.toggle("show-methods",V),p.setAttribute("aria-expanded",String(V)),g.hidden=!V,V||W(1),(V?m:p).focus({preventScroll:!0}),d.closest(".chapter-deck")||d.scrollIntoView({block:"start",behavior:"instant"})}g.hidden=!0,p.addEventListener("click",()=>_(!0)),m.addEventListener("click",()=>_(!1));let x=window.matchMedia("(prefers-reduced-motion: reduce)"),v=1,S=(V,k,I)=>{let L=document.createElement(V);return L.className=k,I&&(L.textContent=I),L},T=V=>"paper-pages/page-"+V+".webp",b=S("div","folio-heading"),y=S("span","folio-label","Research paper"),M=S("span","folio-current");b.append(y,M),r.classList.add("folio-reader"),r.prepend(b),e.after(a);let A=S("div","folio-deck");e.append(A),A.append(t);let w=S("span","source-marker");w.setAttribute("aria-hidden","true"),A.append(w);let R={5:[101,113,119,147,158,136],6:[459,467,475,483,491]},P={5:5,6:0};function z(){if(w.hidden=!R[v],w.hidden)return;let V=R[v][P[v]];w.style.top=(V-1)/792*100+"%",w.style.height=(v===5&&[101,119].includes(V)?12:8)/792*100+"%"}e.setAttribute("role","button"),e.setAttribute("tabindex","0"),e.setAttribute("aria-label","Open full-screen research paper reader"),a.setAttribute("aria-label","Jump to research page");let O=Array.from(a.querySelectorAll("button"));O.forEach((V,k)=>{V.title=Tc[k],V.setAttribute("aria-label","Go to "+Tc[k])});let X=c?.querySelector(".paper-dialog-head"),J=S("div","folio-dialog-tools"),H=S("button","","\u2190"),ot=S("button","","\u2192"),K=S("button","","Magnify +"),D=S("a","folio-dialog-pdf","PDF \u2197");D.href="paper.pdf",D.target="_blank",D.rel="noopener noreferrer",[H,ot,K].forEach(V=>{V.type="button"}),H.setAttribute("aria-label","Previous paper page"),ot.setAttribute("aria-label","Next paper page"),K.setAttribute("aria-pressed","false"),J.append(H,ot,K,D),X&&f&&X.insertBefore(J,f);let st=Array.from(document.querySelectorAll("[data-paper-tab]")),Ct=Array.from(document.querySelectorAll("[data-paper-panel]"));function Ut(V){st.forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.paperTab===V))),Ct.forEach(k=>{k.hidden=k.dataset.paperPanel!==V})}let nt=U2({publication:d,stage:r,sheet:e,controls:o,url:T,select:W,zoom:bt});function It(){nt.setOpen(!nt.opened,v),G()}nt.toggle.addEventListener("click",It);function U(V){W(nt.opened?nt.first+2*V:v+V)}function G(){nt.display(v),t.src=T(v),t.alt="Research paper, page "+v+" of 7: "+Tc[v-1],M.textContent=Tc[v-1].replace(/^\d+ · /,""),s&&(s.textContent="Page "+v+" / 7"),nt.opened&&(M.textContent=nt.first===7?"Page 7":"Pages "+nt.first+"\u2013"+(nt.first+1)),n&&(n.disabled=nt.opened?nt.first===1:v===1),i&&(i.disabled=v===7),u&&(u.parentElement.scrollTo(0,0),u.src=T(v),u.alt=t.alt),h&&(h.textContent="Page "+v+" of 7 \xB7 "+Tc[v-1]),H.disabled=v===1,ot.disabled=v===7,O.forEach((V,k)=>V.setAttribute("aria-pressed",String(nt.opened?[nt.first,nt.first+1].includes(k+1):k+1===v))),e.setAttribute("aria-label","Open book at page "+v),Ut(K4[v]),z()}function W(V){V<1||V>7||V===v||(v=V,G(),[v-1,v+1].filter(k=>k>=1&&k<=7).forEach(k=>{let I=new Image;I.src=T(k)}))}function it(V){K.setAttribute("aria-pressed",String(V)),K.textContent=V?"Fit page":"Magnify +",c?.classList.toggle("is-magnified",V)}function bt(){if(!c?.showModal){window.open(T(v),"_blank","noopener");return}if(c.open)return;it(window.matchMedia("(max-width: 640px)").matches),c.showModal();let V=c.querySelector(".paper-dialog-body");V&&(V.scrollTo(0,0),c.classList.contains("is-magnified")&&(V.scrollLeft=Math.round(V.scrollWidth*.065)))}o&&(o.hidden=!1),n?.addEventListener("click",()=>U(-1)),i?.addEventListener("click",()=>U(1)),O.forEach((V,k)=>V.addEventListener("click",()=>W(k+1))),r.addEventListener("keydown",V=>{(V.key==="ArrowLeft"||V.key==="ArrowRight")&&(V.preventDefault(),U(V.key==="ArrowRight"?1:-1))}),e.addEventListener("click",It),d.addEventListener("keydown",V=>{V.key==="Escape"&&nt.opened&&!c.open&&(It(),e.focus({preventScroll:!0}))}),e.addEventListener("keydown",V=>{(V.key==="Enter"||V.key===" ")&&(V.preventDefault(),It())}),l?.addEventListener("click",bt),H.addEventListener("click",()=>W(v-1)),ot.addEventListener("click",()=>W(v+1)),K.addEventListener("click",()=>{it(K.getAttribute("aria-pressed")!=="true");let V=c?.querySelector(".paper-dialog-body");V&&V.scrollTo(0,0)}),c?.addEventListener("close",()=>{it(!1)}),c?.addEventListener("keydown",V=>{(V.key==="ArrowLeft"||V.key==="ArrowRight")&&(V.preventDefault(),W(v+(V.key==="ArrowRight"?1:-1)))}),f?.addEventListener("click",()=>c?.close()),c?.addEventListener("click",V=>{V.target===c&&c.close()}),st.forEach(V=>V.addEventListener("click",()=>{let k=V.dataset.paperTab;W(O2[k]),Ut(k)}));let gt=Array.from(document.querySelectorAll("[data-pipe-node]")),_t=document.getElementById("pipe-node-stat"),lt=document.getElementById("pipe-node-detail");gt.forEach(V=>V.addEventListener("click",()=>{let k=$4.find(I=>I.id===V.dataset.pipeNode);k&&(gt.forEach(I=>I.setAttribute("aria-pressed",String(I===V))),_t&&(_t.textContent=k.stat),lt&&(lt.textContent=k.detail,x.matches||un.fromTo(lt,{opacity:0,y:5},{opacity:1,y:0,duration:.28})),W(J4[k.id]))})),document.querySelectorAll('[data-paper-panel="table"], [data-paper-panel="classes"]').forEach(V=>{let k=Array.from(V.querySelectorAll("tbody tr"));if(!k.length)return;let I=O2[V.dataset.paperPanel],L=S("div","result-inspector"),B=S("strong","result-title"),$=S("div","result-metrics"),Y=S("div","source-crop"),ht=S("img","");ht.alt="",ht.loading="lazy",ht.src=T(I),Y.append(ht),L.append(B,$,S("p","source-caption","Original table \xB7 page "+I),Y),V.append(L);let St=Array.from(V.querySelectorAll("thead th")).map(tt=>tt.textContent.trim());function Tt(tt){P[I]=tt;let et=R[I][tt];ht.style.top=50-(et+3)*100/48+"%",z(),k.forEach((Q,Mt)=>{Q.classList.toggle("is-inspected",Mt===tt),Q.querySelector("button")?.setAttribute("aria-pressed",String(Mt===tt))});let ut=Array.from(k[tt].children).map(Q=>Q.textContent.trim());B.textContent=ut[0],$.replaceChildren(),ut.slice(1).forEach((Q,Mt)=>{let vt=S("div","result-metric"),Lt=S("span","result-metric-label",St[Mt+1]+" \xB7 "+Q),F=S("span","result-track"),C=S("span","result-fill");C.style.width=Math.min(100,parseFloat(Q)||0)+"%",F.append(C),vt.append(Lt,F),$.append(vt)})}k.forEach((tt,et)=>{let ut=tt.firstElementChild,Q=S("button","result-select",ut.textContent.trim());Q.type="button",ut.replaceChildren(Q),Q.addEventListener("click",()=>{W(I),Tt(et)})});let E=k.findIndex(tt=>tt.classList.contains("row-highlight"));Tt(E<0?0:E)}),G()}function Q4(){let r=document.querySelector("#publication .research-facts"),t=document.querySelectorAll('[data-paper-panel="table"] tbody tr');if(!r||t.length<2)return;let e=document.createElement("figure");e.className="f1-comparison",e.innerHTML=`<svg viewBox="-120 -120 240 240" aria-hidden="true">
    <circle r="114" pathLength="100" stroke-dasharray=".18 .82" stroke-width="5"/>
    <circle r="99"/><circle r="82"/>
    <circle r="99" pathLength="100" class="score-line"/><circle r="82" pathLength="100" class="score-line base"/>
  </svg>
  <figcaption><span>Qwen2.5-1.5B</span>
    <output aria-live="polite"></output><small></small></figcaption>
  <div role="group" aria-label="Compare F1 scores">${["Overall F1","Top F1","Arg F1"].map(o=>'<button type="button">'+o+"</button>").join("")}</div>`,r.append(e);let n=e.querySelectorAll("button");function i(o){let a=[t[t.length-1],t[0]].map(l=>l.cells[o+1].textContent);e.querySelector("output").textContent=a[0],e.querySelector("small").textContent="Zero-shot "+a[1],n.forEach((l,c)=>l.setAttribute("aria-pressed",String(c===o))),e.querySelectorAll(".score-line").forEach((l,c)=>l.style.setProperty("--gap",100-parseFloat(a[c])))}n.forEach((o,a)=>o.onclick=()=>i(a)),i(0);let s=new IntersectionObserver(([o])=>{o.isIntersecting&&(e.classList.add("drawn"),s.disconnect())});s.observe(e)}function k2(){let r=document.getElementById("toolkit-filters"),t=Array.from(document.querySelectorAll("[data-tech-systems]")),e=document.getElementById("toolkit-status");if(!r||!t.length)return;let n=document.querySelector(".tools-toggle"),i=document.getElementById("about"),s=document.getElementById("toolkit");n.addEventListener("click",()=>{let a=s.hidden;s.hidden=!a,n.setAttribute("aria-expanded",String(a)),n.textContent=a?"\u2190 Education & r\xE9sum\xE9s":"Tools by project \u2197",i.classList.toggle("view-tools",a),i.closest(".chapter-deck")||i.scrollIntoView({block:"start"})});let o=Array.from(r.querySelectorAll("button[data-filter]"));o.forEach(a=>{a.addEventListener("click",()=>{let l=a.dataset.filter,c=l!=="all";o.forEach(h=>h.setAttribute("aria-pressed",String(h===a)));let u=0;t.forEach(h=>{let f=(h.dataset.techSystems||"").split(/\s+/),d=!c||f.includes(l);h.hidden=c&&!d,h.classList.toggle("is-matched",c&&d),h.classList.toggle("is-dimmed",c&&!d),d&&u++}),e&&(e.textContent=c?`Showing ${u} of ${t.length} groups used in ${a.textContent.trim()}`:`Showing all ${t.length} skill groups`)})})}function z2(){let r=document.getElementById("copy-email"),t=document.getElementById("copy-status"),e;r.addEventListener("click",async()=>{clearTimeout(e);let n=r.dataset.email;try{await navigator.clipboard.writeText(n),t.textContent="Email address copied",r.textContent="Copied \u2713"}catch{let i=document.createElement("textarea");i.value=n,i.setAttribute("readonly",""),i.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.append(i),i.select();let s=document.execCommand("copy");i.remove(),s?(t.textContent="Email address copied",r.textContent="Copied \u2713"):t.textContent="Use mailto link or copy ajaiimukundh@gmail.com"}e=setTimeout(()=>{r.textContent="Copy email",t.textContent=""},2700)}),document.getElementById("year").textContent=new Date().getFullYear()}function I0(){let r;try{r=R2()}catch(s){console.warn("Using the still harbor view.",s),document.querySelector(".harbor canvas").hidden=!0,document.querySelector(".cargo-toggle").hidden=!0,document.querySelector(".freeze").hidden=!0}let t=Tm(),e=P2(s=>{r&&r.tick(s)},t);D2(e,t),Am(),L2(),N2(),F2(e),B2(),k2(),z2();let n,i=new ResizeObserver(()=>{clearTimeout(n),n=setTimeout(()=>ae.refresh(),140)});[document.querySelector(".hero"),...t.sections].forEach(s=>i.observe(s))}location.protocol==="file:"&&!window.portfolioAssets?window.addEventListener("load",I0,{once:!0}):document.readyState==="loading"?document.addEventListener("DOMContentLoaded",I0,{once:!0}):I0();})();
/*! Bundled license information:

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
