const NAME = "Adek";            // ganti dengan nama adikmu
const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));
/* ===== SUARA: 3 elemen saja (efek1, efek2, musik). Musik cuma 1 jalur, jadi mustahil double ===== */
const A = [1,2,3,4].map(n => $("s"+n));
const URLS = {};
A.forEach(a=>{ URLS[a.id]=a.getAttribute("src"); a.removeAttribute("src"); try{a.load()}catch(e){} });
Object.keys(URLS).forEach(id=>{ const u=URLS[id]; fetch(u).then(r=>r.blob()).then(bl=>{ URLS[id]=URL.createObjectURL(bl); }).catch(()=>{}); });
const SIL = "data:audio/wav;base64,UklGRnMEAABXQVZFZm10IBAAAAABAAEAESsAABErAAABAAgAZGF0YU8EAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
const MUS = new Audio(), SFX1 = new Audio(), SFX2 = new Audio();
const CH = { s1:SFX1, s2:SFX2, s3:MUS, s4:MUS };
let unlocked = false, pend = null;
function unlock(){
  if(unlocked) return;
  let ok = 0;
  [SFX2, MUS].forEach(e=>{ try{ e.src=SIL; const p=e.play(); if(p&&p.then) p.then(()=>{ ok++; }).catch(()=>{}); }catch(x){} });
  unlocked = true;
}
function play(a){
  const e = CH[a.id]; if(!e) return;
  try{ e.loop = (a.id==="s3"); e.src = URLS[a.id]; e._cur = a.id; e.currentTime = 0;
       const p = e.play(); if(p&&p.catch) p.catch(()=>{ pend = e; }); }catch(x){}
}
function stop(a){ const e = CH[a.id]; if(e && e._cur===a.id){ try{ e.pause(); }catch(x){} } if(pend && pend._cur===a.id) pend=null; }
/* kalau browser menahan suara, coba lagi di sentuhan berikutnya (hanya elemen yang sama, jadi tidak double) */
["touchend","click"].forEach(ev=>addEventListener(ev,()=>{ if(pend){ const e=pend; pend=null; if(e.paused){ const p=e.play(); if(p&&p.catch)p.catch(()=>{}); } } },true));

/* ---------- 1. tirai ---------- */
$("open").onclick = () => {
  try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch(e){} unlock(); play(A[0]);
  $("curtain").classList.add("open");
  setTimeout(()=>$("curtain").classList.add("hide"), 1800);
};

/* ---------- 2. foto robek ---------- */
const box = $("box");
if(!(window.CSS&&CSS.supports&&CSS.supports("aspect-ratio","4/5"))){ const fixH=()=>{box.style.height=box.offsetWidth*1.25+"px"}; fixH(); addEventListener("resize",fixH); }
box.style.setProperty("--img1", "url(assets/image2.jpg)");
(function jag(){
  let pts=[], y;
  for(let i=0;i<=16;i++){ y = 50 + (i%2?3.2:-3.2)*(0.6+Math.random()*0.8); pts.push([i*6.25, y]); }
  const line = pts.map(p=>p[0]+"% "+p[1].toFixed(1)+"%");
  box.style.setProperty("--clipT", "polygon(0 0,100% 0,"+[...line].reverse().join(",")+")");
  box.style.setProperty("--clipB", "polygon("+line.join(",")+",100% 100%,0 100%)");
})();
let tearing=false, sx=0, done=false;
const hT=$("hT"), hB=$("hB");
function setP(p){ hT.style.transform="rotate("+(-p*14)+"deg)"; hB.style.transform="rotate("+(p*14)+"deg)"; }
box.addEventListener("pointerdown", e=>{ if(done) return; tearing=true; sx=e.clientX; box.classList.add("drag"); box.setPointerCapture(e.pointerId); });
box.addEventListener("pointermove", e=>{ if(!tearing) return; const p=Math.max(0,Math.min(1,(sx-e.clientX)/(box.offsetWidth*0.6))); setP(p); box._p=p; });
const endTear=ok=>{ if(!tearing) return; tearing=false; box.classList.remove("drag"); if(ok && (box._p||0)>0.6){ done=true; rip(); } else { setP(0); } box._p=0; };
box.addEventListener("pointerup",()=>endTear(true));
box.addEventListener("pointercancel",()=>endTear(false));
function rip(){
  hT.style.transform=""; hB.style.transform="";
  play(A[1]); box.classList.add("gone"); $("hint").classList.add("hide");
  $("cap").textContent = "Dan inilah glow up-nya ✨";
  const sp=$("spark"); sp.classList.remove("hide");
  for(let i=0;i<14;i++){ const s=document.createElement("i"); s.textContent=i%3?"✨":"💫"; s.style.left=Math.random()*90+"%"; s.style.top=Math.random()*90+"%"; s.style.fontSize=(14+Math.random()*16)+"px"; s.style.animationDelay=(Math.random()*1.4)+"s"; sp.appendChild(s); }
  /* otomatis mengecil begitu suara robek selesai (cadangan 7,5 detik kalau suaranya tertahan) */
  let went=false; const go=()=>{ if(went) return; went=true; SFX2.onended=null; toGame(); };
  SFX2.onended=()=>{ if(SFX2._cur==="s2") go(); };
  setTimeout(go, 7500);
}

