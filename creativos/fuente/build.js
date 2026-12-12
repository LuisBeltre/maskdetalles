const fs=require('fs');const {roach}=require('./roach.js');const {chromium}=require('playwright');
const lights=(w,y)=>{let s='';const c=['#f4c430','#d62828','#3ddc84','#4fc3f7'];for(let i=0;i<w/60;i++){s+=`<circle cx="${30+i*60}" cy="${y+ (i%2?14:4)}" r="9" fill="${c[i%4]}"/>`;}return `<path d="M0,${y} ${Array.from({length:Math.ceil(w/60)},(_,i)=>`Q${i*60+30},${y+22} ${i*60+60},${y}`).join(' ')}" stroke="#1a3d22" stroke-width="3" fill="none"/>`+s;};
const head=`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="base.css"></head><body>`;

// N1 — No están invitadas a la Nochebuena (1080x1350)
const n1=head+`<div style="position:relative;width:1080px;height:1350px;background:#1f5c2e">
<svg width="1080" height="1350" style="position:absolute;inset:0">
 ${lights(1080,8)}
 <rect x="0" y="560" width="1080" height="420" fill="#f3e9d8"/>
 <rect x="0" y="900" width="1080" height="80" fill="#e2d2b6"/>
 <!-- puerta -->
 <rect x="830" y="600" width="190" height="300" rx="8" fill="#8a5a33"/><rect x="845" y="615" width="160" height="285" fill="#1b2b40"/>
 <circle cx="1000" cy="760" r="7" fill="#f4c430"/>
 <circle cx="925" cy="585" r="34" fill="none" stroke="#2a9d4b" stroke-width="16"/><path d="M915,560 l10,-12 l10,12" fill="#d62828"/>
 <!-- mesa -->
 <rect x="60" y="770" width="330" height="22" rx="6" fill="#8a5a33"/><rect x="80" y="792" width="16" height="108" fill="#6a4426"/><rect x="354" y="792" width="16" height="108" fill="#6a4426"/>
 <ellipse cx="160" cy="762" rx="50" ry="10" fill="#fff"/><ellipse cx="290" cy="762" rx="50" ry="10" fill="#fff"/>
 <rect x="215" y="700" width="18" height="60" fill="#fff"/><path d="M224,688 q-8,10 0,14 q8,-4 0,-14" fill="#f4c430"/>
 ${roach({x:480,y:880,s:.95,hat:'santa'})}
 ${roach({x:630,y:870,s:.85,hat:'elf'})}
 ${roach({x:765,y:880,s:.8,hat:'gorro',mood:'sad'})}
</svg>
<div class="anton" style="position:absolute;top:75px;left:40px;right:40px;color:#fff;font-size:124px;text-align:center">Las cucarachas<br><span style="color:#f4c430">no están invitadas</span><br>a la Nochebuena</div>
<div style="position:absolute;top:1000px;left:60px;width:400px" class="card"><img src="jeringas.jpg" style="width:372px;height:300px;object-position:50% 55%"></div>
<div style="position:absolute;top:465px;right:50px;width:190px;height:190px;border-radius:50%;background:#d62828;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:21px;line-height:1.15;border:6px solid #fff;transform:rotate(-8deg)">OFERTA DE<br>NAVIDAD<br>·<br>PAGAS AL<br>RECIBIR</div>
<div class="price" style="position:absolute;top:1010px;left:500px;right:50px;padding:22px 18px;font-size:38px;line-height:1.2">Combo 2 jeringas<br>60 g · RD$1,400</div>
<div class="cta" style="position:absolute;top:1170px;left:500px;right:50px;padding:20px;font-size:44px">PEDIR ANTES DEL 24</div>
<div class="foot" style="position:absolute;bottom:22px;left:500px;right:50px;font-size:26px">@baitxdominicana</div>
</div></body></html>`;

// N2 — Cuenta gramos, no jeringas (1080x1350)
const n2=head+`<div style="position:relative;width:1080px;height:1350px;background:#1f5c2e">
<svg width="1080" height="1350" style="position:absolute;inset:0">${lights(1080,8)}</svg>
<div class="anton" style="position:absolute;top:70px;left:50px;right:50px;color:#fff;font-size:128px;text-align:center">Cuenta gramos,<br><span style="color:#f4c430">no jeringas</span></div>
<div class="card" style="position:absolute;top:370px;left:60px;width:470px"><img src="jeringas.jpg" style="width:442px;height:520px;object-position:50% 55%"></div>
<div style="position:absolute;top:380px;left:575px;right:55px;color:#fff">
 <div style="font-size:30px;font-weight:700;margin-bottom:16px">Hay jeringas en el mercado de solo 10 g:</div>
 <div style="background:#ffffff33;border-radius:12px;height:62px;width:150px;display:flex;align-items:center;padding-left:16px;font-weight:800;font-size:28px">10 g</div>
 <div style="font-size:30px;font-weight:700;margin:34px 0 16px">Cada jeringa BaitX trae:</div>
 <div style="background:#f4c430;color:#14341b;border-radius:12px;height:62px;width:450px;display:flex;align-items:center;padding-left:16px;font-weight:800;font-size:28px">30 g</div>
 <div style="margin-top:40px;font-size:30px;font-weight:700;line-height:1.3">Doble activo profesional:<br><span style="color:#f4c430">fipronil + indoxacarb</span></div>
</div>
<div class="price" style="position:absolute;top:950px;left:60px;right:60px;padding:26px;font-size:52px"><span style="font-size:50px;font-weight:800">Combo 2 jeringas = 60 g · RD$1,400</span></div>
<div style="position:absolute;top:1110px;left:60px;right:60px;background:#d62828;color:#fff;border-radius:18px;padding:22px;text-align:center;font-weight:800;font-size:34px">Oferta de Navidad · Pagas al recibir · Envío a toda RD</div>
<div class="foot" style="position:absolute;bottom:40px;left:0;right:0;font-size:28px">@baitxdominicana</div>
</div></body></html>`;

