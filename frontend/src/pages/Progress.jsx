import { useEffect, useState } from "react";
import { api } from "../api";
export default function Progress() {
  const [sessions,setSessions] = useState([]);
  useEffect(()=>{api("/sessions").then(d=>setSessions(d.sessions)).catch(()=>{});},[]);
  return <div className="content-page"><div className="eyebrow">YOUR JOURNEY</div><h1>My progress<span className="spark">✳</span></h1><p className="page-intro">Every practice session is a step towards feeling more confident.</p><div className="panel history-panel"><div className="section-heading"><div><div className="eyebrow">PRACTICE HISTORY</div><h2>Your recent sessions</h2></div><span className="count-pill">{sessions.length} sessions</span></div>{sessions.length?sessions.map(s=><div className="history-row" key={s._id}><div><b>{s.title}</b><small>{s.category} · {s.durationMinutes} min · {new Date(s.createdAt).toLocaleDateString()}</small></div><strong>{s.score}/100</strong></div>):<div className="empty-state"><h3>Your story starts here.</h3><p>Complete your first practice session and your progress will show up here.</p></div>}</div></div>;
}
