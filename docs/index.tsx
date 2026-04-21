import { useState } from "react";

const TC = {
  indefinido:       "#c084fc",
  imperfecto:       "#f472b6",
  perfecto:         "#818cf8",
  pluscuamperfecto: "#34d399",
};

const CATS = ["🐱","😸","😺","🐈","😻","🙀","😼","🐾","🐈‍⬛","😹"];
const randCat = () => CATS[Math.floor(Math.random()*CATS.length)];

const CONJ = {
  indefinido: {
    note: "Irregulares: ser/ir → fui, tener → tuve, estar → estuve, hacer → hice, venir → vine",
    headers: ["", "-AR (hablar)", "-ER (comer)", "-IR (vivir)"],
    rows: [
      ["yo","hablé","comí","viví"],
      ["tú","hablaste","comiste","viviste"],
      ["él/ella","habló","comió","vivió"],
      ["nosotros","hablamos","comimos","vivimos"],
      ["vosotros","hablasteis","comisteis","vivisteis"],
      ["ellos","hablaron","comieron","vivieron"],
    ]
  },
  imperfecto: {
    note: "Solo 3 irregulares: ser → era, ir → iba, ver → veía",
    headers: ["", "-AR (hablar)", "-ER (comer)", "-IR (vivir)"],
    rows: [
      ["yo","hablaba","comía","vivía"],
      ["tú","hablabas","comías","vivías"],
      ["él/ella","hablaba","comía","vivía"],
      ["nosotros","hablábamos","comíamos","vivíamos"],
      ["vosotros","hablabais","comíais","vivíais"],
      ["ellos","hablaban","comían","vivían"],
    ]
  },
  perfecto: {
    note: "Participios irregulares: hecho, dicho, visto, puesto, vuelto, abierto, escrito",
    headers: ["", "haber", "+ participio"],
    rows: [
      ["yo","he","hablado / comido / vivido"],
      ["tú","has","↑"],
      ["él/ella","ha","↑"],
      ["nosotros","hemos","↑"],
      ["vosotros","habéis","↑"],
      ["ellos","han","↑"],
    ]
  },
  pluscuamperfecto: {
    note: "Había + participio. Siempre aparece junto a otro tiempo pasado.",
    headers: ["", "haber (imperf.)", "+ participio"],
    rows: [
      ["yo","había","hablado / comido / vivido"],
      ["tú","habías","↑"],
      ["él/ella","había","↑"],
      ["nosotros","habíamos","↑"],
      ["vosotros","habíais","↑"],
      ["ellos","habían","↑"],
    ]
  }
};

const TENSES = {
  indefinido:       { label:"Pretérito Indefinido",       color:TC.indefinido,       desc:"Завершённое действие в прошлом (конкретный момент)", example:"Ayer comí una pizza.", triggers:["ayer","anteayer","la semana pasada","el mes pasado","en 2020","de repente","entonces","una vez"] },
  imperfecto:       { label:"Pretérito Imperfecto",        color:TC.imperfecto,        desc:"Привычное / незавершённое / фоновое действие",         example:"De niña, comía pizza todos los viernes.", triggers:["antes","siempre","normalmente","cuando era niño/a","todos los días","a menudo","de costumbre","generalmente"] },
  perfecto:         { label:"Pretérito Perfecto",          color:TC.perfecto,          desc:"Действие в прошлом, связанное с настоящим периодом",   example:"Hoy he comido pizza.", triggers:["hoy","esta semana","este mes","este año","ya","todavía no","alguna vez","nunca","últimamente"] },
  pluscuamperfecto: { label:"Pluscuamperfecto",            color:TC.pluscuamperfecto,  desc:"Действие, завершившееся ДО другого прошлого",          example:"Cuando llegué, ya había comido.", triggers:["ya (antes de)","nunca antes","cuando llegué/llegó","antes de que","después de que había"] },
};

