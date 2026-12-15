import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/sectionTitleHeader.css")

export const SectionTitleHeader = ({title,label}) => {

    return`
    
        <div class="section-title">
        
            <div class="section-title-top">
            
                <img class="section-title-icon" src="./src/assets/icons/store.png">
                <span class="section-title-label">${label}</span>
            
            </div>

            <h2 class="section-title-text">${title}</h2>
        
        </div>
    
    `
}