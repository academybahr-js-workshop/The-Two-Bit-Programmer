import { html } from "../../package/events/index.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { useState } from "../../package/state/index.js"
import { CustomBtn } from "../customBtn/CustomBtn.js"
import { CustomInput } from "../index.js"
import { extractFormData } from "./extractFormData.js"

InjectStyle("./src/components/formik/formik.css");

export const Formik = ({inputData, onSubmit, className, buttonText}) => {

  const [showErrorMessageFlag, setShowErrorMessage] = useState(false);
  const [errorList, setErrorList] = useState([]);
  const [allError, setAllError] = useState([]);

  const submitHandler = (event) => {
    const formData = extractFormData(event.target);

    let errorKeys = []
    for (let key in formData) {
      if (formData[key] == "") {
        errorKeys = [...errorKeys, key];
        setErrorList(errorKeys);
        setAllError(errorKeys)
        setShowErrorMessage(true);
      }
    }
    if (errorList.length == 0) {
      onSubmit?.(formData);
    }
  }

  const changeInputHandler = (inputItem, inputValue) => {
    const isValid = inputItem.errorData.regex.test(inputValue);
    if (isValid) {
      const filterError = errorList.filter((error) => error != inputItem.name);
      setErrorList(filterError);
    } else {
      setErrorList(allError)
    }
  }

  return (html`
    <form onsubmit=${(event) => submitHandler(event)} class="${className || ""} formik">
      ${
        inputData.map((item) => {
          return (`
            <div class="formik-input-controller">
              ${item.label && item.label != "" ? `<span class="formik-input-label">${item.label}</span>` : ""}
              ${CustomInput({
                containerWidth: "100%",
                name: item.name,
                placeholder: item.placeholder,
                type: item.type,
                leftIcon: item.leftIcon,
                onInput: (value) => {changeInputHandler(item, value)}
              })}
              ${
                errorList.includes(item.name) ?
                  `<span class="formik-error-message">${item.errorData.message}</span>` : ""
              }
            </div>
          `)
        })
      }
      ${CustomBtn({
        type: "submit",
        text: buttonText,
        background: "#059669",
        color: "white",
        className: "btn",
        onclick: () => {}
      })}
    </form>
  `)
}