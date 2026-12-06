import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import LoginPage from "./pages/auth/login/LoginPage.js";
import { LandingPage } from "./pages/Landing/Landing.js";

import { applySavedTheme } from "./package/theme/theme.js";


// navigation("/auth/login");

// const navigation = useNavigation();

// navigation("/auth/login");
// // navigation("/");

applySavedTheme()

createBrowserRouter([
  { path: "/auth/login", element: () => LoginPage()},
  { path: "/" , element: () => LandingPage()}
])
