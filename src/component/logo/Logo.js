import { html } from "../../package/events/index.js"

export const Logo = ({onClick}) => {
  return (html`
    <button class="logo" onclick=${() => onClick()}>
      <img src="./src/assets/icons/logo.svg" class="logo-image">
      <span class="logo-text">هایپر مارکت</span>
    </button>
  `)
}