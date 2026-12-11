import { CustomBtn, CustomInput, FilterItems } from "../../components/index.js";
import { Layout } from "../../components/layout/layout.js";
import { ProductCard } from "../../components/productCard/productCard.js";
import { products } from "../../data/product.js";
import { brands } from "../../data/productPageBrand.js";
import { categories } from "../../data/productPageCategories.js";
import { html } from "../../package/events/index.js";
import { useState } from "../../package/state/index.js";

const ProductPage = () => {

  // Filter
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceValue, setPriceValue] = useState(100);
  const [sortType, setSortType] = useState("newest");

  const changeCategory = (id, isChecked) => {
    isChecked ?
      setSelectedCategories([...selectedCategories, id]) :
      setSelectedCategories(selectedCategories.filter((item) => item != id));
  }
  const changeBrand = (id, isChecked) => {
    isChecked ?
      setSelectedBrands([...selectedBrands, id]) :
      setSelectedBrands(selectedBrands.filter((item) => item !== id))
  };
  const changePrice = (value) => {
    setPriceValue(Number(value));
  };

  const maxPrice = priceValue * 6000;

  const filteredProducts = products.filter((product) => {
    const noCategorySelected = selectedCategories.length == 0;
    const noBrandSelected = selectedBrands.length == 0;

    return (
      (noCategorySelected || selectedCategories.includes(product.categoryId)) &&
      (noBrandSelected || selectedBrands.includes(product.brandId)) &&
      product.price < maxPrice
    );
  });

  // Sorting-section
  const changeSort = (event) => {
    setSortType(event.target.value);
  };

  if (sortType == "cheap") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortType == "expensive") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortType == "newest") {
    filteredProducts.sort((a, b) => b.id - a.id);
  } else if (sortType == "stock") {
    filteredProducts.sort((a, b) => b.stock - a.stock);
  } else if (sortType == "discount") {
    filteredProducts.sort((a, b) => b.discount - a.discount);
  }

  // Create product card
  const productCards = filteredProducts.map((product) => {
    const oldPrice = product.discount
      ? Math.round(product.price / (1 - product.discount / 100))
      : 0;

      return (`
        <div class="products-item"
          data-category="${product.categoryId}"
          data-brand="${product.brandId}"
          data-price="${product.price}"
        >
          ${ProductCard({
            name: product.name,
            image: product.image,
            price: product.price,
            oldPrice: oldPrice,
            description: product.description,
          })}
        </div>
      `)
  });

  
  const categoryItem = FilterItems(categories, "products-category", changeCategory, selectedCategories);

  const brandItem = FilterItems(brands, "products-brand", changeBrand, selectedBrands);


  return Layout(html`

    <div class="products-page container">

      <div class="products-content">

        <div class="products-sidebar">

          <div class="products-filter-box">
            <div class="products-filter-title">
              <span>دسته بندی</span>
              <span class="show-more">+ نمایش بیشتر</span>
            </div>
            <div class="products-filter-list">
              ${categoryItem}
            </div>
          </div>

          <div class="products-filter-box">
            <div class="products-filter-title">
              <span>برند</span>
              <span class="show-more">+ نمایش بیشتر</span>
            </div>
            <div class="products-filter-list">
              ${brandItem}
            </div>
          </div>
          
          <div class="products-filter-box">
            <div class="products-filter-title">
              <span>قیمت</span>
            </div>
            <div class="products-price-range">
              ${CustomInput({
                type: "range",
                name: "products-price",
                value: 100,
                onInput: changePrice
              })}
            </div>
            <div class="products-price-values">
              <span>۰ تومان</span>
              <span>${maxPrice.toLocaleString("fa-IR")} تومان</span>
            </div>
            
          </div>

        </div>

        <div class="products-main">

          <div class="products-toolbar">
            <div class="products-toolbar-info">
              <p>مرتب سازی بر اساس :</p>
              <select class="products-sort" onchange=${changeSort}>
                <option value="newest" ${sortType == "newest" ? "selected" : ""}>جدیدترین</option>
                <option value="cheap" ${sortType == "cheap" ? "selected" : ""}>ارزان ترین</option>
                <option value="expensive" ${sortType == "expensive" ? "selected" : ""}>گران ترین</option>
                <option value="stock" ${sortType == "stock" ? "selected" : ""}>موجودی</option>
                <option value="discount" ${sortType == "discount" ? "selected" : ""}>پر تخفیف ترین</option>
              </select>
            </div>
            <span class="products-result-count">
                ${filteredProducts.length} محصول
            </span>
          </div>

          <div class="products-list">
            ${productCards}
          </div>

          <div class="products-pagination">
            ${CustomBtn({
              text: "<",
              onclick: () => {},
              background: "#fff",
              color: "#1E1E1E",
              className: "pagination-btn",
            })}

            ${CustomBtn({
              text: "1",
              onclick: () => {},
              background: "#fff",
              color: "#1E1E1E",
              className: "pagination-btn active",
            })}

            ${CustomBtn({
              text: "۲",
              onclick: () => {},
              background: "#fff",
              color: "#1E1E1E",
              className: "pagination-btn",
            })}

            ${CustomBtn({
              text: ">",
              onclick: () => {},
              background: "#fff",
              color: "#1E1E1E",
              className: "pagination-btn",
            })}

          </div>
        </div>
      </div>
    </div>

  `);

};

export default ProductPage;