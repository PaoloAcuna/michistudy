import { useState, useEffect } from "react";

const C = {
  sky:"#69B8E3",skyLight:"#7EC8ED",
  calipso:"#00BCD4",calipsoDark:"#00838F",calipsoLight:"#B2EBF2",
  rosa:"#F8BBD0",rosaDark:"#EC407A",
  gold:"#FFD54F",green:"#81C784",woody:"#8D6E63",orange:"#FFB74D",
};

const QUOTES = [
  "¡Al infinito y más allá, Jose! 🚀","Hay un amigo en ti... ¡y ese amigo eres tú misma! 💜",
  "Eres más valiente de lo que crees, Jose ✨","Cada día es una nueva aventura en la U 🌟",
  "Los juguetes nunca se rinden... ¡tú tampoco! 🎪","Reach for the sky, Jose! 🤠",
  "Tú eres mi persona favorita, Jose 🧸","La inclusión es tu superpoder 💪🌈",
  "Hoy va a ser un gran día para aprender 📚","¡Woody estaría orgulloso de ti! 🤠⭐",
];

const SUBJECTS = {
  PCE1128:{name:"Desarrollo y Aprendizaje de la Persona",short:"Des. y Aprendizaje",color:"#81C784",emoji:"🌱"},
  PCE1129:{name:"Fundamentos Pedagógicos y Filosóficos",short:"Fund. Pedagógicos",color:C.rosa,emoji:"📖"},
  PDIF1101:{name:"Taller de Diversidad y Construcción de Identidad",short:"Diversidad e Identidad",color:"#B0BEC5",emoji:"🌈"},
  PDIF1102:{name:"Taller Hab. Comunicativas para la Atención a la Diversidad",short:"Hab. Comunicativas",color:"#FFF176",emoji:"💬"},
  PDIF1103:{name:"Necesidades Educativas Especiales Transitorias",short:"NEE Transitorias",color:C.calipso,emoji:"🧩"},
  PDIF1104:{name:"Fundamentos de Educación Especial e Inclusiva",short:"Ed. Especial e Inclusiva",color:C.orange,emoji:"🤝"},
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

const MOODS=[{emoji:"😊",label:"Genial",color:"#81C784"},{emoji:"🙂",label:"Bien",color:C.calipso},{emoji:"😐",label:"Normal",color:"#FFD54F"},{emoji:"😔",label:"Bajón",color:"#FFB74D"},{emoji:"😢",label:"Mal",color:C.rosaDark}];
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
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{font-family:'Nunito',sans-serif}body{overflow-x:hidden}

@keyframes scrollClouds{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

.andy-sky{position:fixed;inset:0;z-index:0;background:linear-gradient(180deg,#5AAED8 0%,#69B8E3 40%,#7EC8ED 100%);overflow:hidden}
.cloud-track{position:absolute;top:0;left:0;width:200%;height:100%;animation:scrollClouds 60s linear infinite}
.cloud{position:absolute;background:white;border-radius:50%}
.cloud::before,.cloud::after{content:'';position:absolute;background:white;border-radius:50%}
.c1{width:150px;height:50px;border-radius:50px}.c1::before{width:70px;height:70px;top:-36px;left:22px}.c1::after{width:52px;height:52px;top:-24px;left:76px}
.c2{width:120px;height:40px;border-radius:40px}.c2::before{width:54px;height:54px;top:-28px;left:18px}.c2::after{width:42px;height:42px;top:-20px;left:60px}
.c3{width:90px;height:32px;border-radius:32px}.c3::before{width:40px;height:40px;top:-20px;left:14px}.c3::after{width:32px;height:32px;top:-14px;left:46px}
.c4{width:65px;height:24px;border-radius:24px}.c4::before{width:30px;height:30px;top:-15px;left:10px}.c4::after{width:24px;height:24px;top:-10px;left:32px}

@keyframes scrollClouds{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@keyframes floatUp{0%{opacity:0;transform:translateY(24px)}100%{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
@keyframes bounce{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}
@keyframes slideIn{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:translateY(0)}}

.glass{background:rgba(255,255,255,0.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.5)}
.wrap{min-height:100vh;position:relative;max-width:480px;margin:0 auto;padding-bottom:80px}

@media(min-width:768px){.wrap{max-width:680px}.g2{grid-template-columns:1fr 1fr!important}.g3{grid-template-columns:1fr 1fr 1fr!important}.cnt{padding:24px 32px!important}.hdr{padding:24px 32px 20px!important}.pills button{padding:8px 16px!important;font-size:12px!important}}
@media(max-width:374px){.wrap{padding-bottom:72px}.cnt{padding:12px 14px!important}.hdr{padding:16px 14px 12px!important}}
@supports(padding-top:env(safe-area-inset-top)){.hdr{padding-top:calc(16px + env(safe-area-inset-top))!important}.bnav{padding-bottom:calc(8px + env(safe-area-inset-bottom))!important}}

::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:${C.calipsoLight};border-radius:3px}
button,input,textarea,select{font-family:'Nunito',sans-serif}button:active{transform:scale(0.96)!important}
`;

function AndySky(){
  const base=[
    {c:"c1",t:"4%",l:"3%",o:.93},{c:"c2",t:"11%",l:"28%",o:.88},
    {c:"c3",t:"19%",l:"14%",o:.85},{c:"c1",t:"25%",l:"35%",o:.91},
    {c:"c4",t:"8%",l:"44%",o:.80},{c:"c2",t:"36%",l:"4%",o:.87},
    {c:"c3",t:"42%",l:"24%",o:.83},{c:"c1",t:"48%",l:"38%",o:.90},
    {c:"c4",t:"33%",l:"18%",o:.78},{c:"c2",t:"58%",l:"9%",o:.86},
    {c:"c3",t:"64%",l:"30%",o:.84},{c:"c1",t:"70%",l:"1%",o:.89},
    {c:"c4",t:"76%",l:"22%",o:.80},{c:"c2",t:"82%",l:"34%",o:.85},
    {c:"c3",t:"90%",l:"11%",o:.82},{c:"c4",t:"94%",l:"40%",o:.79},
  ];
  return(<div className="andy-sky"><div className="cloud-track">
    {base.map((x,i)=><div key={"a"+i} className={`cloud ${x.c}`} style={{top:x.t,left:x.l,opacity:x.o}}/>)}
    {base.map((x,i)=><div key={"b"+i} className={`cloud ${x.c}`} style={{top:x.t,left:`calc(50% + ${x.l})`,opacity:x.o}}/>)}
  </div></div>);
}

function Michi({mood,size=48,msg}){
  return(<div style={{textAlign:"center"}}><div style={{fontSize:size,animation:"bounce 3s ease-in-out infinite",filter:"drop-shadow(0 4px 8px rgba(0,0,0,0.1))",cursor:"pointer"}}>{mood||"😺"}</div>{msg&&<div style={{background:"white",border:`2px solid ${C.calipsoLight}`,borderRadius:16,padding:"6px 14px",fontSize:12,color:C.calipsoDark,marginTop:6,display:"inline-block",maxWidth:220,boxShadow:"0 2px 8px rgba(0,188,212,0.12)"}}>{msg}</div>}</div>);
}

function Nav({tab,setTab}){
  const items=[{id:"home",icon:"🏠",l:"Inicio"},{id:"schedule",icon:"📅",l:"Horario"},{id:"tasks",icon:"📋",l:"Tareas"},{id:"wellness",icon:"💜",l:"Bienestar"},{id:"notes",icon:"📝",l:"Apuntes"}];
  return(<div className="bnav glass" style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:680,display:"flex",padding:"4px 8px 8px",zIndex:10,borderTop:"1px solid rgba(110,184,227,0.2)",borderRadius:"16px 16px 0 0"}}>
    {items.map(it=><button key={it.id} onClick={()=>setTab(it.id)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2,padding:"8px 4px",border:"none",borderRadius:12,cursor:"pointer",background:tab===it.id?`linear-gradient(135deg,${C.calipso}18,${C.rosa}22)`:"transparent",transition:"all .25s",transform:tab===it.id?"scale(1.06)":"scale(1)"}}><span style={{fontSize:20}}>{it.icon}</span><span style={{fontSize:10,fontWeight:tab===it.id?700:500,color:tab===it.id?C.calipsoDark:"#999",letterSpacing:.3}}>{it.l}</span></button>)}
  </div>);
}

function Home({quote}){
  const today=todaySched();const now=new Date();
  const next=today.blocks.find(b=>{const[h,m]=b.end.split(":").map(Number);const e=new Date();e.setHours(h,m,0);return now<e;});
  return(<div style={{animation:"slideIn .35s ease-out"}}>
    {/* Next class hero */}
    <div style={{background:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,borderRadius:20,padding:"20px 20px 18px",color:"white",marginBottom:14,boxShadow:`0 4px 20px ${C.calipso}35`,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:-16,right:-10,fontSize:72,opacity:.12}}>📚</div>
      <p style={{fontSize:11,opacity:.8,fontWeight:700,textTransform:"uppercase",letterSpacing:1}}>{next?"Próxima clase":today.blocks.length>0?"Clases terminadas":"Sin clases hoy"}</p>
      {next?(<><h3 style={{fontSize:20,fontWeight:800,marginTop:4}}>{SUBJECTS[next.code]?.short||next.code}</h3><p style={{fontSize:11,opacity:.8,marginTop:2}}>{next.code}</p><p style={{fontSize:13,opacity:.9,marginTop:4}}>🕐 {next.start} – {next.end} · {next.room}</p></>):(<h3 style={{fontSize:20,fontWeight:700,marginTop:4}}>{today.blocks.length>0?"¡Bien hecho! 🎉":"¡Día libre! 🌈"}</h3>)}
    </div>

    {/* Stats - glass style */}
    <div className="g2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
      <div style={{background:"rgba(255,255,255,0.55)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",borderRadius:16,padding:16,textAlign:"center",border:"1px solid rgba(255,255,255,0.6)",boxShadow:"0 2px 12px rgba(0,188,212,0.08)"}}>
        <div style={{fontSize:26}}>📅</div>
        <div style={{fontSize:22,fontWeight:800,color:C.calipsoDark}}>{today.blocks.length}</div>
        <div style={{fontSize:11,color:"#667"}}>Clases hoy</div>
      </div>
      <div style={{background:"rgba(255,255,255,0.55)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",borderRadius:16,padding:16,textAlign:"center",border:"1px solid rgba(255,255,255,0.6)",boxShadow:"0 2px 12px rgba(255,213,79,0.1)"}}>
        <div style={{fontSize:26}}>⭐</div>
        <div style={{fontSize:22,fontWeight:800,color:C.gold}}>{6}</div>
        <div style={{fontSize:11,color:"#667"}}>Ramos</div>
      </div>
    </div>

    {/* Today classes */}
    {today.blocks.length>0&&<div style={{marginBottom:14}}>
      <h3 style={{fontSize:14,fontWeight:700,color:"#556",marginBottom:8}}>Hoy en la UCT</h3>
      {today.blocks.map((b,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",background:"rgba(255,255,255,0.6)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",borderRadius:12,marginBottom:6,borderLeft:`4px solid ${SUBJECTS[b.code]?.color||"#ccc"}`,boxShadow:"0 1px 6px rgba(0,0,0,0.04)",border:"1px solid rgba(255,255,255,0.5)"}}>
        <span style={{fontSize:18}}>{SUBJECTS[b.code]?.emoji}</span>
        <div style={{flex:1}}><div style={{fontSize:13,fontWeight:600,color:"#333"}}>{SUBJECTS[b.code]?.short||b.code}</div><div style={{fontSize:10,color:"#778"}}>{b.code} · {b.room}</div></div>
        <span style={{fontSize:12,color:C.calipsoDark,fontWeight:600}}>{b.start}</span>
      </div>)}
    </div>}

    {/* Toy Story corner */}
    <div style={{background:`linear-gradient(135deg,rgba(248,187,208,0.35),rgba(255,213,79,0.2))`,backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",borderRadius:16,padding:16,display:"flex",alignItems:"center",gap:14,border:"1px solid rgba(248,187,208,0.4)",marginBottom:14,boxShadow:"0 2px 12px rgba(248,187,208,0.1)"}}>
      <div style={{fontSize:36}}>🧸</div>
      <div><p style={{fontSize:13,fontWeight:700,color:C.woody}}>Rincón Toy Story</p><p style={{fontSize:12,color:"#667",lineHeight:1.4,marginTop:2}}>{quote}</p></div>
    </div>

    {/* Subjects list */}
    <h3 style={{fontSize:14,fontWeight:700,color:"#556",marginBottom:8}}>Mis ramos — 1er semestre</h3>
    <div style={{display:"flex",flexDirection:"column",gap:6}}>
      {Object.entries(SUBJECTS).map(([c,s])=><div key={c} style={{background:"rgba(255,255,255,0.55)",backdropFilter:"blur(6px)",WebkitBackdropFilter:"blur(6px)",borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:12,borderLeft:`4px solid ${s.color}`,boxShadow:"0 1px 6px rgba(0,0,0,0.03)",border:"1px solid rgba(255,255,255,0.5)"}}>
        <span style={{fontSize:20}}>{s.emoji}</span>
        <div style={{flex:1}}><div style={{fontSize:12,fontWeight:700,color:"#444"}}>{s.short}</div><div style={{fontSize:10,color:"#889"}}>{c}</div></div>
      </div>)}
    </div>
  </div>);
}

function ScheduleView(){
  const today=todaySched();const dow=new Date().getDay();const dn=["LUN","MAR","MIÉ","JUE","VIE","SÁB"];
  const dnFull=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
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
    const k=code;
    const prev=dates[k]||[];
    const nd={id:Date.now(),type:editType,date:editVal,label:editType==="termino"?"Fecha término":editType==="prueba"?"Prueba":editType==="entrega"?"Entrega":"Nota"};
    const updated={...dates,[k]:[...prev,nd]};
    setDates(updated);setEditKey(null);setEditVal("");
  };
  const removeDate=(code,id)=>{
    const updated={...dates,[code]:(dates[code]||[]).filter(d=>d.id!==id)};
    setDates(updated);
  };

  const typeEmojis={termino:"🏁",prueba:"📝",entrega:"📦",nota:"📌"};
  const typeColors={termino:C.rosaDark,prueba:C.orange,entrega:C.calipso,nota:"#888"};

  return(<div style={{animation:"slideIn .35s ease-out"}}>
    <h2 style={{fontSize:18,fontWeight:700,color:C.calipsoDark,marginBottom:14}}>📅 Mi Horario UCT</h2>

    {/* Today highlight */}
    <div style={{background:`linear-gradient(135deg,${C.calipso}12,${C.rosa}08)`,borderRadius:16,padding:16,marginBottom:18,border:`1px solid ${C.calipsoLight}`}}>
      <div style={{fontSize:13,color:C.calipsoDark,fontWeight:600,marginBottom:8}}>✨ Hoy — {fmtDate()}</div>
      {today.blocks.length===0?<div style={{textAlign:"center",padding:12}}><span style={{fontSize:32}}>🎉</span><p style={{color:"#888",marginTop:8,fontSize:14}}>¡Día libre, Jose! 😺</p></div>:
      today.blocks.map((b,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",background:"white",borderRadius:12,marginBottom:i<today.blocks.length-1?8:0,borderLeft:`4px solid ${SUBJECTS[b.code]?.color||"#ccc"}`,boxShadow:"0 1px 4px rgba(0,0,0,0.06)"}}><span style={{fontSize:20}}>{SUBJECTS[b.code]?.emoji}</span><div style={{flex:1}}><div style={{fontWeight:600,fontSize:13,color:"#333"}}>{SUBJECTS[b.code]?.short||b.code}</div><div style={{fontSize:10,color:"#aaa"}}>{b.code} · {b.room}</div></div><div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:600,color:C.calipsoDark}}>{b.start}</div><div style={{fontSize:11,color:"#aaa"}}>{b.end}</div></div></div>)}
    </div>

    {/* Expandable week */}
    <h3 style={{fontSize:14,fontWeight:600,color:"#888",marginBottom:10}}>Semana completa <span style={{fontSize:11,fontWeight:400}}>(toca un día para ver detalles)</span></h3>
    {SCHEDULE.map((day,di)=>{
      const isTd=dn[di]===dn[dow-1];
      const isOpen=open===di;
      return(<div key={di} style={{marginBottom:8}}>
        {/* Day header - clickable */}
        <button onClick={()=>setOpen(isOpen?null:di)} style={{width:"100%",textAlign:"left",background:isTd?`${C.calipso}08`:"white",borderRadius:isOpen?"12px 12px 0 0":12,padding:"12px 14px",border:isTd?`1.5px solid ${C.calipso}40`:"1px solid #f0f0f0",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",transition:"all .2s"}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:13,fontWeight:700,color:isTd?C.calipsoDark:"#555"}}>{day.day}</span>
            {isTd&&<span style={{fontSize:10,background:C.calipso,color:"white",padding:"1px 8px",borderRadius:8}}>HOY</span>}
            {day.blocks.length===0&&<span style={{fontWeight:400,color:"#bbb",fontSize:12}}>Libre 🎉</span>}
            {!isOpen&&day.blocks.length>0&&<div style={{display:"flex",gap:3,marginLeft:4}}>{day.blocks.map((b,bi)=><span key={bi} style={{fontSize:14}}>{SUBJECTS[b.code]?.emoji}</span>)}</div>}
          </div>
          <span style={{fontSize:14,color:"#bbb",transition:"transform .2s",transform:isOpen?"rotate(180deg)":"rotate(0)"}}>▼</span>
        </button>

        {/* Expanded detail */}
        {isOpen&&<div style={{background:"white",border:isTd?`1.5px solid ${C.calipso}40`:"1px solid #f0f0f0",borderTop:"none",borderRadius:"0 0 12px 12px",padding:14,animation:"slideIn .2s ease-out"}}>
          {day.blocks.length===0?<div style={{textAlign:"center",padding:16,color:"#bbb"}}><span style={{fontSize:28}}>🌈</span><p style={{marginTop:6,fontSize:13}}>¡Sin clases este día!</p><p style={{fontSize:11}}>Tiempo para ti, Jose 😺</p></div>:
          day.blocks.map((b,bi)=>{
            const subDates=dates[b.code]||[];
            const isEditing=editKey===`${di}-${bi}`;
            return(<div key={bi} style={{background:"#fafafa",borderRadius:14,padding:14,marginBottom:bi<day.blocks.length-1?10:0,borderLeft:`4px solid ${SUBJECTS[b.code]?.color||"#ccc"}`}}>
              {/* Subject header */}
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                <span style={{fontSize:22}}>{SUBJECTS[b.code]?.emoji}</span>
                <div style={{flex:1}}>
                  <div style={{fontSize:14,fontWeight:700,color:"#333"}}>{SUBJECTS[b.code]?.short||b.code}</div>
                  <div style={{fontSize:11,color:"#888",marginTop:1}}>{SUBJECTS[b.code]?.name}</div>
                </div>
              </div>
              {/* Details grid - decoded room */}
              {(()=>{
                const rm=b.room||"";
                const edifNames={"01":"FAAD","02":"Diseño","03":"Agustina Hidalgo","04":"Portal del Estudiante","05":"Centro Eventos","06":"Templo Jesús Maestro","07":"Ricardo Ferrando","08":"Adalberto Salas","09":"Sala de Estudio","10":"Waldo Marchant","11":"Didáctica","12":"Complejo Deportivo","13":"Gimnasio 2","14":"Ruka","15":"Sala de Estudio","16":"Huerto Agroecológico"};
                const edifMatch=rm.match(/^CJP(\d+)/);
                const salaMatch=rm.match(/_(\d+)/);
                const edifNum=edifMatch?edifMatch[1]:"";
                const edifName=edifNames[edifNum]||"Edificio "+edifNum;
                const piso=salaMatch?salaMatch[1].charAt(0):"—";
                const sala=salaMatch?salaMatch[1]:"—";
                return(<div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:8}}>
                  <div style={{background:"white",borderRadius:10,padding:"8px 10px"}}>
                    <div style={{fontSize:10,color:"#aaa",fontWeight:600}}>⏰ HORARIO</div>
                    <div style={{fontSize:13,fontWeight:700,color:C.calipsoDark}}>{b.start} – {b.end}</div>
                  </div>
                  <div style={{background:"white",borderRadius:10,padding:"8px 10px"}}>
                    <div style={{fontSize:10,color:"#aaa",fontWeight:600}}>🏢 EDIFICIO</div>
                    <div style={{fontSize:12,fontWeight:700,color:"#555"}}>{edifName}</div>
                    <div style={{fontSize:10,color:"#aaa"}}>CJP{edifNum}</div>
                  </div>
                  <div style={{background:"white",borderRadius:10,padding:"8px 10px"}}>
                    <div style={{fontSize:10,color:"#aaa",fontWeight:600}}>📍 PISO + SALA</div>
                    <div style={{fontSize:13,fontWeight:700,color:"#555"}}>Piso {piso} · Sala {sala}</div>
                  </div>
                  <div style={{background:"white",borderRadius:10,padding:"8px 10px"}}>
                    <div style={{fontSize:10,color:"#aaa",fontWeight:600}}>🏫 CAMPUS</div>
                    <div style={{fontSize:11,fontWeight:600,color:"#555"}}>San Juan Pablo II</div>
                  </div>
                </div>);
              })()}

              {/* Dates/events for this subject */}
              {subDates.length>0&&<div style={{marginBottom:8}}>
                {subDates.map(d=><div key={d.id} style={{display:"flex",alignItems:"center",gap:8,background:"white",borderRadius:10,padding:"6px 10px",marginBottom:4}}>
                  <span style={{fontSize:14}}>{typeEmojis[d.type]||"📌"}</span>
                  <div style={{flex:1}}>
                    <span style={{fontSize:12,fontWeight:600,color:typeColors[d.type]||"#555"}}>{d.label}</span>
                    <span style={{fontSize:11,color:"#888",marginLeft:6}}>{d.date}</span>
                  </div>
                  <button onClick={()=>removeDate(b.code,d.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:11,opacity:.4}}>✕</button>
                </div>)}
              </div>}

              {/* Add date button / form */}
              {isEditing?<div style={{background:"white",borderRadius:10,padding:10}}>
                <div style={{display:"flex",gap:6,marginBottom:6}}>
                  {[{k:"termino",l:"🏁 Término"},{k:"prueba",l:"📝 Prueba"},{k:"entrega",l:"📦 Entrega"},{k:"nota",l:"📌 Nota"}].map(tp=><button key={tp.k} onClick={()=>setEditType(tp.k)} style={{padding:"4px 10px",fontSize:11,borderRadius:8,border:editType===tp.k?`1.5px solid ${typeColors[tp.k]}`:"1.5px solid #eee",background:editType===tp.k?`${typeColors[tp.k]}12`:"transparent",cursor:"pointer",fontWeight:editType===tp.k?700:400}}>{tp.l}</button>)}
                </div>
                <div style={{display:"flex",gap:6}}>
                  <input value={editVal} onChange={e=>setEditVal(e.target.value)} placeholder="ej: 28 de junio" style={{flex:1,padding:"8px 10px",border:"1.5px solid #eee",borderRadius:10,fontSize:12,outline:"none"}} onFocus={e=>e.target.style.borderColor=C.calipso} onBlur={e=>e.target.style.borderColor="#eee"} onKeyDown={e=>e.key==="Enter"&&addDate(b.code)}/>
                  <button onClick={()=>addDate(b.code)} style={{padding:"8px 14px",background:C.calipso,color:"white",border:"none",borderRadius:10,fontSize:12,fontWeight:600,cursor:"pointer"}}>✓</button>
                  <button onClick={()=>{setEditKey(null);setEditVal("");}} style={{padding:"8px 10px",background:"#f0f0f0",border:"none",borderRadius:10,fontSize:12,cursor:"pointer"}}>✕</button>
                </div>
              </div>:
              <button onClick={()=>{setEditKey(`${di}-${bi}`);setEditType("termino");setEditVal("");}} style={{width:"100%",padding:"8px 0",background:"none",border:`1.5px dashed ${C.calipsoLight}`,borderRadius:10,cursor:"pointer",fontSize:12,color:C.calipsoDark,fontWeight:500}}>+ Agregar fecha o evento</button>}
            </div>);
          })}
        </div>}
      </div>);
    })}
  </div>);
}

function TasksView(){
  const[tasks,setTasks]=useState([]);const[nt,setNt]=useState("");const[ns,setNs]=useState("PDIF1101");const[np,setNp]=useState("media");const[ready,setReady]=useState(false);
  useEffect(()=>{const d=DB.get("jose-tasks-v3");if(d)setTasks(d);setReady(true);},[]);
  useEffect(()=>{if(ready)DB.set("jose-tasks-v3",tasks);},[tasks,ready]);
  const add=()=>{if(!nt.trim())return;setTasks(p=>[...p,{id:Date.now(),text:nt.trim(),subject:ns,priority:np,status:"todo"}]);setNt("");};
  const mv=(id,s)=>setTasks(p=>p.map(t=>t.id===id?{...t,status:s}:t));
  const dl=id=>setTasks(p=>p.filter(t=>t.id!==id));
  const cols=[{k:"todo",l:"Por hacer",e:"📋",c:C.rosa},{k:"doing",l:"En progreso",e:"⚡",c:C.calipso},{k:"done",l:"¡Listo!",e:"✅",c:C.green}];
  const pc={alta:"#EF5350",media:"#FFB74D",baja:"#81C784"};const mb={background:"none",border:"none",cursor:"pointer",fontSize:16,padding:2};
  return(<div style={{animation:"slideIn .35s ease-out"}}>
    <h2 style={{fontSize:18,fontWeight:700,color:C.calipsoDark,marginBottom:14}}>📋 Mis Tareas</h2>
    <div style={{background:"white",borderRadius:16,padding:14,marginBottom:18,border:`1px solid ${C.calipsoLight}`,boxShadow:`0 2px 8px ${C.calipso}08`}}>
      <input value={nt} onChange={e=>setNt(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Nueva tarea, Jose..." style={{width:"100%",padding:"10px 14px",border:"1.5px solid #eee",borderRadius:12,fontSize:14,outline:"none"}} onFocus={e=>e.target.style.borderColor=C.calipso} onBlur={e=>e.target.style.borderColor="#eee"}/>
      <div style={{display:"flex",gap:8,marginTop:10,flexWrap:"wrap",alignItems:"center"}}>
        <select value={ns} onChange={e=>setNs(e.target.value)} style={{padding:"6px 10px",borderRadius:10,border:"1.5px solid #eee",fontSize:12,outline:"none",maxWidth:180}}>{Object.keys(SUBJECTS).map(k=><option key={k} value={k}>{SUBJECTS[k].emoji} {SUBJECTS[k].short}</option>)}</select>
        <select value={np} onChange={e=>setNp(e.target.value)} style={{padding:"6px 10px",borderRadius:10,border:"1.5px solid #eee",fontSize:12,outline:"none"}}><option value="alta">🔴 Alta</option><option value="media">🟡 Media</option><option value="baja">🟢 Baja</option></select>
        <button onClick={add} style={{marginLeft:"auto",padding:"8px 20px",background:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,color:"white",border:"none",borderRadius:12,fontSize:13,fontWeight:600,cursor:"pointer",boxShadow:`0 2px 8px ${C.calipso}40`}}>+ Agregar</button>
      </div>
    </div>
    {cols.map(col=>{const it=tasks.filter(t=>t.status===col.k);return(<div key={col.k} style={{marginBottom:14}}>
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:8}}><span>{col.e}</span><span style={{fontSize:13,fontWeight:700,color:"#555"}}>{col.l}</span><span style={{fontSize:11,background:`${col.c}30`,color:"#666",padding:"1px 8px",borderRadius:10}}>{it.length}</span></div>
      {it.length===0?<div style={{fontSize:12,color:"#ccc",padding:"8px 0",textAlign:"center"}}>{col.k==="done"?"¡Completa tareas! 😺":"Sin tareas"}</div>:
      it.map(t=><div key={t.id} style={{background:"white",borderRadius:12,padding:"10px 12px",marginBottom:6,borderLeft:`3px solid ${SUBJECTS[t.subject]?.color||"#ccc"}`,display:"flex",alignItems:"center",gap:10,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}>
        <div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:"#333",textDecoration:t.status==="done"?"line-through":"none",opacity:t.status==="done"?.6:1}}>{t.text}</div><div style={{display:"flex",gap:6,marginTop:4,alignItems:"center"}}><span style={{fontSize:10,background:`${SUBJECTS[t.subject]?.color}25`,padding:"1px 6px",borderRadius:6}}>{SUBJECTS[t.subject]?.emoji} {SUBJECTS[t.subject]?.short||t.subject}</span><span style={{fontSize:10,color:pc[t.priority]}}>●</span></div></div>
        <div style={{display:"flex",gap:3}}>{col.k!=="todo"&&<button onClick={()=>mv(t.id,"todo")} style={mb}>📋</button>}{col.k!=="doing"&&<button onClick={()=>mv(t.id,"doing")} style={mb}>⚡</button>}{col.k!=="done"&&<button onClick={()=>mv(t.id,"done")} style={mb}>✅</button>}<button onClick={()=>dl(t.id)} style={{...mb,opacity:.4}}>🗑</button></div>
      </div>)}
    </div>);})}
  </div>);
}

function WellnessView(){
  const[mood,setMood]=useState(null);const[sc,setSc]=useState(SELFCARE.map(s=>({...s,done:false})));const[jn,setJn]=useState("");const[saved,setSaved]=useState(false);const[hist,setHist]=useState([]);const[ready,setReady]=useState(false);
  const tk=new Date().toISOString().split("T")[0];
  useEffect(()=>{const d=DB.get("jose-well-v3");if(d){setHist(d.history||[]);const e=(d.history||[]).find(h=>h.date===tk);if(e){setMood(e.mood);setSc(e.selfCare||SELFCARE.map(s=>({...s,done:false})));setJn(e.journal||"");setSaved(true);}}setReady(true);},[]);
  const save=()=>{const entry={date:tk,mood,selfCare:sc,journal:jn};const nh=[...hist.filter(h=>h.date!==tk),entry].slice(-30);setHist(nh);setSaved(true);DB.set("jose-well-v3",{history:nh});};
  const togSC=i=>{setSc(sc.map((s,j)=>j===i?{...s,done:!s.done}:s));setSaved(false);};
  const dn=sc.filter(s=>s.done).length;const cm=mood===null?"😺":mood<=1?"😻":mood<=2?"😸":mood<=3?"🐱":"😿";
  return(<div style={{animation:"slideIn .35s ease-out"}}>
    <h2 style={{fontSize:18,fontWeight:700,color:C.calipsoDark,marginBottom:14}}>💜 Mi Bienestar</h2>
    <div style={{textAlign:"center",background:`linear-gradient(135deg,${C.calipso}10,${C.rosa}15)`,borderRadius:20,padding:20,marginBottom:16}}>
      <Michi mood={cm} size={50} msg={mood===null?"¿Cómo estás hoy, Jose?":mood<=1?"¡Me alegra que estés bien! 💕":mood<=2?"¡Día tranquilo! ✨":"Estoy aquí contigo, Jose 🫂"}/>
    </div>
    <div style={{background:"white",borderRadius:16,padding:16,marginBottom:12,border:"1px solid #f0f0f0"}}>
      <div style={{fontSize:13,fontWeight:600,color:"#555",marginBottom:10}}>¿Cómo te sientes hoy?</div>
      <div style={{display:"flex",justifyContent:"space-between"}}>{MOODS.map((m,i)=><button key={i} onClick={()=>{setMood(i);setSaved(false);}} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"8px 6px",border:mood===i?`2px solid ${m.color}`:"2px solid transparent",background:mood===i?`${m.color}15`:"transparent",borderRadius:14,cursor:"pointer",transition:"all .2s",transform:mood===i?"scale(1.1)":"scale(1)"}}><span style={{fontSize:28}}>{m.emoji}</span><span style={{fontSize:10,color:"#888",fontWeight:mood===i?700:400}}>{m.label}</span></button>)}</div>
    </div>
    <div style={{background:"white",borderRadius:16,padding:16,marginBottom:12,border:"1px solid #f0f0f0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><span style={{fontSize:13,fontWeight:600,color:"#555"}}>Autocuidado del día</span><span style={{fontSize:11,color:C.calipsoDark,fontWeight:600}}>{dn}/{sc.length} ⭐</span></div>
      <div style={{background:"#f0f0f0",borderRadius:10,height:6,marginBottom:12,overflow:"hidden"}}><div style={{height:"100%",width:`${(dn/sc.length)*100}%`,background:`linear-gradient(90deg,${C.calipso},${C.rosaDark})`,borderRadius:10,transition:"width .4s"}}/></div>
      <div className="g2" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>{sc.map((s,i)=><button key={i} onClick={()=>togSC(i)} style={{display:"flex",alignItems:"center",gap:8,padding:"10px 12px",background:s.done?`${C.green}15`:"#fafafa",border:s.done?`1.5px solid ${C.green}50`:"1.5px solid #f0f0f0",borderRadius:12,cursor:"pointer",transition:"all .2s"}}><span style={{fontSize:18}}>{s.done?"✅":s.emoji}</span><span style={{fontSize:12,color:s.done?C.green:"#666",fontWeight:s.done?600:400,textDecoration:s.done?"line-through":"none"}}>{s.label}</span></button>)}</div>
    </div>
    <div style={{background:"white",borderRadius:16,padding:16,marginBottom:12,border:"1px solid #f0f0f0"}}>
      <div style={{fontSize:13,fontWeight:600,color:"#555",marginBottom:8}}>📝 Mini diario</div>
      <textarea value={jn} onChange={e=>{setJn(e.target.value);setSaved(false);}} placeholder="¿Qué quieres recordar de hoy, Jose?" style={{width:"100%",minHeight:70,border:"1.5px solid #eee",borderRadius:12,padding:12,fontSize:13,outline:"none",resize:"vertical",lineHeight:1.5}} onFocus={e=>e.target.style.borderColor=C.calipso} onBlur={e=>e.target.style.borderColor="#eee"}/>
    </div>
    <button onClick={save} style={{width:"100%",padding:14,background:saved?C.green:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,color:"white",border:"none",borderRadius:14,fontSize:14,fontWeight:700,cursor:"pointer",boxShadow:`0 3px 12px ${saved?C.green:C.calipso}30`,transition:"all .3s"}}>{saved?"✅ Guardado":"Guardar mi día 💾"}</button>
    {hist.length>1&&<div style={{marginTop:16}}><div style={{fontSize:13,fontWeight:600,color:"#888",marginBottom:8}}>Últimos días</div><div style={{display:"flex",gap:4,flexWrap:"wrap"}}>{hist.slice(-7).map((h,i)=><div key={i} style={{textAlign:"center",padding:"4px 8px",background:"white",borderRadius:10,border:"1px solid #f0f0f0"}}><div style={{fontSize:18}}>{MOODS[h.mood]?.emoji||"❓"}</div><div style={{fontSize:9,color:"#bbb"}}>{h.date.slice(5)}</div></div>)}</div></div>}
  </div>);
}

function NotesView(){
  const[notes,setNotes]=useState([]);const[act,setAct]=useState("PDIF1101");const[nn,setNn]=useState("");const[ready,setReady]=useState(false);
  useEffect(()=>{const d=DB.get("jose-notes-v3");if(d)setNotes(d);setReady(true);},[]);
  useEffect(()=>{if(ready)DB.set("jose-notes-v3",notes);},[notes,ready]);
  const add=()=>{if(!nn.trim())return;setNotes(p=>[{id:Date.now(),text:nn.trim(),subject:act,date:new Date().toISOString()},...p]);setNn("");};
  const dl=id=>setNotes(p=>p.filter(n=>n.id!==id));const flt=notes.filter(n=>n.subject===act);
  return(<div style={{animation:"slideIn .35s ease-out"}}>
    <h2 style={{fontSize:18,fontWeight:700,color:C.calipsoDark,marginBottom:14}}>📝 Mis Apuntes</h2>
    <div className="pills" style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>
      {Object.entries(SUBJECTS).map(([c,s])=><button key={c} onClick={()=>setAct(c)} style={{padding:"6px 12px",border:act===c?`2px solid ${s.color}`:"2px solid transparent",background:act===c?`${s.color}25`:"#f5f5f5",borderRadius:20,cursor:"pointer",fontSize:11,fontWeight:act===c?700:500,color:"#555",transition:"all .2s",display:"flex",alignItems:"center",gap:4}}>{s.emoji} {s.short}</button>)}
    </div>
    <div style={{display:"flex",gap:8,marginBottom:14}}>
      <textarea value={nn} onChange={e=>setNn(e.target.value)} placeholder={`Apunte de ${SUBJECTS[act]?.short||act}...`} style={{flex:1,minHeight:50,border:"1.5px solid #eee",borderRadius:12,padding:12,fontSize:13,outline:"none",resize:"vertical"}} onFocus={e=>e.target.style.borderColor=C.calipso} onBlur={e=>e.target.style.borderColor="#eee"} onKeyDown={e=>{if(e.key==="Enter"&&(e.metaKey||e.ctrlKey))add();}}/>
      <button onClick={add} style={{padding:"0 18px",background:`linear-gradient(135deg,${C.calipso},${C.calipsoDark})`,color:"white",border:"none",borderRadius:12,fontSize:18,cursor:"pointer",boxShadow:`0 2px 8px ${C.calipso}30`}}>+</button>
    </div>
    {flt.length===0?<div style={{textAlign:"center",padding:30,color:"#ccc"}}><span style={{fontSize:40,display:"block",marginBottom:8}}>📚</span><p style={{fontSize:13}}>Sin apuntes de {SUBJECTS[act]?.short}</p><p style={{fontSize:11}}>¡Empieza a anotar, Jose!</p></div>:
    flt.map(n=><div key={n.id} style={{background:"white",borderRadius:12,padding:"12px 14px",marginBottom:8,borderLeft:`3px solid ${SUBJECTS[n.subject]?.color||"#ccc"}`,boxShadow:"0 1px 4px rgba(0,0,0,0.04)"}}><p style={{fontSize:13,color:"#444",margin:0,lineHeight:1.5,whiteSpace:"pre-wrap"}}>{n.text}</p><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:6}}><span style={{fontSize:10,color:"#bbb"}}>{new Date(n.date).toLocaleDateString("es-CL",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span><button onClick={()=>dl(n.id)} style={{background:"none",border:"none",cursor:"pointer",fontSize:12,opacity:.4}}>🗑</button></div></div>)}
  </div>);
}

export default function MichiStudy(){
  const[tab,setTab]=useState("home");const[quote]=useState(QUOTES[Math.floor(Math.random()*QUOTES.length)]);const[splash,setSplash]=useState(true);
  useEffect(()=>{const t=setTimeout(()=>setSplash(false),2800);return()=>clearTimeout(t);},[]);
  if(splash)return(<div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden"}}><style>{CSS}</style><AndySky/><div style={{animation:"floatUp 1s ease-out",textAlign:"center",zIndex:1}}><div style={{fontSize:80,marginBottom:16,animation:"pulse 2s ease-in-out infinite",filter:"drop-shadow(0 6px 16px rgba(0,0,0,0.15))"}}>😺</div><h1 style={{fontSize:34,fontWeight:900,color:"white",textShadow:"0 3px 16px rgba(0,0,0,0.18)",marginBottom:8}}>MichiStudy</h1><p style={{color:"white",fontSize:15,fontWeight:600,textShadow:"0 1px 6px rgba(0,0,0,0.12)"}}>Hecho con 💜 para Jose</p><p style={{color:"rgba(255,255,255,0.85)",fontSize:12,marginTop:14,fontStyle:"italic"}}>"¡Al infinito y más allá!" 🚀</p></div><div style={{position:"absolute",bottom:40,display:"flex",gap:10,zIndex:1}}>{["🤠","🚀","🐱","⭐","🧸"].map((e,i)=><span key={i} style={{fontSize:22,animation:`pulse ${1.5+i*.3}s ease-in-out infinite`,animationDelay:`${i*.2}s`}}>{e}</span>)}</div></div>);
  return(<div style={{minHeight:"100vh",position:"relative"}}><style>{CSS}</style><AndySky/>
    <div className="wrap" style={{position:"relative",zIndex:1}}>
      <div className="hdr glass" style={{padding:"20px 20px 16px",borderBottom:"1px solid rgba(255,255,255,0.4)",borderRadius:"0 0 20px 20px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}><div><p style={{fontSize:12,color:"#aaa",fontWeight:500}}>{fmtDate()}</p><h1 style={{fontSize:22,fontWeight:800,color:"#333",marginTop:2}}>{greet()}, <span style={{background:`linear-gradient(135deg,${C.calipso},${C.rosaDark})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>Jose</span> 💜</h1></div><div style={{fontSize:36}}>😺</div></div>
        <div style={{background:"rgba(255,255,255,0.6)",borderRadius:14,padding:"10px 14px",marginTop:12,display:"flex",alignItems:"center",gap:10,boxShadow:"0 2px 8px rgba(0,0,0,0.04)",border:"1px solid rgba(255,255,255,0.5)"}}><span style={{fontSize:18}}>🤠</span><p style={{fontSize:12,color:"#556",fontStyle:"italic",lineHeight:1.4,flex:1}}>{quote}</p></div>
      </div>
      <div className="cnt" style={{padding:"16px 20px",background:"rgba(255,255,255,0.72)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",borderRadius:"24px 24px 20px 20px",marginTop:-4,minHeight:"calc(100vh - 160px)"}}>
        {tab==="home"&&<Home quote={quote}/>}{tab==="schedule"&&<ScheduleView/>}{tab==="tasks"&&<TasksView/>}{tab==="wellness"&&<WellnessView/>}{tab==="notes"&&<NotesView/>}
      </div>
    </div>
    <Nav tab={tab} setTab={setTab}/>
  </div>);
}
