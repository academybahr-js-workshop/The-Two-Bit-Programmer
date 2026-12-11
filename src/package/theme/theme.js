const THEME_KEY = "theme"

const sunIcon = "☀"
const moonIcon = "☾"

const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme" , theme)
}

export const getThemeIcon = () => {
    const current = document.documentElement.getAttribute("data-theme")
    return current === "dark" ? sunIcon : moonIcon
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

    document.querySelectorAll(".theme-btn").forEach((btn) => {
        btn.textContent = getThemeIcon()
    })

    try{
        localStorage.setItem(THEME_KEY, next)
    }catch (error) {}
}