import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, Sparkles, ChartNoAxesColumn, Library, Settings, LogOut, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
const links = [
  ["/", "Overview", Home], ["/practice", "Practice studio", Sparkles, "NEW"],
  ["/progress", "My progress", ChartNoAxesColumn], ["/resources", "Resource library", Library]
];
export default function Layout() {
  const { user, logout } = useAuth(); const navigate = useNavigate(); const [open, setOpen] = useState(false);
  const leave = () => { logout(); navigate("/login"); };
  return <div className="app-shell">
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand">forma<span>.</span><button className="mobile-close" onClick={() => setOpen(false)}><X size={18}/></button></div>
      <div className="side-label">YOUR NEXT CHAPTER</div>
      <nav>{links.map(([to, label, Icon, tag]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/><span>{label}</span>{tag && <small>{tag}</small>}</NavLink>)}</nav>
      <div className="side-bottom">
        <div className="side-prompt"><Sparkles size={18}/><b>A little more ready.</b><p>You don’t need to be perfect. You just need a place to start.</p><button onClick={() => navigate("/practice")}>Make time for practice <span>↗</span></button></div>
        <button className="nav-link muted"><Settings size={18}/>Settings</button>
        <div className="profile"><div className="avatar">{user?.name?.[0]?.toUpperCase() || "H"}</div><div><b>{user?.name || "Candidate"}</b><small>Candidate space</small></div><button title="Log out" onClick={leave}><LogOut size={17}/></button></div>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><button className="mobile-menu" onClick={() => setOpen(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> Overview</div><div className="top-actions"><button className="search-pill"><Search size={15}/> Find a little clarity… <kbd>⌘ K</kbd></button><span className="demo-pill">Your workspace</span><div className="avatar small">{user?.name?.[0]?.toUpperCase() || "H"}</div></div></header>
      <div className="page-wrap"><Outlet/></div>
    </main>
    {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu"/>}
  </div>;
}
