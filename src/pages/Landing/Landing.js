import { Layout } from "../../components/layout/layout.js"
import { HeroSlider } from "../../components/heroSlider/heroSlider.js"
import { CategoryList } from "../../components/categoryList/categoryList.js"
import { DiscountSection } from "../../component/discountSection/discountSection.js"
import { snackProducts } from "../../data/snackproducts.js"
import { drinkProducts } from "../../data/drinkProducts.js"

import { DoubleBanner } from "../../components/doubleBanners/doubleBanners.js"
import { BeautySection } from "../../components/beautySection/beautySection.js"

import { ProductSection } from "../../components/productsection/productSection.js"





export const LandingPage = () => {
    return Layout(`
        ${HeroSlider()}
        ${CategoryList()}
        ${DiscountSection()}

        ${ProductSection({
            label:"تنقلات",
            title:"تنقلات و خوراکی های خوشمزه",
            sliderName: "snacks",
            products : snackProducts

        })}

        ${ProductSection({
            label:"نوشیدنی",
            title:"انواع نوشیدنی های مختلف",
            sliderName : "drink",
            products : drinkProducts
        })}

        ${DoubleBanner()}
        ${BeautySection()}
        
    `)
}