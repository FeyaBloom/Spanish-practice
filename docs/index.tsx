import { useState } from "react";

// ── COLOURS ────────────────────────────────────────────────────────────────
const TC = {
  indefinido:       "#c084fc",
  imperfecto:       "#f472b6",
  perfecto:         "#818cf8",
  pluscuamperfecto: "#34d399",
};

// ── CONJUGATION TABLES ─────────────────────────────────────────────────────
const CONJ = {
  indefinido: {
    note: "Irregulares frecuentes: ser/ir → fui/fuiste…, tener → tuve, estar → estuve, hacer → hice, venir → vine",
    headers: ["", "-AR (hablar)", "-ER (comer)", "-IR (vivir)"],
    rows: [
      ["yo",         "hablé",    "comí",     "viví"],
      ["tú",         "hablaste", "comiste",  "viviste"],
      ["él/ella",    "habló",    "comió",    "vivió"],
      ["nosotros",   "hablamos", "comimos",  "vivimos"],
      ["vosotros",   "hablasteis","comisteis","vivisteis"],
      ["ellos",      "hablaron", "comieron", "vivieron"],
    ]
  },
  imperfecto: {
    note: "Solo 3 irregulares: ser → era, ir → iba, ver → veía",
    headers: ["", "-AR (hablar)", "-ER (comer)", "-IR (vivir)"],
    rows: [
      ["yo",         "hablaba",   "comía",   "vivía"],
      ["tú",         "hablabas",  "comías",  "vivías"],
      ["él/ella",    "hablaba",   "comía",   "vivía"],
      ["nosotros",   "hablábamos","comíamos","vivíamos"],
      ["vosotros",   "hablabais", "comíais", "vivíais"],
      ["ellos",      "hablaban",  "comían",  "vivían"],
    ]
  },
  perfecto: {
    note: "Haber (auxiliar) + participio. Participios irregulares: hecho, dicho, visto, puesto, vuelto, abierto, escrito",
    headers: ["", "haber", "+ participio"],
    rows: [
      ["yo",         "he",      "hablado / comido / vivido"],
      ["tú",         "has",     "↑"],
      ["él/ella",    "ha",      "↑"],
      ["nosotros",   "hemos",   "↑"],
      ["vosotros",   "habéis",  "↑"],
      ["ellos",      "han",     "↑"],
    ]
  },
  pluscuamperfecto: {
    note: "Había + participio. Siempre aparece junto a otro tiempo pasado.",
    headers: ["", "haber (imperfecto)", "+ participio"],
    rows: [
      ["yo",         "había",    "hablado / comido / vivido"],
      ["tú",         "habías",   "↑"],
      ["él/ella",    "había",    "↑"],
      ["nosotros",   "habíamos", "↑"],
      ["vosotros",   "habíais",  "↑"],
      ["ellos",      "habían",   "↑"],
    ]
  }
};

// ── THEORY ────────────────────────────────────────────────────────────────
const TENSES = {
  indefinido: {
    label: "Pretérito Indefinido", color: TC.indefinido,
    desc: "Завершённое действие в прошлом (конкретный момент/период)",
    example: "Ayer comí una pizza.",
    triggers: ["ayer","anteayer","la semana pasada","el mes pasado","en 2020","de repente","entonces","una vez"]
  },
  imperfecto: {
    label: "Pretérito Imperfecto", color: TC.imperfecto,
    desc: "Привычное/незавершённое/фоновое действие в прошлом",
    example: "De niña, comía pizza todos los viernes.",
    triggers: ["antes","siempre","normalmente","cuando era niño/a","todos los días","a menudo","de costumbre","generalmente"]
  },
  perfecto: {
    label: "Pretérito Perfecto", color: TC.perfecto,
    desc: "Действие в прошлом, связанное с настоящим периодом",
    example: "Hoy he comido pizza.",
    triggers: ["hoy","esta semana","este mes","este año","ya","todavía no","alguna vez","nunca","últimamente"]
  },
  pluscuamperfecto: {
    label: "Pluscuamperfecto", color: TC.pluscuamperfecto,
    desc: "Действие, завершившееся ДО другого прошлого действия",
    example: "Cuando llegué, ya había comido.",
    triggers: ["ya (antes de)","nunca antes","cuando llegué/llegó","antes de que","después de que había"]
  }
};

