import { Link } from "react-router-dom";
import DataTable from "../../../components/admin/DataTable.jsx";
import { useEffect, useState } from "react";
import { getUsers } from "../../../services/userService.js";

export default function ListUser() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    getUsers().then(setUsers);
  }, []);

  return (
    <section className="panel">
      <div className="toolbar">
        <h1>Data User</h1>
        <Link className="btn primary" to="/admin/users/tambah">Tambah User</Link>
      </div>
      <DataTable
        data={users}
        columns={[
          { key: "nama", label: "Nama" },
          { key: "email", label: "Email" },
          { key: "role", label: "Role" },
          { key: "status", label: "Status" }
        ]}
        actions={(row) => <Link className="btn small" to={`/admin/users/${row.id}/edit`}>Edit</Link>}
      />
    </section>
  );
}
