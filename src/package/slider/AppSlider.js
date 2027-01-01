import { InjectStyle } from "../inject-Style/injectStyle.js"
import { useState } from "../state/index.js"

InjectStyle("src/package/slider/appSlider.css")

export const AppSliderItem = ({children, cardWidth}) => {
    return (`
        <div class="app-slider-item" style="width: ${cardWidth};">${children}</div>
    `)
}

export const AppSlider = ({
    leftBtnClass,
    rightBtnClass,
    children,
    moveNumber,
    viewGap,
    sliderName,
    posChar,
    itemLength
}) => {
    const [position, setPosition] = useState(0)

    setTimeout(() => {
        const leftBtnElem = document.querySelector(`.${leftBtnClass}`)
        const rightBtnElem = document.querySelector(`.${rightBtnClass}`)
        
        const gallery = document.querySelector(`[data-transition="${sliderName}"]`);
        const container = gallery.parentElement;

        const step = moveNumber + viewGap;

        let maxPosition;

        if (posChar == "%") {
            maxPosition = 100 * (itemLength - 1)
        } else {
        const totalWidth = gallery.children.length * step - viewGap
        maxPosition = totalWidth - container.clientWidth
        }

        

        rightBtnElem.addEventListener("click", () => {
            if (position < maxPosition) {
                let newPosition = position + step;
                if (newPosition > maxPosition) {
                    newPosition = maxPosition
                }
                setPosition(newPosition)
            }
        })
    
        leftBtnElem.addEventListener("click", () => {
            if (position > 0) {
                let newPosition = position - step;
                if (newPosition < 0) {
                    newPosition = 0;
                }
                setPosition(newPosition)
            }
        })
    }, 100)

    return (`
        <div class="app-slider-container">
            <div
                class="app-slider-gallery"
                data-transition="${sliderName}"
                style="transform: translateX(${position}${posChar}); gap: ${viewGap}px;"
            >
                ${children}
            </div>
        </div>
    `)
}