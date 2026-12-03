import { AuthLayout } from "../../../components/index.js";
import { useNavigation } from "../../../package/router/router.js";

const LoginPage = () => {
  const navigation = useNavigation();

  const inputData = [
    {
      label: "",
      type: "text",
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
      leftIcon: "",
      rightIcon: ""
    }
  ];

  return (AuthLayout({
    rightText: "حساب کاربری ندارید ؟",
    leftText: "ایجاد حساب",
    leftTextOnClick: () => {}
  }))
}

export default LoginPage;