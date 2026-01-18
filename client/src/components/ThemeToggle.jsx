import { useTheme } from "../context/ ThemeContext";

function ThemeToggle(){
    const{theme,toggleTheme}= useTheme()
    return(
        <button
        onClick={toggleTheme}
        className="fixed top-5 right-5 px-4 py-2 rounded-full font-medium transition
                 bg-blue-500 text-white hover:bg-blue-600
                 dark:bg-yellow-400 dark:text-black">

                       {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            

        </button>
    )
}

export default ThemeToggle