/* ---------- 3. game ---------- */
const face = new Image(); face.src = "assets/image1.jpg";
async function toGame(){
  $("cap").textContent="";
  const r = box.getBoundingClientRect(), a = $("app").getBoundingClientRect();
  const H = a.height, k = H/760, px = 70 + a.left, py = a.top + H*0.76 - 28*k;
  const scx = 55*k / r.width, scy = 55*k / r.height;
  box.style.transition = "transform .9s cubic-bezier(.6,0,.4,1), border-radius .9s";
  box.style.transform = "translate("+(px-(r.left+r.width/2))+"px,"+(py-(r.top+r.height/2))+"px) scale("+scx+","+scy+")";
  box.style.borderRadius = "50%";
  $("spark").classList.add("hide");
  await wait(1000);
  $("photoStage").classList.add("hide"); $("game").classList.remove("hide");
  play(A[2]); startGame();
}

const cv=$("cv"), ctx=cv.getContext("2d");
let W,Hh,S,gY,G=null,raf=0,duckHeld=false,jumpReq=false;
function fit(keep){ const d=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; Hh=cv.clientHeight; cv.width=W*d; cv.height=Hh*d; ctx.setTransform(d,0,0,d,0,0); if(!keep){ S=Hh/760; gY=Hh*0.76; } }
["resize","orientationchange"].forEach(ev=>addEventListener(ev, ()=>{ if(!$("game").classList.contains("hide")) fit(!!G); }));
document.addEventListener("contextmenu",e=>e.preventDefault());
function startGame(){
  fit(); cancelAnimationFrame(raf);
  G={t:0,dur:22.2,D:(330*22.2+3.5*22.2*22.2)*S,tipI:0,tips:TIPS,hp:3,y:0,vy:0,duck:false,inv:0,obs:[],spawn:1.2,mon:0,shake:0,last:performance.now(),end:false,x:0};
  $("hearts").textContent="❤️❤️❤️"; $("tip").style.opacity=0; $("over").classList.add("hide"); $("intro").style.opacity=1;
  setTimeout(()=>$("intro").style.opacity=0, 3500);
  raf=requestAnimationFrame(loop);
}
$("retry").onclick=()=>{ play(A[2]); startGame(); };
function press(b,on){ b.classList.toggle("on",on); }
$("bJump").addEventListener("pointerdown",e=>{e.preventDefault();jumpReq=true;press($("bJump"),true)});
["pointerup","pointercancel","pointerleave"].forEach(v=>$("bJump").addEventListener(v,()=>press($("bJump"),false)));
$("bDuck").addEventListener("pointerdown",e=>{e.preventDefault();duckHeld=true;press($("bDuck"),true)});
["pointerup","pointercancel","pointerleave"].forEach(v=>$("bDuck").addEventListener(v,()=>{duckHeld=false;press($("bDuck"),false)}));
addEventListener("keydown",e=>{ if(e.code==="Space"||e.code==="ArrowUp") jumpReq=true; if(e.code==="ArrowDown") duckHeld=true; });
addEventListener("keyup",e=>{ if(e.code==="ArrowDown") duckHeld=false; });

