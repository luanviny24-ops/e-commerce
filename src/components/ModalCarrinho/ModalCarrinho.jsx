import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adicionarAoCarrinho } from "../../database/db";
// Reutiliza a base visual compartilhada do ModalDialog antes dos estilos específicos do carrinho
import "../ModalDialog/ModalDialog.css";
import "./ModalCarrinho.css";

/**
 * Modal reutilizável para escolher a quantidade e adicionar um produto ao carrinho.
 * Projetado para ser montado condicionalmente pelo pai (`{aberto && <ModalCarrinho />}`),
 * garantindo reset automático dos estados internos a cada abertura.
 */
export default function ModalCarrinho({ produto, onFechar }) {
  const [quantidade, setQuantidade] = useState(1);
  const [salvando, setSalvando] = useState(false);
  const [adicionado, setAdicionado] = useState(false);
  const [erro, setErro] = useState("");
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (produto && dialog && !dialog.open) {
      dialog.showModal();
    }
    // Cleanup garante fechamento do Top Layer nativo caso o componente pai desmonte o modal
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [produto]);

  if (!produto) return null;

  // Estado derivado calculado direto na renderização para evitar dessincronização com `quantidade`
  const precoUnitario = Number(produto.preco || 0);
  const subtotal = precoUnitario * quantidade;

  const fechar = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    onFechar?.();
  };

  const confirmarAdicao = async () => {
    // Trava contra duplo clique enquanto a gravação no IndexedDB estiver em andamento
    if (salvando) return;
    setSalvando(true);
    setErro("");

    try {
      await adicionarAoCarrinho(produto, quantidade);
      setAdicionado(true);
    } catch (e) {
      console.error("Erro ao adicionar:", e);
      setErro("Erro ao adicionar produto ao carrinho.");
    } finally {
      setSalvando(false);
    }
  };

  const irParaCarrinho = () => {
    // Fecha o modal antes de navegar para remover o backdrop antes da troca de rota
    fechar();
    navigate("/Carrinho");
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog modal-carrinho"
      aria-labelledby="modal-carrinho-titulo"
      onCancel={(e) => {
        // Sincroniza a tecla Esc com o estado do componente pai
        e.preventDefault();
        fechar();
      }}
      onClick={(e) => {
        // Fecha quando o clique atinge diretamente o ::backdrop fora do card
        if (e.target === dialogRef.current) {
          fechar();
        }
      }}
    >
      {erro ? (
        <div className="modal-dialog-card">
          <span className="modal-dialog-icone modal-icone-erro" aria-hidden="true">
            !
          </span>
          <h3 id="modal-carrinho-titulo" className="modal-dialog-titulo">
            Erro
          </h3>
          <p className="modal-dialog-mensagem">{erro}</p>
          <div className="modal-dialog-acoes">
            <button type="button" className="modal-btn-confirmar" onClick={fechar} autoFocus>
              OK
            </button>
          </div>
        </div>
      ) : adicionado ? (
        <div className="modal-dialog-card">
          <span className="modal-dialog-icone modal-icone-sucesso" aria-hidden="true">
            ✓
          </span>
          <h3 id="modal-carrinho-titulo" className="modal-dialog-titulo">
            Adicionado ao carrinho!
          </h3>
          <p className="modal-dialog-mensagem">
            {quantidade}x {produto.nome} no seu carrinho.
          </p>
          <div className="modal-dialog-acoes">
            <button type="button" className="modal-btn-cancelar" onClick={fechar}>
              Continuar
            </button>
            <button
              type="button"
              className="modal-btn-confirmar"
              onClick={irParaCarrinho}
              autoFocus
            >
              Ver carrinho
            </button>
          </div>
        </div>
      ) : (
        <div className="modal-dialog-card">
          <h3 id="modal-carrinho-titulo" className="modal-dialog-titulo">
            Adicionar ao carrinho
          </h3>

          <div className="modal-carrinho-produto">
            {produto.foto && (
              <img
                src={produto.foto}
                alt={produto.nome}
                onError={(e) => {
                  // Oculta imagem quebrada caso a URL cadastrada seja inválida
                  e.currentTarget.style.display = "none";
                }}
              />
            )}
            <div className="modal-carrinho-info">
              <strong>{produto.nome}</strong>
              <span>{produto.categoria}</span>
              <span className="modal-carrinho-preco">
                {precoUnitario.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </span>
            </div>
          </div>

          <div className="modal-carrinho-qtd">
            <button
              type="button"
              className="modal-qtd-btn"
              // Atualização funcional garante cálculo correto a partir do último valor confirmado
              onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
              disabled={quantidade <= 1 || salvando}
              aria-label="Diminuir quantidade"
            >
              -
            </button>
            <span>{quantidade}</span>
            <button
              type="button"
              className="modal-qtd-btn"
              onClick={() => setQuantidade((q) => q + 1)}
              disabled={salvando}
              aria-label="Aumentar quantidade"
            >
              +
            </button>
          </div>

          <p className="modal-carrinho-subtotal">
            Subtotal:{" "}
            <strong>
              {subtotal.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>
          </p>

          <div className="modal-dialog-acoes">
            <button
              type="button"
              className="modal-btn-cancelar"
              onClick={fechar}
              disabled={salvando}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="modal-btn-confirmar"
              onClick={confirmarAdicao}
              disabled={salvando}
              autoFocus
            >
              {salvando ? "Adicionando..." : "Adicionar"}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
