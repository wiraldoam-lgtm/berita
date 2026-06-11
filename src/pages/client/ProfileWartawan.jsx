import { useParams } from "react-router-dom";
import { getInitials } from "../../utils/helper.js";

export default function ProfileWartawan() {
  const { nama } = useParams();
  const displayName = nama?.replace(/-/g, " ") || "Wartawan";

  return (
    <section className="container profile-page">
      <div className="avatar-xl">{getInitials(displayName)}</div>
      <div>
        <span className="badge">Profil Wartawan</span>
        <h1>{displayName}</h1>
        <p>Jurnalis NewsWire Nusantara yang meliput isu publik, teknologi, ekonomi, dan budaya kota.</p>
      </div>
    </section>
  );
}
