import { html } from "../../package/events/index.js";
import { InjectStyle } from "../../package/inject-Style/injectStyle.js";
import { updateLocale, useGetLocale } from "../../package/i18n/index.js";

InjectStyle("./src/components/dropDown/dropDown.css")

export const DropDown = () => {

    const currentLocale = useGetLocale()

    return html`

        <select class="language-select" value="${currentLocale}" onchange=${(event) => updateLocale(event.target.value)} >

            <option  value="en" ${currentLocale === "en" ? "seleckted" : ""}> English </option>
            <option  value="fa" ${currentLocale === "fa" ? "selected" : ""}> Persian </option>
        
        </select>
    
    `
}