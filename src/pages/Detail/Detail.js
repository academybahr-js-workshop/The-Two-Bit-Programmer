import { Layout } from "../../components/layout/layout.js";
import { products } from "../../data/product.js";
import { html } from "../../package/events/index.js";
import { useState } from "../../package/state/index.js";
import { SectionTitleHeader } from "../../components/sectionTitleHeader/sectionTitleHeader.js";
import { ProductCardSlider } from "../../components/productCardSlider/productCardSlider.js";
import { snackProducts } from "../../data/snackproducts.js";
import { drinkProducts } from "../../data/drinkProducts.js";
import { cleanerProducts } from "../../data/cleanerProducts.js";
import { cannedProducts } from "../../data/cannedProducts.js";
import { beautyProducts } from "../../data/beautyProducts.js";
import { useSearchParams } from "../../package/router/router.js";
import { addToBasketApiHandler } from "../../services/api/basket.api.js";

import { useTranslations , useGetLocale } from "../../package/i18n/index.js";

import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
InjectStyle("src/pages/Detail/detailPage.css")
InjectStyle("src/style/productSection.css")

export const DetailPage = ({category,id}) => {

    const t = useTranslations("product")
    const tPage = useTranslations("productsPage")
    const tDetail = useTranslations("detail")
    const tLanding = useTranslations("landing")
    const numberLocale = useGetLocale() === "fa" ? "fa-IR" : "en-US"

    const searchParams = useSearchParams()
    const name = searchParams.get("name")

    const product = products.find((item) => item.name === name)


    if(!product){
        return Layout(`<p>${tDetail("not Found")}</p>`)
    }

    const [count , setCount] = useState(0)

    const decreaseCount = () => {
        if(count <= 0) return

        setCount(count -1)
    }

    const increaseCount = () => {
        if(count >= product.stock) return

        setCount(count + 1)
    }


    const keys ={
        1 : {name: "beauty" , products: beautyProducts , translationKey: "beautyProducts"},
        2 : {name: "snacks" , products: snackProducts , translationKey: "snacksProducts"},
        3 : {name: "drinks" , products: drinkProducts , translationKey: "drinkProducts"},
        4 : {name: "cleaners" , products: cleanerProducts , translationKey: "cleanerProducts"},
        5 : {name: "canned" , products: cannedProducts , translationKey: "cannedProducts"},
    }

    const section = keys[product.categoryId]

    return Layout(html`

            <div class="detail-page container">
                <div class="detail-card">

                    <div class="detail-img">
                        <img src="${product.image}" alt="${tPage(`productNames.${product.id}`)}">
                    </div>

                    <div class="detail-information">
                        <h1 class="detail-name">${tPage(`productNames.${product.id}`)}</h1>
                        <span class="detail-price">
                        <strong>${product.price.toLocaleString(numberLocale)}</strong> 
                        <p> ${t("currency")} </p> 
                        </span>
                        <p class="detail-description">${tPage("description")}</p>

                        <div class="add-count">
                            <button onclick=${increaseCount}>+</button>
                            <div>${count.toLocaleString(numberLocale)}</div>
                            <button onclick=${decreaseCount}>-</button>
                        </div>

                        <div class="add-buttons"> 
                            <button
                                class="sabadKharid btn"
                                onclick=${() => {
                                    if (count === 0) return;

                                    addToBasketApiHandler({
                                        ...product,
                                        quantity: count
                                    });
                                }}
                            >
                              ${t("addToCart")}
                            </button>
                            <button class="alanbekharid btn">${t("buyNow")}</button>
                        </div>
                    </div>

                </div>
                
            </div>

            <section class="product-section container">

                ${SectionTitleHeader({
                    label: tLanding(`${section.name}.label`),
                    title: tLanding(`${section.name}.title`)
                })}

                ${ProductCardSlider({
                    products: section.products,
                    sliderName: section.name,
                    visibleCount: 5,
                    translationKey: section.translationKey
                })}
            </section>
        
        `)
}