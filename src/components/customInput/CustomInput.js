import { html } from "../../package/events/index.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { useState } from "../../package/state/index.js";
import { IconComp } from "../icon-comp/IconComp.js";

InjectStyle("./src/components/customInput/customInput.css")

export const CustomInput = ({containerWidth, type, placeholder, onInput, value, name, leftIcon, rightIcon, checked, min, max}) => {

  const [inputPasswordType, setInputPasswordType] = useState("password");
  const [showPasswordFlag, setShowPasswordFlag] = useState(false);
  const [inputValue, setInputValue] = useState(value);

  const showPasswordInputData = () => {
    setShowPasswordFlag(true);
    setInputPasswordType("text");
  }

  const hidePasswordInputData = () => {
    setShowPasswordFlag(false);
    setInputPasswordType("password");
  }

  return (html`
    <div class="custom-input" style="width:${containerWidth}">
      
      <input 
        type="${type == "password" ? inputPasswordType : type}" 
        placeholder="${placeholder}"
        onchange=${(event) => {
          if(type == "checkbox") {
            onInput?.(event.target.checked)
          } else {
            setInputValue(event.target.value);
            onInput?.(event.target.value);
          }
        }}
        oninput=${(event) => {
          if (type != "checkbox") {
            setInputValue(event.target.value);
            onInput?.(event.target.value);
          }
        }}
        name="${name}"
        ${min ? `min="${min}"` : ""}
        ${max ? `max="${max}"` : ""}
        value="${inputValue}"
        ${checked ? "checked" : ""}
      />
      </div>
      ${
        type == "password" ?
        showPasswordFlag ?
            IconComp({src: "./src/assets/icons/unlocked.svg", size: 24, className: "input-left-icon", onClick: () => {hidePasswordInputData()}})
        :
            IconComp({src: "./src/assets/icons/lock-password.svg", size: 24, className: "input-left-icon", onClick: () => {showPasswordInputData()}})
        : ""
      }
      
  `)
}