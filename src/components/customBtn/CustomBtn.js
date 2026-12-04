import { html } from "../../package/events/index.js"

export const CustomBtn = ({type="button", text, style, onclick}) => {
  if (style) {
    return (html`
      <button type="${type}" onclick=${() => {onclick()}} class="btn-active">${text}</button>  
    `)
  } else {
    return (`
      <button type="${type}" onclick=${() => {onclick()}} class="btn-inactive">${text}</button>  
    `)
  }
}