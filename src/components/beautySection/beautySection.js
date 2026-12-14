import { html } from "../../package/events/index.js";
import { useState } from "../../package/state/index.js";
import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";
import { baseSlider } from "../baseSlider/baseSlider.js"
import { AppSliderItem } from "../../package/slider/AppSlider.js"
import { ProductCard } from "../productCard/productCard.js";
import { beautyProducts } from "../../data/beautyProducts.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("src/style/beautySection.css")

export const BeautySection = () => {

    const [activeTab, setActiveTab] = useState("همه")

    const tabs = ["همه", "آرایشی", "مراقبت پوست", "مراقبت مو", "بهداشت بدن", "عطر و ادکلن"]

    const tabButtons = tabs.map((tab) => html`

            <button 
            
            type="button" 
            
            class="beauty-tab ${tab === activeTab ? "beauty-tab-active" : ""}"

            onclick=${() => setActiveTab(tab)}

            > ${tab} </button>

    `).join("")


    const filteredProducts = activeTab === "همه"
        ? beautyProducts
        : beautyProducts.filter((product) => product.category === activeTab)



    const pages = []
    for (let i = 0; i < filteredProducts.length; i += 8) {

        pages.push(filteredProducts.slice(i, i + 8))
    }

    const slides = filteredProducts.length > 0

        ? pages.map((page) => AppSliderItem({

            cardWidth: "100%",
            children: `<div class="beauty-page">${page.map((product) => ProductCard(product)).join("")} </div>`

        })).join("")
        : AppSliderItem({

            cardWidth: "100%",
            children: `<p class="beauty-empty">محصولی در این دسته وجود ندارد</p>`

        })


    return `
    
        <section class="beauty container">

            ${SectionTitleHeader({

                label: "آرایشی و بهداشتی",
                title: "انواع محصولات آرایشی و بهداشتی و مراقبت بدن"

            })}

            <div class="beauty-tabs"> ${tabButtons} </div>

            ${baseSlider({

            sliderName: "beauty",
            children: slides,
            itemLength:  Math.max(pages.length, 1),
            moveNumber: 100,
            posChar: "%"
            
            })}

        </section>
    `
}