// ── QUESTIONS ─────────────────────────────────────────────────────────────
const QUESTIONS = [
  // CLOZE
  { id:1,  type:"cloze", tense:"indefinido",       sentence:"Ayer (yo/trabajar) ___ hasta las diez.",          answer:"trabajé",        hint:"Вчера — конкретное завершённое действие" },
  { id:2,  type:"cloze", tense:"imperfecto",        sentence:"Cuando era pequeña, (yo/vivir) ___ en Barcelona.", answer:"vivía",          hint:"Постоянное состояние в детстве" },
  { id:3,  type:"cloze", tense:"perfecto",          sentence:"Esta semana (nosotros/terminar) ___ el proyecto.", answer:"hemos terminado", hint:"На этой неделе — текущий период" },
  { id:4,  type:"cloze", tense:"pluscuamperfecto",  sentence:"Cuando llegué a casa, mi gato ya (comer) ___.",   answer:"había comido",   hint:"Кот поел ДО того, как ты пришла" },
  { id:5,  type:"cloze", tense:"imperfecto",        sentence:"De niño, mi padre (jugar) ___ al fútbol cada domingo.", answer:"jugaba",   hint:"Регулярное действие в прошлом" },
  { id:6,  type:"cloze", tense:"indefinido",        sentence:"El mes pasado (ellos/mudarse) ___ a Madrid.",     answer:"se mudaron",     hint:"В прошлом месяце — завершённое" },
  { id:7,  type:"cloze", tense:"perfecto",          sentence:"¿Hoy (tú/ver) ___ a María?",                      answer:"has visto",      hint:"Сегодня — день ещё не закончился" },
  { id:8,  type:"cloze", tense:"pluscuamperfecto",  sentence:"Cuando llamaste, yo ya (salir) ___ de casa.",     answer:"había salido",   hint:"Вышла ДО звонка" },
  { id:9,  type:"cloze", tense:"indefinido",        sentence:"(Él/hacer) ___ los deberes y se fue a dormir.",   answer:"hizo",           hint:"Завершённое действие, потом следующее" },
  { id:10, type:"cloze", tense:"imperfecto",        sentence:"Antes (yo/beber) ___ mucho café, ahora no.",      answer:"bebía",          hint:"Прежняя привычка" },
  { id:11, type:"cloze", tense:"perfecto",          sentence:"Este año (yo/leer) ___ tres libros.",             answer:"he leído",       hint:"Этот год ещё не закончился" },
  { id:12, type:"cloze", tense:"pluscuamperfecto",  sentence:"Nunca antes (ella/estar) ___ tan feliz.",         answer:"había estado",   hint:"Никогда прежде — до прошлого момента" },

  // MULTIPLE CHOICE
  { id:13, type:"choice", tense:"indefinido", question:"«В прошлую пятницу я встретила старого друга.» Какое время?",
    options:["conocía","conocí","he conocido","había conocido"], answer:"conocí",
    explain:"La semana pasada / el viernes pasado → indefinido, конкретный момент." },
  { id:14, type:"choice", tense:"imperfecto", question:"«Каждое лето мы ездили на море.» Какое время?",
    options:["fuimos","hemos ido","íbamos","habíamos ido"], answer:"íbamos",
    explain:"Cada verano (каждое лето) — регулярное прошлое → imperfecto." },
  { id:15, type:"choice", tense:"perfecto", question:"«Сегодня я впервые попробовала осьминога.» Какое время?",
    options:["probé","probaba","he probado","había probado"], answer:"he probado",
    explain:"Hoy → pretérito perfecto, действие в текущем дне." },
  { id:16, type:"choice", tense:"pluscuamperfecto", question:"Выбери правильную форму: «Когда я открыла холодильник, кто-то ___ всё молоко.»",
    options:["bebió","bebía","ha bebido","había bebido"], answer:"había bebido",
    explain:"Действие произошло ДО другого прошлого (открыла холодильник) → pluscuamperfecto." },
  { id:17, type:"choice", tense:"indefinido", question:"«Она упала и сломала руку.» Какое время для обоих глаголов?",
    options:["imperfecto","perfecto","indefinido","pluscuamperfecto"], answer:"indefinido",
    explain:"Последовательность конкретных завершённых действий → indefinido." },
  { id:18, type:"choice", tense:"imperfecto", question:"«Шёл дождь, когда я вышла из дома.» Дождь — это…",
    options:["indefinido (конкретное)","imperfecto (фон)","perfecto","pluscuamperfecto"], answer:"imperfecto (фон)",
    explain:"Дождь — фоновое состояние, на котором происходит другое действие → imperfecto." },

  // ERROR CORRECTION
  { id:19, type:"error", tense:"indefinido",
    sentence:"Ayer he ido al mercado y compré verduras.",
    error:"he ido", correction:"fui",
    explain:"Ayer указывает на завершённый день → indefinido, не perfecto." },
  { id:20, type:"error", tense:"imperfecto",
    sentence:"Cuando era niña, fui al parque todos los domingos.",
    error:"fui", correction:"iba",
    explain:"Todos los domingos (регулярное действие в прошлом) → imperfecto." },
  { id:21, type:"error", tense:"perfecto",
    sentence:"Esta mañana comí tres tostadas. Estoy llena.",
    error:"comí", correction:"he comido",
    explain:"Esta mañana — текущий период, говорящий ещё в нём → perfecto (в Испании)." },
  { id:22, type:"error", tense:"pluscuamperfecto",
    sentence:"Cuando llegué al cine, la película ya empezó.",
    error:"empezó", correction:"había empezado",
    explain:"Фильм начался ДО прихода → pluscuamperfecto." },

  // MINIMAL PAIRS
  { id:23, type:"minimal", tense:"indefinido",
    sentenceA:"Cuando llegué, ella comía.",
    sentenceB:"Cuando llegué, ella comió.",
    question:"В чём разница между этими предложениями?",
    answerA:"Когда я пришла — она ЕЩЁ ела (фоновое действие, imperfecto)",
    answerB:"Когда я пришла — она поела (завершила, indefinido)" },
  { id:24, type:"minimal", tense:"imperfecto",
    sentenceA:"Ayer conocí a tu hermana.",
    sentenceB:"Antes conocía a tu hermana.",
    question:"Чем отличается смысл?",
    answerA:"Вчера я познакомилась с твоей сестрой (конкретный момент)",
    answerB:"Раньше я знала твою сестру (состояние в прошлом)" },
];

