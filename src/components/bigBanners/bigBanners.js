import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/bigBanner.css");

export const Bigbanner = ({image , alt}) => {
    return`
    
        <section class="bigBanner container">
            <div class=""bigBanner-box>
                <img class="bigBanner-img" src="${image}" alt="${alt}">
            </div>
        </section>

    `
}