import { CustomInput } from "../index.js";

export const FilterItems = (items, name, filterProducts, selectedIds = []) => {
  return(items.map((item) => `
    <label class="products-filter-item">

      ${CustomInput({
          type: "checkbox",
          name: name,
          value: item.id,
          checked: selectedIds.includes(item.id),
          onInput: (checked) => filterProducts(item.id, checked)
      })}

      <span>${item.name}</span>

    </label>  
  `)).join("");
}