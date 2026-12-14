import { Layout } from "../../components/layout/layout.js"
import { HeroSlider } from "../../components/heroSlider/heroSlider.js"
import { CategoryList } from "../../components/categoryList/categoryList.js"
import { DiscountSection } from "../../components/discountSection/discountSection.js"
import { snackProducts } from "../../data/snackproducts.js"
import { drinkProducts } from "../../data/drinkProducts.js"

import { DoubleBanner } from "../../components/doubleBanners/doubleBanners.js"
import { BeautySection } from "../../components/beautySection/beautySection.js"
import { BeautyCollection } from "../../components/beautyCollection/beautyCollection.js"

import { cleanerProducts } from "../../data/cleanerProducts.js"
import { cannedProducts } from "../../data/cannedProducts.js"
import { BrandList } from "../../components/sectionBrandList/sectionBrandList.js"

import { ProductSection } from "../../components/productsection/productSection.js"
import { Bigbanner } from "../../components/bigBanners/bigBanners.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"


InjectStyle("src/style/discountSection.css")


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
        ${BeautyCollection()}

        ${ProductSection({
            label: "شوینده",
            title: "انواع محصولات شوینده و بهداشتی",
            sliderName: "cleaners",
            products: cleanerProducts
        })}

         ${ProductSection({
            label: "کنسرو",
            title: "کنسرو و غذای آماده و فوری",
            sliderName: "canned",
            products: cannedProducts
        })}

        ${BrandList()}

        ${Bigbanner({
            image:"./src/assets/images/banners/mahsolatPosti.png",
            alt: "محصولات ساین اسکالپ تا ۴۰ درصد تخفیف"
        })}

        
    `)
}