const QUESTIONS = [
  {id:1, type:"cloze", tense:"indefinido",       sentence:"Ayer (yo/trabajar) ___ hasta las diez.",           answer:"trabajé",        hint:"Вчера — конкретное завершённое действие"},
  {id:2, type:"cloze", tense:"imperfecto",        sentence:"Cuando era pequeña, (yo/vivir) ___ en Barcelona.", answer:"vivía",          hint:"Постоянное состояние в детстве"},
  {id:3, type:"cloze", tense:"perfecto",          sentence:"Esta semana (nosotros/terminar) ___ el proyecto.", answer:"hemos terminado", hint:"На этой неделе — текущий период"},
  {id:4, type:"cloze", tense:"pluscuamperfecto",  sentence:"Cuando llegué a casa, mi gato ya (comer) ___.",   answer:"había comido",   hint:"Кот поел ДО того, как ты пришла 🐱"},
  {id:5, type:"cloze", tense:"imperfecto",        sentence:"De niño, mi padre (jugar) ___ al fútbol cada domingo.", answer:"jugaba",   hint:"Регулярное действие в прошлом"},
  {id:6, type:"cloze", tense:"indefinido",        sentence:"El mes pasado (ellos/mudarse) ___ a Madrid.",     answer:"se mudaron",     hint:"В прошлом месяце — завершённое"},
  {id:7, type:"cloze", tense:"perfecto",          sentence:"¿Hoy (tú/ver) ___ a María?",                      answer:"has visto",      hint:"Сегодня — день ещё не закончился"},
  {id:8, type:"cloze", tense:"pluscuamperfecto",  sentence:"Cuando llamaste, yo ya (salir) ___ de casa.",     answer:"había salido",   hint:"Вышла ДО звонка"},
  {id:9, type:"cloze", tense:"indefinido",        sentence:"(Él/hacer) ___ los deberes y se fue a dormir.",   answer:"hizo",           hint:"Завершённое действие, потом следующее"},
  {id:10,type:"cloze", tense:"imperfecto",        sentence:"Antes (yo/beber) ___ mucho café, ahora no.",      answer:"bebía",          hint:"Прежняя привычка"},
  {id:11,type:"cloze", tense:"perfecto",          sentence:"Este año (yo/leer) ___ tres libros.",             answer:"he leído",       hint:"Этот год ещё не закончился"},
  {id:12,type:"cloze", tense:"pluscuamperfecto",  sentence:"Nunca antes (ella/estar) ___ tan feliz.",         answer:"había estado",   hint:"Никогда прежде — до прошлого момента"},
  {id:13,type:"choice",tense:"indefinido",  question:"«В прошлую пятницу я встретила старого друга.» Какое время?", options:["encontraba","encontré","he encontrado","había encontrado"], answer:"encontré", explain:"La semana pasada / el viernes pasado → indefinido, конкретный момент."},
  {id:14,type:"choice",tense:"imperfecto",  question:"«Каждое лето мы ездили на море.» Какое время?", options:["fuimos","hemos ido","íbamos","habíamos ido"], answer:"íbamos", explain:"Cada verano — регулярное прошлое → imperfecto."},
  {id:15,type:"choice",tense:"perfecto",    question:"«Сегодня я впервые попробовала осьминога.» Какое время?", options:["probé","probaba","he probado","había probado"], answer:"he probado", explain:"Hoy → pretérito perfecto, действие в текущем дне."},
  {id:16,type:"choice",tense:"pluscuamperfecto", question:"Выбери: «Когда я открыла холодильник, кто-то ___ всё молоко.»", options:["bebió","bebía","ha bebido","había bebido"], answer:"había bebido", explain:"Молоко выпили ДО того, как открыли холодильник → pluscuamperfecto."},
  {id:17,type:"choice",tense:"indefinido",  question:"«Она упала и сломала руку.» Какое время для обоих глаголов?", options:["imperfecto","perfecto","indefinido","pluscuamperfecto"], answer:"indefinido", explain:"Последовательность завершённых действий → indefinido."},
  {id:18,type:"choice",tense:"imperfecto",  question:"«Шёл дождь, когда я вышла из дома.» Дождь — это…", options:["indefinido (конкретное)","imperfecto (фон)","perfecto","pluscuamperfecto"], answer:"imperfecto (фон)", explain:"Дождь — фоновое состояние, на котором происходит другое действие → imperfecto."},
  {id:19,type:"error", tense:"indefinido",  sentence:"Ayer he ido al mercado y compré verduras.", error:"he ido", correction:"fui", explain:"Ayer — завершённый день → indefinido, не perfecto."},
  {id:20,type:"error", tense:"imperfecto",  sentence:"Cuando era niña, fui al parque todos los domingos.", error:"fui", correction:"iba", explain:"Todos los domingos — регулярное прошлое → imperfecto."},
  {id:21,type:"error", tense:"perfecto",    sentence:"Esta mañana comí tres tostadas. Estoy llena.", error:"comí", correction:"he comido", explain:"Esta mañana — текущий период → perfecto (в Испании)."},
  {id:22,type:"error", tense:"pluscuamperfecto", sentence:"Cuando llegué al cine, la película ya empezó.", error:"empezó", correction:"había empezado", explain:"Фильм начался ДО прихода → pluscuamperfecto."},
  {id:23,type:"minimal",tense:"indefinido", sentenceA:"Cuando llegué, ella comía.", sentenceB:"Cuando llegué, ella comió.", question:"В чём разница?", answerA:"Когда я пришла — она ЕЩЁ ела (фоновое, imperfecto)", answerB:"Когда я пришла — она поела и закончила (indefinido)"},
  {id:24,type:"minimal",tense:"imperfecto", sentenceA:"Ayer conocí a tu hermana.", sentenceB:"Antes conocía a tu hermana.", question:"Чем отличается смысл?", answerA:"Вчера я познакомилась с твоей сестрой (конкретный момент)", answerB:"Раньше я знала твою сестру (состояние в прошлом)"},
  {id:25,type:"minimal",tense:"perfecto", sentenceA:"Hoy he visto a Laura en el mercado.", sentenceB:"Ayer vi a Laura en el mercado.", question:"Почему в A и B разные времена?", answerA:"Hoy — текущий, ещё не завершённый период, поэтому pretérito perfecto.", answerB:"Ayer — завершённый момент в прошлом, поэтому indefinido."},
  {id:26,type:"minimal",tense:"pluscuamperfecto", sentenceA:"Cuando empezó la clase, yo ya había abierto el libro.", sentenceB:"Cuando empezó la clase, yo abrí el libro.", question:"Как меняется хронология событий?", answerA:"В A действие «открыть книгу» произошло ДО начала урока (pluscuamperfecto).", answerB:"В B действие «открыть книгу» произошло в тот момент, когда урок уже начался (indefinido)."},
  {id:27,type:"minimal",tense:"imperfecto", sentenceA:"De pequeña, leía antes de dormir.", sentenceB:"Anoche leí antes de dormir.", question:"Чем отличаются A и B по значению?", answerA:"В A говорится о привычке в детстве (повторяемость, imperfecto).", answerB:"В B речь об одном конкретном случае вчера вечером (indefinido)."},
  {id:28,type:"minimal",tense:"indefinido", sentenceA:"Mientras cocinaba, sonó el teléfono.", sentenceB:"Mientras cocinaba, sonaba el teléfono.", question:"Какой смысловой контраст между A и B?", answerA:"В A звонок — короткое, завершённое событие, которое прервало фон (indefinido + imperfecto).", answerB:"В B звонок описывается как фон/длительный процесс одновременно с готовкой (imperfecto + imperfecto)."},
  {id:29,type:"minimal",tense:"pluscuamperfecto", sentenceA:"No pude entrar porque había olvidado las llaves.", sentenceB:"No pude entrar porque olvidé las llaves.", question:"Почему в A и B разный оттенок смысла?", answerA:"В A подчёркивается, что забыть ключи случилось раньше момента «не смогла войти» (pluscuamperfecto).", answerB:"В B события подаются как единая последовательность в прошлом без отдельного акцента на предшествование (indefinido)."},
  {id:30,type:"minimal",tense:"perfecto", sentenceA:"Este mes hemos visitado a mis abuelos dos veces.", sentenceB:"El mes pasado visitamos a mis abuelos dos veces.", question:"В чём грамматическая разница между A и B?", answerA:"Este mes — период ещё продолжается, поэтому pretérito perfecto.", answerB:"El mes pasado — завершённый период, поэтому indefinido."},
];