const TIPS=[[4.5,"🎂 Ada yang manis menantimu di depan…"],[8.5,"🕯️ Sebentar lagi ada lilin yang harus kamu tiup"],[12.5,"🎬 Ada video spesial di ujung perjalanan"],[16.5,"💌 Dikit lagi… pesan dari kakakmu sudah dekat!"],[20,"🏁 Garis finis di depan, terus lari!"]];
let tipT=0;
function showTip(s){ const e=$("tip"); e.textContent=s; e.style.opacity=1; clearTimeout(tipT); tipT=setTimeout(()=>e.style.opacity=0,3200); }
const PH=56, PW=44;
function loop(now){
  const dt=Math.min(0.033,(now-G.last)/1000); G.last=now; G.t+=dt;
  while(G.tipI<G.tips.length && G.t>=G.tips[G.tipI][0]){ showTip(G.tips[G.tipI][1]); G.tipI++; }
  const sp=(330+G.t*7)*S;
  // pemain
  const onGround = G.y<=0;
  if(jumpReq && onGround){ G.vy=860*S; }
  jumpReq=false;
  G.duck = duckHeld && onGround;
  G.vy -= 2300*S*dt; G.y += G.vy*dt; if(G.y<0){G.y=0;G.vy=0;}
  // rintangan
  G.spawn-=dt;
  if(G.spawn<=0 && G.t<G.dur-2){
    const kind=Math.random(), ph=G.t/G.dur;
    let o;
    if(kind<0.5) o={k:"rock",e:["🪨","🌵","🔥"][Math.floor(Math.random()*3)],w:40*S,h:44*S,y:0};
    else if(kind<0.8) o={k:"bat",e:"🦇",w:44*S,h:34*S,y:(PH*0.62)*S};   // bawah kelelawar tepat di atas badan tunduk
    else o={k:"spike",e:"🌵",w:78*S,h:46*S,y:0,e2:"🌵🌵"};
    o.x=W+40; G.obs.push(o);
    G.spawn=(0.95+Math.random()*0.8)*(1-ph*0.25)*(330*S/sp)+0.35;
  }
  G.obs.forEach(o=>o.x-=sp*dt); G.obs=G.obs.filter(o=>o.x>-100);
  // tabrakan
  const px=70, pw=PW*S*0.7, ph=(G.duck?PH*0.5:PH)*S, py=G.y;
  G.inv=Math.max(0,G.inv-dt);
  if(G.inv<=0) for(const o of G.obs){
    const ox=o.x+o.w*0.15, ow=o.w*0.7, oy=o.y, oh=o.h*0.8;
    if(px-pw/2<ox+ow && px+pw/2>ox && py<oy+oh && py+ph>oy){
      G.hp--; G.inv=1.6; G.shake=0.4; G.mon=Math.min(60*S,G.mon+30*S);
      $("hearts").textContent="❤️".repeat(Math.max(G.hp,0))+"🖤".repeat(3-Math.max(G.hp,0));
      break;
    }
  }
  G.mon=Math.max(0,G.mon-6*S*dt); G.shake=Math.max(0,G.shake-dt);
  G.x+=sp*dt;
  draw(px,pw,ph,py,sp);
  $("bar").firstElementChild.style.width=Math.min(100,G.t/G.dur*100)+"%";
  if(G.hp<=0){ stop(A[2]); $("over").classList.remove("hide"); return; }
  if(G.x>=G.D+130*S){ win(); return; }
  raf=requestAnimationFrame(loop);
}
function draw(px,pw,ph,py,sp){
  const c=ctx, sh=G.shake>0?(Math.random()-.5)*10:0;
  c.save(); c.translate(sh,0);
  const g=c.createLinearGradient(0,0,0,Hh); g.addColorStop(0,"#1a0626"); g.addColorStop(.7,"#5a1230"); g.addColorStop(1,"#14061c");
  c.fillStyle=g; c.fillRect(-20,0,W+40,Hh);
  // bulan merah
  c.fillStyle="#ff5a5f"; c.globalAlpha=.8; c.beginPath(); c.arc(W*0.75,Hh*0.2,46*S,0,7); c.fill(); c.globalAlpha=1;
  // siluet pohon (paralaks)
  c.fillStyle="#12041a";
  for(let i=-1;i<8;i++){ const x=((i*130*S-(G.x*0.25))%(W+260*S)+(W+260*S))%(W+260*S)-60*S, h=(90+((i*37)%5)*22)*S;
    c.beginPath(); c.moveTo(x,gY); c.lineTo(x+30*S,gY-h); c.lineTo(x+60*S,gY); c.fill(); }
  // tanah
  c.fillStyle="#2a0b25"; c.fillRect(-20,gY,W+40,Hh-gY);
  c.strokeStyle="#ff7a45"; c.lineWidth=3; c.beginPath(); c.moveTo(-20,gY); c.lineTo(W+20,gY); c.stroke();
  c.strokeStyle="rgba(255,122,69,.35)"; c.lineWidth=2;
  for(let i=0;i<12;i++){ const x=((i*90*S-G.x)%(W+90*S)+(W+90*S))%(W+90*S)-45*S; c.beginPath(); c.moveTo(x,gY+22*S); c.lineTo(x+40*S,gY+22*S); c.stroke(); }
  // monster
  c.textAlign="center"; c.textBaseline="bottom"; c.font=(96*S)+"px serif";
  const mx=-6*S+G.mon+Math.sin(G.t*9)*4*S;
  c.fillText("👹",mx+40*S,gY+4*S);
  c.font=(34*S)+"px serif"; c.fillText("💨",mx+112*S,gY-6*S);
  // rintangan
  G.obs.forEach(o=>{ c.font=(o.h*1.05)+"px serif"; c.fillText(o.e2||o.e,o.x+o.w/2,gY-o.y+2*S); });
  // garis finis
  const fx=px+G.D-G.x;
  if(fx<W+160*S && fx>-220*S){
    const ck=(x,y,w,h,s)=>{for(let i=0;i<Math.ceil(w/s);i++)for(let j=0;j<Math.ceil(h/s);j++){c.fillStyle=(i+j)%2?"#fff":"#111";c.fillRect(x+i*s,y+j*s,Math.min(s,w-i*s),Math.min(s,h-j*s));}};
    c.fillStyle="#ddd"; c.fillRect(fx-5*S,gY-200*S,8*S,200*S); c.fillRect(fx+95*S,gY-200*S,8*S,200*S);
    ck(fx-5*S,gY-200*S,108*S,40*S,10*S);
    ck(fx-5*S,gY,108*S,16*S,8*S);
    c.textAlign="center"; c.textBaseline="bottom"; c.fillStyle="#ffc83d"; c.font="800 "+(28*S)+"px 'Baloo 2',sans-serif";
    c.fillText("FINISH",fx+49*S,gY-204*S);
  }
  // pemain (wajah bulat)
  if(G.inv>0 && Math.floor(G.t*14)%2) c.globalAlpha=.35;
  const r=PW*S*0.62, cy=gY-py-(G.duck?ph*0.55:ph*0.5)+(G.duck?0:0);
  c.save(); c.beginPath(); c.arc(px,cy,Math.max(r*(G.duck?.8:1),10),0,7); c.clip();
  const rr=Math.max(r*(G.duck?.8:1),10);
  if(face.complete&&face.naturalWidth) c.drawImage(face,340,140,350,350,px-rr,cy-rr,rr*2,rr*2);
  c.restore();
  c.strokeStyle="#ffc83d"; c.lineWidth=3; c.beginPath(); c.arc(px,cy,Math.max(r*(G.duck?.8:1),10),0,7); c.stroke();
  c.globalAlpha=1; c.restore();
}

