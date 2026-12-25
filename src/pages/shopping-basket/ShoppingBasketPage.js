import { BasketProduct, CustomBtn } from "../../components/index.js";
import { Layout } from "../../components/layout/layout.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";

InjectStyle("./src/pages/shopping-basket/shoppingBasketPage.css");

const ShoppingBasketPage = () => {
  return (
    Layout(`
      <div class="shopping-container container">
        <div class="basket-products">
          ${BasketProduct({
            name: "نام محصول",
            image: "./src/assets/images/cleaner/khoshbokonande.svg",
            feature1: "مشخصه1 : توضیح1",
            feature2: "مشخصه2 : توضیح2",
            price: 137300,
            onDelete: () => {}
          })}
        </div>
        <div class="order-summary">
          <div class="summary-row">
            <span>تعداد محصولات :</span>
            <span>0</span>
          </div>
          <div class="summary-row">
            <span>قیمت همه :</span>
            <span>0 تومان</span>
          </div>
          <div class="summary-row">
            <span>تخفیف :</span>
            <span>0 تومان</span>
          </div>
          <div class="summary-total">
            <span>جمع کل :</span>
            <span>0 تومان</span>
          </div>
          ${CustomBtn({
            text: "همین الان پرداخت کنید",
            type: "button",
            className: "payment-btn",
            background: "#059669",
            color: "#fff",
            leftIcon:"./src/assets/icons/arrow-up-left.svg"
          })}
        </div>
      </div>
    `)
  )
}

export default ShoppingBasketPage;