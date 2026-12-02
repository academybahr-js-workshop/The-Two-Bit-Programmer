import { createBrowserRouter} from "./package/router/router.js"
import { LandingPage } from "./pages/Landing/Landing.js"

createBrowserRouter(
    [
        {path:"/" , element: LandingPage}
    ]
)