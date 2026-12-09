import { CustomInput } from "../index.js";

export const FilterItems = (items, name, filterProducts) => {
  return(items.map((item) => `
    <label class="products-filter-item">

      ${CustomInput({
          type: "checkbox",
          name: name,
          value: item.id,
          onInput: filterProducts()
      })}

      <span>${item.name}</span>

    </label>  
  `)).join("");
}