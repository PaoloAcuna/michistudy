import { useState, useEffect } from "react";

const C = {
  sky:"#5BB8E8",skyMid:"#7CCBF0",skyLight:"#A8DCF5",
  calipso:"#00BCD4",calipsoDark:"#00838F",calipsoLight:"#B2EBF2",
  rosa:"#FFB3C6",rosaDark:"#EC407A",rosaLight:"#FFD6E0",
  gold:"#FFD54F",goldDark:"#F9A825",
  green:"#A8E6CF",greenDark:"#4CAF7D",
  mint:"#C8F7DC",
  lavender:"#D4BBFF",lavenderDark:"#7C4DFF",
  peach:"#FFDAB9",
  woody:"#8D6E63",orange:"#FFB74D",orangeLight:"#FFE0B2",
  white:"#FFFFFF",
  ink:"#1A2744",inkMid:"#3D5275",inkLight:"#6B82A8",
  clay:"rgba(255,255,255,0.92)",
};

const QUOTES = [
  "¡Al infinito y más allá, Jose! 🚀","Hay un amigo en ti... ¡y ese amigo eres tú misma! 💜",
  "Eres más valiente de lo que crees, Jose ✨","Cada día es una nueva aventura en la U 🌟",
  "Los juguetes nunca se rinden... ¡tú tampoco! 🎪","Reach for the sky, Jose! 🤠",
  "Tú eres mi persona favorita, Jose 🧸","La inclusión es tu superpoder 💪🌈",
  "Hoy va a ser un gran día para aprender 📚","¡Woody estaría orgulloso de ti! 🤠⭐",
];

const SUBJECTS = {
  PCE1128:{name:"Desarrollo y Aprendizaje de la Persona",short:"Des. y Aprendizaje",color:"#A8E6CF",colorDark:"#4CAF7D",emoji:"🌱"},
  PCE1129:{name:"Fundamentos Pedagógicos y Filosóficos",short:"Fund. Pedagógicos",color:"#FFB3C6",colorDark:"#EC407A",emoji:"📖"},
  PDIF1101:{name:"Taller de Diversidad y Construcción de Identidad",short:"Diversidad e Identidad",color:"#D4BBFF",colorDark:"#7C4DFF",emoji:"🌈"},
  PDIF1102:{name:"Taller Hab. Comunicativas para la Atención a la Diversidad",short:"Hab. Comunicativas",color:"#FFF59D",colorDark:"#F9A825",emoji:"💬"},
  PDIF1103:{name:"Necesidades Educativas Especiales Transitorias",short:"NEE Transitorias",color:"#B2EBF2",colorDark:"#00838F",emoji:"🧩"},
  PDIF1104:{name:"Fundamentos de Educación Especial e Inclusiva",short:"Ed. Especial e Inclusiva",color:"#FFE0B2",colorDark:"#E65100",emoji:"🤝"},
};

const SCHEDULE = [
  {day:"LUN",blocks:[
    {start:"8:00",end:"10:10",code:"PDIF1102",room:"CJP08_475"},
    {start:"15:00",end:"17:10",code:"PDIF1101",room:"CJP10_410"},
  ]},
  {day:"MAR",blocks:[
    {start:"8:00",end:"11:20",code:"PCE1128",room:"CJP08_375"},
    {start:"11:30",end:"14:50",code:"PCE1129",room:"CJP10_430"},
    {start:"15:00",end:"17:10",code:"PDIF1104",room:"CJP08_385"},
  ]},
  {day:"MIÉ",blocks:[
    {start:"10:20",end:"13:40",code:"PDIF1101",room:"CJP08_465"},
    {start:"13:50",end:"17:10",code:"PDIF1103",room:"CJP12_260"},
  ]},
  {day:"JUE",blocks:[
    {start:"8:00",end:"10:10",code:"PCE1128",room:"CJP10_120"},
    {start:"10:20",end:"12:30",code:"PCE1129",room:"CJP11_140"},
    {start:"13:50",end:"17:10",code:"PDIF1104",room:"CJP08_365"},
  ]},
  {day:"VIE",blocks:[
    {start:"10:20",end:"13:40",code:"PDIF1102",room:"CJP12_150"},
    {start:"15:00",end:"18:20",code:"PDIF1103",room:"CJP08_362"},
  ]},
  {day:"SÁB",blocks:[]},
];

const MOODS=[{emoji:"😊",label:"Genial",color:"#A8E6CF"},{emoji:"🙂",label:"Bien",color:"#00BCD4"},{emoji:"😐",label:"Normal",color:"#FFD54F"},{emoji:"😔",label:"Bajón",color:"#FFB74D"},{emoji:"😢",label:"Mal",color:"#EC407A"}];
const SELFCARE=[{emoji:"💧",label:"Tomar agua"},{emoji:"🧘",label:"Respirar 1 min"},{emoji:"🚶‍♀️",label:"Caminar"},{emoji:"🎵",label:"Escuchar música"},{emoji:"😺",label:"Mimar un gato"},{emoji:"📵",label:"Descanso pantalla"}];

const DAYS=["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
const MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const greet=()=>{const h=new Date().getHours();return h<12?"Buenos días":h<19?"Buenas tardes":"Buenas noches";};
const fmtDate=()=>{const d=new Date();return`${DAYS[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}`;};
const todaySched=()=>{const m={1:0,2:1,3:2,4:3,5:4,6:5,0:5};return SCHEDULE[m[new Date().getDay()]]||SCHEDULE[5];};

const DB={
  get(k){try{const v=localStorage.getItem(k);return v?JSON.parse(v):null;}catch{return null;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}}
};

const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Nunito:wght@400;500;600;700;800;900&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  font-family:'Nunito',sans-serif;
  --clay-radius:22px;
  --clay-radius-sm:14px;
  --clay-border:3px solid rgba(255,255,255,0.85);
  --clay-shadow:4px 8px 20px rgba(0,0,0,0.12), inset -2px -3px 8px rgba(0,0,0,0.06), inset 2px 2px 6px rgba(255,255,255,0.7);
  --clay-shadow-sm:3px 5px 12px rgba(0,0,0,0.10), inset -1px -2px 5px rgba(0,0,0,0.05), inset 1px 1px 4px rgba(255,255,255,0.6);
  --clay-press:scale(0.96) translateY(2px);
  --bounce:cubic-bezier(0.34,1.56,0.64,1);
}
body{overflow-x:hidden;background:#5BB8E8}

@keyframes scrollClouds{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes twinkle{0%,100%{opacity:0.6;transform:scale(1)}50%{opacity:1;transform:scale(1.3)}}
@keyframes floatStar{0%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-8px) rotate(10deg)}100%{transform:translateY(0) rotate(0deg)}}

