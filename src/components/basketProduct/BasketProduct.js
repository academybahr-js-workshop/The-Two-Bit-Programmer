import { CustomBtn } from "../index.js"

export const BasketProduct = ({image, name, feature1, feature2, price, onDelete}) => {
  return (`
    <div class="product-item">

      <div class="product-image">
        <img src="${image}">
      </div>

      <div class="product-info">
        <h3>${name}</h3>
        <p>${feature1}</p>
        <p>${feature2}</p>
      </div>

      <div class="left-side">
        <div class="product-price">
          <span>${price.toLocaleString("fa-IR")} تومان</span>
        </div>

        ${CustomBtn({
          className: "delete-btn",
          leftIcon: "./src/assets/icons/trash.svg",
          background: "#E5E5E5",
          color: "#404040",
          onclick: onDelete,
        })}
      </div>
    </div>  
  `)
}