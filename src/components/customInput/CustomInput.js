import { html } from "../../package/events/index.js"

export const CustomInput = ({containerWidth, type, placeholder, onInput, value, name, leftIcon, rightIcon}) => {
  return (html`
    <div class="custom-input style="width:${containerWidth}">
      
      <input 
        type="${type}" 
        placeholder="${placeholder}"
        oninput=${(event) => {onInput(event.target.value)}}
        name="${name}"
        value="${value}"
      />
      </div>
      ${leftIcon && leftIcon != "" ?  `<img src="${leftIcon}" class="input-left-icon">` : ""}
  `)
}