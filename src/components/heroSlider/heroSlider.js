import { html } from "../../package/events/index.js";
import {AppSliderItem } from "../../package/slider/AppSlider.js";
import { baseSlider } from "../baseSlider/baseSlider.js";
import { banners } from "../../data/banners.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("src/style/heroSlider.css");

export const HeroSlider = () => {
    const slides = banners.map((banner) => AppSliderItem({
        cardWidth : "100%",
        children : `<img class="hero-img" src="${banner.images}" alt="${banner.alt}" >`
    }))

    return html`
        <section class="hero container">

            ${baseSlider({
                sliderName:"hero",
                children:slides.join(""),
                itemLength:banners.length,
                moveNumber:100,
                posChar:"%"
            })}
        
        </section>
    `
}