const norm = s => s.trim().toLowerCase().replace(/[¿?¡!]/g,"");
const FONT_STACK = "'Avenir Next', 'Nunito', 'Trebuchet MS', 'Segoe UI', system-ui, sans-serif";

// ── LAYOUT WRAPPER ────────────────────────────────────────────────────────
const Page = ({children, center=false}) => (
  <div style={{
    minHeight:"100dvh", width:"100%", boxSizing:"border-box",
    background:"linear-gradient(135deg,#1a1030 0%,#2d1b4e 50%,#1a1030 100%)",
    fontFamily:FONT_STACK, color:"#e2d9f3",
    padding:"clamp(16px,4vw,32px)",
    paddingTop:"max(clamp(16px,4vw,32px), env(safe-area-inset-top))",
    paddingRight:"max(clamp(16px,4vw,32px), env(safe-area-inset-right))",
    paddingBottom:"max(clamp(16px,4vw,32px), env(safe-area-inset-bottom))",
    paddingLeft:"max(clamp(16px,4vw,32px), env(safe-area-inset-left))",
    textRendering:"optimizeLegibility",
    display:center?"flex":undefined, flexDirection:center?"column":undefined,
    alignItems:center?"center":undefined, justifyContent:center?"center":undefined,
  }}>{children}</div>
);

