import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import LoginPage from "./pages/auth/login/LoginPage.js";
import { LandingPage } from "./pages/Landing/Landing.js";


// navigation("/auth/login");

// const navigation = useNavigation();

// navigation("/auth/login");
// // navigation("/");

createBrowserRouter([
  { path: "/auth/login", element: () => LoginPage()},
  { path: "/" , element: () => LandingPage()}
])
