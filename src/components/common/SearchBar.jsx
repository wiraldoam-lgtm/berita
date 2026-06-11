import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, onSubmit, placeholder = "Cari berita..." }) {
  return (
    <form className="search-bar" onSubmit={onSubmit}>
      <Search size={18} />
      <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
      <button type="submit">Cari</button>
    </form>
  );
}
