{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=(a,b)=>a+Math.random()*(b-a),wait=ms=>new Promise(r=>setTimeout(r,ms)),B=document.body;
const ids=['swagat','parivar','tithi','baraat','tilak','mehndi','haldi','vivah','sthal','ant'],secs=ids.map($);
/* guest name from the link: …#Sharma-ji */
{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}if(h&&!ids.includes(h)){const n=h.replace(/[-_]+/g,' ').trim().slice(0,40);$('guest').querySelector('b').textContent=n;$('guest').hidden=false;}}

/* petals, colour and fireworks */
const c=$('fx'),x=c.getContext('2d');let W,H,D,P=[],last=0;
const size=()=>{D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D};size();addEventListener('resize',size);
const add=p=>{if(P.length<700)P.push({l:1,d:.012,r:4,a:rnd(0,6),w:rnd(-.08,.08),g:.05,...p})},PET=['#e2264d','#ff8fa3','#ffb01f','#ffd23b'],GOLD=['#ffe28a','#fff','#f6c453'];
const petal=(X,Y,b)=>add({x:X,y:Y,vx:rnd(-.7,.7),vy:rnd(.7,1.8),k:'p',r:rnd(5,10),c:PET[Math.floor(rnd(0,4))],d:b?.0035:.0022});
const burst=(X,Y,n,s,cols,k)=>{if(calm)n=Math.ceil(n/5);for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(.3,1)*s;add({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(k?1.5:0),r:k?rnd(5,9):rnd(1.5,4),c:cols[i%cols.length],k})}};
const firework=()=>{const X=rnd(.1,.9)*W,Y=rnd(.08,.45)*H;if(Math.random()<.4){for(let i=0;i<48;i++){const a=i/48*6.283,q=.36;add({x:X,y:Y,vx:16*Math.sin(a)**3*q,vy:-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*q,r:3,c:i%4?'#ff5f7e':'#ffd9e0',d:.011,g:.03})}return}const k=['#ffd23b','#ff7a90','#fff','#ff9d1c'][Math.floor(rnd(0,4))];for(let i=0;i<54;i++){const a=i/54*6.283,v=(i%3?6.5:3.6)*rnd(.92,1.05);add({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:2.6,c:i%3?k:'#fff',d:.014,tr:1})}};
const tick=t=>{const dt=Math.min(50,t-last)/16.7;last=t;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);if(!calm&&!B.classList.contains('shut')&&Math.random()<.035*dt)petal(rnd(0,W),-10);
 for(const p of P){p.x+=p.vx*dt+(p.k==='p'?Math.sin(t/700+p.a)*.6:0);p.y+=p.vy*dt;if(p.k!=='p'){p.vx*=.975;p.vy=p.vy*.975+p.g*dt}p.l-=p.d*dt;p.a+=p.w*dt;if(p.l<=0||p.y>H+20)continue;x.globalAlpha=Math.min(1,p.l*2.5);x.fillStyle=x.strokeStyle=p.c;x.beginPath();if(p.k){x.save();x.translate(p.x,p.y);x.rotate(p.a);x.scale(1,.55+.35*Math.sin(p.a*2));x.moveTo(-p.r,0);x.quadraticCurveTo(0,-p.r,p.r,0);x.quadraticCurveTo(0,p.r,-p.r,0);x.fill();x.restore()}else if(p.tr){x.lineWidth=p.r;x.lineCap='round';x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*4,p.y-p.vy*4);x.stroke()}else{x.arc(p.x,p.y,p.r,0,7);x.fill()}}
 x.globalAlpha=1;P=P.filter(p=>p.l>0&&p.y<H+20);requestAnimationFrame(tick)};requestAnimationFrame(tick);
addEventListener('pointerdown',e=>burst(e.clientX,e.clientY,10,3,GOLD));

