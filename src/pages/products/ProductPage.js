import { CustomInput, FilterItems, Pagination, CustomBtn } from "../../components/index.js";
import { Layout } from "../../components/layout/layout.js";
import { ProductCard } from "../../components/productCard/productCard.js";
import { products } from "../../data/product.js";
import { useSearchParams } from "../../package/router/router.js";
import { brands } from "../../data/productPageBrand.js";
import { categories } from "../../data/productPageCategories.js";
import { html } from "../../package/events/index.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { scrollToTop } from "../../package/scrollTop.js";
import { useState } from "../../package/state/index.js";
import { SearchBox } from "../../components/searchBox/searchBox.js";
import { toast } from "../../package/toast/toast.js";
import { useTranslations , useGetLocale } from "../../package/i18n/index.js";



InjectStyle("./src/pages/products/productPage.css");

const ProductPage = () => {

  const t = useTranslations("productsPage")
  const currentLocale = useGetLocale()

  const searchParams = useSearchParams();
  const savedCategories = searchParams.get("category") || "";
  const savedBrands = searchParams.get("brand") || "";

  const [selectedCategories, setSelectedCategories] = useState(
    categories
      .filter((item) => savedCategories.split(",").includes(item.name))
      .map((item) => item.id)
  );

  const [selectedBrands, setSelectedBrands] = useState(
    brands
      .filter((item) => savedBrands.split(",").includes(item.name))
      .map((item) => item.id)
  );

  const prices = products.map((product) => product.price)
  const highestPrice = Math.max(...prices);
  const maxRange = Math.floor(highestPrice / 10000) + 1;
  const [priceValue, setPriceValue] = useState(maxRange);
  const [sortType, setSortType] = useState("newest");

  const [searchText , setSearchText] = useState(searchParams.get("search") || "");
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const [showFilterModal, setShowFilterModal] = useState(false);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    scrollToTop();
  };
  
  const changeCategory = (id, isChecked) => {

    const updatedCategories = isChecked
      ? [...selectedCategories, id]
      : selectedCategories.filter((item) => item != id);

    setSelectedCategories(updatedCategories);

    const categoryNames = updatedCategories.map((id) => {
    const category = categories.find((item) => item.id == id);

      return category?.name;
    });

    const filteredCategoryNames = categoryNames.filter((name) => name);

    if (filteredCategoryNames.length > 0) {
      searchParams.set("category", filteredCategoryNames.join(","));
    } else {
      searchParams.delete("category");
    }

    setCurrentPage(1);
  };

  const changeBrand = (id, isChecked) => {

    const updatedBrands = isChecked
      ? [...selectedBrands, id]
      : selectedBrands.filter((item) => item !== id);

    setSelectedBrands(updatedBrands);

    const brandNames = updatedBrands.map((id) => {
    const brand = brands.find((item) => item.id == id);

      return brand?.name;
    });

    const filteredbrandNames = brandNames.filter((name) => name);

    if (filteredbrandNames.length > 0) {
      searchParams.set("brand", filteredbrandNames.join(","));
    } else {
      searchParams.delete("brand");
    }

    setCurrentPage(1);
  };

  const changeSearch = (value) =>{
    setSearchText(value);
    setCurrentPage(1);
  }

  const changePrice = (value) => {
    setPriceValue(Number(value));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPriceValue(maxRange);
    setCurrentPage(1);

    searchParams.delete("category");
    searchParams.delete("brand");

    const priceInput = document.querySelector('input[name="products-price"]');
      if (priceInput) {
        priceInput.value = maxPrice;
      }
    }

    const copyLink = () => {
      const params = new URLSearchParams();
      const category = searchParams.get("category");
      const brand = searchParams.get("brand");

      if (category) params.set("category", category);
      if (brand) params.set("brand", brand);
      if (searchText) params.set("search", searchText);

      const link = window.location.href.split("?")[0] + "?" + params.toString();
      
      navigator.clipboard.writeText(link)
        .then(() => toast().success(t("copySuccess")))
        .catch(() => toast().error(t("copyError")))
        
    }

  const maxPrice = priceValue * 10000;

  const hasFilter = 
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    priceValue < maxRange;


  const matcheSearch = (product) => {

    const text = searchText.trim().toLowerCase();
    const translated = t(`productNames.${product.id}`) || "";

    return product.name.toLowerCase().includes(text) || translated.toLowerCase().includes(text);
  }

  const filteredProducts = products.filter((product) => {

    const noCategorySelected = selectedCategories.length == 0;
    const noBrandSelected = selectedBrands.length == 0;

    return (
      (noCategorySelected || selectedCategories.includes(product.categoryId)) &&
      (noBrandSelected || selectedBrands.includes(product.brandId)) &&
      product.price < maxPrice &&
      matcheSearch(product)

    );
  });

  const changeSort = (event) => {
    setSortType(event.target.value);
    setCurrentPage(1);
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

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const displayedProducts = filteredProducts.slice(
      startIndex,
      startIndex + itemsPerPage
  );

  const productCards = displayedProducts.map((product) => {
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
            title: t(`productNames.${product.id}`),
            image: product.image,
            price: product.price,
            oldPrice: oldPrice,
            description: t("description"),
            id: product.id,
            detailCategory: "all",
            product: product
          })}
        </div>
      `)
  });

  
  const translatedCategories = categories.map((item) => ({...item , name: t(`categoryNames.${item.id}`)}));

  const translateBrands = brands.map((item) => ({...item , name: t(`brandNames.${item.id}`)}));

  const categoryItem = FilterItems(translatedCategories , "products-category" , changeCategory , selectedCategories);
  const brandItem = FilterItems(translateBrands, "products-brand" , changeBrand , selectedBrands);


  return Layout(html`

    <div class="products-page container">

      <div class="products-content">

        <div class="filter-overlay ${showFilterModal ? "modal-open" : ""}" onclick=${() => setShowFilterModal(false)}></div>

        <div class="products-sidebar ${showFilterModal ? "modal-open" : ""}">

          <button class="filter-close-btn" onclick=${() => setShowFilterModal(false)}>✕</button>


          ${hasFilter ? CustomBtn({
            text: t("clearFilters"),
            className: "btn btn-inactive clear-filter-btn",

          }) : CustomBtn({
                text : "حذف همه فیلترها",
                className: `btn btn-active clear-filter-btn ${hasFilter ? "" : "hide-btn"}`,
                background: "transparent",
                color: "#059669",
                onclick: clearFilters
           })}
        

          <div class="products-filter-box category-filter-container ${showAllCategories ? "open" : ""}">
            <div class="products-filter-title">
              <span> ${t("categories")} </span>
              ${categories.length > 5 ? html`
                <span class="show-more" onclick=${() => {
                  setShowAllCategories(!showAllCategories);
                }}>
                  ${showAllCategories ? `- ${t("showLess")}` : `+ ${t("showMore")}`}
                </span>
              ` : ""}
            </div>

            <div class="products-filter-list">
              ${categoryItem}
            </div>
          </div>

          <div class="products-filter-box brand-Filter-Container ${showAllBrands ? "open" : ""}" id="brandFilterContainer">
            <div class="products-filter-title">
              <span> ${t("brands")} </span>
              ${brands.length > 5 ? html`
                <span class="show-more" onclick=${() => {
                  setShowAllBrands(!showAllBrands);
                }}>
                  ${showAllBrands ? `- ${t("showLess")}` : `+ ${t("showMore")}`}
                </span>
              ` : ""}
            </div>
            <div class="products-filter-list">
              ${brandItem}
            </div>
          </div>
          
          <div class="products-filter-box">
            <div class="products-filter-title">
              <span> ${t("price")} </span>
            </div>
            <div class="products-price-range">
              ${CustomInput({
                type: "range",
                name: "products-price",
                value: priceValue,
                min: 0,
                max: maxRange,
                onInput: changePrice
              })}
            </div>
            <div class="products-price-values">
              <span> ${(0).toLocaleString(currentLocale === "fa" ?  "fa-IR" : "en-US")} ${t("currency")} </span>
              <span> ${maxPrice.toLocaleString(currentLocale === "fa" ?  "fa-IR" : "en-US")} ${t("currency")} </span>
            </div>
            
          </div>

        </div>

        <div class="products-main">

          <div class="products-toolbar">
            <div class="products-toolbar-info">
              <p> ${t("sortBy")} </p>

              <select class="products-sort" onchange=${changeSort}>
                <option value="newest" ${sortType == "newest" ? "selected" : ""}> ${t("newest")} </option>
                <option value="cheap" ${sortType == "cheap" ? "selected" : ""}> ${t("cheapest")} </option>
                <option value="expensive" ${sortType == "expensive" ? "selected" : ""}> ${t("expensive")} </option>
                <option value="stock" ${sortType == "stock" ? "selected" : ""}> ${t("stock")} </option>
                <option value="discount" ${sortType == "discount" ? "selected" : ""}> ${t("mostDiscounted")} </option>
              </select>

            </div>

            <button class="filter-open-btn" onclick=${() => setShowFilterModal(true)}>
              ${t("filter")}
            </button>

           
              ${SearchBox({ value:searchText, textInput: changeSearch})}

              ${CustomBtn({
                text: t("copy"),
                className: "btn btn-inactive copy-btn",
                background: "transparent",
                color: "#059669",
                onclick: copyLink
              })}

            <span class="products-result-count">
                ${filteredProducts.length.toLocaleString(currentLocale === "fa" ? "fa-IR" : "en-US")} 
                ${t("productsCount")}
            </span>
          </div>

          <div class="products-list">
            ${productCards}
          </div>

          ${Pagination({
            totalPages,
            currentPage,
            onPageChange: handlePageChange,
          })}
        </div>
      </div>
    </div>

  `);

};

export default ProductPage;