/* ---------- 4. kue ---------- */
async function win(){
  $("black").classList.add("on");
  await wait(1300);
  stop(A[2]); $("game").classList.add("hide"); $("cakeStage").classList.remove("hide");
  await wait(500);
  $("black").style.transition="opacity 4.5s"; $("black").classList.remove("on");
}
const cd=$("candles");
for(let i=0;i<5;i++){ const c=document.createElement("div"); c.className="cd"; c.innerHTML='<div class="fl"></div><div class="sm"></div>'; cd.appendChild(c); }
let blown=false;
$("cake").onclick = async () => {
  if(blown) return; blown=true;
  $("cake").classList.add("out"); $("cakeHint").classList.add("hide");
  $("cakeStage").classList.add("dim");
  play(A[3]);
  $("cakeTitle").textContent = "Selamat ulang tahun, "+NAME+"! 🎂";
  await wait(3500);
  $("cake").classList.add("away");
  await wait(500);
  $("cakeTitle").textContent = "Ada kado buat kamu 🎁 Pencet kadonya!";
  $("gift").classList.add("in");
};
$("gift").onclick = async () => {
  const g=$("gift"); if(g.classList.contains("open")) return;
  g.classList.add("open");
  $("cakeTitle").textContent = "Ada pesan buat kamu 💌";
  await wait(700);
  $("vid").classList.add("in");
};
$("v").addEventListener("play", ()=>stop(A[3]));
