import { clearHandlers, initEvents } from "../events/index.js"
// import { resetStateData, resetStateIndex } from "../state/index.js"
import { resetStateData, resetStateIndex } from "../state/index.js"

let initialRoutData = []

const setStartHash = () => {
    const hashState = window.location.hash

    if (hashState == "") {
        window.location.hash = "#/fa/"
    }
}

setStartHash()

export const getPathName = () => {
    let pathName = window.location.hash

    pathName = pathName.slice(4, pathName.length)

    return pathName
}


export const createBrowserRouter = (routData) => {
    initialRoutData = routData
    initEvents()
    rebuildWebPages()
    // console.log("initialRoutData ==>", initialRoutData)
}


export const rebuildWebPages = () => {

    ///// reset state index
    resetStateIndex()

    ///// clearHandlers
    clearHandlers()
    
    const pathName = getPathName()

    const rootElement = document.getElementById("root")
    rootElement.innerHTML = ""

    initialRoutData.forEach((rout) => {
        if (rout.path == pathName) {
            rootElement.innerHTML = rout.element()
            // rootElement.innerHTML = renderComponent("", rout.element())
        }
    })
}


export const useGetLocale = () => {
    let locale = window.location.hash

    // console.log("locale ==>", locale)

    locale = locale.slice(2, 4)

    // console.log("locale ==>", locale)
    return locale
}


export const useNavigation = () => {

    const locale = useGetLocale()

    const navigation = (routName) => {
        resetStateData()
        window.location.hash = `#/${locale}${routName}`
        rebuildWebPages()
    }

    return navigation
}


export const updateLocale = () => {

}