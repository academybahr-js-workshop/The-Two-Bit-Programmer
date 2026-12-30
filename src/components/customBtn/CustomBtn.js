import { html } from "../../package/events/index.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"
import { IconComp } from "../icon-comp/IconComp.js"

InjectStyle("./src/components/customBtn/custombtn.css")

export const CustomBtn = ({type="button", text, onclick, background, color, className, leftIcon, rightIcon}) => {
    return (html`
      <button 
        type="${type}"
        onclick=${() => {onclick()}}
        style="background: ${background}; color: ${color}",
        class="${className}"
      >
        ${rightIcon ? IconComp({
          src: rightIcon,
          size: 20,
          onClick: () => {}
        }) : ""}

        ${text}

        ${leftIcon ? IconComp({
          src: leftIcon,
          size: 20,
          onClick: () => {}
        }) : ""}
      </button>  
    `)
}