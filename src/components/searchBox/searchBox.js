import { html } from "../../package/events/index.js"

export const SearchBox = ({ value , textInput}) => {
    return html`
        <div class="search-box">

            <input type="text"  name="product-search"  placeholder="جستجو محصول مورد نظر ..."  value="${value}" 
            oninput=${(event) => textInput(event.target.value)}>
           
            <img src="./src/assets/icons/search.png" alt="">

        </div>
    `
}