import { html } from "../../package/events/index.js"

export const IconComp = ({src, onClick, size, className=""}) => {
  return (html`
      <img src="${src}" onclick=${() => {onClick()}} style="width:${size}px; height: ${size}px;" class="${className}" />
  `)
}