import { html } from "../../package/events/index.js"

export const Logo = ({onClick, text, textColor, iconColor}) => {
  return (html`
    <button class="logo" onclick=${() => onClick()}>
      <img src="./src/assets/icons/logo-${iconColor}.svg" class="logo-image">
      <span class="logo-text" style="color:${textColor}">${text}</span>
    </button>
  `)
}