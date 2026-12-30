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


import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
InjectStyle("src/pages/Detail/detailPage.css")
InjectStyle("src/style/productSection.css")

export const DetailPage = ({category,id}) => {

    const searchParams = useSearchParams()
    const name = searchParams.get("name")

    const product = products.find((item) => item.name === name)


    if(!product){
        return Layout(`<p>محصولی یافت</p>`)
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


    const sections ={
        1 : {label: "آرایشی", title: "محصولات آرایشی و بهداشتی", sliderName: "beauty", products: beautyProducts},
        2 : {label: "تنقلات", title: "تنقلات و خوراکی های خوشمزه", sliderName: "snacks", products: snackProducts },
        3 : { label: "نوشیدنی", title: "انواع نوشیدنی های مختلف", sliderName: "drink", products: drinkProducts},
        4 : {label: "شوینده", title: "انواع محصولات شوینده و بهداشتی", sliderName: "cleaners", products: cleanerProducts},
        5 : {label: "شوینده", title: "انواع محصولات شوینده و بهداشتی", sliderName: "cleaners", products: cleanerProducts},
    }

    const section = sections[ product.categoryId]

    return Layout(html`

            <div class="detail-page container">
                <div class="detail-card">

                    <div class="detail-img">
                        <img src="${product.image}" alt="${product.name}">
                    </div>

                    <div class="detail-information">
                        <h1 class="detail-name">${product.name}</h1>
                        <span class="detail-price">
                        <strong>${product.price.toLocaleString("fa-IR")}</strong> 
                        <p>تومان</p> 
                        </span>
                        <p class="detail-description">${product.description}</p>

                        <div class="add-count">
                            <button onclick=${increaseCount}>+</button>
                            <div>${count.toLocaleString("fa-IR")}</div>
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
                                افزودن به سبد خرید
                            </button>
                            <button class="alanbekharid btn">همین الان بخرید</button>
                        </div>
                    </div>

                </div>
                
            </div>

            <section class="product-section container">

                ${SectionTitleHeader({
                    label: section.label,
                    title: section.title
                })}

                ${ProductCardSlider({
                    products: section.products,
                    sliderName: section.sliderName,
                    visibleCount: 5,
                })}
            </section>
        
        `)
}