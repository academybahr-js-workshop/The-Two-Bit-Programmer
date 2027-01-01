import { AuthLayout, Formik } from "../../../components/index.js"
import { useNavigation } from "../../../package/router/router.js";
import { registerApiHandler } from "../../../services/api/auth.api.js";
import { toast } from "../../../package/toast/toast.js";
import { useTranslations } from "../../../package/i18n/index.js";

const RegisterPage = () => {

  const t = useTranslations("auth")

  const navigation = useNavigation();
  const {error} = toast();

  const submitHandler = (formData) => {
    console.log("formData =>", formData);

    const {confirmPassword, ...userData} = formData;

    if (userData.password != confirmPassword) {
      error("رمز عبور و تایید آن یکسان نیستند🙅");
      return;
    }

    registerApiHandler(formData);
  }

  const inputData = [
    {
      label: t("emailOrNumber"),
      type: "text",
      name: "emailOrNumber",
      placeholder: t("inputPlaceholder"),
      errorData: {
          message: t("emailError"),
          regex: /^(?:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}|(?:\+98|0098|0)?9\d{9})$/,
      },
      leftIcon: "",
      rightIcon: ""
    },
    {
      label: t("password"),
      type: "password",
      name: "password",
      placeholder: t("password"),
      errorData: {
          message: t("passwordError"),
          regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%^&*])[A-Za-z\d@#$!%^&*]{8,}$/,
      },
      leftIcon: "./src/assets/icons/lock-password.svg",
      rightIcon: ""
    },
    {
      label: t("confirmPassword"),
      type: "password",
      name: "confirmPassword",
      placeholder: t("password"),
      errorData: {
          message: t("passwordError"),
          regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%^&*])[A-Za-z\d@#$!%^&*]{8,}$/,
      },
      leftIcon: "./src/assets/icons/lock-password.svg",
      rightIcon: ""
    }
  ];

  return(`
    <div class="register-page">
      ${AuthLayout({
        rightText: t("hasAccount"),
        leftText: t("loginLink"),
        leftTextOnClick: () => {navigation("/auth/login")},
        formChildren: Formik({
          inputData: inputData,
          buttonText: t("register"),
          className: "",
          onSubmit: (formData) => {submitHandler(formData)},
        }),
      })}
    </div> 
  `)
}

export default RegisterPage