import { toast } from "../../package/toast/toast.js";
import { requestMeddleware } from "./requestMeddleware.js";

const { success } = toast();

export const addToBasketApiHandler = (product) => {
  requestMeddleware((user) => {

    const savedBasket = localStorage.getItem("twoBitProgrammerShoppingBasket");

    const basket = savedBasket ? JSON.parse(savedBasket) : [];

    let userBasket = basket.find((item) => item.userId == user.id);

    if (!userBasket) {
      userBasket = {
        userId: user.id,
        products: [],
      };

      basket.push(userBasket);
    }

    const findProduct = userBasket.products.find(
      (item) => item.productId == product.id,
    );

    if (findProduct) {
      findProduct.quantity += product.quantity || 1;
    } else {
      userBasket.products.push({
        productId: product.id,
        name: product.name,
        image: product.image,
        description: product.description,
        price: product.price,
        oldPrice: product.oldPrice,
        discount: product.discount,
        categoryId: product.categoryId,
        brandId: product.brandId,
        stock: product.stock,
        quantity: product.quantity || 1
      });
    }

    localStorage.setItem("twoBitProgrammerShoppingBasket", JSON.stringify(basket));

    success("محصول به سبد خرید اضافه شد 🛒");
  });
};

export const removeFromBasketApiHandler = (productId) => {
  requestMeddleware((user) => {
    const basket = JSON.parse(localStorage.getItem("twoBitProgrammerShoppingBasket") || "[]");

    const userBasket = basket.find((item) => item.userId == user.id);

    if (!userBasket) return;

    userBasket.products = userBasket.products.filter(
      (item) => item.productId != productId,
    );

    localStorage.setItem("twoBitProgrammerShoppingBasket", JSON.stringify(basket));
  });
};