const Card = ({children, style={}}) => (
  <div style={{background:"rgba(255,255,255,0.06)",borderRadius:14,padding:"clamp(12px,3vw,18px)",marginBottom:12,...style}}>
    {children}
  </div>
);

const Btn = ({children, onClick, color="#7c3aed", disabled=false, style={}}) => (
  <button onClick={onClick} disabled={disabled} style={{
    background:disabled?"rgba(255,255,255,0.1)":`linear-gradient(135deg,${color},${color}cc)`,
    border:"none", borderRadius:12, color:disabled?"#777":"#fff",
    padding:"clamp(10px,2vw,13px) clamp(16px,3vw,24px)",
    fontSize:"clamp(15px,2.2vw,19px)", fontWeight:600, cursor:disabled?"not-allowed":"pointer",
    width:"100%", lineHeight:1.25, overflowWrap:"anywhere", ...style
  }}>{children}</button>
);

const GhostBtn = ({children, onClick, color, style={}}) => (
  <button onClick={onClick} style={{
    background:"transparent", border:`1.5px solid ${color}`, borderRadius:10,
    color, padding:"9px 14px", fontSize:"clamp(13px,2vw,17px)",
    fontWeight:500, cursor:"pointer", lineHeight:1.2, overflowWrap:"anywhere", ...style
  }}>{children}</button>
);

// ── SUB-COMPONENTS ────────────────────────────────────────────────────────
function Chips({words,color}) {
  return <div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:8}}>
    {words.map(w=><span key={w} style={{fontSize:"clamp(11px,1.6vw,14px)",background:`${color}22`,border:`1px solid ${color}44`,borderRadius:20,padding:"3px 10px",color,overflowWrap:"anywhere"}}>{w}</span>)}
  </div>;
}

