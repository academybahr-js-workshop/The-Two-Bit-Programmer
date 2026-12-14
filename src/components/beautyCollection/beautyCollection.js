import { InjectStyle } from "../../package/inject-Style/injectStyle.js"

InjectStyle("src/style/beautyCollection.css");

export const BeautyCollection = () => {
    return `
    
        <section class="beautyCollection container">
        
            <div class="beautyCollection-box">
            
                <div class="beautyCollection-content">
                
                    <h2 class="beautyCollection-title"> کالکسیون لوکس محصولات آرایشی با کیفیت بالا برای داشتن ظاهری درخشان، جذاب و ماندگار</h2>
                    <p class="beautyCollection-text">

                    کشف کنید دنیای زیبایی با جدیدترین و باکیفیت‌ترین لوازم آرایشی از برندهای معتبر، از رنگ‌های جذاب رژ لب گرفته تا ابزارهای حرفه‌ای آرایش، همه چیز برای خلق ظاهری درخشان، طبیعی و ماندگار در یک مجموعه کامل فراهم شده است.
                    
                    </p>

                    <button class="beautyCollection-btn">
                        <span>همین حالا بخرید</span>
                        <img src="./src/assets/icons/arrowUpLeft.svg">
                    </button>
                
                </div>
            
                <div class="beautyCollection-gallery"> 
                
                    <div class="beautyCollection-gallery-top">
                        <img class="beautyCollection-img" src="./src/assets/images/banners/pinkBannerCleanFace.png" alt="">
                        <img class="beautyCollection-img" src="./src/assets/images/banners/pinkBannerHand.png" alt="">
                    </div>

                    <img class="beautyCollection-img-down "src="./src/assets/images/banners/pinkBannerProducts.png" alt="">

                </div>
            
            
            </div>
    
        </section>
    
    
    `
}