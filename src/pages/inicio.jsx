import SearchBar from "../components/BarraPesquisa/BarraPesquisa";
import FilterBar from "../components/BotaoFiltro/BotaoFiltro";
import { listarProdutos } from "../database/db";
import { useEffect, useState } from "react";
import ProdutoCard from "../components/ProdutoCard/ProdutoCard";
import Header from "../components/Header/Header";
import { useTheme } from "../context/useTheme";
// Import via ES Module para o Vite incluir e resolver a URL do banner no build final
import bannerImg from "../assets/banner.jpg";
import "./css/Inicio.css";

/**
 * Página inicial com cabeçalho, pesquisa, filtro por categoria, banner e catálogo.
 */
export default function Inicio() {
  const { tema } = useTheme();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [produtos, setProdutos] = useState([]);



  useEffect(() => {
    const carregarProdutos = async () => {
      const dados = await listarProdutos();
      setProdutos(dados);
    };

    carregarProdutos();
  }, []);

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondePesquisa = produto.nome
      .toLowerCase()
      .includes(search.toLowerCase());

    const correspondeCategoria =
      filter === "Todos" ||
      produto.categoria === filter ||
      // Mantém compatibilidade com produtos salvos antes da padronização para "Alcoólicas"
      (filter === "Alcoólicas" && produto.categoria === "Alcoolica");

    return correspondePesquisa && correspondeCategoria;
  });

  return (
    <section id={tema}>
     

      <Header />

      <div className="Filtros">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      {/* Banner promocional alinhado à largura da barra de filtros */}
      <section className="banner">
        <img src={bannerImg} alt="Banner promocional DrinkALot" />
      </section>

      <section className="catalogo">
        <div>
          <h1>Catálogo</h1>

          <div className="catalogo">
            {produtosFiltrados.length > 0 ? (
              produtosFiltrados.map((produto) => (
                <ProdutoCard
                  key={produto.id}
                  produto={produto}
                />
              ))
            ) : (
              <p>Nenhum produto encontrado.</p>
            )}
          </div>
        </div>
      </section>

    </section>
    
  );
}
