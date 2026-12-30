import { BasketProduct, CustomBtn } from "../../components/index.js";
import { Layout } from "../../components/layout/layout.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { requestMeddleware } from "../../services/api/requestMeddleware.js";
import { categories } from "../../data/productPageCategories.js";
import { removeFromBasketApiHandler } from "../../services/api/basket.api.js";
import { rebuildWebPages } from "../../package/router/router.js";

InjectStyle("./src/pages/shopping-basket/shoppingBasketPage.css");

const ShoppingBasketPage = () => {

  const savedBasket = JSON.parse(
  localStorage.getItem("twoBitProgrammerShoppingBasket") || "[]"
  );

  let userBasket = [];

  requestMeddleware((user) => {
    userBasket = savedBasket.find(
      (item) => item.userId == user.id
    )?.products || [];
  });

  let totalQuantity = 0;
  let totalPrice = 0;
  let totalDiscount = 0;
  let finalPrice = 0;

  userBasket.forEach((product) => {

    const quantity = product.quantity;

    const oldPrice = product.oldPrice ||
      (product.discount
        ? Math.round(product.price / (1 - product.discount / 100))
        : product.price);

    totalQuantity += quantity;

    totalPrice += oldPrice * quantity;

    totalDiscount += (oldPrice - product.price) * quantity;

    finalPrice += product.price * quantity;

  });

  return (
    Layout(`
      <div class="shopping-container container">
        <div class="basket-products">
          ${userBasket.map((product) => {

            const category = categories.find(
              (item) => item.id == product.categoryId
            );

            return BasketProduct({
              name: product.name,
              image: product.image,
              feature1: `دسته‌بندی : ${category?.name || "نامشخص"}`,
              feature2: `تعداد انتخابی : ${product.quantity} عدد`,
              price: product.price,
              onDelete: () => {
                removeFromBasketApiHandler(product.productId);
                rebuildWebPages();
              }
            });

          }).join("")}
        </div>
        <div class="order-summary">
          <div class="summary-row">
            <span>تعداد محصولات :</span>
            <span>${totalQuantity.toLocaleString("fa-IR")}</span>
          </div>
          <div class="summary-row">
            <span>قیمت همه :</span>
            <span>${totalPrice.toLocaleString("fa-IR")} تومان</span>
          </div>
          <div class="summary-row">
            <span>تخفیف :</span>
            <span>${totalDiscount.toLocaleString("fa-IR")} تومان</span>
          </div>
          <div class="summary-total">
            <span>جمع کل :</span>
            <span>${finalPrice.toLocaleString("fa-IR")} تومان</span>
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