/* sound: song.mp3 plus live chimes and dhol */
let ac,out,on=true;const song=$('song');const voice=$('voice');song.volume=1;
const tone=(f,d,v,l)=>{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+l);o.connect(g).connect(out);o.start(t);o.stop(t+l+.05)};
const music=()=>{if(on&&!document.hidden&&!B.classList.contains('quiet'))song.play().catch(()=>{});else song.pause()};
const audio=()=>{B.classList.remove('quiet');try{if(!ac){ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.connect(ac.destination)}ac.resume();level()}catch{}music()};
/* the bee's voice: voice/<language>/<line>.mp3. The music and dhol drop while she talks. */
let said=0,talking=false;const level=()=>{voice.muted=!on;song.volume=talking?.6:1;if(out)out.gain.setTargetAtTime(on?(talking?.4:1):0,ac.currentTime,.08)};
const hush=()=>{said++;talking=false;voice.pause();$('bee').classList.remove('talk');level()};
/* resolves when the line is finished; falls back to reading time if the voice can't play */
const speak=async(src,text,at=-1,act)=>{hush();const id=said,ms=Math.max(3000,Math.min(6500,1500+text.length*50));let bad=false,t0=performance.now(),still=0,lastT=-1,hit=at<0;voice.src='voice/'+src+'.mp3?v=5';talking=true;level();$('bee').classList.add('talk');voice.play().catch(()=>{bad=true});
 for(;;){await wait(80);if(id!==said)return false;if(document.hidden){t0+=80;if(!bad)voice.pause();continue}
  if(!bad&&voice.paused&&!voice.ended)voice.play().catch(()=>{bad=true});
  if(voice.error)bad=true;if(voice.currentTime===lastT)still+=80;else still=0;lastT=voice.currentTime;if(still>6000)bad=true;
  if(bad)$('bee').classList.remove('talk');
  const p=bad?(performance.now()-t0)/ms:voice.ended?1:voice.currentTime/(voice.duration||1e9);
  if(!hit&&p>=at){hit=true;act()}
  if(p>=1){hush();return true}}};
const chime=()=>[0,4,7,12].forEach((s,i)=>tone(523.3*2**(s/12),i*.12,.05,1.6));
const thump=(d,hi)=>{if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.frequency.setValueAtTime(hi?420:170,t);o.frequency.exponentialRampToValueAtTime(hi?210:52,t+.12);g.gain.setValueAtTime(hi?.1:.38,t);g.gain.exponentialRampToValueAtTime(.001,t+(hi?.12:.32));o.connect(g).connect(out);o.start(t);o.stop(t+.4)};
const BEAT=[0,.15,.3,.45,.6,.75,.9,1.05,1.2,1.5,1.8],beat=f=>BEAT.forEach((d,i)=>{thump(d,i%3===1);if(f)setTimeout(f,d*1000)});
$('snd').onclick=()=>{on=!on;$('snd').setAttribute('aria-pressed',on);audio()};document.addEventListener('visibilitychange',music);

/* languages */
let guest=$('guest').hidden?'':$('guest').querySelector('b').textContent,unitDraw=()=>{};
const applyLang=n=>{LG=n;const code=['hi','en','bn'][n];document.documentElement.lang=code;document.title=say('title');for(const[q,en,bn]of TEXT){const e=document.querySelector(q);if(!e){console.warn('no text target',q);continue}e._hi??=e.innerHTML;e.innerHTML=[e._hi,en,bn][n]}
 $('man').textContent=guest?`${say('man')} ${guest},`:n===1?'Dear guest,':say('man')+',';$('pl').textContent=say(document.querySelector('#vivah .lit')?'pl2':'pl');if($('tithi').classList.contains('open'))$('din').textContent=say('din');[$('s1').textContent,$('s2').textContent]=say('seal');unitDraw()};

