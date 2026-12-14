import { ProductCardSlider } from "../../components/productCardSlider/productCardSlider.js";
import { ProductCard } from "../../components/productCard/productCard.js";
import { discountProducts } from "../../data/discountProducts.js";

export const DiscountSection = () => {

    return`
    
        <section class="discount container">
        
            <div class=discount-box>

                <div class="discount-header">
                    <span class="discount-title">تخفیف های شگفت انگیز<span>
                </div>

                ${ProductCardSlider({
                    products: discountProducts,
                    sliderName: "discount",
                    visibleCount: 4
                })}
            </div>
        
        
        
        </section>
    
    
    
    
    `
}