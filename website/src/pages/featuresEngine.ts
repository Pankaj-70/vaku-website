// @ts-nocheck
// DOM logic for the Features page. Edit zoom boxes in Z below.
export const markup = "\n<h1>Everything Vaku can do</h1><div class=\"w\"><div class=\"g\" id=\"g\"></div></div><div class=\"cap\"><h2 id=\"nm\" aria-live=\"polite\"></h2><p>Tap the middle phone for details, or a side phone to bring it forward.</p></div>\n<div id=\"o\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Feature details\"><button class=\"c\" id=\"x\">Close</button><div id=\"h\"></div><div id=\"t\"></div><button class=\"c\" id=\"pv\">Previous</button><button class=\"c\" id=\"nx\">Next</button></div>\n";

export function mountFeatures(root) {
root.innerHTML = markup;
const [g,o,h,t,x,pv,nx]=['g','o','h','t','x','pv','nx'].map(i=>root.querySelector('#'+i));
const F=[["Search in your own words", "Describe a photo, like “a boy flying across green fields”, and Vaku finds it.", "/features/search.mp4"], ["Light and dark", "Switch the whole app with one toggle.", "/features/theme.mp4"], ["Your whole library", "See every photo in a dense, multi-column grid.", "/features/library.jpg"], ["Calendar view", "Jump back to any day you took a photo.", "/features/calendar.jpg"], ["Collections", "Pinned, your own collections, albums and places.", "/features/collections.jpg"], ["Smart lists", "Captured by me, imports, recently viewed, hidden and deleted.", "/features/smart-lists.jpg"], ["Labels", "Filter by sky, sunset, mountain, dog and more.", "/features/labels.jpg"], ["Photo map", "See where your photos were taken.", "/features/map.jpg"], ["You choose the albums", "Pick which albums Vaku can search.", "/features/albums.jpg"], ["Search progress", "Know how much of your library is searchable.", "/features/progress.jpg"]];
/* [x0, y0, x1, y1 of the section on screen, text, video second]: each box holds one whole section */
const Z=[[[0,.04,1,.82,'Your library opens first.',0],[0,.045,1,.185,'Type what you remember, in plain words.',4.5],[0,.045,1,.42,'The matching photo appears.',20]],
[[0,.70,1,.83,'Flip the toggle in your profile.',0],[0,.07,1,.83,'The whole screen changes with it.',4]],
[[0,.045,1,.18,'Search and date sit at the top.'],[0,.185,1,.395,'Your photos in a dense grid.']],
[[0,.05,1,.30,'This month, with a photo on each day you took one.'],[0,.315,1,.67,'Scroll down to earlier months.'],[0,.70,1,.90,'A number shows days with several photos.']],
[[0,.14,1,.33,'Pinned: favourites and screenshots.'],[0,.355,1,.575,'My collections: group photos your way.'],[0,.595,1,.81,'Albums: the folders on your phone.'],[0,.825,1,1,'Places: photos grouped by location.']],
[[0,.265,1,.65,'Smart lists, built for you by Vaku.'],[0,.67,1,.87,'Map, Hidden and Recently Deleted.']],
[[0,.16,1,.33,'Sort your labels or find one.'],[0,.33,1,.83,'Every label has its own artwork.'],[0,.90,1,1,'Show the matching photos.']],
[[0,.26,1,.80,'Your photos placed on a map.'],[0,.50,.62,.68,'Each pin shows where a photo was taken.']],
[[0,.05,1,.17,'Select several albums at once.'],[0,.17,1,.49,'Turn on only the albums you want searchable.']],
[[0,.135,1,.265,'Describe a photo, or tap a suggestion.'],[0,.285,1,.75,'Each square is 1% of your photos.'],[0,.75,1,.885,'See how much is searchable.']]];
// Display order: swap 2nd and 3rd, then 3rd and 9th.
for(const A of[F,Z]){[A[1],A[2]]=[A[2],A[1]];[A[2],A[8]]=[A[8],A[2]]}
const vid=f=>f[2].endsWith('.mp4');
const ph=(f,a='')=>`<div class="p" ${a}><div class="scr">${vid(f)?`<video src="${f[2]}" preload="auto" muted loop autoplay playsinline></video>`:`<img src="${f[2]}" alt="${f[0]} screen">`}</div></div>`;
g.innerHTML=F.map((f,i)=>ph(f,`data-i="${i}" tabindex="0" role="button" aria-label="${f[0]}"`)).join('');
[...g.children].forEach((e,i)=>{const n=F[i][2].split('/').pop().split('.')[0];for(const k of[1,2]){const b=new Image();b.src=`/features/blur/${n}-${k}.jpg`;b.alt='';b.className='b b'+k;e.firstChild.append(b)}});
// Arc: the focused phone sits in the middle; the rest shrink, fade and blur with distance.
const w=root.querySelector('.w'),nm=root.querySelector('#nm'),N=F.length;let mid=0;
const SC=[1,.82,.68,.575,.48,.4],X=[0,.84,1.5,2.04,2.47,2.8];
function arc(){const W=w.clientWidth,H=w.clientHeight,bw=Math.min(H*.9*9/19.4,W<700?W*.56:W/5.6),bh=bw*19.4/9;
[...g.children].forEach((e,i)=>{const d=((i-mid+N+4)%N)-4,m=Math.abs(d),off=m>4;
e.style.width=bw+'px';e.style.setProperty('--pw',bw+'px');
e.style.transform=`translate(-50%,-50%) translate(${Math.sign(d)*X[m]*bw}px,${m*m*bh*.01}px) scale(${SC[m]})`;
e.style.setProperty('--b1',[0,.75,1,1,1,1][m]);e.style.setProperty('--b2',[0,0,.35,.75,1,1][m]);
e.style.opacity=off?0:1;e.style.pointerEvents=off?'none':'auto';e.style.zIndex=10-m;e.tabIndex=m?-1:0;
e.setAttribute('aria-hidden',off);const v=e.querySelector('video');if(v){if(m){v.pause();v.currentTime=0}else v.play().catch(()=>{})}});
nm.textContent=F[mid][0]}
function turn(n){mid=(n+N)%N;arc()}
const ro=new ResizeObserver(arc);ro.observe(w);
let sx=null,swiped=false;
w.onpointerdown=e=>{sx=e.clientX;swiped=false};
w.onpointerup=e=>{if(sx!=null&&Math.abs(e.clientX-sx)>40){swiped=true;turn(mid+(e.clientX<sx?1:-1))}sx=null};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,ease='cubic-bezier(.65,0,.25,1)';
let leaving=false,drawn='',cur=-1,raf,step,busy=false,T0,last,pin=-1,C,K;
const lens=document.createElement('canvas');lens.id='lz';
function mark(n){if(n==step)return;step=n;t.querySelectorAll('li button').forEach((b,j)=>b.setAttribute('aria-current',j==n))}
function stop(){cancelAnimationFrame(raf);lens.style.opacity=0;if(h.firstChild)h.firstChild.style.opacity=1}
function auto(){stop();drawn='';T0=last=performance.now();pin=-1;K=0;C=Z[cur][0].slice(0,4);raf=requestAnimationFrame(tick)}
function tick(now){raf=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;
const P=Z[cur],src=h.querySelector('img,video'),v=src.tagName=='VIDEO',W=v?src.videoWidth:src.naturalWidth,H=v?src.videoHeight:src.naturalHeight;if(!W)return;
let n=0,up=true;const el=(now-T0)/1000;
if(pin>=0)n=pin;else if(v){P.forEach((p,j)=>{if(src.currentTime>=p[5])n=j});up=el>.6}
else{const u=el%(P.length*4+2.5);up=u>.9&&u<P.length*4+.9;n=Math.max(0,Math.min(P.length-1,Math.floor((u-.9)/4)))}
const a=still?1:1-Math.exp(-dt*3);K+=((up?1:0)-K)*a;C=C.map((c,j)=>c+(P[n][j]-c)*a);mark(n);
const s=h.querySelector('.scr').getBoundingClientRect(),b=h.getBoundingClientRect(),cw=C[2]-C[0],ch=C[3]-C[1];
const f=Math.min(b.width/(cw*W),b.height/(ch*H)),mix=(x,y)=>x+(y-x)*K;
const w=mix(cw*s.width,cw*W*f),ht=mix(ch*s.height,ch*H*f),l=mix(s.x+C[0]*s.width,b.x+(b.width-cw*W*f)/2),tp=mix(s.y+C[1]*s.height,b.y+(b.height-ch*H*f)/2),d=Math.min(devicePixelRatio||1,2);
const key=[n,l,tp,w,ht,K*100].map(Math.round).join();if(!v&&key==drawn)return;drawn=key;
const pw=Math.ceil(w*d/64)*64,ph2=Math.ceil(ht*d/64)*64;if(lens.width!=pw||lens.height!=ph2){lens.width=pw;lens.height=ph2}
Object.assign(lens.style,{transform:`translate(${l}px,${tp}px)`,width:w+'px',height:ht+'px',opacity:Math.min(1,K*8)});
lens.getContext('2d').drawImage(src,C[0]*W,C[1]*H,cw*W,ch*H,0,0,lens.width,lens.height);h.firstChild.style.opacity=1-.75*K}
function fill(i){cur=i;const f=F[i];h.innerHTML=ph(f);t.innerHTML=`<h2>${f[0]}</h2><p>${f[1]}</p><ul>${Z[i].map(p=>`<li><button>${p[4]}</button></li>`).join('')}</ul>`;
t.querySelectorAll('li button').forEach((b,j)=>b.onclick=()=>{const m=h.querySelector('video');if(m){m.currentTime=Z[i][j][5];T0=performance.now()-1000}else pin=j})}
function from(){const s=g.children[cur].getBoundingClientRect(),e=h.firstChild.getBoundingClientRect();
return `translate(${s.x+s.width/2-e.x-e.width/2}px,${s.y+s.height/2-e.y-e.height/2}px) scale(${s.width/e.width})`}
function open_(i){if(busy||cur>=0)return;history.pushState({...history.state,fxZoom:true},'');leaving=false;fill(i);o.classList.add('on');o.append(lens);document.body.style.overflow='hidden';g.children[i].style.visibility='hidden';
if(!still)h.firstChild.animate([{transform:from()},{transform:'none'}],{duration:900,easing:ease});
step=-1;setTimeout(()=>{if(cur==i&&!busy)auto()},still?0:1000);x.focus()}
async function close_(){if(busy||cur<0)return;busy=true;stop();
const a=still?null:h.firstChild.animate([{transform:'none'},{transform:from()}],{duration:800,easing:ease,fill:'forwards'});o.style.transitionDelay='.35s';o.classList.remove('on');
if(a)await a.finished;const el=g.children[cur];el.style.visibility='';document.body.style.overflow='';o.style.transitionDelay='';el.focus({preventScroll:true});h.innerHTML='';cur=-1;busy=false}
// The zoom view has its own history entry, so Back closes it instead of leaving the page.
function back(){if(history.state?.fxZoom&&!leaving){leaving=true;history.back()}}
function shut(){if(cur<0)return;busy?setTimeout(shut,100):close_()}
const onPop=()=>{leaving=false;if(!history.state?.fxZoom)shut()};addEventListener('popstate',onPop);
async function go(d){if(busy)return;busy=true;stop();const n=(cur+d+F.length)%F.length,out={opacity:0,transform:`translateY(${-40*d}px)`};
if(!still)await h.animate([{opacity:1},out],{duration:300,easing:ease}).finished;g.children[cur].style.visibility='';fill(n);turn(n);g.children[n].style.visibility='hidden';
if(!still)h.animate([{opacity:0,transform:`translateY(${40*d}px)`},{opacity:1,transform:'none'}],{duration:500,easing:ease});busy=false;step=-1;setTimeout(()=>{if(cur==n&&!busy)auto()},600)}
[...g.children].forEach((e,i)=>{e.onclick=()=>{if(swiped){swiped=false;return}i==mid?open_(i):turn(i)};e.onkeydown=k=>{if(k.key=='Enter'||k.key==' '){k.preventDefault();i==mid?open_(i):turn(i)}}});
x.onclick=back;pv.onclick=()=>go(-1);nx.onclick=()=>go(1);
const onKey=k=>{if(cur<0){const d={ArrowRight:1,ArrowLeft:-1}[k.key];if(d){const f=g.contains(document.activeElement);turn(mid+d);if(f)g.children[mid].focus({preventScroll:true})}return}if(k.key=='Escape')back();if(k.key=='ArrowRight')go(1);if(k.key=='ArrowLeft')go(-1)};addEventListener('keydown',onKey);
return () => { ro.disconnect(); removeEventListener('keydown',onKey); removeEventListener('popstate',onPop); stop(); lens.remove(); cur=-1; document.body.style.overflow=''; root.innerHTML=''; };
}
