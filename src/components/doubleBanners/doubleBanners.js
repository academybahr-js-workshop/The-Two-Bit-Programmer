import { html } from "../../package/events/index.js"
import { useNavigation } from "../../package/router/router.js"
import { doubleBanners } from "../../data/doubleBanners.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/doubleBanners.css")

export const DoubleBanner = () => {

    const navigation = useNavigation()

    const banners = doubleBanners.map((banner) => 
        html`
            <button class="double-banner-item" onclick=${() => navigation(banner.path)}>
            <img class="double-banner-img" src="${banner.image}" alt="${banner.alt}">
            </button>
        `
    )

    return html`

        <section class="double-banner container">

            <div class="double-banner-list">
                 ${banners}
            </div>
           
        </section>
    `
}