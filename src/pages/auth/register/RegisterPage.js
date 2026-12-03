import { AuthLayout, Formik } from "../../../components/index.js"
import { useNavigation } from "../../../package/router/router.js";

const RegisterPage = () => {

  const navigation = useNavigation();

  const inputData = [
    {
      label: "ایمیل یا شماره تماس",
      type: "email",
      name: "email",
      placeholder: "متن",
      errorData: {
          message: "لطفاً ایمیل یا شماره تماس را وارد کنید",
          regex: ""
      },
      leftIcon: "",
      rightIcon: ""
    },
    {
      label: "رمز عبور",
      type: "password",
      name: "password1",
      placeholder: "********",
      errorData: {
          message: "لطفاً رمز عبور را وارد کنید",
          regex: ""
      },
      leftIcon: "./src/assets/icons/lock-password.svg",
      rightIcon: ""
    },
    {
      label: "تایید رمز عبور",
      type: "password",
      name: "password2",
      placeholder: "********",
      errorData: {
          message: "لطفاً رمز عبور را وارد کنید",
          regex: ""
      },
      leftIcon: "./src/assets/icons/lock-password.svg",
      rightIcon: ""
    }
  ];

  return(`
    <div class="register-page">
      ${AuthLayout({
        rightText: "حساب کاربری دارید ؟",
        leftText: "وارد شوید",
        leftTextOnClick: () => {navigation("/auth/login")},
        formChildren: Formik({
          inputData: inputData,
          buttonText: "ثبت نام",
          className: ""
        }),
      })}
    </div> 
  `)
}

export default RegisterPage