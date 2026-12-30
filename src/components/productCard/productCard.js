import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { html } from "../../package/events/index.js"
import { useNavigation } from "../../package/router/router.js"
import { scrollToTop } from "../../package/scrollTop.js"
import { DetailPage } from "../../pages/index.js"
import { addToBasketApiHandler } from "../../services/api/basket.api.js"

InjectStyle("src/style/productCard.css")

export const ProductCard = ({name,image,weight, unit="گرم" , oldPrice, price , color , description , detailCategory, id, product}) => {


    const discountRate = oldPrice ? Math.round((1 -price / oldPrice) * 100) : 0


    const openDetailPage = () => {

        if(!detailCategory) return

        const params = new URLSearchParams({name})
        
        const navigation = useNavigation()
        navigation(`/product/${detailCategory}/detail?${params.toString()}`)
        scrollToTop()
    }

    return html`
    
        <div class="product-card" onclick=${openDetailPage}>
        
            ${oldPrice ? `<span class="product-card-badge"> ${discountRate.toLocaleString("fa-IR")} ٪ </span>` : ""}

            <img class="product-card-img" src="${image}" alt="${name}">

            ${color ? `<span class="product-card-color" style="background: ${color};"></span>` : ""}

            <span class="product-card-name">${name}</span>

            ${weight ? `<span class="product-card-weight"> ${weight.toLocaleString("fa-IR")} ${unit} </span>` : ""}

            ${description ? `<span class="product-card-description">${description}</span>` : ""}


            <div class="product-card-bottom">
            
                <button
                    class="product-card-add-btn"
                    onclick=${(event) => {
                        event.stopPropagation();

                        addToBasketApiHandler({
                            ...product,
                            oldPrice: oldPrice
                        });
                    }}
                >
                    <img src="./src/assets/icons/shoppingBasketGreen.svg">
                    <span>افزودنی</span>
                </button>

                <div class="product-card-prices">

                    ${oldPrice ? `<span class="product-card-old-price"> ${oldPrice.toLocaleString("fa-IR")} تومان</span>` : ""} 

                    <span class="product-card-price">${price.toLocaleString("fa-IR")} تومان </span>
                
                </div>

            </div> 

        </div>
    
    `
}