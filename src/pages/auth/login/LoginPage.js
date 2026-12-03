import { AuthLayout, CustomInput, Formik } from "../../../components/index.js";
import { useNavigation } from "../../../package/router/router.js";

const LoginPage = () => {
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
      label: "",
      type: "password",
      name: "password",
      placeholder: "رمز عبور",
      errorData: {
          message: "لطفاً رمز عبور را وارد کنید",
          regex: ""
      },
      leftIcon: "./src/assets/icons/lock-password.svg",
      rightIcon: ""
    }
  ];

  return (AuthLayout({
    rightText: "حساب کاربری ندارید ؟",
    leftText: "ایجاد حساب",
    leftTextOnClick: () => {navigation("/auth/register")},
    formChildren: Formik({
      inputData: inputData,
      className: "",
      buttonText: "ورود به حساب کاربری"
    })
  }))
}

export default LoginPage;