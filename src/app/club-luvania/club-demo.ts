// Demo autónoma. El estado vive en la sesión del navegador.
export const clubDemoHtml = String.raw`<!doctype html>
<html lang="es-CO"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Club Luvania · Prototipo</title><meta name="robots" content="noindex, nofollow, noarchive"><link rel="icon" href="/icon.svg">
<style>
:root{color-scheme:light;--paper:#f6eee4;--white:#fffaf4;--ink:#30231e;--soft:#72594d;--line:#ead9cb;--rust:#91452f;--blush:#f4dfd1;--green:#345d48}*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 99% 0,#efd2c2,transparent 39rem),var(--paper);color:var(--ink);font:16px/1.5 system-ui,sans-serif}button,input,select,textarea{font:inherit}button{cursor:pointer}button:disabled{cursor:default;opacity:.55}h1,h2,h3,.brand{font-family:Georgia,serif;font-weight:400;margin:0;line-height:1.04}input,select,textarea{width:100%;padding:.68rem .8rem;border:1px solid #cdb5a7;background:#fffdf9;color:var(--ink);border-radius:.55rem}textarea{min-height:5rem;resize:vertical}label{font-weight:650}label>input,label>select,label>textarea{margin-top:.35rem}a{color:var(--rust)}:focus-visible{outline:3px solid #a6573a;outline-offset:3px}
header{max-width:1160px;margin:auto;padding:1.25rem clamp(1rem,4vw,2.5rem);display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap}.brand{font-size:1.65rem}.brand small{font:700 .62rem/1 system-ui;letter-spacing:.22em;display:block;color:var(--rust);margin-bottom:.25rem}
nav{display:flex;gap:.3rem;border-radius:2rem;border:1px solid var(--line);background:var(--white);padding:.25rem}
nav button,.plain{border:0;background:transparent;color:var(--soft);border-radius:1.6rem;padding:.55rem .85rem;font-weight:650}nav [aria-pressed=true]{background:var(--blush);color:#773d2b}
main{max-width:1160px;padding:0 clamp(1rem,4vw,2.5rem) 2.5rem;margin:auto}.shell{display:grid;grid-template-columns:minmax(235px,.78fr) minmax(0,1.4fr);border:1px solid var(--line);border-radius:1.5rem;overflow:hidden;background:var(--white);box-shadow:0 18px 50px #6a362012}
aside{padding:clamp(1.3rem,4vw,2.75rem);background:linear-gradient(155deg,#f6e5d8,#f7ece2 68%);border-right:1px solid var(--line)}.eyebrow{color:var(--rust);letter-spacing:.12em;font-weight:750;font-size:.73rem;text-transform:uppercase}.intro{font-size:clamp(2.4rem,6vw,4.3rem);margin:.65rem 0 1rem}aside p,.muted{color:var(--soft)}.rail{display:grid;gap:.75rem;list-style:none;padding:0;margin:1.5rem 0 0}.rail li{display:flex;gap:.6rem;align-items:center;color:var(--soft);font-size:.88rem}.dot{border:1px solid #b87d62;width:.65rem;height:.65rem;border-radius:50%;flex:none}.rail .on{color:var(--rust);font-weight:750}.on .dot{background:var(--rust)}
.panel{padding:clamp(1.15rem,4vw,2.65rem);min-width:0}.panel h2{font-size:clamp(1.9rem,4vw,3rem);margin:.45rem 0 .75rem}.panel h3{font-size:1.5rem}.panel p{margin:.45rem 0 1rem}.stack{display:grid;gap:.9rem}.actions{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.25rem}
.primary,.outline,.chip{border:1px solid transparent;border-radius:1.75rem;padding:.62rem 1rem;min-height:2.55rem;font-weight:700}.primary{background:#843e2a;color:#fff8f0}.outline,.chip{background:#fffaf4;border-color:#dcc0ae;color:#713c2b}.chip{font-size:.85rem;padding:.38rem .75rem;min-height:2.15rem}.demo,.note{background:#f8eee5;border:1px solid var(--line);border-radius:.82rem;padding:.75rem .85rem;font-size:.89rem;color:#674d41}.demo .actions{margin-top:.55rem}.status{display:inline-block;background:#f6e5d4;padding:.24rem .62rem;border-radius:2rem;font-size:.78rem;color:#744629;font-weight:750}.status.live{background:#e4eee4;color:var(--green)}.check{display:flex;align-items:flex-start;gap:.55rem;font-size:.9rem;font-weight:500}.check input{margin:.28rem 0 0;width:1rem;height:1rem;accent-color:var(--rust);flex:none}.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.7rem;margin:.9rem 0}.card{border:1px solid var(--line);padding:1rem;border-radius:.85rem;background:#fffdf8;min-width:0}.card p{font-size:.9rem;color:var(--soft);margin-bottom:.35rem}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}.error{color:#942f23;min-height:1rem;margin:0!important;font-size:.88rem}.review{overflow-wrap:anywhere}.review dl{display:grid;grid-template-columns:auto 1fr;gap:.45rem .85rem;margin:.7rem 0 1rem;font-size:.9rem}.review dt{font-weight:700}.review dd{margin:0}.divider{border-top:1px solid var(--line);margin:1.15rem 0}.footer{max-width:1160px;margin:auto;padding:0 1rem 1.5rem;text-align:center;color:var(--soft);font-size:.78rem}
@media(max-width:700px){.shell{grid-template-columns:1fr}aside{border-right:0;border-bottom:1px solid var(--line)}aside .intro{margin:.4rem 0}.rail{display:flex;flex-wrap:wrap;margin:.85rem 0 0;gap:.55rem .85rem}.rail li{font-size:.78rem}.cards,.grid2{grid-template-columns:1fr}.review dl{grid-template-columns:1fr;gap:.2rem}.review dd{margin-bottom:.4rem}header{padding-bottom:1rem}}

/* Editorial surfaces used throughout the prototype. */
body{background:#f5ede4}
header{padding-block:1.45rem}.brand{font-size:1.72rem}.brand small{letter-spacing:.29em}
.shell{border-radius:1.5rem;background:#fffaf5}
aside{display:flex;flex-direction:column;position:relative;overflow:hidden;background:linear-gradient(150deg,#f4dfd3,#faf1e7 70%)}
aside .intro{font-size:clamp(2.7rem,5.1vw,4.35rem);letter-spacing:-.045em}
.aside-photo{width:100%;height:clamp(9rem,19vw,14rem);object-fit:cover;object-position:center 35%;border-radius:1rem;margin-top:1.35rem}
.panel{align-content:center}.panel h2{letter-spacing:-.025em}
.demo{margin-top:.75rem;background:#f8eee5}.demo .actions{display:grid;grid-template-columns:1fr 1fr}
.demo .chip{text-align:left;border-radius:.65rem;min-height:2.65rem}.demo .chip[aria-pressed=true]{background:#ecd6c8;border-color:#ae725b}
.primary{background:#813e2d}.primary:hover{background:#673022}.outline:hover,.chip:hover{background:#fae9dd}
.club-shell{display:grid;grid-template-columns:minmax(172px,210px) minmax(0,1fr);gap:1.25rem}
.club-nav{display:grid;align-content:start;gap:.35rem;padding:.8rem;background:#faf3ea;border:1px solid var(--line);border-radius:1.12rem;height:fit-content}
.club-nav button{text-align:left;background:transparent;border:0;border-radius:.6rem;padding:.65rem .7rem;color:#5c453b;font-weight:650;white-space:nowrap}
.club-nav button[aria-current=page]{background:#efd7c9;color:#623224}
.club-nav button.club-reset{margin-top:.65rem;border-top:1px solid var(--line);border-radius:0;padding-block:.85rem .4rem;color:#735747;font-size:.8rem}
.club-main{min-width:0}.club-hero{display:grid;grid-template-columns:1fr 1fr;min-height:16rem;overflow:hidden;border:1px solid var(--line);border-radius:1.22rem;background:#f9e8db}
.club-hero-copy{padding:clamp(1.05rem,3.2vw,2.35rem);align-self:center}.club-hero h1{font-size:clamp(2.4rem,5vw,4.25rem);letter-spacing:-.05em;margin:.38rem 0 .55rem;overflow-wrap:anywhere}
.club-hero p{color:#604437;margin:0 0 .85rem;max-width:22rem}.club-hero>img{width:100%;height:100%;max-height:19rem;min-height:100%;object-fit:cover;object-position:center 44%}
.club-main h2{font-size:clamp(1.73rem,3.5vw,2.45rem);margin:1.35rem 0 .75rem}
.explore{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.65rem}
.explore button{border:1px solid var(--line);padding:0;overflow:hidden;text-align:left;border-radius:.8rem;background:#fff9f0;color:var(--ink);transition:transform .2s,border-color .2s}
.explore button:hover{transform:translateY(-3px);border-color:#b7836f}.explore img{display:block;width:100%;height:6rem;object-fit:cover}
.explore strong{display:flex;align-items:center;justify-content:space-between;gap:.4rem;padding:.65rem .55rem;font-size:.9rem;line-height:1.25}
.explore .arrow{font-size:1.2rem;color:var(--rust)}
.club-summary{display:flex;align-items:center;gap:1rem;margin-top:1.15rem;border:1px solid var(--line);border-radius:.85rem;background:#f9ecdf;padding:.8rem 1.05rem}.club-summary p{margin:0;color:#63473d;font-size:.9rem}
.club-summary .status{flex:none}.club-section{padding:clamp(1rem,3vw,1.65rem);background:#fffaf4;border:1px solid var(--line);border-radius:1rem}
.club-section h1{font-size:clamp(1.95rem,4vw,3rem);margin-bottom:.85rem}.club-section img,.review-photo{display:block;width:100%;height:clamp(7rem,17vw,11rem);object-fit:cover;object-position:center 47%;border-radius:.55rem;margin-bottom:.82rem}
.club-section h3{margin:.45rem 0}.club-section .card p{margin:.55rem 0}.club-section .card{margin-top:.75rem}.review-photo{height:clamp(7rem,17vw,10rem)}
@media(max-width:760px){.club-shell{grid-template-columns:1fr;gap:.65rem}.club-nav{display:flex;overflow:auto;padding:.35rem}.club-nav button{padding:.5rem .65rem;font-size:.82rem}.club-nav button.club-reset{border:0;margin:0;padding:.5rem .65rem}.explore{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:700px){aside .aside-photo{display:none}}
@media(max-width:480px){.club-hero{grid-template-columns:1fr}.club-hero>img{height:10rem;min-height:0;max-height:none;object-position:center 43%}.club-summary{align-items:flex-start;gap:.55rem;flex-direction:column}}
@media(prefers-reduced-motion:reduce){.explore button{transition:none}.explore button:hover{transform:none}}


:root{--plum:#6f392d;--wine:#482c2b;--pearl:#fffaf3;--gold:#b67a5e}
body{background:radial-gradient(ellipse at 88% -18%,#f1cfba 0%,transparent 45rem),#f7efe7}
header{border-bottom:1px solid rgba(142,81,58,.12);margin-bottom:1.15rem}
.brand small{font-size:.65rem}.brand{color:#442b27}
.foyer{position:relative;display:grid;grid-template-columns:1.12fr .88fr;min-height:clamp(25rem,44vw,34rem);isolation:isolate;overflow:hidden;border:1px solid #e6cbbc;border-radius:1.75rem;background:linear-gradient(130deg,#fffbf5 0%,#f7e5d7 70%,#edc3b0);box-shadow:0 20px 65px #5a2b1616}
.foyer-copy{align-self:center;padding:clamp(1.45rem,5vw,4.4rem);position:relative;z-index:2}
.foyer h1{font-size:clamp(3.4rem,9vw,7.5rem);letter-spacing:-.072em;line-height:.88;margin:.5rem 0 1.1rem;color:var(--wine)}
.foyer p{font-size:clamp(1rem,2.2vw,1.25rem);max-width:26rem;margin:0 0 1.2rem;color:#63483f}
.foyer .actions{margin:.7rem 0 0}
.hero-art{position:relative;overflow:hidden;margin:0;min-height:100%}
.hero-art::before{position:absolute;z-index:1;inset:0;background:linear-gradient(90deg,#f7e5d77c,transparent 32%),linear-gradient(0deg,#6d3d2b40,transparent 37%);content:"";pointer-events:none}
.hero-art img{width:100%;height:100%;min-height:100%;object-fit:cover;object-position:center 42%}
.foyer .hero-art img{object-position:53% center}
.foyer-note{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;margin:1.05rem 0 0;color:#725747;font-size:.9rem}
.feature-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.7rem;margin:1rem 0}
.entrance-perk{padding:.75rem .95rem;border:1px solid #e9d6c8;border-radius:.85rem;background:#fff9f1;color:#5c4035;font-weight:650;font-size:.9rem}
.entrance-perk strong{display:block;color:#492e27;font:400 1.15rem Georgia,serif;margin-bottom:.25rem}
.rail li.on .dot{box-shadow:0 0 0 4px #ead0c0}.panel .check{padding:.7rem .75rem;border:1px solid #ecded1;border-radius:.7rem;background:#fffbf6}
aside .aside-photo{height:clamp(9rem,20vw,15rem);box-shadow:0 10px 28px #663c241c;object-position:center 39%}
.demo .chip:hover,.demo .chip[aria-pressed=true]{border-color:#a8654e;background:#f5dfd1}
.club-shell{grid-template-columns:minmax(155px,182px) minmax(0,1fr)}
.club-hero{background:linear-gradient(120deg,#fbefe4,#f4dacc);grid-template-columns:1.03fr .97fr;min-height:19rem}
.club-hero h1{color:var(--wine);font-size:clamp(2.55rem,5.9vw,5rem)}
.club-hero>img{max-height:23rem}.club-hero-copy p{margin-bottom:1rem}
.explore{gap:.78rem}.explore button{position:relative;isolation:isolate;min-height:clamp(9rem,15.5vw,12.8rem);display:flex;align-items:flex-end;background:#ead0be}
.explore img{position:absolute;inset:0;z-index:-2;height:100%;transition:transform .57s cubic-bezier(.19,.7,.27,1);object-position:center 44%}
.explore button::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,#fff5e9 0%,#fff5e9ee 15%,transparent 57%);pointer-events:none}
.explore button:hover img,.explore button:focus-visible img{transform:scale(1.075)}
.explore strong{width:100%;padding:.75rem;font-size:clamp(.83rem,1.6vw,1rem)}
.explore .arrow{background:#f9e4d7;display:grid;place-items:center;width:1.65rem;height:1.65rem;border-radius:50%;flex:none}
.event-controls{display:flex;gap:.55rem;flex-wrap:wrap;align-items:center;margin-top:.85rem}.event-count{font-size:.88rem;color:var(--soft);font-weight:650}
.flow-enter,.foyer-copy,.club-hero-copy,.club-section,.panel,.entrance-perk,.explore button{animation:appear .52s cubic-bezier(.2,.72,.26,1) both}
.hero-art img,.club-hero>img{animation:photo-reveal 1.12s cubic-bezier(.17,.75,.28,1) both}
.entrance-perk:nth-child(2),.explore button:nth-child(2){animation-delay:.07s}.entrance-perk:nth-child(3),.explore button:nth-child(3){animation-delay:.14s}.explore button:nth-child(4){animation-delay:.21s}
@keyframes appear{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
@keyframes photo-reveal{from{opacity:.58;transform:scale(1.04)}to{opacity:1;transform:scale(1)}}
@media(max-width:760px){.club-shell{grid-template-columns:1fr}.foyer{min-height:0}.foyer-copy{padding:1.4rem}.foyer h1{font-size:clamp(3.1rem,9vw,5rem)}}
@media(max-width:520px){.foyer{grid-template-columns:1fr}.hero-art{max-height:13.5rem}.hero-art img{height:13.5rem}.foyer h1{margin-top:.55rem}.feature-strip{grid-template-columns:1fr;gap:.45rem}.entrance-perk{display:flex;gap:.55rem;align-items:center}.entrance-perk strong{margin:0}.club-hero{grid-template-columns:1fr}.club-hero>img{height:12rem;min-height:0;max-height:12rem}.club-summary{padding:.75rem}.explore button{min-height:8rem}}
@media(prefers-reduced-motion:reduce){.flow-enter,.foyer-copy,.club-hero-copy,.club-section,.panel,.entrance-perk,.explore button,.hero-art img,.club-hero>img{animation:none}.explore img{transition:none}.explore button:hover img,.explore button:focus-visible img{transform:none}}


.entrance-perk{position:relative;isolation:isolate;display:grid;min-height:7rem;align-content:end;overflow:hidden;padding:.7rem .85rem}
.entrance-perk img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:center 49%}
.entrance-perk::after{position:absolute;inset:0;z-index:-1;pointer-events:none;content:"";background:linear-gradient(90deg,#fff7ed 0%,#fff7edea 42%,#fff7ed34 100%)}
.entrance-perk strong{margin:0 0 .15rem;font-size:1.25rem}
@media(max-width:520px){.entrance-perk{min-height:4.5rem}.entrance-perk::after{background:linear-gradient(90deg,#fff7ed 0%,#fff7edee 57%,#fff7ed25 100%)}}


.interest-grid{display:grid;gap:.65rem;margin:.85rem 0}
.interest-group{border:1px solid #e6d5c7;border-radius:.82rem;overflow:hidden;background:#fffbf5}
.interest-group summary{display:flex;align-items:center;gap:.72rem;padding:.48rem .72rem;cursor:pointer;min-height:3.6rem;list-style:none}
.interest-group summary::-webkit-details-marker{display:none}
.interest-group summary img{width:4.25rem;height:2.65rem;object-fit:cover;border-radius:.45rem}
.interest-group summary strong{font-family:Georgia,serif;font-size:1.16rem;font-weight:400}
.interest-group summary::after{content:'+';margin-left:auto;color:#8d4b36;font-size:1.25rem}
.interest-group[open] summary::after{content:'−'}
.interest-options{display:flex;flex-wrap:wrap;gap:.42rem;padding:.1rem .72rem .75rem}
.panel .interest-option{position:relative;display:inline-flex;align-items:center;gap:.35rem;padding:.34rem .65rem;margin:0;min-height:2.15rem;border-radius:2rem;background:#faf1e8;font-weight:650;cursor:pointer}
.panel .interest-option:has(input:checked){background:#f4dbca;border-color:#ba856d;color:#683723}
.interest-option input{margin:0;width:.9rem;height:.9rem}
.interest-selections{grid-column:1 / -1;border-top:1px solid var(--line);margin-top:.8rem;padding-top:.7rem;color:var(--soft)}
.interest-selections p{margin:0 .6rem 0 0}
.club-summary.interest-shortcut{justify-content:space-between}
@media(max-width:520px){.interest-group summary img{width:3.65rem}.interest-shortcut .outline{align-self:flex-start}}


.brand{display:flex;align-items:center;min-width:0}
.brand img{display:block;width:clamp(7.2rem,12vw,9.3rem);height:auto}
.foyer h1.foyer-title{display:grid;justify-items:start;letter-spacing:-.06em;line-height:.92;gap:.22rem}
.foyer-wordmark{display:block;width:clamp(10.4rem,27vw,17rem);max-width:100%;height:auto;margin-left:-.35rem}
@media(max-width:520px){.foyer h1.foyer-title{gap:.12rem}.foyer-wordmark{width:clamp(9.6rem,47vw,12.4rem)}}


.flow-back{margin-top:1.15rem;padding:0;text-align:left;color:#784534;background:none;border:0;font-weight:650}
.flow-back:hover{text-decoration:underline;text-underline-offset:.2em}
.reward-card{margin-top:1rem;padding:clamp(1rem,3vw,1.5rem);border:1px solid #ead0bd;border-radius:1rem;background:linear-gradient(125deg,#fff8ef,#f4e1d2)}
.reward-card h3{font-size:1.65rem}.reward-card p{color:var(--soft)}
.stamps{display:flex;flex-wrap:wrap;gap:.45rem;list-style:none;padding:0;margin:.75rem 0}
.stamps li{display:grid;place-items:center;width:2.2rem;height:2.2rem;border:1px dashed #b58b77;border-radius:50%;background:#fff8f0;font-size:.8rem}
.stamps li.earned{background:#91452f;color:#fffaf4;border-style:solid}
.guide-list{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem;margin:.85rem 0}
.guide-list article{border:1px solid var(--line);padding:.8rem;background:#fffaf4;border-radius:.75rem;min-width:0}
.guide-list strong{font-family:Georgia,serif;font-size:1.05rem}.guide-list p{font-size:.85rem;margin:.3rem 0}
@media(max-width:600px){.guide-list{grid-template-columns:1fr}.flow-back{margin-top:.9rem}}

</style>
<header><div class="brand"><img src="/brand/luvania-logo.png" alt="Luvania" width="600" height="247"></div><nav aria-label="Vista del prototipo"><button id="memberTab" aria-pressed="true">Afiliación</button><button id="salesTab" aria-pressed="false">Comercial</button></nav></header>
<main id="view"></main><div class="footer">Vista previa · Datos ficticios · Cambios solo en esta sesión</div>
<script>
"use strict";
const media={"portrait":"/images/hero-portrait.jpg","welcome":"/brand/hero-mujer-manual.webp","gift":"/images/eventos/regala-luvania.webp","event":"/images/eventos/madrugon-navideno.webp","podcast":"/stock/wellness.webp","tools":"/guias/consulta-hilos-tensores.webp","face":"/stock/faciales.webp","body":"/stock/corporales.webp","hair":"/images/valoracion-capilar-ilustrativa.webp"};
const $=id=>document.getElementById(id);
const safe=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const fixtures={
  "3000000001":{name:"Laura",id:"demo-01"},
  "3000000002":null,
  "3000000003":{name:"Daniel",id:"demo-03",member:true},
  "3000000004":{conflict:true}
};
const initialOffer=()=>({title:"Experiencia de bienvenida",type:"Experiencia",branch:"Modelia",start:"2026-12-01",end:"2026-12-31",capacity:6,terms:"Inscripción para miembros. Elige tu cupo en el Club y confirma los detalles con recepción."});
const today="2026-12-04";
const state={view:"member",step:-1,number:"",profile:null,name:"",optIn:false,offer:initialOffer(),status:"Pendiente",note:"",history:[],category:"Inicio",members:{},reservations:new Set(),editingInterests:false,rewardRequests:new Set(),draftName:'',draftConsent:false,draftOptIn:false};
const labels=["Celular","Validación en sede","Afiliación","Intereses","Mis beneficios"];
const process=["Preparar propuesta","Revisar condiciones","Publicar en el Club"];
const nav=(view)=>{state.view=view;render()};
const formatDate=iso=>new Intl.DateTimeFormat("es-CO",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(iso+"T12:00:00Z"));
const visible=()=>state.status==="Aprobado"&&state.offer.start<=today&&today<=state.offer.end;
const box=(message)=>'<p class="error" id="error" role="status">'+(message||"")+'</p>';
function layout(title,description,steps,active,content){
 return '<div class="shell"><aside><div class="eyebrow">'+(state.view==="member"?"Afiliación al Club":"Gestión del Club")+'</div><h1 class="intro">'+title+'</h1><p>'+description+'</p><ol class="rail">'+steps.map((item,i)=>'<li class="'+(i===active?'on':'')+'" '+(i===active?'aria-current="step"':'')+'><span class="dot"></span>'+item+'</li>').join('')+'</ol><img class="aside-photo" src="'+(state.view==="sales"?media.gift:state.step===1?media.tools:state.step===2?media.gift:media.welcome)+'" alt=""></aside><section class="panel">'+content+(state.view==="member"&&state.step>0&&state.step<4?'<button class="flow-back" id="stepBack" type="button">‹ Volver al paso anterior</button>':'')+'</section></div>';
}

function entrance(){
 return '<div class="foyer"><div class="foyer-copy"><span class="eyebrow">Membresía gratuita · Piloto en sede</span><h1 class="foyer-title"><span>Club</span><img class="foyer-wordmark" src="/brand/luvania-logo.png" alt="Luvania" width="600" height="247"></h1><p>Beneficios de temporada y experiencias para disfrutar en tus próximas visitas.</p><div class="actions"><button class="primary" id="beginJoin">Unirme al Club Luvania</button></div><div class="foyer-note">Afiliación asistida en recepción</div></div><figure class="hero-art"><img src="'+media.portrait+'" alt=""></figure></div><div class="feature-strip"><div class="entrance-perk"><img src="'+media.gift+'" alt=""><div><strong>Beneficios</strong>Consulta ofertas por sede</div></div><div class="entrance-perk"><img src="'+media.event+'" alt=""><div><strong>Experiencias</strong>Reserva cuando haya cupos</div></div><div class="entrance-perk"><img src="'+media.tools+'" alt=""><div><strong>Recursos</strong>Explora guías y podcast</div></div></div>';
}
function experienceCard(){
 if(!visible()||state.offer.type!=="Experiencia")return "";
 const o=state.offer;
 const booked=state.reservations.has(state.number);
 const available=o.capacity-state.reservations.size;
 return '<div class="card"><img src="'+media.event+'" alt=""><span class="status '+(booked?'live':'')+'">'+(booked?'Reserva confirmada en la demo':'Experiencia para miembros')+'</span><h3>'+safe(o.title)+'</h3><p>'+safe(o.branch)+' · Hasta '+formatDate(o.end)+'</p><p>'+safe(o.terms)+'</p><div class="event-controls"><button id="bookExperience" class="'+(booked?'outline':'primary')+'" '+(!booked&&available<=0?'disabled':'')+'>'+(booked?'Cancelar mi reserva':available>0?'Reservar mi cupo':'Cupos agotados')+'</button><span class="event-count" role="status">'+available+(available===1?' cupo disponible':' cupos disponibles')+'</span></div></div>';
}


const interestGroups=[
 {name:"Rostro", photo:"face", options:[["rostro-lineas","Líneas de expresión"],["rostro-manchas","Manchas"],["rostro-ojeras","Ojeras y bolsas"],["rostro-hidratacion","Hidratación"],["rostro-contorno","Contorno facial"]]},
 {name:"Cuerpo", photo:"body", options:[["cuerpo-contorno","Contorno corporal"],["cuerpo-flacidez","Flacidez"],["cuerpo-celulitis","Celulitis"],["cuerpo-estrias","Estrías"]]},
 {name:"Cabello", photo:"hair", options:[["cabello-caida","Caída del cabello"],["cabello-densidad","Densidad capilar"]]}
];
const interestNames=Object.fromEntries(interestGroups.flatMap(group=>group.options));
function storedInterests(){
 return state.members[state.number]?.interests||[];
}
function currentInterestCount(){
 const count=document.querySelectorAll('#interestForm input:checked').length;
 const badge=$("interestCount");
 if(badge)badge.textContent=count===0?"Ninguna selección":count===1?"1 interés seleccionado":count+" intereses seleccionados";
}
function interestStep(){
 const selected=storedInterests();
 return '<div class="eyebrow">Tus preferencias · Opcional</div><h2>¿Qué áreas te interesan?</h2><p class="muted">Elige los temas que quieres explorar en el Club. Puedes cambiarlos cuando quieras.</p><form id="interestForm"><div class="interest-grid">'+interestGroups.map(({name,photo,options},index)=>'<details class="interest-group" '+(index===0||options.some(([key])=>selected.includes(key))?'open':'')+'><summary><img src="'+media[photo]+'" alt=""><strong>'+name+'</strong></summary><div class="interest-options">'+options.map(([key,label])=>'<label class="check interest-option"><input type="checkbox" name="interest" value="'+key+'" '+(selected.includes(key)?'checked':'')+'><span>'+label+'</span></label>').join("")+'</div></details>').join("")+'</div><p class="muted" id="interestCount" aria-live="polite"></p><div class="actions"><button class="primary">'+(state.editingInterests?"Guardar cambios":"Guardar y entrar al Club")+'</button><button class="plain" type="button" id="skipInterests">'+(state.editingInterests?"Volver al Club":"Ahora no")+'</button></div></form>';
}
function interestSummary(){
 const names=storedInterests().map(key=>interestNames[key]).filter(Boolean);
 return '<div class="club-summary interest-shortcut"><div><strong>Mis intereses</strong><p>'+(names.length?names.map(safe).join(' · '):'Agrega los temas que quieres explorar.')+'</p></div><button class="outline" id="editInterests">'+(names.length?"Editar":"Elegir intereses")+'</button></div>';
}

function member(){
 if(state.step===0)return '<div class="eyebrow">Afiliación en Modelia · Simulación</div><h2>Ingresa tu celular</h2><p class="muted">En el piloto, recepción consulta tu celular en Boalah para identificar si ya tienes un registro.</p><form id="phoneForm" class="stack"><label>Celular <input id="phone" type="tel" inputmode="tel" autocomplete="off" required placeholder="+57 300 000 0000" value="'+safe(state.number)+'"></label><div class="actions"><button class="primary">Continuar</button><button class="plain" type="button" id="backWelcome">Volver</button></div>'+box()+'</form><div class="demo"><strong>Elige un caso de prueba</strong><div class="actions"><button class="chip" data-phone="3000000001">Paciente existente</button><button class="chip" data-phone="3000000002">Persona nueva</button><button class="chip" data-phone="3000000003">Ya es miembro</button><button class="chip" data-phone="3000000004">Número compartido</button></div></div>';
 if(state.step===1){
   const match=fixtures[state.number];
   const result=match?.conflict?"El número requiere una revisión adicional.":match?"Encontramos un registro para ese celular.":"No encontramos un registro para ese celular.";
   return '<div class="eyebrow">Vista de recepción · Simulación</div><h2>Valida el registro en sede</h2><p class="muted">Consulta en Boalah el celular terminado en <strong>'+safe(state.number.slice(-4))+'</strong>.</p><p class="note" role="status"><strong>Resultado simulado:</strong> '+result+'</p><form id="receptionForm" class="stack">'+(match?.conflict?'':'<p class="muted">Continúa después de comprobar que el registro corresponde a la persona presente.</p>')+'<div class="actions"><button class="primary">'+(match?.conflict?'Ver cómo resolver el caso':'Validar en sede y continuar')+'</button></div></form>';
 }
 if(state.step===2&&state.profile?.conflict)return '<div class="eyebrow">Revisión en sede</div><h2>Recepción te puede ayudar</h2><p>El número requiere una revisión antes de vincularlo. El equipo puede verificar tu registro desde Boalah.</p><button class="outline" id="backPhone">Probar con otro número</button>';
 if(state.step===2)return '<div class="eyebrow">Afiliación</div><h2>'+(state.profile?'¡Hola, '+safe(state.profile.name)+'!':'¡Bienvenido al Club!')+'</h2><p class="muted">'+(state.profile?'Encontramos tu registro en la simulación de Boalah. Confirma tu afiliación.':'Completa tu nombre para solicitar el registro y confirmar tu afiliación.')+'</p><form id="joinForm" class="stack">'+(state.profile?'':'<label>Nombre completo<input id="fullName" autocomplete="name" maxlength="100" value="'+safe(state.draftName)+'" required></label>')+'<label class="check"><input id="consent" type="checkbox" required '+(state.draftConsent?"checked":"")+'> <span>Quiero ser parte del Club Luvania. Acepto las condiciones de la membresía y el uso de mis datos de contacto para gestionar mi cuenta y beneficios.</span></label><label class="check"><input id="marketing" type="checkbox" '+(state.draftOptIn?"checked":"")+'> <span>Quiero recibir promociones y novedades por WhatsApp (opcional).</span></label><button class="primary">Confirmar afiliación</button>'+box()+'</form>';
 if(state.step===3)return interestStep();
 return clubHome();
}


function rewardsCard(){
 const goal=5;
 const visits=state.number==="3000000003"?5:state.number==="3000000001"?3:0;
 const ready=visits>=goal;
 const claimed=state.rewardRequests.has(state.number);
 const stamps=Array.from({length:goal},(_,index)=>'<li class="'+(index<visits?"earned":"")+'" aria-hidden="true">'+(index<visits?"✓":index+1)+'</li>').join("");
 return '<div class="reward-card"><span class="status">Ejemplo de fidelización</span><h3>Tarjeta regalo por tus visitas</h3><p><strong>'+visits+' de '+goal+' visitas</strong> en esta prueba. Comercial confirmará la meta, el valor y los servicios elegibles.</p><ol class="stamps" aria-hidden="true">'+stamps+'</ol>'+(claimed?'<p role="status">Solicitud registrada en la demo. Recepción aplicaría el premio en tu próximo servicio elegible.</p>':ready?'<button class="primary" id="claimNextReward">Reclamar en mi próximo servicio</button>':'<p>Cuando alcances la meta podrás solicitar la tarjeta para tu próximo servicio elegible.</p>')+'</div>';
}

function treatmentGuide(){
 const examples=[["Rostro","Face Advance","Programa de hidratación facial."],["Cuerpo","Reduflash","Opción del catálogo corporal para conocer en sede."],["Cabello","Hair Loss","Programa de la línea capilar."]];
 return '<h2>Conoce el catálogo</h2><div class="guide-list">'+examples.map(([area,name,description])=>'<article><span class="eyebrow">'+area+'</span><p><strong>'+name+'</strong></p><p>'+description+'</p></article>').join("")+'</div><a href="https://luvania.com/tratamientos" target="_blank" rel="noopener">Explorar tratamientos de Luvania</a>';
}

function clubHome(){
 const sections=["Inicio","Beneficios","Eventos","Podcast","Herramientas","Premios"];
 const photos={Beneficios:"gift",Eventos:"event",Podcast:"podcast",Herramientas:"tools",Premios:"gift"};
 const category=state.category;
 const isHome=category==="Inicio";
 const membership='<span class="status live">Membresía activa</span>';
 const availability=visible()?safe(state.offer.title)+' ya está disponible en tu Club.':'Los beneficios aprobados y vigentes aparecerán aquí.';
 const intro='<div class="club-hero"><div class="club-hero-copy">'+membership+'<h1>Qué gusto verte, '+safe(state.name)+'</h1><p>Encuentra beneficios y experiencias para tu próxima visita.</p><button class="primary" data-category="Beneficios">Ver mis beneficios</button></div><img src="'+media.portrait+'" alt=""></div>';
 const explore='<h2>Explora tu Club</h2><div class="explore">'+sections.slice(1,5).map(s=>'<button data-category="'+s+'"><img src="'+media[photos[s]]+'" alt=""><strong>'+s+'<span class="arrow" aria-hidden="true">›</span></strong></button>').join("")+'</div>';
 const copy={
   Beneficios:visible()?(experienceCard()||'<div class="card"><img src="'+media.gift+'" alt=""><span class="status live">Disponible</span><h3>'+safe(state.offer.title)+'</h3><p>'+safe(state.offer.branch)+' · Hasta '+formatDate(state.offer.end)+'</p><p>'+safe(state.offer.terms)+'</p></div>'):'<p class="note">Todavía no hay beneficios aprobados y vigentes.</p>',
   Eventos:experienceCard()+'<div class="card"><img src="'+media.event+'" alt=""><h3>Calendario de actividades</h3><p>Consulta fechas, sedes y condiciones de participación.</p><a href="https://luvania.com/promociones#calendario-comercial" target="_blank" rel="noopener">Ver calendario de Luvania</a></div>',
   Podcast:'<div class="card"><img src="'+media.podcast+'" alt=""><h3>Podcast Luvania</h3><p>Los episodios aparecerán aquí cuando estén publicados.</p></div>',
   Herramientas:'<div class="card"><img src="'+media.tools+'" alt=""><h3>Prepara tu visita</h3><ul><li>Confirma tu cita, sede y hora.</li><li>Anota las preguntas que quieres resolver.</li><li>Ten a mano las indicaciones que te dio tu sede.</li></ul></div>'+treatmentGuide(),
   Premios:rewardsCard()
 };
 return '<div class="club-shell"><div class="club-nav" aria-label="Secciones del Club" role="navigation">'+sections.map(s=>'<button data-category="'+s+'"'+(s===category?' aria-current="page"':'')+'>'+s+'</button>').join("")+'<button class="club-reset" id="backPhone">Volver a afiliación</button></div><section class="club-main">'+(isHome?intro+explore+'<div class="club-summary"><span class="status">Beneficios del Club</span><p>'+availability+'</p></div>'+interestSummary()+rewardsCard():'<div class="club-section"><h1>'+category+'</h1>'+copy[category]+'</div>')+'</section></div>';
}

function sales(){
 const o=state.offer;
 const badge=state.status==="Aprobado"?(visible()?"Aprobado · Visible":o.start>today?"Aprobado · Programado":"Aprobado · Vencido"):state.status;
 const editing=["Borrador","Requiere cambios"].includes(state.status);
 let body;
 if(editing)body='<form id="offerForm" class="stack"><label>Nombre del beneficio<input name="title" required maxlength="75" value="'+safe(o.title)+'"></label><div class="grid2"><label>Tipo<select name="type">'+["Experiencia","Promoción","Canje de puntos"].map(s=>'<option '+(s===o.type?"selected":"")+'>'+s+'</option>').join("")+'</select></label><label>Sede o cobertura<input name="branch" required value="'+safe(o.branch)+'"></label><label>Desde<input name="start" type="date" required value="'+o.start+'"></label><label>Hasta<input name="end" type="date" required value="'+o.end+'"></label></div><label>Cupos disponibles<input name="capacity" type="number" min="1" max="999" required value="'+safe(o.capacity)+'"></label><label>Condiciones y uso<textarea name="terms" required>'+safe(o.terms)+'</textarea></label>'+box()+'<div class="actions"><button class="primary">Enviar a revisión</button></div></form>';
 else body='<div class="review card"><img class="review-photo" src="'+media.gift+'" alt=""><h3>'+safe(o.title)+'</h3><dl><dt>Tipo</dt><dd>'+safe(o.type)+'</dd><dt>Sede</dt><dd>'+safe(o.branch)+'</dd><dt>Vigencia</dt><dd>'+formatDate(o.start)+' – '+formatDate(o.end)+'</dd><dt>Cupos</dt><dd>'+safe(o.capacity)+'</dd><dt>Condiciones</dt><dd>'+safe(o.terms)+'</dd></dl></div>'+(state.status==="Pendiente"?'<form id="decisionForm" class="stack"><label>Observaciones de Comercial<textarea id="decisionNote" placeholder="Necesarias si devuelves la propuesta"></textarea></label>'+box()+'<div class="actions"><button class="primary" name="decision" value="approve">Aprobar beneficio</button><button class="outline" name="decision" value="return">Devolver con ajustes</button></div></form>':'<div class="actions"><button class="outline" id="openMember">Ver cómo aparece en el Club</button></div>');
 const history=state.history.length?'<div class="divider"></div><h3>Historial</h3><ol>'+state.history.map(item=>'<li>'+safe(item)+'</li>').join("")+'</ol>':'';
 return '<div class="eyebrow">Bandeja comercial</div><h2>Aprobación de beneficios</h2><p class="muted">El Club muestra los beneficios aprobados dentro de su vigencia. Fecha de prueba: 4 dic. 2026.</p><p><span class="status '+(visible()?"live":"")+'">'+badge+'</span></p>'+body+history+'<div class="divider"></div><div class="actions"><button class="plain" id="newOffer">Reiniciar propuesta de prueba</button></div>';
}
function render(){
 $("memberTab").setAttribute("aria-pressed",state.view==="member");$("salesTab").setAttribute("aria-pressed",state.view==="sales");
 $("view").innerHTML=state.view==="member"&&state.step===-1?entrance():state.view==="member"&&state.step===4?clubHome():state.view==="member"?layout("Club Luvania","Beneficios, experiencias y recursos para tu próxima visita.",labels,state.step,member()):layout("Comercial","Revisa la sede, la vigencia y las condiciones que verá cada miembro.",process,state.status==="Aprobado"?2:state.status==="Pendiente"?1:0,sales());
 document.querySelectorAll("[data-phone]").forEach(b=>b.onclick=()=>{$("phone").value=b.dataset.phone;document.querySelectorAll("[data-phone]").forEach(option=>option.setAttribute("aria-pressed",option===b));$("phone").focus()});
 document.querySelectorAll("[data-category]").forEach(b=>b.onclick=()=>{state.category=b.dataset.category;render()});
 if($("beginJoin"))$("beginJoin").onclick=()=>{state.step=0;render();$("phone").focus()};
 if($("backWelcome"))$("backWelcome").onclick=()=>{state.step=-1;render()};
 if($("bookExperience"))$("bookExperience").onclick=()=>{
   if(!visible()||state.offer.type!=="Experiencia"||!state.number)return;
   if(state.reservations.has(state.number))state.reservations.delete(state.number);
   else if(state.reservations.size<state.offer.capacity)state.reservations.add(state.number);
   render();$("bookExperience")?.focus();
 };
 if($("backPhone"))$("backPhone").onclick=()=>{state.step=0;state.number="";state.profile=null;state.editingInterests=false;render()};
 if($("stepBack"))$("stepBack").onclick=()=>{
   if(state.step===2&&$("joinForm")){
     state.draftName=$("fullName")?.value||"";
     state.draftConsent=$("consent").checked;
     state.draftOptIn=$("marketing").checked;
   }
   if(state.editingInterests){state.step=4;state.editingInterests=false}
   else state.step-=1;
   render();
   (document.querySelector(".panel h2")||$("phone"))?.focus?.();
 };
 if($("claimNextReward"))$("claimNextReward").onclick=()=>{
   if(state.number!=="3000000003"||state.rewardRequests.has(state.number))return;
   state.rewardRequests.add(state.number);render();
 };
 if($("phoneForm"))$("phoneForm").onsubmit=e=>{
   e.preventDefault();
   let n=$("phone").value.replace(/[^\d]/g,"");
   if(n.length===12&&n.startsWith("57"))n=n.slice(2);
   if(!/^3\d{9}$/.test(n)){ $("error").textContent="Escribe un celular colombiano de 10 dígitos.";return }
   if(!Object.hasOwn(fixtures,n)){ $("error").textContent="En esta demo usa uno de los cuatro números de prueba.";return }
   if(state.number!==n){state.draftName="";state.draftConsent=false;state.draftOptIn=false}
   state.number=n;state.step=1;render();
 };
 if($("receptionForm"))$("receptionForm").onsubmit=e=>{
   e.preventDefault();
   state.profile=fixtures[state.number];state.category="Inicio";
   const saved=state.members[state.number];
   if(state.profile?.member||saved){state.name=saved?.name||state.profile.name;state.step=4}else state.step=2;
   render();
 };
 if($("editInterests"))$("editInterests").onclick=()=>{state.editingInterests=true;state.step=3;render()};
 if($("interestForm")){
   function finishInterests(){state.step=4;state.category="Inicio";state.editingInterests=false;render()}
   $("interestForm").onchange=currentInterestCount;
   currentInterestCount();
   $("interestForm").onsubmit=e=>{
     e.preventDefault();
     const chosen=new FormData(e.currentTarget).getAll("interest").filter(key=>Object.hasOwn(interestNames,key));
     state.members[state.number]={...state.members[state.number],name:state.name,interests:chosen};
     finishInterests();
   };
   $("skipInterests").onclick=finishInterests;
 }
 if($("joinForm"))$("joinForm").onsubmit=e=>{
   e.preventDefault();if(!$("consent").checked)return;
   const name=state.profile?.name||$("fullName")?.value.trim();
   if(!name){$("error").textContent="Escribe tu nombre.";return}
   state.name=name;state.optIn=$("marketing").checked;state.members[state.number]={...state.members[state.number],name,optIn:state.optIn};state.draftName=name;state.draftConsent=true;state.draftOptIn=state.optIn;
   state.step=3;state.editingInterests=false;state.category="Inicio";render();
 };
 if($("offerForm"))$("offerForm").onsubmit=e=>{
   e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));
   if(!data.title.trim()||!data.branch.trim()||!data.terms.trim()||data.end<data.start){$("error").textContent="Revisa los campos y el orden de las fechas.";return}
   state.offer={...data,capacity:Number(data.capacity)};state.status="Pendiente";state.history.push("Propuesta enviada a revisión");render();
 };
 if($("decisionForm"))$("decisionForm").onsubmit=e=>{
   e.preventDefault();const note=$("decisionNote").value.trim();
   if(e.submitter?.value==="return"){
    if(!note){$("error").textContent="Indica qué debe corregir el equipo.";return}
    state.status="Requiere cambios";state.history.push("Devuelto: "+note);
   }else{
    state.status="Aprobado";state.history.push("Aprobado por Comercial"+(note?" · "+note:""));
   }
   render();
 };
 if($("newOffer"))$("newOffer").onclick=()=>{state.offer=initialOffer();state.reservations.clear();state.status="Borrador";state.history=[];render()};
 if($("openMember"))$("openMember").onclick=()=>{if(state.step!==4){state.name="Daniel";state.number="3000000003"}state.step=4;state.category="Beneficios";nav("member")};
}
$("memberTab").onclick=()=>nav("member");$("salesTab").onclick=()=>nav("sales");render();
</script></html>`;