/* the bee: flies to whatever it is talking about and points its stick at it */
const bee=$('bee'),arm=$('arm'),flip=$('flip'),cap=$('cap');let bx=-90,by=innerHeight*.3,aim=null,ang=-.6,tapT=-1e9;
const boxOf=e=>{if(/^(H1|H2|P|STRONG)$/.test(e.tagName)){const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()}return e.getBoundingClientRect()};
const fly=t=>{const K=(W<760?88:104)/120,low=cap.hidden?H-50:cap.getBoundingClientRect().top-46*K;let X=W-54*K,Y=low-8,T=null;
 if(aim){const r=boxOf(aim.e);const tx=r.left+r.width*aim.fx,ty=r.top+r.height*aim.fy;if(ty>8&&ty<low+30&&r.width){T=[tx,ty];const L=aim.e===$('perch');if(L){X=W/2;Y=r.top+r.height*.5}else{X=Math.min(tx+74*K,W-48*K);const dx=X-21*K-tx;Y=ty+Math.sqrt(Math.max(0,(74*K)**2-dx*dx))-18*K;if(Y>low){Y=low;if(Math.abs(X-tx)<60*K&&Math.abs(Y-ty)<50*K)Y=Math.max(60*K,ty-90*K)}}}}
 const q=calm?1:.075;bx+=(X-bx)*q;by+=(Y-by)*q;const wob=calm?0:1,px=bx+Math.sin(t/520)*7*wob,py=by+Math.sin(t/310)*6*wob,tilt=Math.max(-20,Math.min(20,(X-bx)*.12));
 const left=T?T[0]<px:true,sx=px+(left?-21:21)*K,sy=py+18*K;let a=T?Math.atan2(T[1]-sy,Math.abs(T[0]-sx)):-.7+Math.sin(t/400)*.25;a=Math.max(-1.500,Math.min(1.200,a));const poke=Math.max(0,1-(t-tapT)/450);ang+=(a-ang)*.14;
 flip.setAttribute('transform',left?'translate(120 0) scale(-1 1)':'');arm.setAttribute('transform',`translate(81 78) rotate(${(ang*57.3+Math.sin(poke*9)*26*poke).toFixed(1)})`);bee.style.transform=`translate(${px}px,${py}px) rotate(${tilt}deg)`;
 if(!calm&&Math.random()<.12)add({x:px+rnd(-20,20),y:py+30*K,vx:0,vy:.4,r:rnd(1,2.4),c:'#ffe28a',d:.025,g:.01});
 bee._tip=[sx+(left?-1:1)*Math.cos(ang)*72*K,sy+Math.sin(ang)*72*K];requestAnimationFrame(fly)};requestAnimationFrame(fly);
const point=(q,fx=.94,fy=1)=>{const e=typeof q==='string'?document.querySelector(q):q;aim=e?{e,fx,fy}:null},poke=()=>{tapT=performance.now();burst(...bee._tip,18,4,GOLD)};
const tell=s=>{$('q').textContent=s;cap.hidden=false;cap.classList.remove('pop');void cap.offsetWidth;cap.classList.add('pop')};

/* moving through the invitation. trip = scrolling/auto-play token, talk = narration token */
let cur='',trip=0,talk=0,auto=false;
const setAuto=v=>{auto=v;$('play').setAttribute('aria-pressed',v)};
const glide=(y,ms,id)=>new Promise(done=>{const a=scrollY,t0=performance.now();y=Math.max(0,Math.min(y,document.documentElement.scrollHeight-innerHeight));const f=t=>{if(id!==trip)return done();const p=calm?1:Math.min(1,Math.max(0,(t-t0)/ms)),e=p<.5?4*p*p*p:1-((-2*p+2)**3)/2;scrollTo(0,a+(y-a)*e);p<1?requestAnimationFrame(f):done()};requestAnimationFrame(f)});
const topOf=s=>s.getBoundingClientRect().top+scrollY;
const narrate=async(k,lead)=>{const id=++talk,tr=trip,ok=()=>id===talk&&(!lead||tr===trip);let n=0;for(const[q,line,act,fx,fy,hold]of TALK[k]){const e=document.querySelector(q);
  if(lead){const r=e.getBoundingClientRect(),room=H-170;if(r.top<20||r.bottom>room&&r.height<room){await glide(scrollY+r.top-Math.max(30,(room-r.height)*.6),1300,tr);if(!ok())return}}
  point(e,fx,fy);tell(line[LG]);const key=k+n++;let hitAt=0;await wait(lead?350:150);if(!ok())return;
  await speak(['hi','en','bn'][LG]+'/'+key,line[LG],lead&&act?TAP[key]:-1,()=>{if(!ok())return;hitAt=performance.now();poke();document.querySelector(act).click()});if(!ok())return;
  if(hitAt)await wait(Math.max(500,(hold||2600)-(performance.now()-hitAt)));else await wait(450);if(!ok())return}
 return true};
