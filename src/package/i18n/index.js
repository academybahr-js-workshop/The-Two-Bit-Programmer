import { getPathName, rebuildWebPages } from "../router/router.js"
import { allI18n } from "./allI18n.js"

export const setInitialLocale = (locale) => {
    const hash = window.location.hash
    const pathName = getPathName()

    let validationPathName = false

    for (let localeInData in allI18n) {
        if (!validationPathName) {
            validationPathName = hash.includes(localeInData)
        }
    }

    if (!validationPathName) {
        const newPathName = `/${locale}${pathName}`
        window.location.hash = newPathName
        rebuildWebPages()
    }

}

export const useGetLocale = () => {
    const hash = window.location.hash
    let validationPathName = false
    let locale = null

    for (let localeInData in allI18n) {
        if (!validationPathName) {
            validationPathName = hash.includes(localeInData)
        }
    }

    if (validationPathName) {
        locale = window.location.hash.slice(2, 4)
    }
    return locale ? locale : ""
}

export const updateLocale = (newLocale) => {
    const initialLocale = useGetLocale()

    if (initialLocale != "") {
        let pathName = window.location.hash

        pathName = pathName.split("/")
        const findLocaleIndex = pathName.findIndex(item => item == initialLocale)

        pathName[findLocaleIndex] = newLocale

        pathName = pathName.join("/")

        window.location.hash = pathName
        rebuildWebPages()
    }

}

export const useTranslations = (transKey) => {
    const locale = useGetLocale()
    const language = locale

    if (!language || language === "") return () => undefined

    if (language != "") {
        const selectTranslation = allI18n[language]
        let selectKey = {}

        console.log("selectTranslation ==>", selectTranslation)

        const validationTransKey = transKey.indexOf(".")

        if (validationTransKey != -1) {
            const splitedTransKey = transKey.split(".")
            selectKey = splitedTransKey.reduce((obj, key) => obj?.[key], selectTranslation);

        } else {
            selectKey = selectTranslation[transKey]
        }

        const customSelction = (newTransKey) => {
            const validationTransKey = newTransKey.indexOf(".")
            let result = ""

            if (validationTransKey != -1) {
                const splitedNewTransKey = newTransKey.split(".")
                result = splitedNewTransKey.reduce((obj, key) => obj?.[key], selectKey);

            } else {
                result = selectKey[newTransKey]
            }
            return result
        }

        return customSelction
    }

}