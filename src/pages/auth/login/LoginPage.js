import { AuthLayout, CustomInput, Formik } from "../../../components/index.js";
import { useNavigation } from "../../../package/router/router.js";
import { loginApiHandler } from "../../../services/api/auth.api.js";
import { toast } from "../../../package/toast/toast.js";

const LoginPage = () => {

  const navigation = useNavigation();

  const submitHandler = (formData) => {
    loginApiHandler(formData);
  }

  const inputData = [
    {
      label: "ایمیل یا شماره تماس",
      type: "text",
      name: "emailOrNumber",
      placeholder: "متن",
      errorData: {
          message: "لطفاً ایمیل یا شماره تماس را وارد کنید",
          regex:  /^(?:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}|(?:\+98|0098|0)?9\d{9})$/,
      },
      leftIcon: ""
    },
    {
      label: "",
      type: "password",
      name: "password",
      placeholder: "رمز عبور",
      errorData: {
          message: "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف بزرگ و کوچک، عدد و نماد خاص باشد.",
          regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%^&*])[A-Za-z\d@#$!%^&*]{8,}$/,
      },
      leftIcon: "./src/assets/icons/lock-password.svg"
    }
  ];

  return (AuthLayout({
    rightText: "حساب کاربری ندارید ؟",
    leftText: "ایجاد حساب",
    leftTextOnClick: () => {navigation("/auth/register")},
    formChildren: Formik({
      inputData: inputData,
      className: "",
      buttonText: "ورود به حساب کاربری",
      onSubmit: (formData) => {submitHandler(formData)}
    })
  }))
}

export default LoginPage;