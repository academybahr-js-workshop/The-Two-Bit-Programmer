import { createBrowserRouter, useNavigation } from "./package/router/router.js";
import LoginPage from "./pages/auth/login/LoginPage.js";

const navigation = useNavigation();

navigation("/auth/login");

createBrowserRouter([
  { path: "/auth/login", element: () => LoginPage()},
  {path:"/" , element: LandingPage}
])
