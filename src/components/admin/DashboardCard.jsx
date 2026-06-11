export default function DashboardCard({ title, value, icon: Icon, tone = "red" }) {
  return (
    <article className={`dashboard-card ${tone}`}>
      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
      {Icon && <Icon size={28} />}
    </article>
  );
}