// N3 — Esta Navidad, ellas se mudan (1080x1920)
const n3=head+`<div style="position:relative;width:1080px;height:1920px;background:#8e1b1b">
<svg width="1080" height="1920" style="position:absolute;inset:0">
 <rect width="1080" height="900" fill="#14233d"/>
 <circle cx="900" cy="130" r="50" fill="#fff6d5"/>
 <polygon points="140,420 540,180 940,420" fill="#c0563a"/>
 <rect x="180" y="420" width="720" height="360" fill="#f2c98a"/>
 ${lights(720,420).replace(/<path/,'<path transform="translate(180,0)"').replace(/<circle cx="(\d+)"/g,(m,c)=>`<circle cx="${+c+180}"`)}
 <rect x="470" y="560" width="140" height="220" fill="#6a3b1e"/><circle cx="590" cy="670" r="7" fill="#f4c430"/>
 <rect x="250" y="520" width="140" height="120" fill="#ffe8a3" stroke="#fff" stroke-width="8"/><rect x="690" y="520" width="140" height="120" fill="#ffe8a3" stroke="#fff" stroke-width="8"/>
 <circle cx="540" cy="520" r="36" fill="none" stroke="#2a9d4b" stroke-width="14"/>
 <rect x="0" y="780" width="1080" height="120" fill="#9a9a9a"/><rect x="0" y="780" width="1080" height="14" fill="#bdbdbd"/>
 ${roach({x:230,y:840,s:.9,hat:'santa',mood:'sad',sit:true})}
 ${roach({x:560,y:845,s:.85,hat:'elf',mood:'sad',sit:true,flip:true})}
 ${roach({x:880,y:840,s:.9,hat:'gorro',mood:'angry',sit:true})}
 <g transform="translate(330,640) rotate(-6)"><rect x="0" y="0" width="210" height="110" fill="#c9a36b" stroke="#8a6a3a" stroke-width="4"/><text x="105" y="48" font-family="Anton" font-size="38" text-anchor="middle" fill="#3a2a10">NOS</text><text x="105" y="92" font-family="Anton" font-size="38" text-anchor="middle" fill="#3a2a10">BOTARON</text><rect x="100" y="110" width="10" height="90" fill="#8a6a3a"/></g>
</svg>
<div class="anton" style="position:absolute;top:930px;left:40px;right:40px;color:#fff;font-size:118px;text-align:center">Esta Navidad,<br><span style="color:#f4c430">ellas se mudan</span></div>
<div style="position:absolute;top:1200px;left:60px;right:60px;color:#fff;text-align:center;font-size:36px;font-weight:700">Unas gotas donde se esconden y la colonia se acaba.</div>
<div class="card" style="position:absolute;top:1300px;left:60px;width:420px"><img src="jeringas.jpg" style="width:392px;height:330px;object-position:50% 55%"></div>
<div class="price" style="position:absolute;top:1320px;left:510px;right:60px;padding:24px 16px;font-size:40px;line-height:1.2">Combo 2 jeringas<br>60 g<br>RD$1,400</div>
<div class="cta" style="position:absolute;top:1530px;left:510px;right:60px;padding:22px;font-size:50px;background:#f4c430;color:#14341b">PEDIR AHORA</div>
<div style="position:absolute;top:1700px;left:60px;right:60px;color:#fff;text-align:center;font-size:36px;font-weight:800">Pagas al recibir · Llega antes de Nochebuena</div>
<div class="foot" style="position:absolute;bottom:60px;left:0;right:0;font-size:30px">@baitxdominicana</div>
</div></body></html>`;

(async()=>{
 const out='/home/user/maskdetalles/creativos';fs.mkdirSync(out,{recursive:true});
 const b=await chromium.launch();
 for(const [n,html,h] of [['N1-nochebuena',n1,1350],['N2-cuenta-gramos',n2,1350],['N3-historia-se-mudan',n3,1920]]){
  fs.writeFileSync(n+'.html',html);
  const p=await b.newPage({viewport:{width:1080,height:h},deviceScaleFactor:1});
  await p.goto('file://'+process.cwd()+'/'+n+'.html');await p.waitForTimeout(400);await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:`${out}/${n}.png`});
 }
 await b.close();console.log('ok');
})();
