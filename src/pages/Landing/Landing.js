import { Layout } from "../../components/layout/layout.js"
import { HeroSlider } from "../../components/heroSlider/heroSlider.js"
import { CategoryList } from "../../components/categoryList/categoryList.js"

export const LandingPage = () => {
    return Layout(`
        ${HeroSlider()}
        ${CategoryList()}
    `)
}