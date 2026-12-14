import { Logo } from "../logo/Logo.js"

import { footerAccessLinks, footerContacts, footerBadges, footerSocials } from "../../data/footer.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/footer.css");

export const Footer = () => {

    const accessLinks = footerAccessLinks.map((link) =>`
        <li class="footer-link">${link.title}</li>
    `).join("")

    const contacts = footerContacts.map((contact) => `
        <li class="footer-contact">${contact.text}</li>
    `).join("")

    const badges = footerBadges.map((badge) => `
        <div class="footer-badge">
            <img class="footer-badge-img" src="${badge.image}" alt="${badge.name}">
        </div>
    `).join("")

    const socials = footerSocials.map((social) => `
         <button class="footer-social-btn">
            <img src="${social.icon}" alt="${social.name}">
        </button>
    `).join("")


    return`

         <footer class="footer">

            <div class="footer-top">

                <div class="footer-content">

                    <div class="footer-brand">

                        ${Logo({

                            onClick: () => {},
                            text: "نام برند",
                            textColor: "#059669",

                            iconColor: "green"

                        })}

                        <p class="footer-text">
                            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز.
                        </p>

                    </div>

                    <div class="footer-column">

                        <h3 class="footer-title"> دسترسی ها</h3>
                        <ul class="footer-list"> ${accessLinks} </ul>
                    </div>

                    <div class="footer-column">
                        <h3 class="footer-title">تماس با ما</h3>
                        <ul class="footer-list"> ${contacts} </ul>
                    </div>

                    <div class="footer-badges"> ${badges} </div>

                </div>

            </div>

            <div class="footer-bottom">

                <div class="footer-bottom-inner">

                    <p class="footer-copyright">
                    
                    تمامی حقوق متعلق به هایپر مارکت می باشد محفوظ است.
                    
                    </p>

                    <div class="footer-socials"> ${socials} </div>

                </div>

            </div>

        </footer>

    
    
    `
}