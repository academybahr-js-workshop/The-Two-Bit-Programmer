import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { html } from "../../package/events/index.js"
import { useNavigation } from "../../package/router/router.js"
import { scrollToTop } from "../../package/scrollTop.js"
import { DetailPage } from "../../pages/index.js"
import { addToBasketApiHandler } from "../../services/api/basket.api.js"
import { useGetLocale , useTranslations } from "../../package/i18n/index.js"
import { products } from "../../data/product.js"

InjectStyle("src/style/productCard.css")

export const ProductCard = ({name,image,weight, unit="گرم" , oldPrice, price , color , description , detailCategory, id, product, translationKey , title}) => {

    const t = useTranslations("product")
    const currentLocale = useGetLocale()

    const translatedName = title || (translationKey
    ? useTranslations(`landing.${translationKey}`)(String(id)) || name
    : name);

    const numberLocale = currentLocale === "fa" ? "fa-IR" : "en-US"

    const discountRate = oldPrice ? Math.round((1 -price / oldPrice) * 100) : 0


    const openDetailPage = () => {

        const params = new URLSearchParams({name})
        
        const navigation = useNavigation()
        navigation(`/product/${detailCategory}/detail?${params.toString()}`)
        scrollToTop()
    }

    return html`
    
        <div class="product-card" onclick=${openDetailPage}>
        
            ${oldPrice ? `<span class="product-card-badge"> ${discountRate.toLocaleString(numberLocale)} ٪ </span>` : ""}

            <img class="product-card-img" src="${image}" alt="${translatedName}">

            ${color ? `<span class="product-card-color" style="background: ${color};"></span>` : ""}

            <span class="product-card-name">${translatedName}</span>

            ${weight ? `<span class="product-card-weight"> ${weight.toLocaleString(numberLocale)} ${currentLocale === "fa" ? "گرم" : "g"} </span>` : ""}

            ${description ? `<span class="product-card-description">${description}</span>` : ""}


            <div class="product-card-bottom">
            
                <button
                    class="product-card-add-btn"
                    onclick=${(event) => {
                        event.stopPropagation();

                        const fullProduct = product || products.find((item) => item.name == name);
                        if (!fullProduct) return;

                        addToBasketApiHandler({
                            ...fullProduct,
                            oldPrice
                        });
                    }}
                >
                    <img src="./src/assets/icons/shoppingBasketGreen.svg">
                    <span>${t("addToCart")}</span>
                </button>

                <div class="product-card-prices">

                    ${oldPrice ? `<span class="product-card-old-price"> ${oldPrice.toLocaleString(numberLocale)} ${t("currency")}</span>` : ""} 

                    <span class="product-card-price">${price.toLocaleString(numberLocale)} ${t("currency")} </span>
                
                </div>

            </div> 

        </div>
    
    `
}