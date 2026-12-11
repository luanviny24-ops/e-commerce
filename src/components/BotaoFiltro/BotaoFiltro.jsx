import "./BotaoFiltro.css";

/**
 * Seletor de filtro por categoria do catálogo.
 */
export default function FilterBar({ filter, setFilter }) {
  const categories = [
    'Todos',
    'Refrigerantes',
    'Energéticos',
    'Alcoólicas',
    'Sucos',
    'Águas'
    //adicionar mais filtros dps
  ]

  return (
    <select
      value={filter}
      onChange={(e) => setFilter(e.target.value)}
    >
      {categories.map(category => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  )
}
