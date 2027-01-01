import { html } from "../../package/events/index.js"
import { useTranslations } from "../../package/i18n/index.js"

export const SearchBox = ({ value , textInput}) => {

    const t = useTranslations("productsPage")

    return html`
        <div class="search-box">

            <input type="text"  name="product-search"  placeholder="${t("search")}"  
            value="${value}" 
            oninput=${(event) => textInput(event.target.value)}>
           
            <img src="./src/assets/icons/search.png" alt="">

        </div>
    `
}