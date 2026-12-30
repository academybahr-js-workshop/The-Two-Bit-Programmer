import { useNavigation } from "../../package/router/router.js";
import { toast } from "../../package/toast/toast.js";
import { http } from "../interceptor/index.js";
import { useTranslations } from "../../package/i18n/index.js";

const {success, error} = toast();

export const registerApiHandler = (data) => {

  const t = useTranslations("auth")

  const {confirmPassword, ...userData} = data;

  const users = http.get("/users");
  const navigation = useNavigation();

  const findUser = users.find((user) => user.emailOrNumber == data.emailOrNumber);

  if (findUser) {
    error("کاربر با این شماره همراه یا ایمیل وجود دارد🙄");
    navigation("/auth/login");
  } else if(
    userData.emailOrNumber &&
    userData.password &&
    userData.password == confirmPassword
  ) {
    http.post("/users", userData);
    success("ثبت نام با موفقیت انجام شد✅")
    navigation("/")
  } else {
    error("لطفا فیلد ها را کامل وارد کنید🙄")
  }
}

export const loginApiHandler = (data) => {

  const t = useTranslations("auth")

  const users = http.get("/users");
  const navigation = useNavigation();

  const findUser = users.find((user) => user.emailOrNumber == data.emailOrNumber);

  if (findUser) {
    const passwordValidation = findUser.password == data.password ? true : false;

    if (passwordValidation) {
      success("به حساب کاربری خود خوش آمدید😍");
      navigation("/")
    } else {
      error(t("wrongPassword"))
    }

  } else {
    error("کاربری با این مشخصات وجود ندارد لطفا ابتدا ثبت نام کنید🙄");
  }

}