import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js"
import { toggleTheme } from "../../package/theme/theme.js";
import { Logo } from "../index.js"

export const AuthLayout = ({formChildren, leftText="", rightText="", leftTextOnClick}) => {
  const navigation = useNavigation();

  return (html`
    <div class="auth-layout">
      <div class="auth-layout-card">
      <div class="auth-pages-form-controller">
        <div class="auth-pages-logo-control">
          ${Logo({
            text: "هایپر مارکت",
            onClick: () => {navigation("/")},
            textColor: "#047857",
            iconColor: "green",
          })}
          <button class="icon-btn  theme-btn"  title="دارک مود"  onclick=${() => toggleTheme()}>
            <img src="./src/assets/icons/darkMode.png" alt="">
          </button>
        </div>

        <div class="auth-layout-form-control">${formChildren}</div>

        <div class="auth-layout-bottom-item-control">
          <span class="auth-layout-bottom-right-text">${rightText}</span>
          <span class="auth-layout-bottom-left-text" onclick=${() => {leftTextOnClick()}}>${leftText}</span>
        </div>

      </div>
        <div class="auth-layout-image"></div>
      </div>
    </div>
  `)
}