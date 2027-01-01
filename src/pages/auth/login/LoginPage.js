import { AuthLayout, CustomInput, Formik } from "../../../components/index.js";
import { useNavigation } from "../../../package/router/router.js";
import { loginApiHandler } from "../../../services/api/auth.api.js";
import { toast } from "../../../package/toast/toast.js";
import { useTranslations } from "../../../package/i18n/index.js";

const LoginPage = () => {

  const t = useTranslations("auth")

  const navigation = useNavigation();

  const submitHandler = (formData) => {
    loginApiHandler(formData);
  }

  const inputData = [
    {
      label: t("emailOrNumber"),
      type: "text",
      name: "emailOrNumber",
      placeholder: t("inputPlaceholder"),
      errorData: {
          message: t("emailError"),
          regex:  /^(?:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}|(?:\+98|0098|0)?9\d{9})$/,
      },
      leftIcon: ""
    },
    {
      label: "",
      type: "password",
      name: "password",
      placeholder: t("password"),
      errorData: {
          message: t("passwordError"),
          regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%^&*])[A-Za-z\d@#$!%^&*]{8,}$/,
      },
      leftIcon: "./src/assets/icons/lock-password.svg"
    }
  ];

  return (AuthLayout({
    rightText: t("noAccount"),
    leftText: t("createAccount"),
    leftTextOnClick: () => {navigation("/auth/register")},
    formChildren: Formik({
      inputData: inputData,
      className: "",
      buttonText: t("login"),
      onSubmit: (formData) => {submitHandler(formData)}
    })
  }))
}

export default LoginPage;