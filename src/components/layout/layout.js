import { Header } from "../header/header.js"
import { Footer } from "../footer/footer.js"

export const Layout = (content) => {
    return`

        ${Header()}
        <main>${content}</main>
        ${Footer()}
    `
}