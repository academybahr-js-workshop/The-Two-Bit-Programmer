import { html } from "../../package/events/index.js"
import { CustomBtn } from "../customBtn/CustomBtn.js"
import { CustomInput } from "../index.js"

export const Formik = ({inputData, onSubmit, className, buttonText}) => {

  const submitHandler = () => {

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
              })}
            </div>
          `)
        })
      }
      ${CustomBtn({type: "submit", style: true, text: buttonText, onClick: () => {}})}
    </form>
  `)
}