const play=async from=>{const id=++trip;setAuto(true);audio();for(let i=from;i<ids.length;i++){const s=$(ids[i]);talk++;hush();aim=null;await glide(topOf(s),i?1500:300,id);if(id!==trip)return;cur=ids[i];s.classList.remove('pre');if(!await narrate(cur,true))return}if(id===trip)setAuto(false)};
const stop=()=>{trip++;if(auto){setAuto(false)}};
const at=()=>Math.max(0,ids.indexOf(cur));
$('play').onclick=()=>{if(auto){stop();talk++;hush()}else play(at()===ids.length-1?0:at())};
$('nxt').onclick=()=>{chime();play((at()+1)%ids.length)};$('tour').onclick=()=>play(1);
$('direct').onclick=async()=>{stop();const id=++trip;await glide(topOf($('sthal')),1300,id)};
/* any touch on the page itself hands control to the guest */
for(const e of['wheel','touchstart','pointerdown','keydown'])addEventListener(e,v=>{if(!v.target.closest?.('#cap,#lg,#lm,#snd'))stop()},{passive:true,capture:true});
if(!calm)secs.slice(1).forEach(s=>s.classList.add('pre'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.remove('pre')}),{threshold:.12});secs.forEach(s=>io.observe(s));
const ly=[...document.querySelectorAll('[data-p]')];
const spot=()=>{if(B.classList.contains('shut'))return;if(!calm&&scrollY<innerHeight)ly.forEach(l=>l.style.translate=`0 ${scrollY*l.dataset.p*3}px`);if(auto)return;const s=secs.findLast(s=>s.getBoundingClientRect().top<innerHeight*.5)||secs[0];if(s.id!==cur){cur=s.id;hush();narrate(cur,false)}};addEventListener('scroll',spot,{passive:true});

/* the bee asks for a language first */
let hop=0;const ask=()=>{$('ask').hidden=false;$('open').hidden=true;cap.hidden=true;const bs=$('ask').querySelectorAll('button');clearInterval(hop);point('#perch',.5,.9);let i=0;hop=setInterval(()=>{const e=bs[i++%3];if(!$('ask').hidden)point(e,.9,.3)},1700);speak('ask','').then(()=>{})};
/* browsers stay silent until the first touch, so she asks aloud then */
$('gate').addEventListener('pointerdown',e=>{if(!$('ask').hidden&&!e.target.closest('button')&&voice.paused){audio();speak('ask','')}});
$('ask').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{clearInterval(hop);audio();chime();applyLang(i);$('ask').hidden=true;$('open').hidden=false;tell(say('tapseal'));speak(['hi','en','bn'][i]+'/seal',say('tapseal'));$('play').hidden=$('nxt').hidden=true;$('play').style.display=$('nxt').style.display='none';point('#seal',.84,.8);$('seal').focus({preventScroll:true})});
$('lg').onclick=()=>{const v=$('lm').hidden;$('lm').hidden=!v;$('lg').setAttribute('aria-expanded',v)};
$('lm').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{applyLang(i);$('lm').hidden=true;$('lg').setAttribute('aria-expanded',false);if(auto)play(at());else narrate(ids[at()],false)});

