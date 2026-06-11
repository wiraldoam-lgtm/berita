import DataTable from "../../components/admin/DataTable.jsx";

export default function ModulePanel({ eyebrow = "Admin", title, description, columns = [], data = [] }) {
  return (
    <section className="panel">
      <div className="admin-title">
        <span>{eyebrow}</span>
        <h1>{title}</h1>
      </div>
      <p>{description}</p>
      {columns.length > 0 && <DataTable columns={columns} data={data} />}
    </section>
  );
}
