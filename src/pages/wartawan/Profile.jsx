import { useAuth } from "../../hooks/useAuth.js";
import { getInitials } from "../../utils/helper.js";

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="panel profile-editor">
      <div className="avatar-xl">{getInitials(user?.nama)}</div>
      <form className="form-grid">
        <label>Nama<input defaultValue={user?.nama} /></label>
        <label>Email<input defaultValue={user?.email} /></label>
        <label>Bio<textarea rows="5" defaultValue="Jurnalis NewsWire Nusantara." /></label>
        <button className="btn primary" type="button">Simpan Profile</button>
      </form>
    </section>
  );
}