/* opening */
$('seal').onclick=async()=>{const g=$('gate');if(g.classList.contains('go'))return;audio();chime();const r=$('seal').getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2;hush();aim=null;cap.hidden=true;burst(X,Y,70,8,GOLD);burst(X,Y,40,7,PET,'f');g.classList.add('go');scrollTo(0,0);await wait(calm?0:1100);$('swagat').classList.add('in');for(let i=0;i<(calm?0:60);i++)petal(rnd(0,W),rnd(-H*.6,0),1);await wait(calm?0:1500);g.style.display='none';B.classList.remove('shut');$('main').inert=false;$('play').style.display=$('nxt').style.display='';$('play').hidden=$('nxt').hidden=false;await wait(calm?0:900);cur='';play(0)};
$('again').onclick=()=>{document.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));document.querySelectorAll('.splat').forEach(e=>e.remove());foil();$('swagat').classList.remove('in');B.classList.add('shut');$('main').inert=true;talk++;trip++;setAuto(false);applyLang(LG);const g=$('gate');g.classList.remove('go');arches();g.style.display='';ask()};

/* scratch coins */
const discs=[...$('coins').children];let left=3;
const finish=()=>{$('tithi').classList.add('open');$('din').textContent=say('din');$('show').hidden=true;$('show').style.display='none';chime();const r=$('coins').getBoundingClientRect();burst(W/2,r.top,90,9,['#23a884','#1fb5c4','#ffd23b','#2467d1'],'f');for(let i=0;i<3;i++)setTimeout(firework,500+i*450)};
const clear=d=>{if(d.classList.contains('done'))return;d.classList.add('done');tone(784,0,.05,1.4);if(!--left)finish()};
const foil=()=>{left=3;$('tithi').classList.remove('open');$('din').textContent='\u00a0';$('show').hidden=false;$('show').style.display='';discs.forEach(d=>{d.classList.remove('done');d.querySelector('canvas')?.remove();const v=document.createElement('canvas');v.width=v.height=240;const g=v.getContext('2d'),l=g.createLinearGradient(0,0,240,240);['#ffe9a8','#f0b53c','#ffe39a','#d9952a','#ffdf8a'].forEach((k,i)=>l.addColorStop(i/4,k));g.fillStyle=l;g.fillRect(0,0,240,240);g.translate(120,120);g.strokeStyle='#a8651a';g.lineWidth=3;for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,-28);g.quadraticCurveTo(22,-58,0,-88);g.quadraticCurveTo(-22,-58,0,-28);g.stroke()}g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.lineWidth=58;g.lineCap='round';d.append(v);
 let lx,ly2,run=0;const at=e=>{const r=v.getBoundingClientRect();return[(e.clientX-r.left)/r.width*240,(e.clientY-r.top)/r.height*240]};
 v.onpointerdown=e=>{v.setPointerCapture(e.pointerId);[lx,ly2]=at(e);g.beginPath();g.arc(lx,ly2,29,0,7);g.fill()};
 v.onpointermove=e=>{if(!e.buttons||lx===undefined)return;const[X,Y]=at(e);g.beginPath();g.moveTo(lx,ly2);g.lineTo(X,Y);g.stroke();run+=Math.hypot(X-lx,Y-ly2);lx=X;ly2=Y;burst(e.clientX,e.clientY,2,2,GOLD);if(run>620)clear(d)}})};foil();
$('show').onclick=()=>discs.forEach((d,i)=>setTimeout(()=>clear(d),i*350));

