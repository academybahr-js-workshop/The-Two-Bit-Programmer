import { useNavigation } from "../../package/router/router.js"
import { Logo } from "../logo/Logo.js"

export const AuthLayout = ({title, subTitle}) => {
  const navigation = useNavigation()

  return (`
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
        </div>
        <div class="auth-pages-title-control">
          <h3 class="auth-pages-title">${title}</h3>
          <h6 class="auth-pages-subtitle">${subTitle}</h6>
        </div>
      </div>
        <div class="auth-layout-image"></div>
      </div>
    </div>
  `)
}

{/* <div class="auth-layout">
  <div class="auth-layout-box">
    <div class="right-side">
      ${Logo({onClick: () => {alert()}})}
      <div class="auth-layout-form-controll">
        <form class="formik">
          <div class="field">
            <label for="username">ایمیل یا شماره تلفن</label>
            <input type="text" placeholder="متن">
          </div>
        </form>
      </div>
    </div>
    <div class="left-side"></div>
  </div>
</div> */}