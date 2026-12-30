import { html } from "../../package/events/index.js";
import { useState } from "../../package/state/index.js";
import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";
import { baseSlider } from "../baseSlider/baseSlider.js"
import { AppSliderItem } from "../../package/slider/AppSlider.js"
import { ProductCard } from "../productCard/productCard.js";
import { beautyProducts } from "../../data/beautyProducts.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

import { useTranslations } from "../../package/i18n/index.js";
import { useGetLocale } from "../../package/router/router.js";

InjectStyle("src/style/beautySection.css")

export const BeautySection = () => {

    const t = useTranslations("landing.beauty");

    const tabKeys =["all", "makeup", "skin", "hair", "body", "perfume"];

    const [activeTab, setActiveTab] = useState("all");

    const tabs = tabKeys.map((key) => t(`tabs.${key}`));
     

    const tabButtons = tabKeys.map((key , index) => html`

            <button 
            
            type="button" 
            
            class="beauty-tab ${key === activeTab ? "beauty-tab-active" : ""}"

            onclick=${() => setActiveTab(key)}

            > 
            
            ${tabs[index]} 
            
            </button>

    `).join("")


    const filteredProducts = activeTab === "all"
        ? beautyProducts
        : beautyProducts.filter((product) => product.category === activeTab)



    const pages = []
    for (let i = 0; i < filteredProducts.length; i += 8) {

        pages.push(filteredProducts.slice(i, i + 8))
    }

    const slides = filteredProducts.length > 0

        ? pages.map((page) => AppSliderItem({

            cardWidth: "100%",

            children: `<div class="beauty-page">
            ${page.map((product) => ProductCard({
                
                ...product , translationKey:"beautyProducts"

            })).join("")} 
            
            </div>`

        })).join("")
        : AppSliderItem({

            cardWidth: "100%",
            children: `<p class="beauty-empty">${t("empty")}</p>`

        })


    return `
    
        <section class="beauty container">

            ${SectionTitleHeader({

                label: t("label"),
                title: t("title")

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


