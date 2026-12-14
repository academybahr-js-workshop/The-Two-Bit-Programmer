import { html } from "../../package/events/index.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { AppSlider } from "../../package/slider/AppSlider.js"

InjectStyle("src/style/baseSlider.css");

export const baseSlider = (
    {sliderName,
    children,
    itemLength,
    moveNumber,
    viewGap = 0,
    posChar}) => {

        const prevClass = `${sliderName}-prev`
        const nextClass = `${sliderName}-next`

        return html`
            <div class="base-slider">

                <button class="slider-btn slider-btn-next ${nextClass}">›</button>
                <button class="slider-btn slider-btn-prev ${prevClass}">‹</button>
             

                ${AppSlider({
                    
                    rightBtnClass: nextClass,
                    leftBtnClass: prevClass,
                    
                    children,
                    moveNumber,
                    viewGap,
                    sliderName,
                    posChar,
                    itemLength

                })}
            
            </div>
        `
    }