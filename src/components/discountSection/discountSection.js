import { ProductCardSlider } from "../productCardSlider/productCardSlider.js";
import { ProductCard } from "../productCard/productCard.js";
import { discountProducts } from "../../data/discountProducts.js";
import { useTranslations } from "../../package/i18n/index.js";

export const DiscountSection = () => {

    const t = useTranslations("discount")

    return`
    
        <section class="discount container">
        
            <div class="discount-box">

                <div class="discount-header">
                    <span class="discount-title"> ${t("title")} </span>
                </div>

                ${ProductCardSlider({
                    products: discountProducts,
                    sliderName: "discount",
                    visibleCount: 4 ,
                    translationKey : "discountProducts"
                })}
            </div>
        
        
        
        </section>
    
    `
}