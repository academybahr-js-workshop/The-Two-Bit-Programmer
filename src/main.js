import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import LoginPage from "./pages/auth/login/LoginPage.js";
import { ProductPage, RegisterPage, ShoppingBasketPage, DetailPage } from "./pages/index.js";
import { LandingPage } from "./pages/Landing/Landing.js";
import { createDataBase } from "./services/store.js";
import { applySavedTheme } from "./package/theme/theme.js";
import { setInitialLocale } from "./package/i18n/index.js"


// const navigation = useNavigation()
const navigation = useNavigation();

// navigation("/auth/login");
// navigation("/products");
// navigation("/auth/register");
// navigation("/");

createDataBase();

applySavedTheme()

setInitialLocale("fa")

createBrowserRouter([
  { path: "/" , element: () => LandingPage()},
  { path: "/auth/login", element: () => LoginPage()},
  { path: "/auth/register", element: () => RegisterPage()},
  { path: "/products", element: () => ProductPage()},
  { path: "/shopping-basket", element: () => ShoppingBasketPage()},
  { path: "/product/:category/detail/:id" , element: (address) => DetailPage(address)},
])
