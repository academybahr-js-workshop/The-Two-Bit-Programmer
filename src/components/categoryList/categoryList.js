import { categoryItems } from "../../data/categories.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";
import { useTranslations } from "../../package/i18n/index.js";

InjectStyle("src/style/categoryList.css")

export const CategoryList = () => {

    const t = useTranslations("landing.categories")


    const categoryCards = categoryItems.map((categoryItem) => `
        
        <div class="category-item">
        
            <div class="category-circle">

                <img class="category-img" src="${categoryItem.image}" alt="${categoryItem.name}">
            
            </div>

            <span class="category-name">${t(`items.${categoryItem.id}`)}</span>
            <span class="category-count"> (${categoryItem.productCount} ${t("product")}) </span>
        
        </div>

    `).join("")


    return`

        <section class="category container">
        
            ${SectionTitleHeader({
                label: t("label"),
                title: t("title")
            })}

            <div class="category-list">
            
                ${categoryCards}
                
            </div>
        
        </section>
    
    `
}