import { SectionTitleHeader } from "../sectionTitleHeader/sectionTitleHeader.js";
import { brands } from "../../data/sectionBrandList.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("src/style/sectionBrandList.css")

export const BrandList = () => {

    const brandCards = brands.map((brand) => `
        <div class="brand-item">
            <img class="brand-img" src="${brand.image}" alt="${brand.name}">
        </div>

    `).join("")

    return `

        <section class="brand container">

            ${SectionTitleHeader({
                label: "برند ها",
                title: "برند های معتبر و مختلف"
            })}

             <div class="brand-list">${brandCards}</div>
        
        </section>
    
    `

}