import { useEffect, useRef } from "react";
import "./ModalDialog.css";

/**
 * Modal genérico de alerta e confirmação usando `<dialog>` nativo do HTML.
 * `showModal()` coloca o elemento na Top Layer do navegador com backdrop e focus trap automáticos.
 */
export default function ModalDialog({
  aberto,
  titulo,
  mensagem,
  tipo = "sucesso",
  textoConfirmar = "OK",
  textoCancelar = "Cancelar",
  onConfirmar,
  onCancelar,
}) {
  const dialogRef = useRef(null);

  // Sincroniza a prop declarativa `aberto` com os métodos imperativos do DOM (`showModal`/`close`)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Checa `dialog.open` antes para evitar InvalidStateError (inclusive em reexecuções do StrictMode)
    if (aberto && !dialog.open) {
      dialog.showModal();
    } else if (!aberto && dialog.open) {
      dialog.close();
    }
  }, [aberto]);

  const simbolo = tipo === "erro" ? "!" : tipo === "confirmacao" ? "?" : "✓";

  return (
    <dialog
      ref={dialogRef}
      className={`modal-dialog ${aberto ? `modal-${tipo}` : ""}`}
      aria-labelledby="modal-dialog-titulo"
      onCancel={(e) => {
        // Impede o navegador de fechar o <dialog> por fora do React ao pressionar Esc,
        // mantendo o estado e a Promise do DialogContext sincronizados
        e.preventDefault();
        onCancelar?.();
      }}
      onClick={(e) => {
        // Quando o clique ocorre fora do card (no ::backdrop), e.target é o próprio <dialog>
        if (e.target === dialogRef.current) {
          onCancelar?.();
        }
      }}
    >
      {aberto && (
        <div className="modal-dialog-card">
          <span className={`modal-dialog-icone modal-icone-${tipo}`} aria-hidden="true">
            {simbolo}
          </span>
          <h3 id="modal-dialog-titulo" className="modal-dialog-titulo">
            {titulo}
          </h3>
          <p className="modal-dialog-mensagem">{mensagem}</p>

          <div className="modal-dialog-acoes">
            {tipo === "confirmacao" && (
              <button
                type="button"
                className="modal-btn-cancelar"
                onClick={() => onCancelar?.()}
              >
                {textoCancelar}
              </button>
            )}

            <button
              type="button"
              className={
                tipo === "confirmacao" ? "modal-btn-perigo" : "modal-btn-confirmar"
              }
              onClick={() => onConfirmar?.()}
              // Evita foco automático no botão destrutivo em confirmações (prevenção contra Enter acidental)
              autoFocus={tipo !== "confirmacao"}
            >
              {textoConfirmar}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
