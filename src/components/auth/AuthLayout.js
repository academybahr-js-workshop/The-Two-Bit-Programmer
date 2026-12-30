import { html } from "../../package/events/index.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { useNavigation } from "../../package/router/router.js"
import { toggleTheme, getThemeIcon } from "../../package/theme/theme.js";
import { Logo } from "../index.js"
import { useTranslations , useGetLocale } from "../../package/i18n/index.js";

InjectStyle("./src/components/auth/authLayout.css")

export const AuthLayout = ({formChildren, leftText="", rightText="", leftTextOnClick}) => {

  const t = useTranslations("auth")
  const locale = useGetLocale()

  document.documentElement.lang = locale
  document.documentElement.dir = locale === "fa" ? "rtl" : "ltr"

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
            ${getThemeIcon()}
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