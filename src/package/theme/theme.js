const THEME_KEY = "theme"

const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme" , theme)
}

export const applySavedTheme = () => {

    let saved = "light"

    try{
        saved = localStorage.getItem(THEME_KEY) || "light"
    }catch(error) {}
    
    applyTheme(saved)
}

export const toggleTheme = () => {
    const current = document.documentElement.getAttribute("data-theme")
    const next = current === "dark" ? "light" : "dark"

    applyTheme(next)

    try{
        localStorage.setItem(THEME_KEY, next)
    }catch (error) {}
}