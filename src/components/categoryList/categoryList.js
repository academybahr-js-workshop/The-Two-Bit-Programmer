import { categoryItems } from "../../data/categories.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";

InjectStyle("src/style/categoryList.css")

export const CategoryList = () => {
    const categoryCards = categoryItems.map((categoryItem) => `
        
        <div class="category-item">
        
            <div class="category-circle">

                <img class="category-img" src="${categoryItem.image}" alt="${categoryItem.name}">
            
            </div>

            <span class="category-name">${categoryItem.name}</span>
            <span class="category-count"> (${categoryItem.productCount} محصول) </span>
        
        </div>

    `).join("")


    return`

        <section class="category container">
        
            ${SectionTitleHeader({
                label:"دسته بندی",
                title:"دسته بندی محصولات موجود"
            })}

            <div class="category-list">
            
                ${categoryCards}
                
            </div>
        
        </section>
    
    `
}