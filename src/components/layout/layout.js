import { Header } from "../header/header.js"

export const Layout = (content) => {
    return`

        ${Header()}
        <main>${content}</main>
    `
}