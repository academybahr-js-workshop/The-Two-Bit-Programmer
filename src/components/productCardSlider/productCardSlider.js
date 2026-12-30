import { baseSlider } from "../baseSlider/baseSlider.js";
import { AppSliderItem } from "../../package/slider/AppSlider.js";
import { ProductCard } from "../productCard/productCard.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("src/style/productCardSlider.css")

export const ProductCardSlider = ({
    products,
    sliderName,
    visibleCount,
    cardWidth = 200,
    viewGap = 18,
    translationKey
}) => {

    const slides = products.map((product) => AppSliderItem({
        cardWidth: `${cardWidth}px`,
        children: ProductCard({
            ...product,
            translationKey
        })
    }))

    const itemLength = ((products.length - visibleCount) * (cardWidth + viewGap)) / 100 + 1


    return `
        <div class="product-slider">
        
            ${baseSlider({

                sliderName ,
                children:slides.join("") ,
                itemLength ,
                moveNumber: cardWidth ,
                viewGap ,
                posChar:"px" 

            })}


        </div>
    `

}