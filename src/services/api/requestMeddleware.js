import { toast } from "../../package/toast/toast.js";

export const requestMeddleware = (next) => {
  const token = localStorage.getItem("twoBitProgrammerAccessToken");
  const { error } = toast();

  if (token) {
    const userToken = JSON.parse(token);

    const usersDB = JSON.parse(
      localStorage.getItem("hyperMarketInitialdataBase"),
    );
    const users = usersDB.users;

    const findUser = users.find((user) => user.id == userToken.userId);

    if (findUser && userToken.token) {
      next(findUser);
    } else {
      error("لطفا ابتدا وارد حساب کاربری خود شوید");
    }
  } else {
    error("لطفا ابتدا وارد حساب کاربری خود شوید");
  }
};