// ── HELPERS ───────────────────────────────────────────────────────────────
const norm = s => s.trim().toLowerCase().replace(/[¿?¡!]/g,"");

// ── STYLES ────────────────────────────────────────────────────────────────
const base = {
  minHeight:"100vh",
  background:"linear-gradient(135deg,#1a1030 0%,#2d1b4e 50%,#1a1030 100%)",
  fontFamily:"'Segoe UI',system-ui,sans-serif", color:"#e2d9f3",
  padding:"24px 16px"
};
const card = (extra={}) => ({
  background:"rgba(255,255,255,0.06)", borderRadius:14, padding:"16px",
  marginBottom:14, ...extra
});
const btn = (bg="#7c3aed",extra={}) => ({
  background:`linear-gradient(135deg,${bg},${bg}cc)`, border:"none",
  borderRadius:12, color:"#fff", padding:"11px 20px", fontSize:14,
  fontWeight:600, cursor:"pointer", ...extra
});
const ghostBtn = (col,extra={}) => ({
  background:"transparent", border:`1.5px solid ${col}`, borderRadius:10,
  color:col, padding:"7px 14px", fontSize:12, fontWeight:500, cursor:"pointer", ...extra
});

// ── COMPONENTS ────────────────────────────────────────────────────────────
function TriggerChips({ words, color }) {
  return (
    <div style={{display:"flex",flexWrap:"wrap",gap:4,marginTop:8}}>
      {words.map(w=>(
        <span key={w} style={{fontSize:10,background:`${color}22`,border:`1px solid ${color}44`,
          borderRadius:20,padding:"2px 8px",color}}>{w}</span>
      ))}
    </div>
  );
}