/* wish lanterns */
$('dua').innerHTML=['सदा सुखी रहें','जोड़ी सलामत रहे','ढेर सारा प्यार','शुभकामनाएँ'].map(t=>`<button>${t}</button>`).join('');
$('dua').querySelectorAll('button').forEach(b=>b.onclick=()=>{const r=b.getBoundingClientRect(),e=document.createElement('div');e.className='wish';e.innerHTML='<svg viewBox="-75 -90 150 190" aria-hidden="true"><circle r="88" fill="#ffb02e33"/><path d="M-46-62Q0-92 46-62L60 56Q0 78-60 56z" fill="#ff9a4a"/><path d="M-34-58Q0-76 34-58L44 54Q0 68-44 54z" fill="#ffe28a"/><path d="M-60 56Q0 78 60 56" stroke="#a3123f" stroke-width="5" fill="none"/></svg>';const p=document.createElement('p');p.textContent=b.textContent;e.append(p);B.append(e);const X=Math.max(85,Math.min(W-85,r.left+r.width/2)),Y=r.top-90,s=rnd(-60,60);chime();
 e.animate(calm?[{transform:`translate(${X}px,${H*.3}px)`},{transform:`translate(${X}px,${H*.3}px)`}]:[{transform:`translate(${X}px,${Y+60}px) scale(.2)`,opacity:0},{transform:`translate(${X}px,${Y}px) scale(1)`,opacity:1,offset:.12},{transform:`translate(${Math.max(80,Math.min(W-80,X+s))}px,${Y*.45}px) rotate(${s/12}deg)`,offset:.6},{transform:`translate(${X}px,-220px) scale(.7)`}],{duration:calm?3000:9000,easing:'linear'}).onfinish=()=>e.remove()});

/* touch moments */
$('dhol').onclick=()=>{audio();const w=$('walk');beat(()=>{w.classList.remove('b');void w.offsetWidth;w.classList.add('b')});const r=w.getBoundingClientRect();for(let i=0;i<5;i++)burst(rnd(.1,.9)*W,Math.min(H*.8,r.top+80),14,7,PET,'f')};
document.querySelectorAll('.art').forEach(b=>b.onclick=()=>{const k=b.dataset.k,r=b.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height*.4;b.classList.remove('lit');void b.offsetWidth;b.classList.add('lit');chime();
 if(k==='tilak')burst(X,Y,50,6,['#ffe28a','#fff','#ff9d1c']);
 else if(k==='mehndi'){beat();burst(X,Y,30,7,['#9bd17a','#ffd23b','#ff9d1c'],'f')}
 else if(k==='haldi'){const h=b.parentNode;for(let i=0;i<7;i++){const s=document.createElement('i'),q=rnd(40,140);s.className='splat';s.style.cssText=`position:absolute;pointer-events:none;left:${rnd(2,92)}%;top:${rnd(12,88)}%;width:${q}px;height:${q*rnd(.8,1.1)}px;background:#ffe26a;border-radius:${[1,2,3,4].map(()=>rnd(38,62)+'%').join(' ')}`;h.prepend(s);if(!calm)s.animate([{transform:'scale(0)'},{transform:'scale(1.15)'},{transform:'none'}],{duration:450,delay:i*70,fill:'backwards'})}[...h.querySelectorAll('.splat')].slice(28).forEach(e=>e.remove());burst(X,Y,80,10,['#ffe04d','#ff9d00','#fff3a0','#e88a00'])}
 else{burst(X,Y,40,8,PET,'f');for(let i=0;i<7;i++)tone(523.3*2**([0,2,4,7,9,12,14][i]/12),1.2+i*.42,.06,1.8);setTimeout(()=>{$('pl').textContent=say('pl2')},4200);for(let i=0;i<8;i++)setTimeout(firework,4200+i*380)}});
$('rain').onclick=()=>{chime();for(let i=0;i<(calm?20:150);i++)petal(rnd(0,W),rnd(-H,0),1);if(!calm)for(let i=0;i<8;i++)setTimeout(firework,i*450)};

/* countdown to 19 Jan 2027, 7 pm IST */
const T=Date.parse('2027-01-19T19:00:00+05:30'),cd=$('cd');cd.innerHTML='<div><b></b><span></span></div>'.repeat(4);
const count=()=>{const s=Math.floor((T-Date.now())/1000);if(s<=0){cd.style.display='none';$('cdh').textContent=say(s>-43200?'cd1':'cd2');return}$('cdh').textContent=say('cd');say('u').forEach((u,i)=>cd.children[i].lastChild.textContent=u);[s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>cd.children[i].firstChild.textContent=num(Math.floor(v)))};unitDraw=count;count();setInterval(count,1000);applyLang(0);ask();
}
