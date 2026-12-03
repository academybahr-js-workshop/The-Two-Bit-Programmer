import { ProductCardSlider } from "../productCardSlider/productCardSlider.js";
import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";

export const ProductSection = ({

    label,
    title,
    sliderName,
    products,
    visibleCount = 5,
    cardWidth = 200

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
                cardWidth
            })}
        
        </section>
    
    `
}