import "./ThemeButton.css";

import "./ThemeButton.css";

/**
 * Botão flutuante para alternar entre modo claro e modo escuro.
 */
export default function ThemeButton({ dark, onToggle }) {
    return (
        <button
            type="button"
            className="theme-button"
            onClick={onToggle}
            aria-label={dark ? "Ativar modo claro" : "Ativar modo escuro"}
            title={dark ? "Ativar modo claro" : "Ativar modo escuro"}
        >
            {dark ? "☀️" : "🌙"}
        </button>
    );
}
