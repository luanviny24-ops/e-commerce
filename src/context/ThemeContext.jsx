import { useCallback, useEffect, useState } from "react";
import ThemeButton from "../components/ThemeButton/ThemeButton";
import { ThemeContext } from "./useTheme";

/**
 * Provedor global de tema claro/escuro com persistência em localStorage.
 * Atualiza `data-tema` no elemento raiz (`<html>`) para alcançar `body`, páginas sem wrapper e modais `<dialog>`.
 */
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("temaEscuro") === "true";
  });

  useEffect(() => {
    document.documentElement.dataset.tema = dark ? "escuro" : "claro";
    localStorage.setItem("temaEscuro", String(dark));
  }, [dark]);

  const toggleTheme = useCallback(() => {
    setDark((prev) => !prev);
  }, []);

  const tema = dark ? "temaEscuro" : "temaClaro";

  return (
    <ThemeContext.Provider value={{ dark, tema, toggleTheme }}>
      {children}
      <ThemeButton dark={dark} onToggle={toggleTheme} />
    </ThemeContext.Provider>
  );
}
