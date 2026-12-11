import "./BarraPesquisa.css";

export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Pesquisar bebidas..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  )
}
