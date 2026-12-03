import { html } from "../../package/events/index.js"
import { useState } from "../../package/state/index.js";
import { IconComp } from "../icon-comp/IconComp.js";

export const CustomInput = ({containerWidth, type, placeholder, onInput, value, name, leftIcon, rightIcon}) => {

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
        oninput=${(event) => {
          setInputValue(event.target.value)
          onInput?.(event.target.value)
        }}
        name="${name}"
        value="${inputValue}"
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