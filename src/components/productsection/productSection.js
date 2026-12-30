import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { ProductCardSlider } from "../productCardSlider/productCardSlider.js";
import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";

InjectStyle("src/style/productSection.css")

export const ProductSection = ({

    label,
    title,
    sliderName,
    products,
    visibleCount = 5,
    cardWidth = 200,
    translationKey

}) => {

    return `

        <section class="product-section container">

            ${SectionTitleHeader({
                label,
                title
            })}

            ${ProductCardSlider({
                products,
                sliderName,
                visibleCount,
                cardWidth,
                translationKey
            })}
        
        </section>
    
    `
}