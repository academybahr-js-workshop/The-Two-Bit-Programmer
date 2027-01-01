import { CustomBtn } from "../customBtn/CustomBtn.js";
import { useGetLocale } from "../../package/i18n/index.js";

export const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  if (totalPages <= 1) return "";

  let pageButtons = "";

  for (let i = 1; i <= totalPages; i++) {
    pageButtons += CustomBtn({
      text: i.toLocaleString(useGetLocale() === "fa" ? "fa-IR" : "en-US"),
      onclick: () => onPageChange(i),
      background: "#fff",
      color: "#1E1E1E",
      className: `pagination-btn ${currentPage === i ? "active" : ""}`,
    });
  }

  return (`
    <div class="products-pagination">

      ${CustomBtn({
        text: `<img src="./src/assets/icons/next.svg">`,
        onclick: () => {
          if (currentPage > 1) {
            onPageChange(currentPage - 1);
          }
        },
        background: "#fff",
        color: "#1E1E1E",
        className: "pagination-btn",
      })}

      ${pageButtons}

      ${CustomBtn({
        text: `<img src="./src/assets/icons/previous.svg">`,
        onclick: () => {
          if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
          }
        },
        background: "#fff",
        color: "#1E1E1E",
        className: "pagination-btn",
      })}

    </div>
  `);
};