function ConjTable({tense}) {
  const d=CONJ[tense], color=TC[tense];
  return (
    <div style={{marginTop:14,overflowX:"auto",WebkitOverflowScrolling:"touch"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:"clamp(12px,1.8vw,16px)",minWidth:240}}>
        <thead>
          <tr>{d.headers.map((h,i)=>(
            <th key={i} style={{padding:"5px 8px",background:`${color}22`,color,textAlign:i===0?"left":"center",borderBottom:`1px solid ${color}44`,whiteSpace:"nowrap"}}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {d.rows.map((row,i)=>(
            <tr key={i} style={{background:i%2===0?"rgba(255,255,255,.02)":"transparent"}}>
              {row.map((cell,j)=>(
                <td key={j} style={{padding:"5px 8px",textAlign:j===0?"left":"center",color:j===0?"#a78bda":"#e2d9f3",fontWeight:j===0?600:400}}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{fontSize:"clamp(11px,1.8vw,15px)",color:"#9d78d4",marginTop:6,marginBottom:0}}>⚡ {d.note}</p>
    </div>
  );
}

// ── QUESTION TYPES ────────────────────────────────────────────────────────
function ClozeQ({q,onNext,isLast}) {
  const [input,setInput]=useState("");
  const [state,setState]=useState(null);
  const [hint,setHint]=useState(false);
  const [show,setShow]=useState(false);
  const color=TC[q.tense];
  const check=()=>{if(!input.trim())return;setState(norm(input)===norm(q.answer)?"correct":"wrong");};
  return <>
    <Card>
      <p style={{fontSize:"clamp(15px,2.4vw,21px)",lineHeight:1.7,margin:0,color:"#f0e6ff",overflowWrap:"anywhere"}}>
        {q.sentence.split("___").map((p,i,a)=>(
          <span key={i}>{p}{i<a.length-1&&<span style={{color,fontWeight:700}}>___</span>}</span>
        ))}
      </p>
    </Card>
    <input value={input} onChange={e=>setInput(e.target.value)}
      onKeyDown={e=>{if(e.key==="Enter"){state?onNext():check();}}}
      disabled={!!state} placeholder="Впиши форму глагола…"
      style={{width:"100%",boxSizing:"border-box",
        background:state==="correct"?"rgba(52,211,153,.15)":state==="wrong"?"rgba(248,113,113,.15)":"rgba(255,255,255,.07)",
        border:`1.5px solid ${state==="correct"?"#34d399":state==="wrong"?"#f87171":"rgba(255,255,255,.15)"}`,
        borderRadius:12,padding:"clamp(10px,2.5vw,13px) 16px",color:"#f0e6ff",
        fontSize:"clamp(16px,2.5vw,22px)",outline:"none",marginBottom:10}}/>
    {state&&<div style={{fontSize:"clamp(14px,2.2vw,19px)",marginBottom:10,textAlign:"center",color:state==="correct"?"#34d399":"#f87171"}}>
      {state==="correct"?`✓ Верно! ${randCat()}`:"✗ Правильно: "+q.answer}
    </div>}
    {hint&&!state&&<Card style={{background:"rgba(124,58,237,.15)",marginBottom:10}}><p style={{margin:0,fontSize:"clamp(13px,2vw,17px)",color:"#9d78d4"}}>💡 {q.hint}</p></Card>}
    {show&&!state&&<Card style={{background:"rgba(255,255,255,.04)",marginBottom:10}}><p style={{margin:0,fontSize:"clamp(13px,2vw,17px)",color:"#a78bda"}}>👁 Ответ: <strong style={{color}}>{q.answer}</strong></p></Card>}
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
      {!state?<>
        <GhostBtn onClick={()=>setHint(h=>!h)} color="#6366f1" style={{flex:"1 1 90px"}}>💡</GhostBtn>
        <GhostBtn onClick={()=>setShow(s=>!s)} color="#9333ea" style={{flex:"1 1 90px"}}>👁</GhostBtn>
        <Btn onClick={check} disabled={!input.trim()} color="#7c3aed" style={{flex:"2 1 180px"}}>Проверить</Btn>
      </>:
        <Btn onClick={onNext} color="#a855f7">{isLast?"Результаты →":"Дальше →"}</Btn>}
    </div>
  </>;
}

function ChoiceQ({q,onNext,isLast,onResult}) {
  const [selected,setSelected]=useState(null);
  const choose=opt=>{if(selected)return;setSelected(opt);onResult(opt===q.answer);};
  return <>
    <Card><p style={{fontSize:"clamp(15px,2.4vw,21px)",lineHeight:1.6,margin:0,color:"#f0e6ff",overflowWrap:"anywhere"}}>{q.question}</p></Card>
    <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
      {q.options.map(opt=>{
        const ok=opt===q.answer, sel=opt===selected;
        let bg="rgba(255,255,255,.06)",bdr="rgba(255,255,255,.12)",col="#e2d9f3";
        if(selected){if(ok){bg="rgba(52,211,153,.15)";bdr="#34d399";col="#34d399";}
          else if(sel){bg="rgba(248,113,113,.15)";bdr="#f87171";col="#f87171";}}
        return <button key={opt} onClick={()=>choose(opt)} style={{
          background:bg,border:`1.5px solid ${bdr}`,borderRadius:12,
          padding:"clamp(9px,2.5vw,12px) 14px",color:col,
          fontSize:"clamp(14px,2.2vw,19px)",cursor:selected?"default":"pointer",
          textAlign:"left",fontWeight:sel||ok&&selected?600:400,overflowWrap:"anywhere"}}>{opt}</button>;
      })}
    </div>
    {selected&&<Card style={{background:"rgba(124,58,237,.15)",marginBottom:12}}>
      <p style={{margin:0,fontSize:"clamp(13px,2vw,17px)",color:"#9d78d4"}}>💡 {q.explain}</p>
    </Card>}
    {selected&&<Btn onClick={onNext} color="#a855f7">{isLast?"Результаты →":"Дальше →"}</Btn>}
  </>;
}

function ErrorQ({q,onNext,isLast,onResult}) {
  const [input,setInput]=useState("");
  const [state,setState]=useState(null);
  const color=TC[q.tense];
  const check=()=>{if(!input.trim())return;const ok=norm(input)===norm(q.correction);setState(ok?"correct":"wrong");onResult(ok);};
  const hi=q.sentence.replace(q.error,`<span style="color:#f87171;text-decoration:underline dotted;font-weight:700">${q.error}</span>`);
  return <>
    <Card>
      <p style={{fontSize:"clamp(12px,1.8vw,16px)",color:"#9d78d4",marginBottom:6}}>🔍 Найди и исправь ошибку:</p>
      <p style={{fontSize:"clamp(15px,2.4vw,21px)",lineHeight:1.6,margin:0,color:"#f0e6ff",overflowWrap:"anywhere"}} dangerouslySetInnerHTML={{__html:hi}}/>
    </Card>
    <input value={input} onChange={e=>setInput(e.target.value)}
      onKeyDown={e=>{if(e.key==="Enter"){state?onNext():check();}}}
      disabled={!!state} placeholder="Правильная форма…"
      style={{width:"100%",boxSizing:"border-box",
        background:state==="correct"?"rgba(52,211,153,.15)":state==="wrong"?"rgba(248,113,113,.15)":"rgba(255,255,255,.07)",
        border:`1.5px solid ${state==="correct"?"#34d399":state==="wrong"?"#f87171":"rgba(255,255,255,.15)"}`,
        borderRadius:12,padding:"clamp(10px,2.5vw,13px) 16px",color:"#f0e6ff",
        fontSize:"clamp(16px,2.5vw,22px)",outline:"none",marginBottom:10}}/>
    {state&&<div style={{fontSize:"clamp(14px,2.2vw,19px)",marginBottom:10,textAlign:"center",color:state==="correct"?"#34d399":"#f87171"}}>
      {state==="correct"?`✓ Верно! ${randCat()}`:"✗ Правильно: "+q.correction}
    </div>}
    {state&&<Card style={{background:"rgba(124,58,237,.15)",marginBottom:12}}>
      <p style={{margin:0,fontSize:"clamp(13px,2vw,17px)",color:"#9d78d4"}}>💡 {q.explain}</p>
    </Card>}
    {!state?<Btn onClick={check} disabled={!input.trim()} color="#7c3aed">Проверить</Btn>
           :<Btn onClick={onNext} color="#a855f7">{isLast?"Результаты →":"Дальше →"}</Btn>}
  </>;
}

function MinimalQ({q,onNext,isLast}) {
  const [revealed,setRevealed]=useState(false);
  const color=TC[q.tense];
  return <>
    <Card>
      <p style={{fontSize:"clamp(12px,1.8vw,16px)",color:"#9d78d4",marginBottom:10}}>🔎 Минимальная пара — почувствуй разницу:</p>
      <div style={{background:`${color}11`,borderRadius:10,padding:"10px 12px",marginBottom:8,borderLeft:`3px solid ${color}`}}>
        <span style={{fontSize:"clamp(11px,1.6vw,14px)",color,fontWeight:700}}>A:</span>
        <span style={{fontSize:"clamp(14px,2.1vw,18px)",color:"#f0e6ff",marginLeft:8}}>{q.sentenceA}</span>
      </div>
      <div style={{background:"rgba(255,255,255,.04)",borderRadius:10,padding:"10px 12px",borderLeft:"3px solid rgba(255,255,255,.2)"}}>
        <span style={{fontSize:"clamp(11px,1.6vw,14px)",color:"#a78bda",fontWeight:700}}>B:</span>
        <span style={{fontSize:"clamp(14px,2.1vw,18px)",color:"#f0e6ff",marginLeft:8}}>{q.sentenceB}</span>
      </div>
      <p style={{fontSize:"clamp(14px,2.1vw,18px)",color:"#c4b5d8",marginTop:12,marginBottom:0,overflowWrap:"anywhere"}}>{q.question}</p>
    </Card>
    {!revealed
      ?<Btn onClick={()=>setRevealed(true)} color="#7c3aed">Показать объяснение</Btn>
      :<>
        <Card style={{borderLeft:`3px solid ${color}`}}>
          <p style={{margin:"0 0 4px",fontSize:"clamp(11px,1.6vw,14px)",color,fontWeight:700}}>A:</p>
          <p style={{margin:0,fontSize:"clamp(14px,2.1vw,18px)",color:"#e2d9f3"}}>{q.answerA}</p>
        </Card>
        <Card style={{borderLeft:"3px solid rgba(255,255,255,.25)"}}>
          <p style={{margin:"0 0 4px",fontSize:"clamp(11px,1.6vw,14px)",color:"#a78bda",fontWeight:700}}>B:</p>
          <p style={{margin:0,fontSize:"clamp(14px,2.1vw,18px)",color:"#e2d9f3"}}>{q.answerB}</p>
        </Card>
        <Btn onClick={onNext} color="#a855f7" style={{marginTop:4}}>{isLast?"Результаты →":"Дальше →"}</Btn>
      </>}
  </>;
}

// ── MAIN ──────────────────────────────────────────────────────────────────
export default function App() {
  const [mode,setMode]       = useState("menu");
  const [learnTab,setLearnTab] = useState("indefinido");
  const [filter,setFilter]   = useState("all");
  const [current,setCurrent] = useState(0);
  const [score,setScore]     = useState(0);

  const questions = filter==="all" ? QUESTIONS : QUESTIONS.filter(q=>q.tense===filter);
  const q = questions[current];
  const isLast = current+1>=questions.length;

  const addResult = ok => setScore(s=>s+(ok?1:0));
  const next = () => { if(isLast) setMode("result"); else setCurrent(c=>c+1); };
  const restart = () => { setCurrent(0); setScore(0); setMode("menu"); };

  const scoreMax = questions.filter(q=>q.type!=="minimal").length;
  const pct = Math.round((score/scoreMax)*100);

  // MENU
  if(mode==="menu") return (
    <Page>
      <div style={{width:"100%",maxWidth:"min(980px,100%)",margin:"0 auto",textAlign:"center",paddingTop:"clamp(8px,2vh,28px)"}}>
        <div style={{fontSize:"clamp(36px,10vw,56px)",marginBottom:4,lineHeight:1}}>🐱</div>
        <div style={{fontSize:"clamp(16px,2.5vw,22px)",color:"#9d78d4",marginBottom:2}}>мяу. учим</div>
        <h1 style={{fontSize:"clamp(22px,3.8vw,34px)",fontWeight:700,margin:"10% 0",color:"#f0e6ff"}}>Прошедшие времена</h1>
        <p style={{fontSize:"clamp(13px,2.1vw,17px)",color:"#a78bda",marginBottom:28}}>
          Indefinido · Imperfecto · Perfecto · Pluscuamperfecto
        </p>
        <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:16,maxWidth:"min(760px,100%)",marginInline:"10% 10%"}}>
          <Btn onClick={()=>setMode("learn")} color="#7c3aed">📖 Теория + спряжения</Btn>
          <p style={{fontSize:"clamp(12px,2.5vw,16px)",color:"#9d78d4",margin:"4px 0 2px", marginTop: "10%"}}>Фильтр практики:</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",marginBottom:4}}>
            {[["all","Все","#6366f1"],...Object.entries(TENSES).map(([k,v])=>[k,v.label.split(" ").pop(),v.color])].map(([val,label,col])=>(
              <button key={val} onClick={()=>setFilter(val)} style={{
                background:filter===val?col:"transparent",border:`1.5px solid ${col}`,
                borderRadius:10,color:filter===val?"#fff":col,
                padding:"6px clamp(10px,1.8vw,16px)",fontSize:"clamp(12px,1.8vw,16px)",
                fontWeight:500,cursor:"pointer",overflowWrap:"anywhere"}}>
                {label}
              </button>
            ))}
          </div>
          <Btn onClick={()=>{setCurrent(0);setScore(0);setMode("quiz");}} color="#a855f7">
            ✏️ Практика ({(filter==="all"?QUESTIONS:QUESTIONS.filter(q=>q.tense===filter)).length} заданий)
          </Btn>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center"}}>
          {[["📝","Вставить слово"],["🔘","Выбрать"],["🔍","Исправить"],["🔎","Пара"]].map(([e,l])=>(
            <span key={l} style={{fontSize:"clamp(11px,1.6vw,14px)",color:"#7a6a9a",background:"rgba(255,255,255,.04)",borderRadius:20,padding:"4px 12px"}}>{e} {l}</span>
          ))}
        </div>
      </div>
    </Page>
  );

  // LEARN
  if(mode==="learn") return (
    <Page>
      <div style={{maxWidth:"min(980px,100%)",margin:"0 auto"}}>
        <button onClick={()=>setMode("menu")} style={{background:"none",border:"none",color:"#a78bda",cursor:"pointer",fontSize:"clamp(14px,2.2vw,18px)",marginBottom:16,padding:0}}>← Назад</button>
        <h2 style={{fontSize:"clamp(20px,3.2vw,30px)",fontWeight:700,marginBottom:16,color:"#f0e6ff"}}>😸 Теория</h2>
        <div style={{display:"flex",gap:6,marginBottom:18,flexWrap:"wrap"}}>
          {Object.entries(TENSES).map(([k,v])=>(
            <button key={k} onClick={()=>setLearnTab(k)} style={{
              background:learnTab===k?v.color:"rgba(255,255,255,.05)",
              border:`1.5px solid ${v.color}`,borderRadius:20,
              color:learnTab===k?"#fff":v.color,
              padding:"5px clamp(8px,2vw,14px)",
              fontSize:"clamp(12px,1.8vw,16px)",fontWeight:600,cursor:"pointer"}}>
              {v.label.split(" ").pop()}
            </button>
          ))}
        </div>
        {(()=>{const [k,t]=[learnTab,TENSES[learnTab]];return(
          <Card style={{borderLeft:`4px solid ${t.color}`}}>
            <div style={{fontWeight:700,color:t.color,fontSize:"clamp(15px,2.4vw,21px)",marginBottom:4}}>{t.label}</div>
            <div style={{fontSize:"clamp(13px,2vw,17px)",color:"#c4b5d8",marginBottom:10}}>{t.desc}</div>
            <div style={{fontSize:"clamp(14px,2.1vw,18px)",color:"#e2d9f3",fontStyle:"italic",background:"rgba(0,0,0,.2)",padding:"8px 10px",borderRadius:8,marginBottom:10}}>{t.example}</div>
            <p style={{fontSize:"clamp(12px,1.8vw,16px)",color:"#9d78d4",margin:"0 0 4px"}}>Слова-триггеры:</p>
            <Chips words={t.triggers} color={t.color}/>
            <ConjTable tense={k}/>
          </Card>
        );})()}
      </div>
    </Page>
  );

  // RESULT
  if(mode==="result") {
    const emoji = pct===100?"😻✨":pct>=70?"😸":pct>=40?"😼":"😿";
    const msg = pct===100?"Пуррфекто!":pct>=70?"Хорошо, котик!":pct>=40?"Почти, мяу…":"Ещё немного практики!";
    return (
      <Page>
        <div style={{textAlign:"center",maxWidth:"min(820px,100%)",margin:"0 auto",paddingTop:"clamp(10px,2vh,36px)"}}>
          <div style={{fontSize:"clamp(48px,15vw,72px)",marginBottom:8}}>{emoji}</div>
          <h2 style={{fontSize:"clamp(24px,4vw,36px)",fontWeight:700,color:"#f0e6ff",margin:"0 0 4px"}}>{score} / {scoreMax}</h2>
          <div style={{fontSize:"clamp(30px,5vw,44px)",fontWeight:800,color:pct>=70?"#34d399":"#c084fc",marginBottom:4}}>{pct}%</div>
          <p style={{fontSize:"clamp(15px,2.2vw,20px)",color:"#a78bda",marginBottom:32}}>{msg}</p>
          <Btn onClick={restart} color="#7c3aed">В меню 🐾</Btn>
        </div>
      </Page>
    );
  }

  // QUIZ
  const typeLabels={cloze:"📝 Вставь форму",choice:"🔘 Выбери ответ",error:"🔍 Исправь ошибку",minimal:"🔎 Минимальная пара"};
  const color=TC[q.tense];
  return (
    <Page>
      <div style={{width:"100%",maxWidth:"min(920px,100%)",margin:"0 auto",paddingTop:"clamp(6px,1.5vh,22px)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <button onClick={restart} style={{background:"none",border:"none",color:"#a78bda",cursor:"pointer",fontSize:"clamp(13px,2vw,17px)",padding:0}}>← Меню</button>
          <span style={{fontSize:"clamp(13px,2vw,17px)",color:"#9d78d4"}}>{current+1} / {questions.length}</span>
        </div>
        <div style={{height:5,background:"rgba(255,255,255,.1)",borderRadius:4,marginBottom:16}}>
          <div style={{height:"100%",borderRadius:4,background:color,width:`${((current+1)/questions.length)*100}%`,transition:"width .35s ease"}}/>
        </div>
        <div style={{display:"flex",gap:6,marginBottom:14,flexWrap:"wrap"}}>
          <span style={{background:`${color}22`,border:`1px solid ${color}66`,borderRadius:20,padding:"4px clamp(10px,1.8vw,16px)",fontSize:"clamp(12px,1.8vw,16px)",color}}>{TENSES[q.tense].label}</span>
          <span style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.15)",borderRadius:20,padding:"4px clamp(10px,1.8vw,16px)",fontSize:"clamp(12px,1.8vw,16px)",color:"#9d78d4"}}>{typeLabels[q.type]}</span>
        </div>
        {q.type==="cloze"   &&<ClozeQ   key={q.id} q={q} onNext={next} isLast={isLast}/>}
        {q.type==="choice"  &&<ChoiceQ  key={q.id} q={q} onNext={next} isLast={isLast} onResult={addResult}/>}
        {q.type==="error"   &&<ErrorQ   key={q.id} q={q} onNext={next} isLast={isLast} onResult={addResult}/>}
        {q.type==="minimal" &&<MinimalQ key={q.id} q={q} onNext={next} isLast={isLast}/>}
      </div>
    </Page>
  );
}