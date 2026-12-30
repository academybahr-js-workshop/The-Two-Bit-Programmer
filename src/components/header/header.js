import { html } from "../../package/events/index.js"
import { rebuildWebPages, useNavigation} from "../../package/router/router.js"
import { menuItems } from "../../data/menu.js"
import { Logo } from "../index.js"

import { toggleTheme, getThemeIcon } from "../../package/theme/theme.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { requestMeddleware } from "../../services/api/requestMeddleware.js"
import { toast } from "../../package/toast/toast.js"

InjectStyle("src/style/header.css")

export const Header = () => {

    const navigation = useNavigation();
    const {success} = toast();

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

    const token = JSON.parse(localStorage.getItem("twoBitProgrammerAccessToken"));
    const dataBase = JSON.parse(localStorage.getItem("hyperMarketInitialdataBase"));
    const user = dataBase?.users.find((item) => item.id == token?.userId);

    const profileClick = () => {
        if (!user) {
            navigation("/auth/login");
            return;
        } else {
            document.querySelector(".user-dropdown").classList.toggle("open");
        }
    }
    const basketClick = () => {
        requestMeddleware(() => {
            navigation("/shopping-basket");
        });
    };
    const logout = () => {
        localStorage.removeItem("twoBitProgrammerAccessToken");
        success("با موفقیت از حساب کاربری خود خارج شدید 👋")
        navigation("/");
        rebuildWebPages();
    }

    return html`
    
        <header class="header">

            <div class="header-top">

                <div class="container header-top-inner">

                    ${Logo({
                        onClick: () => {navigation("/")},
                        text: "TwoBitProgrammer",
                        textColor: "white",
                        iconColor: "white"
                    })}


                    <div class="header-actions">

                        <button class="icon-btn  theme-btn"  title="دارک مود"  onclick=${() => toggleTheme()}>
                            ${getThemeIcon()}
                        </button>

                         <button class="icon-btn  user-btn"  title="حساب کاربری" onclick=${() => profileClick()}>
                            <img src="./src/assets/icons/user.svg" alt="">
                        </button>

                        ${user ? html`
                            <div class="user-dropdown">
                                <div class="user-avatar">
                                    <img src="./src/assets/icons/user.svg" alt="">
                                </div>
                                <p class="user-email">${user.emailOrNumber}</p>
                                <button 
                                    type="button" class="logout-btn"
                                    onclick=${logout}
                                >
                                    خروج از حساب کاربری</button>
                            </div>
                        ` : ""}

                         <button class="icon-btn  cart-btn"  title="سبد خرید" onclick=${() => {basketClick()}}>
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

                   <select id="selectLang"> 
                    <option class="optionLang" value="en">English</option>
                    <option class="optionLang" value="fa">Persian</option>
                   </select>
                
                </div>
            
            </nav>

        </header>
    `
    

}