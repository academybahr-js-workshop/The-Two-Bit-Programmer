import { Layout } from "../../components/layout/layout.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("./src/pages/shopping-basket/shoppingBasketPage.css");

const ShoppingBasketPage = () => {
  return (`
    ${Layout(`
      
    `)}  
  `)
}

export default ShoppingBasketPage;