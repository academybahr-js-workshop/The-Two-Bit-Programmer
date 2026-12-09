import { html } from "../../package/events/index.js"

export const CustomBtn = ({type="button", text, style, onclick, background, color, className}) => {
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