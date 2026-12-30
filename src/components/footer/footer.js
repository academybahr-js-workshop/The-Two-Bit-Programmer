import { Logo } from "../logo/Logo.js"

import { footerAccessLinks, footerContacts, footerBadges, footerSocials } from "../../data/footer.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { useTranslations } from "../../package/i18n/index.js"

InjectStyle("src/style/footer.css")

export const Footer = () => {

    const t = useTranslations("footer")

    const accessLinks = footerAccessLinks.map((link) =>`
        <li class="footer-link"> ${t(`accessLinks.${link.id}`)}</li>
    `).join("")

    const contacts = footerContacts.map((contact) => `
        <li class="footer-contact">${t(`contacts.${contact.id}`)}</li>
    `).join("")

    const badges = footerBadges.map((badge) => `
        <div class="footer-badge">

            <img class="footer-badge-img" src="${badge.image}" alt="${t(`badges.${badge.id}`)}">
        </div>
    `).join("")

    const socials = footerSocials.map((social) => `
         <button class="footer-social-btn">
            <img src="${social.icon}" alt="${t(`spcials.${social.id}`)}">
        </button>
    `).join("")


    return`

         <footer class="footer">

            <div class="footer-top">

                <div class="footer-content">

                    <div class="footer-brand">

                        ${Logo({

                            onClick: () => {},
                            text: t("brandName"),
                            textColor: "#059669",

                            iconColor: "green"

                        })}

                        <p class="footer-text">
                           ${t("description")}
                        </p>

                    </div>

                    <div class="footer-column">

                        <h3 class="footer-title"> ${t("accessTitle")}</h3>
                        <ul class="footer-list"> ${accessLinks} </ul>
                    </div>

                    <div class="footer-column">
                        <h3 class="footer-title"> ${t("contactTitle")}</h3>
                        <ul class="footer-list"> ${contacts} </ul>
                    </div>

                    <div class="footer-badges"> ${badges} </div>

                </div>

            </div>

            <div class="footer-bottom">

                <div class="footer-bottom-inner">

                    <p class="footer-copyright">
                        ${t("copyright")}
                    </p>

                    <div class="footer-socials"> ${socials} </div>

                </div>

            </div>

        </footer>

    
    
    `
}