.andy-sky{position:fixed;inset:0;z-index:0;background:linear-gradient(180deg,#3A9FD4 0%,#5BB8E8 35%,#7CCBF0 65%,#A8DCF5 100%);overflow:hidden}
.cloud-track{position:absolute;top:0;left:0;width:200%;height:100%;animation:scrollClouds 70s linear infinite}
.cloud{position:absolute;background:rgba(255,255,255,0.88);border-radius:50%;filter:blur(0.5px)}
.cloud::before,.cloud::after{content:'';position:absolute;background:rgba(255,255,255,0.88);border-radius:50%}
.c1{width:160px;height:55px;border-radius:55px}.c1::before{width:76px;height:76px;top:-40px;left:24px}.c1::after{width:58px;height:58px;top:-28px;left:80px}
.c2{width:120px;height:42px;border-radius:42px}.c2::before{width:56px;height:56px;top:-30px;left:18px}.c2::after{width:44px;height:44px;top:-22px;left:62px}
.c3{width:90px;height:32px;border-radius:32px}.c3::before{width:42px;height:42px;top:-22px;left:14px}.c3::after{width:32px;height:32px;top:-14px;left:46px}
.c4{width:66px;height:24px;border-radius:24px}.c4::before{width:30px;height:30px;top:-15px;left:10px}.c4::after{width:24px;height:24px;top:-10px;left:32px}

.star{position:absolute;pointer-events:none;animation:twinkle var(--dur,2.5s) ease-in-out infinite;animation-delay:var(--delay,0s)}

@keyframes floatUp{0%{opacity:0;transform:translateY(32px) scale(0.95)}100%{opacity:1;transform:translateY(0) scale(1)}}
@keyframes bounceIn{0%{opacity:0;transform:scale(0.6)}60%{transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}
@keyframes bounce{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-8px) rotate(2deg)}}
@keyframes slideIn{0%{opacity:0;transform:translateY(16px)}100%{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}

.clay{
  background:var(--bg,rgba(255,255,255,0.92));
  border-radius:var(--clay-radius);
  border:var(--clay-border);
  box-shadow:var(--clay-shadow);
  transition:transform 0.2s var(--bounce), box-shadow 0.2s ease;
}
.clay-sm{
  background:var(--bg,rgba(255,255,255,0.92));
  border-radius:var(--clay-radius-sm);
  border:2px solid rgba(255,255,255,0.8);
  box-shadow:var(--clay-shadow-sm);
}
.clay-btn{
  border-radius:var(--clay-radius-sm);
  border:2.5px solid rgba(255,255,255,0.8);
  box-shadow:3px 5px 12px rgba(0,0,0,0.12), inset 0 2px 4px rgba(255,255,255,0.6);
  cursor:pointer;
  transition:transform 0.15s var(--bounce), box-shadow 0.15s ease;
  font-family:'Nunito',sans-serif;
}
.clay-btn:active{transform:var(--clay-press)!important;box-shadow:1px 2px 6px rgba(0,0,0,0.12)!important}
.baloo{font-family:'Baloo 2',cursive!important}
.wrap{min-height:100vh;position:relative;max-width:480px;margin:0 auto;padding-bottom:88px}
@media(min-width:768px){.wrap{max-width:680px}.g2{grid-template-columns:1fr 1fr!important}.cnt{padding:24px 32px!important}.hdr{padding:24px 32px 20px!important}}
@media(max-width:374px){.wrap{padding-bottom:80px}.cnt{padding:12px 14px!important}.hdr{padding:16px 14px 12px!important}}
@supports(padding-top:env(safe-area-inset-top)){.hdr{padding-top:calc(16px + env(safe-area-inset-top))!important}.bnav{padding-bottom:calc(12px + env(safe-area-inset-bottom))!important}}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#B2EBF2;border-radius:4px}
button,input,textarea,select{font-family:'Nunito',sans-serif}
.grad-text{background:linear-gradient(135deg,#00BCD4,#EC407A);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
`;

const STARS=[
  {size:12,top:"8%",left:"5%",dur:"2.8s",delay:"0s",glow:"#FFD54F"},
  {size:8,top:"15%",left:"80%",dur:"3.2s",delay:"0.5s",glow:"#FFD54F"},
  {size:14,top:"25%",left:"60%",dur:"2.5s",delay:"1s",glow:"#B2EBF2"},
  {size:10,top:"40%",left:"12%",dur:"3.8s",delay:"0.3s",glow:"#FFD54F"},
  {size:8,top:"55%",left:"88%",dur:"2.2s",delay:"1.5s",glow:"#FFB3C6"},
  {size:12,top:"70%",left:"35%",dur:"3s",delay:"0.8s",glow:"#FFD54F"},
  {size:9,top:"82%",left:"72%",dur:"2.7s",delay:"0.2s",glow:"#B2EBF2"},
  {size:11,top:"90%",left:"20%",dur:"3.5s",delay:"1.2s",glow:"#FFD54F"},
];

function AndySky(){
  const base=[
    {c:"c1",t:"4%",l:"3%",o:.95},{c:"c2",t:"11%",l:"28%",o:.90},
    {c:"c3",t:"19%",l:"14%",o:.85},{c:"c1",t:"25%",l:"35%",o:.92},
    {c:"c4",t:"8%",l:"44%",o:.80},{c:"c2",t:"36%",l:"4%",o:.88},
    {c:"c3",t:"42%",l:"24%",o:.84},{c:"c1",t:"48%",l:"38%",o:.91},
    {c:"c4",t:"33%",l:"18%",o:.78},{c:"c2",t:"58%",l:"9%",o:.86},
    {c:"c3",t:"64%",l:"30%",o:.84},{c:"c1",t:"70%",l:"1%",o:.89},
    {c:"c4",t:"76%",l:"22%",o:.80},{c:"c2",t:"82%",l:"34%",o:.85},
    {c:"c3",t:"90%",l:"11%",o:.82},{c:"c4",t:"94%",l:"40%",o:.79},
  ];
  return(
    <div className="andy-sky">
      <div className="cloud-track">
        {base.map((x,i)=><div key={"a"+i} className={`cloud ${x.c}`} style={{top:x.t,left:x.l,opacity:x.o}}/>)}
        {base.map((x,i)=><div key={"b"+i} className={`cloud ${x.c}`} style={{top:x.t,left:`calc(50% + ${x.l})`,opacity:x.o}}/>)}
      </div>
      {STARS.map((s,i)=>(
        <div key={i} className="star" style={{"--dur":s.dur,"--delay":s.delay,top:s.top,left:s.left,fontSize:s.size,filter:`drop-shadow(0 0 ${s.size/2}px ${s.glow})`}}>⭐</div>
      ))}
    </div>
  );
}

function Michi({mood,size=52,msg}){
  return(
    <div style={{textAlign:"center"}}>
      <div style={{fontSize:size,animation:"bounce 3s ease-in-out infinite",filter:"drop-shadow(0 6px 12px rgba(0,0,0,0.15))",cursor:"pointer",display:"inline-block"}}>{mood||"😺"}</div>
      {msg&&(
        <div className="clay-sm" style={{background:C.white,padding:"8px 16px",fontSize:12,color:C.inkMid,marginTop:8,display:"inline-block",maxWidth:230,"--bg":C.white}}>
          {msg}
        </div>
      )}
    </div>
  );
}

function Nav({tab,setTab}){
  const items=[
    {id:"home",icon:"🏠",l:"Inicio"},
    {id:"schedule",icon:"📅",l:"Horario"},
    {id:"tasks",icon:"📋",l:"Tareas"},
    {id:"wellness",icon:"💜",l:"Bienestar"},
    {id:"notes",icon:"📝",l:"Apuntes"},
  ];
  return(
    <div className="bnav" style={{
      position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",
      width:"100%",maxWidth:680,
      background:"rgba(255,255,255,0.88)",
      backdropFilter:"blur(20px)",WebkitBackdropFilter:"blur(20px)",
      borderTop:"3px solid rgba(255,255,255,0.9)",
      borderRadius:"24px 24px 0 0",
      boxShadow:"0 -4px 24px rgba(0,188,212,0.18), inset 0 2px 6px rgba(255,255,255,0.8)",
      display:"flex",padding:"8px 6px 10px",zIndex:10,
    }}>
      {items.map(it=>{
        const active=tab===it.id;
        return(
          <button key={it.id} onClick={()=>setTab(it.id)} className={active?"clay-btn":""}
            style={{
              flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,
              padding:"8px 4px",border:"none",borderRadius:18,cursor:"pointer",
              background:active?`linear-gradient(135deg,${C.calipso}25,${C.rosa}30)`:"transparent",
              transition:"all 0.25s var(--bounce)",
              transform:active?"scale(1.1)":"scale(1)",
              boxShadow:active?"3px 4px 10px rgba(0,188,212,0.2), inset 0 1px 3px rgba(255,255,255,0.8)":"none",
            }}>
            <span style={{fontSize:22,filter:active?"drop-shadow(0 2px 4px rgba(0,188,212,0.4))":"none"}}>{it.icon}</span>
            <span className={active?"baloo":""}
              style={{fontSize:10,fontWeight:active?800:600,color:active?C.calipsoDark:C.inkLight,letterSpacing:.3}}>
              {it.l}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ClayCard({children,style={},color,onClick}){
  return(
    <div onClick={onClick} className="clay"
      style={{padding:16,marginBottom:12,...style,"--bg":color||"rgba(255,255,255,0.92)",cursor:onClick?"pointer":"default"}}>
      {children}
    </div>
  );
}

function Home({quote}){
  const today=todaySched();const now=new Date();
  const next=today.blocks.find(b=>{const[h,m]=b.end.split(":").map(Number);const e=new Date();e.setHours(h,m,0);return now<e;});
  return(
    <div style={{animation:"slideIn .35s ease-out"}}>
      <div className="clay" style={{
        background:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,
        padding:"22px 20px 20px",marginBottom:14,
        "--bg":C.calipso,position:"relative",overflow:"hidden",
      }}>
        <div style={{position:"absolute",top:-20,right:-12,fontSize:88,opacity:.12,transform:"rotate(-12deg)"}}>📚</div>
        <div style={{position:"absolute",bottom:-10,left:-8,fontSize:60,opacity:.08,transform:"rotate(8deg)"}}>⭐</div>
        <p className="baloo" style={{fontSize:10,color:"rgba(255,255,255,0.85)",fontWeight:700,textTransform:"uppercase",letterSpacing:1.5}}>
          {next?"Próxima clase":today.blocks.length>0?"Clases terminadas":"Sin clases hoy"}
        </p>
        {next?(
          <>
            <h3 className="baloo" style={{fontSize:22,fontWeight:800,color:"white",marginTop:4,textShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>{SUBJECTS[next.code]?.short||next.code}</h3>
            <p style={{fontSize:11,color:"rgba(255,255,255,0.75)",marginTop:2,fontWeight:600}}>{next.code}</p>
            <div style={{display:"flex",alignItems:"center",gap:8,marginTop:10}}>
              <div className="clay-sm" style={{background:"rgba(255,255,255,0.22)",padding:"6px 12px","--bg":"none",border:"2px solid rgba(255,255,255,0.4)"}}>
                <span style={{fontSize:12,color:"white",fontWeight:700}}>🕐 {next.start} – {next.end}</span>
              </div>
              <div className="clay-sm" style={{background:"rgba(255,255,255,0.22)",padding:"6px 12px","--bg":"none",border:"2px solid rgba(255,255,255,0.4)"}}>
                <span style={{fontSize:12,color:"white",fontWeight:700}}>📍 {next.room}</span>
              </div>
            </div>
          </>
        ):(
          <h3 className="baloo" style={{fontSize:22,fontWeight:800,color:"white",marginTop:4}}>
            {today.blocks.length>0?"¡Bien hecho! 🎉":"¡Día libre! 🌈"}
          </h3>
        )}
      </div>
      <div className="g2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
        <div className="clay" style={{"--bg":C.calipsoLight,textAlign:"center",padding:16}}>
          <div style={{fontSize:28,marginBottom:4}}>📅</div>
          <div className="baloo" style={{fontSize:28,fontWeight:800,color:C.calipsoDark}}>{today.blocks.length}</div>
          <div style={{fontSize:11,color:C.inkMid,fontWeight:600}}>Clases hoy</div>
        </div>
        <div className="clay" style={{"--bg":"#FFFDE7",textAlign:"center",padding:16}}>
          <div style={{fontSize:28,marginBottom:4}}>⭐</div>
          <div className="baloo" style={{fontSize:28,fontWeight:800,color:C.goldDark}}>{6}</div>
          <div style={{fontSize:11,color:C.inkMid,fontWeight:600}}>Ramos</div>
        </div>
      </div>
      {today.blocks.length>0&&(
        <div style={{marginBottom:14}}>
          <h3 className="baloo" style={{fontSize:15,fontWeight:800,color:C.inkMid,marginBottom:10,paddingLeft:4}}>Hoy en la UCT</h3>
          {today.blocks.map((b,i)=>(
            <div key={i} className="clay-sm" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",marginBottom:8,background:SUBJECTS[b.code]?.color||"white"}}>
              <div style={{width:44,height:44,borderRadius:14,background:"rgba(255,255,255,0.7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,boxShadow:"inset 0 2px 4px rgba(0,0,0,0.06)",flexShrink:0}}>{SUBJECTS[b.code]?.emoji}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:700,color:C.ink}}>{SUBJECTS[b.code]?.short||b.code}</div>
                <div style={{fontSize:10,color:C.inkMid,marginTop:1}}>{b.code} · {b.room}</div>
              </div>
              <span className="baloo" style={{fontSize:14,color:SUBJECTS[b.code]?.colorDark||C.calipsoDark,fontWeight:800}}>{b.start}</span>
            </div>
          ))}
        </div>
      )}
      <ClayCard color={C.rosa} style={{marginBottom:14}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{fontSize:40,animation:"bounce 3s ease-in-out infinite",flexShrink:0}}>🧸</div>
          <div>
            <p className="baloo" style={{fontSize:13,fontWeight:800,color:C.woody}}>Rincón Toy Story</p>
            <p style={{fontSize:12,color:C.inkMid,lineHeight:1.5,marginTop:3}}>{quote}</p>
          </div>
        </div>
      </ClayCard>
      <h3 className="baloo" style={{fontSize:15,fontWeight:800,color:C.inkMid,marginBottom:10,paddingLeft:4}}>Mis ramos — 1er semestre</h3>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {Object.entries(SUBJECTS).map(([c,s])=>(
          <div key={c} className="clay-sm" style={{background:s.color,padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:40,height:40,borderRadius:12,background:"rgba(255,255,255,0.65)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{s.emoji}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:12,fontWeight:700,color:C.ink}}>{s.short}</div>
              <div style={{fontSize:10,color:C.inkMid,marginTop:1}}>{c}</div>
            </div>
            <div style={{width:8,height:8,borderRadius:"50%",background:s.colorDark,flexShrink:0}}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScheduleView(){
  const today=todaySched();const dow=new Date().getDay();const dn=["LUN","MAR","MIÉ","JUE","VIE","SÁB"];
  const[open,setOpen]=useState(null);
  const[dates,setDates]=useState({});
  const[ready,setReady]=useState(false);
  const[editKey,setEditKey]=useState(null);
  const[editVal,setEditVal]=useState("");
  const[editType,setEditType]=useState("termino");
  useEffect(()=>{const d=DB.get("jose-dates-v3");if(d)setDates(d);setReady(true);},[]);
  useEffect(()=>{if(ready)DB.set("jose-dates-v3",dates);},[dates,ready]);
  const addDate=(code)=>{
    if(!editVal.trim())return;
    const prev=dates[code]||[];
    const nd={id:Date.now(),type:editType,date:editVal,label:editType==="termino"?"Fecha término":editType==="prueba"?"Prueba":editType==="entrega"?"Entrega":"Nota"};
    setDates({...dates,[code]:[...prev,nd]});setEditKey(null);setEditVal("");
  };
  const removeDate=(code,id)=>{setDates({...dates,[code]:(dates[code]||[]).filter(d=>d.id!==id)});};
  const typeEmojis={termino:"🏁",prueba:"📝",entrega:"📦",nota:"📌"};
  const typeColors={termino:C.rosaDark,prueba:C.orange,entrega:C.calipso,nota:"#888"};
  return(
    <div style={{animation:"slideIn .35s ease-out"}}>
      <h2 className="baloo" style={{fontSize:22,fontWeight:800,color:C.ink,marginBottom:14}}>📅 Mi Horario UCT</h2>
      <ClayCard color={C.calipsoLight} style={{marginBottom:18}}>
        <div className="baloo" style={{fontSize:13,color:C.calipsoDark,fontWeight:700,marginBottom:10}}>✨ Hoy — {fmtDate()}</div>
        {today.blocks.length===0?(
          <div style={{textAlign:"center",padding:16}}>
            <span style={{fontSize:36,display:"block"}}>🎉</span>
            <p style={{color:C.inkMid,marginTop:8,fontSize:14,fontWeight:600}}>¡Día libre, Jose! 😺</p>
          </div>
        ):today.blocks.map((b,i)=>(
          <div key={i} className="clay-sm" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",background:SUBJECTS[b.code]?.color||"white",marginBottom:i<today.blocks.length-1?8:0}}>
            <span style={{fontSize:22}}>{SUBJECTS[b.code]?.emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontWeight:700,fontSize:13,color:C.ink}}>{SUBJECTS[b.code]?.short||b.code}</div>
              <div style={{fontSize:10,color:C.inkMid}}>{b.code} · {b.room}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div className="baloo" style={{fontSize:14,fontWeight:800,color:SUBJECTS[b.code]?.colorDark||C.calipsoDark}}>{b.start}</div>
              <div style={{fontSize:11,color:C.inkLight}}>{b.end}</div>
            </div>
          </div>
        ))}
      </ClayCard>
      <h3 className="baloo" style={{fontSize:14,fontWeight:700,color:C.inkMid,marginBottom:10}}>Semana completa <span style={{fontSize:11,fontWeight:500}}>— toca un día</span></h3>
      {SCHEDULE.map((day,di)=>{
        const isTd=dn[di]===dn[dow-1];
        const isOpen=open===di;
        return(
          <div key={di} style={{marginBottom:10}}>
            <button onClick={()=>setOpen(isOpen?null:di)} className="clay-btn"
              style={{width:"100%",textAlign:"left",background:isTd?`linear-gradient(135deg,${C.calipso}30,${C.mint}40)`:C.white,padding:"13px 16px",border:isTd?`3px solid ${C.calipso}60`:"3px solid rgba(255,255,255,0.8)",borderRadius:isOpen?"18px 18px 0 0":18,display:"flex",alignItems:"center",justifyContent:"space-between",transition:"all .2s var(--bounce)"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <span className="baloo" style={{fontSize:14,fontWeight:800,color:isTd?C.calipsoDark:C.inkMid,minWidth:36}}>{day.day}</span>
                {isTd&&<span className="clay-sm" style={{fontSize:10,background:C.calipso,color:"white",padding:"3px 10px",fontWeight:700,"--bg":C.calipso}}>HOY</span>}
                {day.blocks.length===0&&<span style={{color:C.inkLight,fontSize:12}}>Libre 🎉</span>}
                {!isOpen&&day.blocks.length>0&&(<div style={{display:"flex",gap:4,marginLeft:4}}>{day.blocks.map((b,bi)=><span key={bi} style={{fontSize:16}}>{SUBJECTS[b.code]?.emoji}</span>)}</div>)}
              </div>
              <span style={{fontSize:14,color:C.inkLight,transition:"transform .25s var(--bounce)",transform:isOpen?"rotate(180deg)":"rotate(0)"}}>▼</span>
            </button>
            {isOpen&&(
              <div className="clay" style={{borderTop:"none",borderRadius:"0 0 18px 18px",padding:14,animation:"slideIn .2s ease-out","--bg":C.white}}>
                {day.blocks.length===0?(
                  <div style={{textAlign:"center",padding:20,color:C.inkLight}}>
                    <span style={{fontSize:32,display:"block"}}>🌈</span>
                    <p style={{marginTop:8,fontSize:13,fontWeight:600}}>¡Sin clases!</p>
                    <p style={{fontSize:11,marginTop:2}}>Tiempo para ti, Jose 😺</p>
                  </div>
                ):day.blocks.map((b,bi)=>{
                  const subDates=dates[b.code]||[];
                  const isEditing=editKey===`${di}-${bi}`;
                  return(
                    <div key={bi} className="clay-sm" style={{background:SUBJECTS[b.code]?.color||"white",padding:14,marginBottom:bi<day.blocks.length-1?10:0}}>
                      <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                        <div style={{width:44,height:44,borderRadius:14,background:"rgba(255,255,255,0.7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{SUBJECTS[b.code]?.emoji}</div>
                        <div style={{flex:1}}>
                          <div style={{fontSize:14,fontWeight:700,color:C.ink}}>{SUBJECTS[b.code]?.short||b.code}</div>
                          <div style={{fontSize:11,color:C.inkMid,marginTop:1}}>{SUBJECTS[b.code]?.name}</div>
                        </div>
                      </div>
                      {(()=>{
                        const rm=b.room||"";
                        const edifNames={"01":"FAAD","02":"Diseño","03":"Agustina Hidalgo","04":"Portal Estudiante","05":"Centro Eventos","06":"Templo Jesús Maestro","07":"Ricardo Ferrando","08":"Adalberto Salas","09":"Sala Estudio","10":"Waldo Marchant","11":"Didáctica","12":"Complejo Deportivo","13":"Gimnasio 2","14":"Ruka","15":"Sala Estudio","16":"Huerto Agroecológico"};
                        const edifMatch=rm.match(/^CJP(\d+)/);
                        const salaMatch=rm.match(/_(\d+)/);
                        const edifNum=edifMatch?edifMatch[1]:"";
                        const edifName=edifNames[edifNum]||"Edificio "+edifNum;
                        const piso=salaMatch?salaMatch[1].charAt(0):"—";
                        const sala=salaMatch?salaMatch[1]:"—";
                        return(
                          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:10}}>
                            {[
                              {label:"⏰ HORARIO",val:`${b.start} – ${b.end}`,big:true},
                              {label:"🏢 EDIFICIO",val:edifName,sub:`CJP${edifNum}`},
                              {label:"📍 SALA",val:`Piso ${piso} · Sala ${sala}`},
                              {label:"🏫 CAMPUS",val:"San Juan Pablo II"},
                            ].map((item,k)=>(
                              <div key={k} style={{background:"rgba(255,255,255,0.65)",borderRadius:12,padding:"8px 10px"}}>
                                <div style={{fontSize:9,color:C.inkLight,fontWeight:700,letterSpacing:.5}}>{item.label}</div>
                                <div className={item.big?"baloo":""} style={{fontSize:item.big?13:12,fontWeight:700,color:C.ink,marginTop:2}}>{item.val}</div>
                                {item.sub&&<div style={{fontSize:10,color:C.inkLight}}>{item.sub}</div>}
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                      {subDates.length>0&&(
                        <div style={{marginBottom:8}}>
                          {subDates.map(d=>(
                            <div key={d.id} style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.65)",borderRadius:10,padding:"6px 10px",marginBottom:4}}>
                              <span style={{fontSize:14}}>{typeEmojis[d.type]||"📌"}</span>
                              <div style={{flex:1}}>
                                <span style={{fontSize:12,fontWeight:700,color:typeColors[d.type]||C.inkMid}}>{d.label}</span>
                                <span style={{fontSize:11,color:C.inkLight,marginLeft:6}}>{d.date}</span>
                              </div>
                              <button onClick={()=>removeDate(b.code,d.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:11,opacity:.4,padding:"2px 4px"}}>✕</button>
                            </div>
                          ))}
                        </div>
                      )}
                      {isEditing?(
                        <div style={{background:"rgba(255,255,255,0.7)",borderRadius:14,padding:12}}>
                          <div style={{display:"flex",gap:6,marginBottom:8,flexWrap:"wrap"}}>
                            {[{k:"termino",l:"🏁 Término"},{k:"prueba",l:"📝 Prueba"},{k:"entrega",l:"📦 Entrega"},{k:"nota",l:"📌 Nota"}].map(tp=>(
                              <button key={tp.k} onClick={()=>setEditType(tp.k)} className="clay-btn"
                                style={{padding:"4px 10px",fontSize:11,borderRadius:10,background:editType===tp.k?`${typeColors[tp.k]}20`:"white",border:editType===tp.k?`2.5px solid ${typeColors[tp.k]}`:"2.5px solid rgba(255,255,255,0.8)",fontWeight:editType===tp.k?800:500}}>
                                {tp.l}
                              </button>
                            ))}
                          </div>
                          <div style={{display:"flex",gap:6}}>
                            <input value={editVal} onChange={e=>setEditVal(e.target.value)} placeholder="ej: 28 de junio"
                              style={{flex:1,padding:"8px 12px",border:`2.5px solid ${C.calipsoLight}`,borderRadius:12,fontSize:12,outline:"none"}}
                              onFocus={e=>e.target.style.borderColor=C.calipso}
                              onBlur={e=>e.target.style.borderColor=C.calipsoLight}
                              onKeyDown={e=>e.key==="Enter"&&addDate(b.code)}/>
                            <button onClick={()=>addDate(b.code)} className="clay-btn" style={{padding:"8px 14px",background:C.calipso,color:"white",border:"none",fontSize:12,fontWeight:700}}>✓</button>
                            <button onClick={()=>{setEditKey(null);setEditVal("");}} className="clay-btn" style={{padding:"8px 10px",background:"#f0f0f0",border:"none",fontSize:12}}>✕</button>
                          </div>
                        </div>
                      ):(
                        <button onClick={()=>{setEditKey(`${di}-${bi}`);setEditType("termino");setEditVal("");}} className="clay-btn"
                          style={{width:"100%",padding:"9px 0",background:"rgba(255,255,255,0.55)",border:`2.5px dashed ${C.calipso}60`,fontSize:12,color:C.calipsoDark,fontWeight:600}}>
                          + Agregar fecha o evento
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function TasksView(){
  const[tasks,setTasks]=useState([]);const[nt,setNt]=useState("");const[ns,setNs]=useState("PDIF1101");const[np,setNp]=useState("media");const[ready,setReady]=useState(false);
  useEffect(()=>{const d=DB.get("jose-tasks-v3");if(d)setTasks(d);setReady(true);},[]);
  useEffect(()=>{if(ready)DB.set("jose-tasks-v3",tasks);},[tasks,ready]);
  const add=()=>{if(!nt.trim())return;setTasks(p=>[...p,{id:Date.now(),text:nt.trim(),subject:ns,priority:np,status:"todo"}]);setNt("");};
  const mv=(id,s)=>setTasks(p=>p.map(t=>t.id===id?{...t,status:s}:t));
  const dl=id=>setTasks(p=>p.filter(t=>t.id!==id));
  const cols=[
    {k:"todo",l:"Por hacer",e:"📋",bg:"#FFF3F3",dot:C.rosaDark},
    {k:"doing",l:"En progreso",e:"⚡",bg:C.calipsoLight,dot:C.calipsoDark},
    {k:"done",l:"¡Listo! ✨",e:"🌟",bg:"#F0FFF4",dot:C.greenDark},
  ];
  const pc={alta:C.rosaDark,media:C.goldDark,baja:C.greenDark};
  return(
    <div style={{animation:"slideIn .35s ease-out"}}>
      <h2 className="baloo" style={{fontSize:22,fontWeight:800,color:C.ink,marginBottom:14}}>📋 Mis Tareas</h2>
      <ClayCard color={C.white} style={{marginBottom:18}}>
        <input value={nt} onChange={e=>setNt(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()}
          placeholder="Nueva tarea, Jose..."
          style={{width:"100%",padding:"11px 14px",border:`2.5px solid ${C.calipsoLight}`,borderRadius:14,fontSize:14,outline:"none",background:"white"}}
          onFocus={e=>e.target.style.borderColor=C.calipso}
          onBlur={e=>e.target.style.borderColor=C.calipsoLight}/>
        <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"}}>
          <select value={ns} onChange={e=>setNs(e.target.value)} style={{padding:"8px 10px",borderRadius:12,border:`2.5px solid ${C.calipsoLight}`,fontSize:12,outline:"none",background:"white",maxWidth:180}}>
            {Object.keys(SUBJECTS).map(k=><option key={k} value={k}>{SUBJECTS[k].emoji} {SUBJECTS[k].short}</option>)}
          </select>
          <select value={np} onChange={e=>setNp(e.target.value)} style={{padding:"8px 10px",borderRadius:12,border:`2.5px solid ${C.calipsoLight}`,fontSize:12,outline:"none",background:"white"}}>
            <option value="alta">🔴 Alta</option><option value="media">🟡 Media</option><option value="baja">🟢 Baja</option>
          </select>
          <button onClick={add} className="clay-btn" style={{marginLeft:"auto",padding:"9px 22px",background:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,color:"white",border:"none",fontSize:13,fontWeight:700}}>+ Agregar</button>
        </div>
      </ClayCard>
      {cols.map(col=>{
        const it=tasks.filter(t=>t.status===col.k);
        return(
          <div key={col.k} style={{marginBottom:16}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
              <span style={{fontSize:18}}>{col.e}</span>
              <span className="baloo" style={{fontSize:14,fontWeight:800,color:C.inkMid}}>{col.l}</span>
              <div className="clay-sm" style={{fontSize:11,background:col.bg,padding:"2px 10px",fontWeight:700,color:col.dot,"--bg":col.bg}}>{it.length}</div>
            </div>
            {it.length===0?(
              <div style={{textAlign:"center",padding:"14px 0",color:C.inkLight,fontSize:12}}>{col.k==="done"?"¡Completa tareas y aparecen aquí! 😺":"Sin tareas"}</div>
            ):it.map(t=>(
              <div key={t.id} className="clay-sm" style={{background:SUBJECTS[t.subject]?.color||"white",padding:"12px 14px",marginBottom:8,display:"flex",alignItems:"center",gap:10}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.ink,textDecoration:t.status==="done"?"line-through":"none",opacity:t.status==="done"?.6:1}}>{t.text}</div>
                  <div style={{display:"flex",gap:6,marginTop:5,alignItems:"center"}}>
                    <span style={{fontSize:10,background:"rgba(255,255,255,0.65)",padding:"2px 8px",borderRadius:8,fontWeight:600}}>{SUBJECTS[t.subject]?.emoji} {SUBJECTS[t.subject]?.short||t.subject}</span>
                    <span style={{fontSize:12,color:pc[t.priority]}}>●</span>
                  </div>
                </div>
                <div style={{display:"flex",gap:4,flexShrink:0}}>
                  {col.k!=="todo"&&<button onClick={()=>mv(t.id,"todo")} className="clay-btn" style={{background:"none",border:"none",fontSize:18,padding:4}}>📋</button>}
                  {col.k!=="doing"&&<button onClick={()=>mv(t.id,"doing")} className="clay-btn" style={{background:"none",border:"none",fontSize:18,padding:4}}>⚡</button>}
                  {col.k!=="done"&&<button onClick={()=>mv(t.id,"done")} className="clay-btn" style={{background:"none",border:"none",fontSize:18,padding:4}}>🌟</button>}
                  <button onClick={()=>dl(t.id)} className="clay-btn" style={{background:"none",border:"none",fontSize:16,padding:4,opacity:.4}}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function WellnessView(){
  const[mood,setMood]=useState(null);const[sc,setSc]=useState(SELFCARE.map(s=>({...s,done:false})));const[jn,setJn]=useState("");const[saved,setSaved]=useState(false);const[hist,setHist]=useState([]);const[ready,setReady]=useState(false);
  const tk=new Date().toISOString().split("T")[0];
  useEffect(()=>{const d=DB.get("jose-well-v3");if(d){setHist(d.history||[]);const e=(d.history||[]).find(h=>h.date===tk);if(e){setMood(e.mood);setSc(e.selfCare||SELFCARE.map(s=>({...s,done:false})));setJn(e.journal||"");setSaved(true);}}setReady(true);},[]);
  const save=()=>{const entry={date:tk,mood,selfCare:sc,journal:jn};const nh=[...hist.filter(h=>h.date!==tk),entry].slice(-30);setHist(nh);setSaved(true);DB.set("jose-well-v3",{history:nh});};
  const togSC=i=>{setSc(sc.map((s,j)=>j===i?{...s,done:!s.done}:s));setSaved(false);};
  const dn=sc.filter(s=>s.done).length;
  const cm=mood===null?"😺":mood<=1?"😻":mood<=2?"😸":mood<=3?"🐱":"😿";
  return(
    <div style={{animation:"slideIn .35s ease-out"}}>
      <h2 className="baloo" style={{fontSize:22,fontWeight:800,color:C.ink,marginBottom:14}}>💜 Mi Bienestar</h2>
      <ClayCard color={`linear-gradient(135deg,${C.calipsoLight},${C.rosaLight})`} style={{textAlign:"center",marginBottom:14}}>
        <Michi mood={cm} size={54} msg={mood===null?"¿Cómo estás hoy, Jose?":mood<=1?"¡Me alegra que estés bien! 💕":mood<=2?"¡Día tranquilo! ✨":"Estoy aquí contigo, Jose 🫂"}/>
      </ClayCard>
      <ClayCard color={C.white} style={{marginBottom:12}}>
        <div className="baloo" style={{fontSize:14,fontWeight:800,color:C.ink,marginBottom:12}}>¿Cómo te sientes hoy?</div>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          {MOODS.map((m,i)=>(
            <button key={i} onClick={()=>{setMood(i);setSaved(false);}} className="clay-btn"
              style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"10px 6px",border:mood===i?`3px solid ${m.color}`:"3px solid rgba(255,255,255,0.8)",background:mood===i?`${m.color}25`:C.white,transform:mood===i?"scale(1.12)":"scale(1)",transition:"all .2s var(--bounce)"}}>
              <span style={{fontSize:30}}>{m.emoji}</span>
              <span style={{fontSize:10,color:mood===i?C.ink:C.inkLight,fontWeight:mood===i?800:500}}>{m.label}</span>
            </button>
          ))}
        </div>
      </ClayCard>
      <ClayCard color={C.white} style={{marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <span className="baloo" style={{fontSize:14,fontWeight:800,color:C.ink}}>Autocuidado del día</span>
          <span className="clay-sm" style={{fontSize:12,color:C.calipsoDark,fontWeight:800,"--bg":C.calipsoLight,padding:"3px 10px"}}>{dn}/{sc.length} ⭐</span>
        </div>
        <div style={{background:"#f0f0f0",borderRadius:12,height:10,marginBottom:14,overflow:"hidden"}}>
          <div style={{height:"100%",width:`${(dn/sc.length)*100}%`,background:`linear-gradient(90deg,${C.calipso},${C.rosaDark})`,borderRadius:12,transition:"width .4s var(--bounce)"}} />
        </div>
        <div className="g2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {sc.map((s,i)=>(
            <button key={i} onClick={()=>togSC(i)} className="clay-btn"
              style={{display:"flex",alignItems:"center",gap:10,padding:"11px 13px",background:s.done?C.mint:C.white,border:s.done?`3px solid ${C.greenDark}50`:"3px solid rgba(255,255,255,0.8)",transition:"all .2s var(--bounce)"}}>
              <span style={{fontSize:20}}>{s.done?"✅":s.emoji}</span>
              <span style={{fontSize:12,color:s.done?C.greenDark:C.inkMid,fontWeight:s.done?700:500,textDecoration:s.done?"line-through":"none"}}>{s.label}</span>
            </button>
          ))}
        </div>
      </ClayCard>
      <ClayCard color={C.white} style={{marginBottom:14}}>
        <div className="baloo" style={{fontSize:14,fontWeight:800,color:C.ink,marginBottom:10}}>📝 Mini diario</div>
        <textarea value={jn} onChange={e=>{setJn(e.target.value);setSaved(false);}}
          placeholder="¿Qué quieres recordar de hoy, Jose?"
          style={{width:"100%",minHeight:80,border:`2.5px solid ${C.calipsoLight}`,borderRadius:14,padding:12,fontSize:13,outline:"none",resize:"vertical",lineHeight:1.6,background:"white"}}
          onFocus={e=>e.target.style.borderColor=C.calipso}
          onBlur={e=>e.target.style.borderColor=C.calipsoLight}/>
      </ClayCard>
      <button onClick={save} className="clay-btn"
        style={{width:"100%",padding:15,background:saved?`linear-gradient(135deg,${C.green},${C.greenDark})`:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,color:"white",border:"none",fontSize:14,fontWeight:800,transition:"all .3s var(--bounce)",boxShadow:saved?`0 4px 16px ${C.greenDark}40`:`0 4px 16px ${C.calipso}40`}}>
        {saved?"✅ ¡Guardado, Jose!":"Guardar mi día 💾"}
      </button>
      {hist.length>1&&(
        <div style={{marginTop:16}}>
          <div className="baloo" style={{fontSize:13,fontWeight:700,color:C.inkMid,marginBottom:8}}>Últimos días</div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
            {hist.slice(-7).map((h,i)=>(
              <div key={i} className="clay-sm" style={{textAlign:"center",padding:"6px 10px","--bg":C.white}}>
                <div style={{fontSize:20}}>{MOODS[h.mood]?.emoji||"❓"}</div>
                <div style={{fontSize:9,color:C.inkLight,marginTop:2}}>{h.date.slice(5)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function NotesView(){
  const[notes,setNotes]=useState([]);const[act,setAct]=useState("PDIF1101");const[nn,setNn]=useState("");const[ready,setReady]=useState(false);
  useEffect(()=>{const d=DB.get("jose-notes-v3");if(d)setNotes(d);setReady(true);},[]);
  useEffect(()=>{if(ready)DB.set("jose-notes-v3",notes);},[notes,ready]);
  const add=()=>{if(!nn.trim())return;setNotes(p=>[{id:Date.now(),text:nn.trim(),subject:act,date:new Date().toISOString()},...p]);setNn("");};
  const dl=id=>setNotes(p=>p.filter(n=>n.id!==id));
  const flt=notes.filter(n=>n.subject===act);
  return(
    <div style={{animation:"slideIn .35s ease-out"}}>
      <h2 className="baloo" style={{fontSize:22,fontWeight:800,color:C.ink,marginBottom:14}}>📝 Mis Apuntes</h2>
      <div className="pills" style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
        {Object.entries(SUBJECTS).map(([c,s])=>(
          <button key={c} onClick={()=>setAct(c)} className="clay-btn"
            style={{padding:"7px 13px",background:act===c?s.color:"white",border:act===c?`3px solid ${s.colorDark}50`:"3px solid rgba(255,255,255,0.8)",fontSize:11,fontWeight:act===c?800:600,color:C.ink,display:"flex",alignItems:"center",gap:5,transform:act===c?"scale(1.05)":"scale(1)",transition:"all .2s var(--bounce)"}}>
            {s.emoji} {s.short}
          </button>
        ))}
      </div>
      <div style={{display:"flex",gap:8,marginBottom:14}}>
        <textarea value={nn} onChange={e=>setNn(e.target.value)}
          placeholder={`Apunte de ${SUBJECTS[act]?.short||act}...`}
          style={{flex:1,minHeight:54,border:`2.5px solid ${C.calipsoLight}`,borderRadius:16,padding:12,fontSize:13,outline:"none",resize:"vertical",background:"white"}}
          onFocus={e=>e.target.style.borderColor=C.calipso}
          onBlur={e=>e.target.style.borderColor=C.calipsoLight}
          onKeyDown={e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey))add();}}/>
        <button onClick={add} className="clay-btn" style={{padding:"0 18px",background:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,color:"white",border:"none",fontSize:22,width:52,flexShrink:0}}>+</button>
      </div>
      {flt.length===0?(
        <div style={{textAlign:"center",padding:36,color:C.inkLight}}>
          <span style={{fontSize:44,display:"block",animation:"bounce 2s ease-in-out infinite"}}>📚</span>
          <p style={{fontSize:14,marginTop:12,fontWeight:600}}>Sin apuntes de {SUBJECTS[act]?.short}</p>
          <p style={{fontSize:12,marginTop:4}}>¡Empieza a anotar, Jose! 🌟</p>
        </div>
      ):flt.map(n=>(
        <div key={n.id} className="clay-sm" style={{background:SUBJECTS[n.subject]?.color||"white",padding:"13px 14px",marginBottom:10}}>
          <p style={{fontSize:13,color:C.ink,margin:0,lineHeight:1.6,whiteSpace:"pre-wrap"}}>{n.text}</p>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
            <span style={{fontSize:10,color:C.inkMid,background:"rgba(255,255,255,0.6)",padding:"2px 8px",borderRadius:8}}>
              {new Date(n.date).toLocaleDateString("es-CL",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}
            </span>
            <button onClick={()=>dl(n.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:14,opacity:.4,padding:"2px 4px"}}>🗑</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function MichiStudy(){
  const[tab,setTab]=useState("home");
  const[quote]=useState(QUOTES[Math.floor(Math.random()*QUOTES.length)]);
  const[splash,setSplash]=useState(true);
  useEffect(()=>{const t=setTimeout(()=>setSplash(false),2800);return()=>clearTimeout(t);},[]);

  if(splash)return(
    <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}>
      <style>{CSS}</style>
      <AndySky/>
      <div style={{animation:"bounceIn 0.8s var(--bounce)",textAlign:"center",zIndex:1,padding:"0 24px"}}>
        <div style={{fontSize:90,marginBottom:16,animation:"bounce 2s ease-in-out infinite",filter:"drop-shadow(0 8px 20px rgba(0,0,0,0.2))",display:"block"}}>😺</div>
        <div className="clay" style={{padding:"20px 32px",display:"inline-block","--bg":"rgba(255,255,255,0.85)",animation:"floatUp 0.8s 0.3s ease-out both"}}>
          <h1 className="baloo" style={{fontSize:36,fontWeight:800,color:C.calipsoDark,marginBottom:4}}>MichiStudy</h1>
          <p style={{color:C.inkMid,fontSize:14,fontWeight:600}}>Hecho con 💜 para Jose</p>
        </div>
        <p style={{color:"rgba(255,255,255,0.9)",fontSize:13,fontWeight:600,marginTop:18,textShadow:"0 1px 6px rgba(0,0,0,0.15)",animation:"floatUp 0.8s 0.6s ease-out both",fontStyle:"italic"}}>"¡Al infinito y más allá!" 🚀</p>
        <div style={{display:"flex",gap:14,justifyContent:"center",marginTop:20,animation:"floatUp 0.8s 0.9s ease-out both"}}>
          {["🤠","🚀","😺","⭐","🧸"].map((e,i)=>(
            <span key={i} style={{fontSize:26,animation:`bounce ${1.5+i*.25}s ease-in-out infinite`,animationDelay:`${i*.15}s`,filter:"drop-shadow(0 3px 6px rgba(0,0,0,0.15))"}}>{e}</span>
          ))}
        </div>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",position:"relative"}}>
      <style>{CSS}</style>
      <AndySky/>
      <div className="wrap" style={{position:"relative",zIndex:1}}>
        <div className="hdr clay" style={{padding:"20px 20px 16px",borderRadius:"0 0 24px 24px",marginBottom:4,"--bg":"rgba(255,255,255,0.88)",border:"none",borderBottom:"3px solid rgba(255,255,255,0.9)",boxShadow:"0 4px 24px rgba(0,0,0,0.10), inset 0 2px 6px rgba(255,255,255,0.8)"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div>
              <p style={{fontSize:11,color:C.inkLight,fontWeight:600,letterSpacing:.3}}>{fmtDate()}</p>
              <h1 className="baloo" style={{fontSize:24,fontWeight:800,color:C.ink,marginTop:2}}>{greet()}, <span className="grad-text">Jose</span> 💜</h1>
            </div>
            <div style={{fontSize:40,animation:"bounce 3s ease-in-out infinite",filter:"drop-shadow(0 4px 10px rgba(0,0,0,0.12))"}}>😺</div>
          </div>
          <div className="clay-sm" style={{marginTop:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,"--bg":"rgba(255,255,255,0.7)"}}>
            <span style={{fontSize:18,flexShrink:0}}>🤠</span>
            <p style={{fontSize:12,color:C.inkMid,fontStyle:"italic",lineHeight:1.4,flex:1}}>{quote}</p>
          </div>
        </div>
        <div className="cnt" style={{padding:"16px 20px",background:"rgba(255,255,255,0.65)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",borderRadius:"24px 24px 0 0",marginTop:-2,minHeight:"calc(100vh - 170px)",border:"3px solid rgba(255,255,255,0.75)",borderBottom:"none"}}>
          {tab==="home"&&<Home quote={quote}/>}
          {tab==="schedule"&&<ScheduleView/>}
          {tab==="tasks"&&<TasksView/>}
          {tab==="wellness"&&<WellnessView/>}
          {tab==="notes"&&<NotesView/>}
        </div>
      </div>
      <Nav tab={tab} setTab={setTab}/>
    </div>
  );
}
