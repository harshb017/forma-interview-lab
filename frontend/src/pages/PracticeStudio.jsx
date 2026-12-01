import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api";
import { Sparkles, Send, RefreshCw, CheckCircle2 } from "lucide-react";
const labels = { frontend:"Frontend", fullstack:"Full Stack", behavioral:"Behavioral" };
export default function PracticeStudio() {
  const [params] = useSearchParams();
  const [category,setCategory] = useState(["frontend","fullstack","behavioral"].includes(params.get("category")) ? params.get("category") : "frontend");
  const [level,setLevel] = useState("intermediate"); const [question,setQuestion] = useState("");
  const [answer,setAnswer] = useState(""); const [result,setResult] = useState(null);
  const [busy,setBusy] = useState(false); const [error,setError] = useState("");
  async function nextQuestion() { setBusy(true);setError("");setResult(null);setAnswer("");try{const d=await api("/ai/question",{method:"POST",body:JSON.stringify({category,level})});setQuestion(d.question);}catch(e){setError(e.message);}finally{setBusy(false);} }
  async function submit() { if(!question || !answer.trim()) return;setBusy(true);setError("");try{const r=await api("/ai/evaluate",{method:"POST",body:JSON.stringify({category,question,answer})});setResult(r);await api("/sessions",{method:"POST",body:JSON.stringify({title:question.length>45?question.slice(0,45)+"…":question,category,durationMinutes:10,score:r.score,question,answer,feedback:r.feedback,strengths:r.strengths,improvements:r.improvements})});}catch(e){setError(e.message);}finally{setBusy(false);} }
  return <div className="content-page"><div className="eyebrow">YOUR PRACTICE SPACE</div><h1>Practice studio<span className="spark">✳</span></h1><p className="page-intro">A calm place to think out loud, build your skills and find your rhythm.</p>
    <div className="practice-layout"><section className="panel practice-setup"><div className="eyebrow">MAKE IT YOURS</div><h2>Choose your focus.</h2><label>Interview track</label><div className="track-options">{Object.entries(labels).map(([key,label])=><button key={key} onClick={()=>{setCategory(key);setQuestion("");setResult(null);}} className={category===key?"selected":""}>{label}</button>)}</div><label>Question difficulty</label><select value={level} onChange={e=>setLevel(e.target.value)}><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select><button className="primary-button full" onClick={nextQuestion} disabled={busy}><Sparkles size={17}/>{busy?"Preparing…":"Generate a question"}</button><p className="hint">One question at a time. Take your time.</p></section>
    <section className="panel question-panel"><div className="eyebrow">YOUR INTERVIEW MOMENT</div>{question?<><h2>{question}</h2><label htmlFor="answer">Your answer</label><textarea id="answer" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Talk through your thinking. You can write your answer here…" rows="8"/><div className="answer-actions"><span>{answer.trim().split(/\s+/).filter(Boolean).length} words</span><button className="primary-button" onClick={submit} disabled={busy||!answer.trim()}><Send size={16}/>{busy?"Reviewing…":"Get AI feedback"}</button></div></>:<div className="empty-question"><div className="empty-icon"><Sparkles size={25}/></div><h2>Ready when you are.</h2><p>Choose a track and generate your first question. There’s no rush.</p></div>}
      {error&&<p className="error-text">{error}</p>}
      {result&&<div className="feedback-box"><div className="score-circle">{result.score}<small>/100</small></div><div><div className="eyebrow">YOUR FEEDBACK</div><h3>A step forward.</h3><p>{result.feedback}</p></div><div className="feedback-lists"><div><b>What went well</b>{result.strengths.map((x,i)=><p key={i}><CheckCircle2 size={14}/>{x}</p>)}</div><div><b>Try next time</b>{result.improvements.map((x,i)=><p key={i}>↗ {x}</p>)}</div></div><button className="text-button" onClick={nextQuestion}><RefreshCw size={15}/> Practice another question</button></div>}
    </section></div>
  </div>;
}
