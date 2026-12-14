import { Header } from "../header/header.js"
import { Footer } from "../footer/footer.js"
import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/base.css")

export const Layout = (content) => {
    return`

        ${Header()}
        <main>${content}</main>
        ${Footer()}
    `
}