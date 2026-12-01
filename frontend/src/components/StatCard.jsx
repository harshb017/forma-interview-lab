export default function StatCard({ label, value, note, icon: Icon }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span>{Icon && <Icon size={18}/>}</div><strong>{value}</strong><p>{note}</p></div>;
}
