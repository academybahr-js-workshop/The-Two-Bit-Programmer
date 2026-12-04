import { AuthLayout, Formik } from "../../../components/index.js"
import { useNavigation } from "../../../package/router/router.js";
import { http } from "../../../services/interceptor/index.js";

const RegisterPage = () => {

  const navigation = useNavigation();

  const submitHandler = (formData) => {
    console.log("formData =>", formData);

    const userList = http.post("/users");
  }

  const inputData = [
    {
      label: "ایمیل یا شماره تماس",
      type: "text",
      name: "emailOrNumber",
      placeholder: "متن",
      errorData: {
          message: "لطفاً ایمیل یا شماره تماس را وارد کنید",
          regex: /^(?:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}|(?:\+98|0098|0)?9\d{9})$/,
      },
      leftIcon: "",
      rightIcon: ""
    },
    {
      label: "رمز عبور",
      type: "password",
      name: "password1",
      placeholder: "رمز عبور",
      errorData: {
          message: "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف بزرگ و کوچک، عدد و نماد خاص باشد.",
          regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%^&*])[A-Za-z\d@#$!%^&*]{8,}$/,
      },
      leftIcon: "./src/assets/icons/lock-password.svg",
      rightIcon: ""
    },
    {
      label: "تایید رمز عبور",
      type: "password",
      name: "password2",
      placeholder: "رمز عبور",
      errorData: {
          message: "رمز عبور باید حداقل ۸ کاراکتر و شامل حروف بزرگ و کوچک، عدد و نماد خاص باشد.",
          regex: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%^&*])[A-Za-z\d@#$!%^&*]{8,}$/,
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
          className: "",
          onSubmit: (formData) => {submitHandler(formData)},
        }),
      })}
    </div> 
  `)
}

export default RegisterPage