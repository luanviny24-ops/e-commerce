import { useCallback, useRef, useState } from "react";
import ModalDialog from "../components/ModalDialog/ModalDialog";
import { DialogContext } from "./useDialog";

/**
 * Provedor global de alertas e confirmações baseados em Promise.
 * Substitui `alert()` e `window.confirm()` sem travar a thread principal nem exigir
 * estados locais de modal repetidos em cada formulário.
 */
export function DialogProvider({ children }) {
  const [modal, setModal] = useState(null);
  // useRef guarda o resolve da Promise atual sem disparar re-render nem sofrer com stale closure
  const resolverRef = useRef(null);

  const fechar = useCallback((resultado = false) => {
    const resolve = resolverRef.current;
    // Zera a ref antes de resolver para evitar disparo duplo (ex.: Esc + clique fora)
    resolverRef.current = null;
    setModal(null);

    if (resolve) {
      resolve(resultado);
    }
  }, []);

  const abrirAlerta = useCallback((mensagem, opcoes = {}) => {
    // Encerra qualquer diálogo anterior ainda pendente para não vazar Promise aberta
    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }

    return new Promise((resolve) => {
      resolverRef.current = () => resolve();
      setModal({
        titulo: opcoes.titulo || (opcoes.tipo === "erro" ? "Atenção" : "Aviso"),
        mensagem,
        tipo: opcoes.tipo || "sucesso",
        textoConfirmar: opcoes.textoConfirmar || "OK",
      });
    });
  }, []);

  const abrirConfirmacao = useCallback((mensagem, opcoes = {}) => {
    if (resolverRef.current) {
      resolverRef.current(false);
      resolverRef.current = null;
    }

    return new Promise((resolve) => {
      resolverRef.current = resolve;
      setModal({
        titulo: opcoes.titulo || "Confirmar ação",
        mensagem,
        tipo: "confirmacao",
        textoConfirmar: opcoes.textoConfirmar || "Confirmar",
        textoCancelar: opcoes.textoCancelar || "Cancelar",
      });
    });
  }, []);

  return (
    <DialogContext.Provider value={{ abrirAlerta, abrirConfirmacao }}>
      {children}

      <ModalDialog
        aberto={Boolean(modal)}
        titulo={modal?.titulo}
        mensagem={modal?.mensagem}
        tipo={modal?.tipo}
        textoConfirmar={modal?.textoConfirmar}
        textoCancelar={modal?.textoCancelar}
        onConfirmar={() => fechar(true)}
        onCancelar={() => fechar(false)}
      />
    </DialogContext.Provider>
  );
}
