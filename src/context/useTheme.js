import { createContext, useContext } from "react";

// Separado de ThemeContext.jsx para atender à regra react-refresh/only-export-components do Vite
export const ThemeContext = createContext();

/**
 * Hook para ler e alternar o tema global (`dark`, `tema`, `toggleTheme`).
 */
export function useTheme() {
  return useContext(ThemeContext);
}
