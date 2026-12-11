import { createContext, useContext } from "react";

// Mantido em arquivo .js separado do DialogContext.jsx para respeitar a regra
// react-refresh/only-export-components do Vite (HMR preserva estado ao editar).
export const DialogContext = createContext();

/**
 * Hook para disparar modais globais (`abrirAlerta` e `abrirConfirmacao`) com `await`.
 */
export function useDialog() {
  return useContext(DialogContext);
}
