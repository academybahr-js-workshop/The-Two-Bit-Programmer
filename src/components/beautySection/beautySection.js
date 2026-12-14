import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";
import { baseSlider } from "../baseSlider/baseSlider.js"
import { AppSliderItem } from "../../package/slider/AppSlider.js"
import { ProductCard } from "../productCard/productCard.js";
import { beautyProducts } from "../../data/beautyProducts.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("src/style/beautySection.css");

export const BeautySection = () => {

    const tabs = ["همه", "آرایشی", "مراقبت پوست", "مراقبت مو", "بهداشت بدن", "عطر و ادکلن"]

    const tabButtons = tabs.map((tab, index) => `

        <button class="beauty-tab ${index === 0 ? "beauty-tab-active" : ""}">${tab}</button>

    `).join("")



    const pages = []
    for (let i = 0; i < beautyProducts.length; i += 8) {

        pages.push(beautyProducts.slice(i, i + 8))
    }

     const slides = pages.map((page) => AppSliderItem({

        cardWidth: "100%",
        children: `<div class="beauty-page">${page.map((product) => ProductCard(product)).join("")} </div>`

    })).join("")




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
            itemLength: pages.length,
            moveNumber: 100,
            posChar: "%"
            
            })}

        </section>
    `
}


