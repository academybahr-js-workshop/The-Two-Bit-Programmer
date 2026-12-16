import { html } from "../../package/events/index.js"
import { useNavigation} from "../../package/router/router.js"
import { menuItems } from "../../data/menu.js"
import { Logo } from "../index.js"

import { toggleTheme, getThemeIcon } from "../../package/theme/theme.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/header.css")

export const Header = () => {

    const navigation = useNavigation()

    const currentPath = location.hash.includes("products") ? "/products" : "/"

    const menuListItems = menuItems.map((item) =>
    
        html`

            <li class="menu-item">

                <button class="menu-btn ${currentPath === item.path ? "active" : ""}" onclick=${() => navigation(item.path)}>
                
                    ${item.icon ? `<img src="${item.icon}" alt="">` : ""}
                    ${item.title}
                
                </button>

            </li>

        `
    ) 



    return html`
    
        <header class="header">

            <div class="header-top">

                <div class="container header-top-inner">

                    ${Logo({
                        onClick: () => {navigation("/")},
                        text: "نام برند",
                        textColor: "white",
                        iconColor: "white"
                    })}

                    <div class="search-box">
                        <input type="text" placeholder="جستجوی محصول مورد نظر ...">
                        <img src="./src/assets/icons/search.svg">
                    </div>

                    <div class="header-actions">

                        <button class="icon-btn  theme-btn"  title="دارک مود"  onclick=${() => toggleTheme()}>
                            ${getThemeIcon()}
                        </button>

                         <button class="icon-btn  user-btn"  title="حساب کاربری" onclick=${() => {navigation("/auth/login")}}>
                            <img src="./src/assets/icons/user.svg" alt="">
                        </button>

                         <button class="icon-btn  cart-btn"  title="سبد خرید">
                            <img src="./src/assets/icons/shopping-basket.svg" alt="">
                        </button>
                    
                    </div>

                </div>
            
            </div>

            <nav class="header-bottom">

                <div class="container header-bottom-inner">

                    <button class="hamburger-btn" onclick=${() => {
                        document.querySelector(".header-bottom-inner").classList.toggle("mobile-menu-open")
                    }}>
                        ☰
                    </button>

                    <ul class="menu">${menuListItems}</ul>

                    <button class="location-btn">

                        <img src="./src/assets/icons/location.svg">
                        <span>انتخاب موقعیت مکانی</span>
                    
                    </button>
                
                </div>
            
            </nav>

        </header>
    `
    

}