import { clearHandlers, initEvents } from "../events/index.js"
// import { resetStateData, resetStateIndex } from "../state/index.js"
import { resetStateData, resetStateIndex } from "../state/index.js"

let initialRoutData = []

const setStartHash = () => {
    const hashState = window.location.hash

    if (hashState == "") {
        window.location.hash = "#/en/"
    }
}

setStartHash()

export const getPathName = () => {
    let pathName = window.location.hash

    pathName = pathName.slice(4, pathName.length)
    pathName = pathName.split("?")[0];

    return pathName
}

const getDetailAddress = (pathName) => {
    const parts = pathName.split("/")

    if(parts[1] === "product" && parts[3] === "detail"){
        return {category: parts[2] , id: parts[4]}
    }
    

    return null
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

    clearHandlers()
    
    const pathName = getPathName()

    const rootElement = document.getElementById("root")
    rootElement.innerHTML = ""

    const address = getDetailAddress(pathName)


    initialRoutData.forEach((rout) => {
        if (rout.path == pathName) {
            rootElement.innerHTML = rout.element()
            // rootElement.innerHTML = renderComponent("", rout.element())
        }

        if(address && rout.path == "/product/:category/detail/:id"){
            rootElement.innerHTML = rout.element(address)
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

export const useSearchParams = () => {
    const getCurrentParams = () => {
        const hash = window.location.hash;
        const [route, queryString = ""] = hash.split("?");

        // console.log(hash.split("?"))

        // console.log("queryString ==>", queryString)
        
        return {
            route,
            params: new URLSearchParams(queryString)
        };
    };

    const set = (name, value) => {
        const { route, params } = getCurrentParams();

        const getParam = params.get(name);

        if (!getParam) {
            params.set(name, value);
        }
        else if (getParam !== value) {
            params.set(name, value);
        }

        history.replaceState(
            null,
            "",
            `${window.location.pathname}${window.location.search}${route}?${params.toString()}`
        );
    };


    const remove = (name) => {
        const { route, params } = getCurrentParams();

        params.delete(name);

        history.replaceState(
            null,
            "",
            `${window.location.pathname}${window.location.search}${route}${params.toString() ? `?${params.toString()}` : ""}`
        );
    };


    const get = (name) => {
        return getCurrentParams().params.get(name);
    };

    const getAll = (name) => {
        return getCurrentParams().params.getAll(name);
    };

    return { set, get, getAll, delete: remove };
};