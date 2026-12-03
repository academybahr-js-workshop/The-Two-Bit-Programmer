import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import LoginPage from "./pages/auth/login/LoginPage.js";
import { RegisterPage } from "./pages/index.js";
import { LandingPage } from "./pages/Landing/Landing.js";

const navigation = useNavigation();

// navigation("/auth/login");
navigation("/auth/register");
// navigation("/");

createBrowserRouter([
  { path: "/" , element: () => LandingPage()},
  { path: "/auth/login", element: () => LoginPage()},
  { path: "/auth/register", element: () => RegisterPage()},
])
