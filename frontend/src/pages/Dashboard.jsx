import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Clock3, Target, Trophy, Sparkles, ChevronRight } from "lucide-react";
import { api } from "../api";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";

const sample = [
  { _id:"s1", title:"React fundamentals", category:"frontend", durationMinutes:12, score:82, createdAt:new Date(Date.now()-2*86400000) },
  { _id:"s2", title:"APIs & authentication", category:"fullstack", durationMinutes:18, score:74, createdAt:new Date(Date.now()-4*86400000) },
  { _id:"s3", title:"Tell your story", category:"behavioral", durationMinutes:10, score:78, createdAt:new Date(Date.now()-5*86400000) }
];
export default function Dashboard() {
  const { user } = useAuth(); const navigate = useNavigate();
  const [data, setData] = useState({ stats:{total:3,average:78,minutes:40,thisWeek:2,weeklyGoal:3}, sessions:sample });
  useEffect(() => { api("/dashboard").then(setData).catch(() => {}); }, []);
  const { stats } = data;
  const categories = [
    ["01","FULL STACK","Connect the whole stack.","React, Node.js, Express & MongoDB","fullstack"],
    ["02","FRONTEND","Think in components.","React, JavaScript & the browser","frontend"],
    ["03","BEHAVIORAL","Make your story count.","Communication, teamwork & impact","behavioral"]
  ];
  return <div className="dashboard">
    <div className="eyebrow">YOUR PRACTICE SPACE</div>
    <div className="welcome-row"><div><h1>Good to see you, {user?.name?.split(" ")[0] || "Harsh"}<span className="spark">✳</span></h1><p>Let’s make your next interview feel a little more familiar.</p></div><button className="goal-button"><Target size={17}/> Your weekly goal</button></div>
    <section className="hero-grid">
      <div className="hero-card"><div className="eyebrow light">YOUR NEXT GOOD MOVE</div><h2>Pick up where<br/>you left off.</h2><p>Your next interview session is waiting.</p><button className="light-button" onClick={() => navigate("/practice")}>Continue interview <ArrowUpRight size={16}/></button><div className="hero-foot"><span>READY WHEN YOU ARE</span><span>✳</span></div></div>
      <div className="weekly-card"><div className="weekly-head"><span>BUILD A LITTLE MOMENTUM</span><b>{Math.min(stats.thisWeek,stats.weeklyGoal)} / {stats.weeklyGoal}</b></div><h3>Your weekly rhythm.</h3><p>sessions toward your weekly goal</p><div className="week-days">{["M","T","W","T","F","S","S"].map((d,i)=><div key={i}><span>{d}</span><i className={i < Math.min(stats.thisWeek,7) ? "done" : ""}/></div>)}</div><div className="encourage">✧ &nbsp; Consistency looks good on you.</div></div>
    </section>
    <div className="stats-grid"><StatCard label="Interviews practiced" value={String(stats.total).padStart(2,"0")} note="Every session counts" icon={Trophy}/><StatCard label="Average practice score" value={`${stats.average}/100`} note="A guide for your next step" icon={Target}/><StatCard label="Time invested in you" value={`${stats.minutes} min`} note="A little time. Lasting confidence." icon={Clock3}/></div>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">FIND YOUR FOCUS</div><h2>Different skills. The same confident you.</h2></div><button className="text-button" onClick={() => navigate("/practice")}>All practice <ChevronRight size={16}/></button></div>
      <div className="category-grid">{categories.map(([num,name,title,desc,key])=><button className="category-card" key={key} onClick={() => navigate(`/practice?category=${key}`)}><span className="number">{num}</span><span className="eyebrow">{name}</span><h3>{title}</h3><p>{desc}</p><span className="start-link">Start practicing <ArrowUpRight size={15}/></span></button>)}</div>
    </section>
    <section className="lower-grid"><div className="note-card"><div className="eyebrow">A NOTE FOR YOUR NEXT SESSION</div><h2>Your ideas are good.<br/>Give them structure.</h2><p>Try explaining the “why” behind your technical choices. A clear example makes your answer memorable.</p><button className="text-button" onClick={() => navigate("/resources")}>Try the STAR framework <ArrowUpRight size={15}/></button></div>
    <div className="recent-card"><div className="section-heading"><div><div className="eyebrow">YOUR RECENT SESSIONS</div><h2>A record of showing up.</h2></div><button className="text-button" onClick={() => navigate("/progress")}>View all <ChevronRight size={15}/></button></div>{(data.sessions?.length ? data.sessions : sample).slice(0,3).map(s=><div className="recent-row" key={s._id}><div className="recent-icon"><Sparkles size={17}/></div><div className="recent-info"><b>{s.title}</b><small>{s.category} · {s.durationMinutes} min</small></div><strong>{s.score}<small>/100</small></strong></div>)}</div></section>
    <footer>Made for your next chapter. <span>Your pace. Your progress.</span></footer>
  </div>;
}