function ConjTable({ tense }) {
  const d = CONJ[tense]; const color = TC[tense];
  return (
    <div style={{marginTop:14,overflowX:"auto"}}>
      <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
        <thead>
          <tr>{d.headers.map((h,i)=>(
            <th key={i} style={{padding:"5px 8px",background:`${color}22`,
              color,textAlign:i===0?"left":"center",borderBottom:`1px solid ${color}44`}}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {d.rows.map((row,i)=>(
            <tr key={i} style={{background:i%2===0?"rgba(255,255,255,0.02)":"transparent"}}>
              {row.map((cell,j)=>(
                <td key={j} style={{padding:"5px 8px",textAlign:j===0?"left":"center",
                  color:j===0?"#a78bda":"#e2d9f3",fontWeight:j===0?600:400}}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{fontSize:10,color:"#9d78d4",marginTop:6,marginBottom:0}}>⚡ {d.note}</p>
    </div>
  );
}

// ── QUIZ QUESTION RENDERERS ────────────────────────────────────────────────
function ClozeQ({ q, onNext, isLast }) {
  const [input, setInput] = useState("");
  const [state, setState] = useState(null);
  const [hint, setHint] = useState(false);
  const [show, setShow] = useState(false);
  const correct = state==="correct";
  const wrong = state==="wrong";
  const color = TC[q.tense];
  const check = () => {
    if (!input.trim()) return;
    setState(norm(input)===norm(q.answer)?"correct":"wrong");
  };
  return (
    <div>
      <div style={card()}>
        <p style={{fontSize:15,lineHeight:1.6,margin:0,color:"#f0e6ff"}}>
          {q.sentence.split("___").map((p,i,a)=>(
            <span key={i}>{p}{i<a.length-1&&<span style={{color,fontWeight:700}}>___</span>}</span>
          ))}
        </p>
      </div>
      <input value={input} onChange={e=>setInput(e.target.value)}
        onKeyDown={e=>{if(e.key==="Enter"){state?onNext():check();}}}
        disabled={!!state}
        placeholder="Впиши форму глагола…"
        style={{width:"100%",boxSizing:"border-box",
          background:correct?"rgba(52,211,153,.15)":wrong?"rgba(248,113,113,.15)":"rgba(255,255,255,.07)",
          border:`1.5px solid ${correct?"#34d399":wrong?"#f87171":"rgba(255,255,255,.15)"}`,
          borderRadius:12,padding:"12px 16px",color:"#f0e6ff",fontSize:15,outline:"none",marginBottom:10}}/>
      {state&&<div style={{fontSize:13,marginBottom:10,textAlign:"center",
        color:correct?"#34d399":"#f87171"}}>{correct?"✓ Верно!":"✗ Правильно: "+q.answer}</div>}
      {hint&&!state&&<div style={{fontSize:12,color:"#9d78d4",background:"rgba(124,58,237,.15)",
        borderRadius:10,padding:"8px 12px",marginBottom:10}}>💡 {q.hint}</div>}
      {show&&!state&&<div style={{fontSize:12,color:"#a78bda",background:"rgba(255,255,255,.05)",
        borderRadius:10,padding:"8px 12px",marginBottom:10}}>
        👁 Ответ: <strong style={{color}}>{q.answer}</strong></div>}
      <div style={{display:"flex",gap:8}}>
        {!state?<>
          <button onClick={()=>setHint(h=>!h)} style={{...ghostBtn("#6366f1"),flex:1}}>💡</button>
          <button onClick={()=>setShow(s=>!s)} style={{...ghostBtn("#9333ea"),flex:1}}>👁</button>
          <button onClick={check} disabled={!input.trim()} style={{...btn("#7c3aed",{flex:2,opacity:input.trim()?1:.4})}}>Проверить</button>
        </>:
          <button onClick={onNext} style={btn("#a855f7",{flex:1})}>{isLast?"Результаты →":"Дальше →"}</button>}
      </div>
    </div>
  );
}

function ChoiceQ({ q, onNext, isLast, onResult }) {
  const [selected, setSelected] = useState(null);
  const color = TC[q.tense];
  const choose = opt => {
    if (selected) return;
    setSelected(opt);
    onResult(opt===q.answer);
  };
  return (
    <div>
      <div style={card()}>
        <p style={{fontSize:14,lineHeight:1.6,margin:0,color:"#f0e6ff"}}>{q.question}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
        {q.options.map(opt=>{
          const isCorrect = opt===q.answer;
          const isSelected = opt===selected;
          let bg = "rgba(255,255,255,0.06)"; let border = "rgba(255,255,255,0.12)"; let col="#e2d9f3";
          if (selected) {
            if (isCorrect) { bg="rgba(52,211,153,.15)"; border="#34d399"; col="#34d399"; }
            else if (isSelected) { bg="rgba(248,113,113,.15)"; border="#f87171"; col="#f87171"; }
          }
          return (
            <button key={opt} onClick={()=>choose(opt)} style={{
              background:bg,border:`1.5px solid ${border}`,borderRadius:12,
              padding:"11px 14px",color:col,fontSize:13,cursor:selected?"default":"pointer",
              textAlign:"left",fontWeight:isSelected||isCorrect&&selected?600:400}}>
              {opt}
            </button>
          );
        })}
      </div>
      {selected&&<div style={{fontSize:12,color:"#9d78d4",background:"rgba(124,58,237,.15)",
        borderRadius:10,padding:"10px 12px",marginBottom:12}}>💡 {q.explain}</div>}
      {selected&&<button onClick={onNext} style={btn("#a855f7",{width:"100%"})}>{isLast?"Результаты →":"Дальше →"}</button>}
    </div>
  );
}

function ErrorQ({ q, onNext, isLast, onResult }) {
  const [input, setInput] = useState("");
  const [state, setState] = useState(null);
  const color = TC[q.tense];
  const check = () => {
    if (!input.trim()) return;
    const ok = norm(input)===norm(q.correction);
    setState(ok?"correct":"wrong");
    onResult(ok);
  };
  const highlighted = q.sentence.replace(q.error,
    `<span style="color:#f87171;text-decoration:underline;font-weight:700">${q.error}</span>`);
  return (
    <div>
      <div style={card()}>
        <p style={{fontSize:12,color:"#9d78d4",marginBottom:6}}>🔍 Найди и исправь ошибку:</p>
        <p style={{fontSize:14,lineHeight:1.6,margin:0,color:"#f0e6ff"}} dangerouslySetInnerHTML={{__html:highlighted}}/>
      </div>
      <input value={input} onChange={e=>setInput(e.target.value)}
        onKeyDown={e=>{if(e.key==="Enter"){state?onNext():check();}}}
        disabled={!!state}
        placeholder="Правильная форма…"
        style={{width:"100%",boxSizing:"border-box",
          background:state==="correct"?"rgba(52,211,153,.15)":state==="wrong"?"rgba(248,113,113,.15)":"rgba(255,255,255,.07)",
          border:`1.5px solid ${state==="correct"?"#34d399":state==="wrong"?"#f87171":"rgba(255,255,255,.15)"}`,
          borderRadius:12,padding:"12px 16px",color:"#f0e6ff",fontSize:15,outline:"none",marginBottom:10}}/>
      {state&&<div style={{fontSize:13,marginBottom:10,textAlign:"center",
        color:state==="correct"?"#34d399":"#f87171"}}>
        {state==="correct"?"✓ Верно!":"✗ Правильно: "+q.correction}</div>}
      {state&&<div style={{fontSize:12,color:"#9d78d4",background:"rgba(124,58,237,.15)",
        borderRadius:10,padding:"8px 12px",marginBottom:12}}>💡 {q.explain}</div>}
      {!state?
        <button onClick={check} disabled={!input.trim()} style={btn("#7c3aed",{width:"100%",opacity:input.trim()?1:.4})}>Проверить</button>:
        <button onClick={onNext} style={btn("#a855f7",{width:"100%"})}>{isLast?"Результаты →":"Дальше →"}</button>}
    </div>
  );
}

function MinimalQ({ q, onNext, isLast }) {
  const [revealed, setRevealed] = useState(false);
  const color = TC[q.tense];
  return (
    <div>
      <div style={card()}>
        <p style={{fontSize:12,color:"#9d78d4",marginBottom:10}}>🔎 Минимальная пара — почувствуй разницу:</p>
        <div style={{background:`${color}11`,borderRadius:10,padding:"10px 12px",marginBottom:8,
          borderLeft:`3px solid ${color}`}}>
          <span style={{fontSize:11,color,fontWeight:700}}>A:</span>
          <span style={{fontSize:14,color:"#f0e6ff",marginLeft:8}}>{q.sentenceA}</span>
        </div>
        <div style={{background:"rgba(255,255,255,0.04)",borderRadius:10,padding:"10px 12px",
          borderLeft:"3px solid rgba(255,255,255,0.2)"}}>
          <span style={{fontSize:11,color:"#a78bda",fontWeight:700}}>B:</span>
          <span style={{fontSize:14,color:"#f0e6ff",marginLeft:8}}>{q.sentenceB}</span>
        </div>
        <p style={{fontSize:13,color:"#c4b5d8",marginTop:12,marginBottom:0}}>{q.question}</p>
      </div>
      {!revealed?
        <button onClick={()=>setRevealed(true)} style={btn("#7c3aed",{width:"100%"})}>Показать объяснение</button>:
        <>
          <div style={card({borderLeft:`3px solid ${color}`,marginBottom:10})}>
            <p style={{margin:"0 0 6px",fontSize:12,color,fontWeight:700}}>A:</p>
            <p style={{margin:0,fontSize:13,color:"#e2d9f3"}}>{q.answerA}</p>
          </div>
          <div style={card({borderLeft:"3px solid rgba(255,255,255,0.3)",marginBottom:12})}>
            <p style={{margin:"0 0 6px",fontSize:12,color:"#a78bda",fontWeight:700}}>B:</p>
            <p style={{margin:0,fontSize:13,color:"#e2d9f3"}}>{q.answerB}</p>
          </div>
          <button onClick={onNext} style={btn("#a855f7",{width:"100%"})}>{isLast?"Результаты →":"Дальше →"}</button>
        </>}
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [mode, setMode]       = useState("menu");
  const [learnTab, setLearnTab] = useState("indefinido");
  const [filter, setFilter]   = useState("all");
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState([]);
  const [score, setScore]     = useState(0);

  const questions = filter==="all" ? QUESTIONS : QUESTIONS.filter(q=>q.tense===filter);
  const q = questions[current];
  const isLast = current+1>=questions.length;

  const addResult = (ok) => setScore(s => s+(ok?1:0));

  const next = () => {
    if (isLast) setMode("result");
    else setCurrent(c=>c+1);
  };

  const restart = () => { setCurrent(0); setResults([]); setScore(0); setMode("menu"); };

  // ── MENU ──
  if (mode==="menu") return (
    <div style={{...base,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}>
      <div style={{fontSize:40,marginBottom:8}}>🌸</div>
      <h1 style={{fontSize:22,fontWeight:700,margin:"0 0 6px",color:"#f0e6ff"}}>Прошедшие времена</h1>
      <p style={{fontSize:13,color:"#a78bda",marginBottom:28,textAlign:"center"}}>
        Indefinido · Imperfecto · Perfecto · Pluscuamperfecto
      </p>
      <div style={{width:"100%",maxWidth:340,display:"flex",flexDirection:"column",gap:10}}>
        <button onClick={()=>setMode("learn")} style={btn("#7c3aed",{width:"100%"})}>📖 Теория + спряжения</button>
        <p style={{fontSize:11,color:"#9d78d4",margin:"6px 0 4px",textAlign:"center"}}>Фильтр практики:</p>
        <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center",marginBottom:4}}>
          {[["all","Все","#6366f1"],...Object.entries(TENSES).map(([k,v])=>[k,v.label.split(" ").slice(-1)[0],v.color])].map(([val,label,col])=>(
            <button key={val} onClick={()=>setFilter(val)} style={{
              background:filter===val?col:"transparent",border:`1.5px solid ${col}`,
              borderRadius:10,color:filter===val?"#fff":col,
              padding:"6px 12px",fontSize:11,fontWeight:500,cursor:"pointer"}}>
              {label}
            </button>
          ))}
        </div>
        <button onClick={()=>{setCurrent(0);setScore(0);setMode("quiz");}} style={btn("#a855f7",{width:"100%"})}>
          ✏️ Практика ({(filter==="all"?QUESTIONS:QUESTIONS.filter(q=>q.tense===filter)).length} заданий)
        </button>
      </div>
      <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap",justifyContent:"center"}}>
        {[["cloze","📝 Вставить слово"],["choice","🔘 Выбрать"],["error","🔍 Исправить"],["minimal","🔎 Пара"]].map(([t,l])=>(
          <span key={t} style={{fontSize:10,color:"#9d78d4",background:"rgba(255,255,255,0.05)",
            borderRadius:20,padding:"3px 10px"}}>{l}</span>
        ))}
      </div>
    </div>
  );

  // ── LEARN ──
  if (mode==="learn") return (
    <div style={{...base,maxWidth:480,margin:"0 auto"}}>
      <button onClick={()=>setMode("menu")} style={{background:"none",border:"none",color:"#a78bda",cursor:"pointer",fontSize:13,marginBottom:16}}>← Назад</button>
      <h2 style={{fontSize:18,fontWeight:700,marginBottom:16,color:"#f0e6ff"}}>Теория</h2>
      {/* Tabs */}
      <div style={{display:"flex",gap:6,marginBottom:18,flexWrap:"wrap"}}>
        {Object.entries(TENSES).map(([k,v])=>(
          <button key={k} onClick={()=>setLearnTab(k)} style={{
            background:learnTab===k?v.color:"rgba(255,255,255,0.05)",
            border:`1.5px solid ${v.color}`,borderRadius:20,
            color:learnTab===k?"#fff":v.color,padding:"5px 12px",
            fontSize:11,fontWeight:600,cursor:"pointer"}}>
            {v.label.split(" ").pop()}
          </button>
        ))}
      </div>
      {/* Card */}
      {(() => { const [k,t]=[learnTab,TENSES[learnTab]]; return (
        <div style={{...card({borderLeft:`4px solid ${t.color}`})}}>
          <div style={{fontWeight:700,color:t.color,fontSize:15,marginBottom:4}}>{t.label}</div>
          <div style={{fontSize:12,color:"#c4b5d8",marginBottom:10}}>{t.desc}</div>
          <div style={{fontSize:13,color:"#e2d9f3",fontStyle:"italic",
            background:"rgba(0,0,0,.2)",padding:"8px 10px",borderRadius:8,marginBottom:10}}>
            {t.example}
          </div>
          <p style={{fontSize:11,color:"#9d78d4",margin:"0 0 4px"}}>Слова-триггеры:</p>
          <TriggerChips words={t.triggers} color={t.color}/>
          <ConjTable tense={k}/>
        </div>
      );})()}
    </div>
  );

  // ── RESULT ──
  if (mode==="result") {
    const total = questions.filter(q=>q.type!=="minimal").length;
    return (
      <div style={{...base,display:"flex",flexDirection:"column",alignItems:"center",paddingTop:48}}>
        <div style={{fontSize:48,margin:"0 0 8px"}}>{score===total?"🌟":score>=total*.7?"✨":"🌱"}</div>
        <h2 style={{fontSize:20,fontWeight:700,color:"#f0e6ff",margin:"0 0 4px"}}>{score} / {total}</h2>
        <p style={{fontSize:13,color:"#a78bda",marginBottom:28}}>
          {score===total?"Идеально!":score>=total*.7?"Хорошо, продолжай!":"Ещё немного практики!"}
        </p>
        <button onClick={restart} style={btn("#7c3aed",{minWidth:160})}>В меню</button>
      </div>
    );
  }

  // ── QUIZ ──
  const typeLabels = {cloze:"📝 Вставь форму",choice:"🔘 Выбери ответ",error:"🔍 Исправь ошибку",minimal:"🔎 Минимальная пара"};
  const color = TC[q.tense];
  return (
    <div style={{...base,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}>
      <div style={{width:"100%",maxWidth:380}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <button onClick={restart} style={{background:"none",border:"none",color:"#a78bda",cursor:"pointer",fontSize:12}}>← Меню</button>
          <span style={{fontSize:12,color:"#9d78d4"}}>{current+1} / {questions.length}</span>
        </div>
        {/* Progress */}
        <div style={{height:4,background:"rgba(255,255,255,.1)",borderRadius:4,marginBottom:16}}>
          <div style={{height:"100%",borderRadius:4,background:color,
            width:`${((current+1)/questions.length)*100}%`,transition:"width .3s"}}/>
        </div>
        {/* Badges */}
        <div style={{display:"flex",gap:8,marginBottom:14,flexWrap:"wrap"}}>
          <span style={{background:`${color}22`,border:`1px solid ${color}66`,borderRadius:20,
            padding:"3px 12px",fontSize:11,color}}>{TENSES[q.tense].label}</span>
          <span style={{background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.15)",
            borderRadius:20,padding:"3px 12px",fontSize:11,color:"#9d78d4"}}>{typeLabels[q.type]}</span>
        </div>
        {/* Question renderer */}
        {q.type==="cloze"   && <ClozeQ   key={q.id} q={q} onNext={next} isLast={isLast}/>}
        {q.type==="choice"  && <ChoiceQ  key={q.id} q={q} onNext={next} isLast={isLast} onResult={addResult}/>}
        {q.type==="error"   && <ErrorQ   key={q.id} q={q} onNext={next} isLast={isLast} onResult={addResult}/>}
        {q.type==="minimal" && <MinimalQ key={q.id} q={q} onNext={next} isLast={isLast}/>}
      </div>
    </div>
  );
}