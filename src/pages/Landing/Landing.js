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
import { useTranslations } from "../../package/i18n/index.js"


InjectStyle("src/style/discountSection.css")


export const LandingPage = () => {

    const t = useTranslations("landing")


    return Layout(`
        ${HeroSlider()}
        ${CategoryList()}
        ${DiscountSection()}

        ${ProductSection({
            label: t("snacks.label"),
            title: t("snacks.title"),
            sliderName: "snacks",
            products : snackProducts,
            translationKey : "snacksProducts"

        })}

        ${ProductSection({
            label: t("drinks.label"),
            title: t("drinks.title"),
            sliderName : "drink",
            products : drinkProducts,
            translationKey : "drinkProducts"
        })}

        ${DoubleBanner()}
        ${BeautySection()}
        ${BeautyCollection()}

        ${ProductSection({
            label: t("cleaners.label"),
            title: t("cleaners.title"),
            sliderName: "cleaners",
            products: cleanerProducts,
            translationKey : "cleanerProducts"
        })}

         ${ProductSection({
            label: t("canned.label"),
            title: t("canned.title"),
            sliderName: "canned",
            products: cannedProducts,
            translationKey : "cannedProducts"
        })}

        ${BrandList()}

        ${Bigbanner({
            image:"./src/assets/images/banners/mahsolatPosti.png",
            alt: t("bannerAlt")
        })}

        
    `)
}