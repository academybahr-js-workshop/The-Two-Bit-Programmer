import { html } from "../../package/events/index.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("./src/components/customBtn/custombtn.css")

export const CustomBtn = ({type="button", text, onclick, background, color, className}) => {
    return (html`
      <button 
        type="${type}"
        onclick=${() => {onclick()}}
        style="background: ${background}; color: ${color}",
        class="${className}"
      >
        ${text}
      </button>  
    `)
}