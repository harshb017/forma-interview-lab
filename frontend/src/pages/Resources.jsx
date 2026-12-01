const resources = [
  ["01","The STAR framework","Structure behavioral answers with Situation, Task, Action and Result.","BEHAVIORAL"],
  ["02","Explain your technical choices","Use the problem, options, decision and trade-offs to make your reasoning clear.","TECHNICAL"],
  ["03","A simple API design checklist","Think about resources, HTTP methods, validation, status codes and errors.","FULL STACK"],
  ["04","Make your React answer stronger","Talk about components, state ownership, effects and performance only when relevant.","FRONTEND"]
];
export default function Resources(){return <div className="content-page"><div className="eyebrow">A LITTLE GUIDANCE</div><h1>Resource library<span className="spark">✳</span></h1><p className="page-intro">Small frameworks and reminders for your next good answer.</p><div className="resource-grid">{resources.map(([n,t,d,c])=><article className="resource-card" key={n}><span className="number">{n}</span><div className="eyebrow">{c}</div><h2>{t}</h2><p>{d}</p></article>)}</div></div>}
