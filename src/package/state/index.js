import { rebuildWebPages } from "../router/router.js"

import {
    captureTransitions,
    restoreTransitions
} from "../transition/transition.js"

let state = []
let indexState = 0

export const resetStateIndex = () => {
    indexState = 0
}

export const resetStateData = () => {
    state = []
}

export const useState = (initialState) => {

    const index = indexState++

    if (!(index in state)) {
        state[index] = initialState
    }

    const getState = () => {
        return state[index]
    }

    const setState = (newState) => {

        // ذخیره موقعیت فعلی صفحه
        const pageXOffset = window.scrollX
        const pageYOffset = window.scrollY

        // ذخیره وضعیت Input فعلی
        const activeElement = document.activeElement

        const eventTargetName = activeElement?.name
        const selectionStart = activeElement?.selectionStart
        const selectionEnd = activeElement?.selectionEnd

        // ذخیره Transition ها
        const previousElements = captureTransitions()

        // بروزرسانی State
        state[index] = newState

        // بازسازی DOM
        rebuildWebPages()

        // بازیابی Transition ها
        restoreTransitions(previousElements)

        // بازیابی Input Focus و Cursor
        if (eventTargetName) {

            const element = document.querySelector(
                `[name="${CSS.escape(eventTargetName)}"]`
            )

            if (element) {

                element.focus({
                    preventScroll: true
                })

                if (
                    typeof selectionStart === "number" &&
                    typeof selectionEnd === "number" &&
                    typeof element.setSelectionRange === "function"
                ) {
                    element.setSelectionRange(
                        selectionStart,
                        selectionEnd
                    )
                }
            }
        }

        // بازیابی موقعیت Scroll صفحه
        requestAnimationFrame(() => {

            window.scrollTo({
                left: pageXOffset,
                top: pageYOffset,
                behavior: "instant"
            })

        })
    }

    return [
        state[index],
        setState,
        getState
    ]
}
