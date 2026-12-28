import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export const ThemeToggle = () => {

    const { theme, toggleTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-900 dark:text-lime-400 hover:bg-lime-300 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle theme"
            title={theme === "light" ? "Dark mode" : "Light mode"}
        >
            {theme === "light" ? (
                <Moon size={21} />
            ) : (
                <Sun size={21} />
            )}
        </button>
    );
};

export default ThemeToggle;