const btn_moon = document.getElementById("moon_sun");  
const moon = document.getElementById("moon");  
const body = document.body;  
const nav = document.querySelector('nav');
const menu = document.querySelector(".menu_mobile");  
const btnMenu = document.querySelector(".menu_toggle");  
const ul = document.querySelector(".ul")
const aLink  = document.querySelectorAll(".li_header")
const footer_gradint = document.querySelector("#back_footer")
/// ساخت باکس 
const box_html = document.querySelector(".box_html");  
const box_wordpress = document.querySelector(".box_wordpress")
const box_animation = document.querySelector(".box_animation")
const box_seo = document.querySelector(".box_seo")
const box_uiux = document.querySelector(".box_uiux")
const box_description = document.querySelector(".description_box_service");  
const h3_my_description_service = document.querySelector(".my_description");  
const p_my_description_service = document.querySelector(".my_p_description");  
const close_button = document.querySelector(".close");  
const box_service = document.querySelectorAll(".box_service")
const NewsBox = document.querySelector(".News")
function btn_change_mod() {
    const img_mod = btn_moon.querySelector("img:not(#moon)")

    if(!img_mod) {
        moon.style.display = 'none'
        const new_img = document.createElement("img")
        new_img.src = "./images/icons8-sun.svg"
        btn_moon.appendChild(new_img)
        body.style.backgroundColor = 'rgb(255, 255, 255)'
        body.style.setProperty("--h-color", "rgb(0, 0, 0)")
        body.style.setProperty("--color-relax", "rgb(0, 170, 255)")
        body.style.setProperty("--color-back-box", "rgb(238, 238, 238)")
        footer_gradint.style.background = 'linear-gradient(to bottom, rgb(0, 42, 143), rgb(30, 30, 100), rgb(0, 0, 0))'

    }else {
        btn_moon.removeChild(img_mod)
        moon.style.display = 'block'
        body.style.backgroundColor = 'rgb(34, 37, 41)'
        body.style.setProperty("--h-color", "rgb(255, 255, 255)")
        body.style.setProperty("--color-relax", "rgb(213, 241, 255)")
        body.style.setProperty("--color-back-box", "rgb(81, 81, 81)")  
        footer_gradint.style.background = 'linear-gradient(to bottom, rgb(0, 0, 0), rgb(30, 30, 100), rgb(0, 42, 143))'
        scrolled()      
    }
}



btn_moon.addEventListener("click", btn_change_mod);  


let lastScrollY = 0;
let isHidden = false;

function scrolled() {
    const currentScrollY = window.scrollY;

    // بررسی اسکرول بالا یا پایین و جلوگیری از تغییرات مکرر
    if (currentScrollY > 20 && !isHidden) {
        nav.classList.add('scrolled');
        nav.style.boxShadow = '0 2px 5px var(--background-color-hover)';
        NewsBox.classList.add('hidden');
        nav.style.top = '0'
        isHidden = true;
    } else if (currentScrollY <= 20 && isHidden) {
        nav.classList.remove('scrolled');
        nav.style.boxShadow = 'none';
        NewsBox.classList.remove('hidden');
        nav.style.top = ''

        isHidden = false;
    }

    lastScrollY = currentScrollY;
}

// بهینه‌سازی با استفاده از requestAnimationFrame
window.addEventListener('scroll', () => {
    requestAnimationFrame(scrolled);
});



window.addEventListener("scroll", scrolled)

btnMenu.addEventListener("click", () => {  
    if (window.innerWidth <= 1024) {  
        if (menu.style.display === 'block') {
            menu.style.display = 'none';  
            ul.style.display = 'none'
        }else {  
            ul.style.display = 'flex'
            ul.style.flexDirection = 'column';
            menu.style.display = 'block'; 




            aLink.forEach(link => {  
                link.style.borderBottom = '1px solid gray';  
                link.style.padding = '10px 0px 10px 0px'
            });  
        }
    }
    
});

window.addEventListener("resize", () => {  
    if (window.innerWidth > 1024) {  
        menu.style.display = 'none'; 
        ul.style.display = 'none';  

        aLink.forEach(link => {  
            link.style.borderBottom = ''; // پاک کردن خط زیر  
            link.style.padding = ''; // پاک کردن padding  
        });  

    }  
});  








 

function show_description(title, description) {
    h3_my_description_service.innerHTML = title
    p_my_description_service.innerHTML = description
    p_my_description_service.classList.add("color_white")
    box_description.style.display = 'block'
    const box_blur = document.querySelector(".box_blur")
    box_blur.style.display ='flex'
    
    close_button.addEventListener("click", function() {
        box_description.style.display = 'none'
        box_blur.style.display = 'none'

        
    })

}
box_html.addEventListener("click", function() {
    show_description("ساخت وب با کد", "من یادگیری HTML, CSS و JavaScript را در خانه استارتاپ کرج آغاز کردم: من به ساخت وب‌سایت‌های شخصی و تک‌صفحه‌ای علاقه‌مندم و این پروژه‌ها همیشه برای من هیجان‌انگیز بوده‌اند. زمانی که تصمیم می‌گیرم یک وب‌سایت بسازم، معمولاً از ترکیب HTML، CSS و JavaScript استفاده می‌کنم. این تکنولوژی‌ها به من اجازه می‌دهند که ظاهر و احساسی که می‌خواهم وب‌سایتم داشته باشد را به راحتی پیاده‌سازی کنم. ساخت وب‌سایت‌های تک‌صفحه‌ای برای من به معنای ساده‌سازی تجربه کاربری است. به جای اینکه کاربران مجبور باشند بین چندین صفحه جابجا شوند، می‌توانم همه اطلاعات مورد نیاز را در یک صفحه جمع‌آوری کنم. این نوع طراحی به من این امکان را می‌دهد که با استفاده از انیمیشن‌ها و افکت‌های انتقال، تجربه‌ای جذاب و تعاملی ایجاد کنم. یکی از جنبه‌های مهم در ساخت این وب‌سایت‌ها، طراحی ریسپانسیو است. من همیشه سعی می‌کنم اطمینان حاصل کنم که وب‌سایت من در تمامی دستگاه‌ها و اندازه‌های صفحه نمایش به خوبی عمل کند. برای این کار از ابزارهایی مثل CSS Flexbox و Grid استفاده می‌کنم که به من کمک می‌کنند تا طرح‌بندی را به راحتی تنظیم کنم.")
})

box_wordpress.addEventListener("click", function() {
    show_description("ساخت وب با وردپرس", "من وردپرس رو از میهن وردپرس و ابزار وردپرس یاد گرفتم: من به ساخت وب‌سایت‌ها با استفاده از وردپرس علاقه‌مند هستم و این پلتفرم به من این امکان را می‌دهد که به راحتی وب‌سایت‌های حرفه‌ای و کاربرپسند ایجاد کنم. با یادگیری شیوه‌های مختلف صفحه‌بندی در وردپرس، توانسته‌ام طراحی‌های متنوعی را پیاده‌سازی کنم که به بهترین شکل نیازهای مشتریان و کاربران را برآورده می‌کند. من افزونه‌های مختلفی را یاد می‌گیرم که قابلیت‌های وب‌سایت را ارتقا دهند. به عنوان مثال، با استفاده از المنتور، می‌توانم طراحی‌های سفارشی و زیبایی بسازم بدون اینکه نیاز به کدنویسی زیادی داشته باشم. این ابزار به من این امکان را می‌دهد که با کشیدن و انداختن اجزا، وب‌سایت‌هایی بسازم که هرگز تصورش را نمی‌کردم. با دانش خود در زمینه‌ صفحه‌بندی و طراحی، توانسته‌ام وب‌سایت‌هایی ایجاد کنم که هم زیبا و هم کاربرپسند باشند. برای من، وردپرس نه تنها یک پلتفرم برای ساخت وب‌سایت است، بلکه یک ابزار قدرتمند برای به نمایش گذاشتن خلاقیت و مهارت‌هایم در طراحی وب به شمار می‌آید.")
})



box_animation.addEventListener("click", function() {
    show_description("انمیشن و موشن", "من ساخت انیمیشن با قالب آماده را به صورت خودآموز یاد گرفتم و با افراد حرفه‌ای در این حوزه در ارتباط هستم. من به استفاده از انیمیشن و موشن در طراحی وب‌سایت‌ها بسیار علاقه‌مند هستم. وقتی از قالب‌های آماده استفاده می‌کنم، می‌توانم به سادگی انیمیشن‌های جذابی را به وب‌سایت شما و معرفی سایت شما اضافه کنم. این قالب‌ها اغلب شامل انیمیشن‌های از پیش طراحی شده هستند که با یک یا دو کلیک می‌توان آن‌ها را فعال کرد. این ویژگی به من کمک می‌کند تا وب‌سایت‌هایی پویا و جذاب بسازم بدون اینکه نیاز به کدنویسی پیچیده داشته باشم. اما وقتی به دنبال انیمیشن‌ها و موشن‌های حرفه‌ای‌تری هستم، معمولاً با افرادی که در این زمینه تخصص دارند همکاری می‌کنم. این متخصصان می‌توانند انیمیشن‌های سفارشی و منحصر به فردی را طراحی کنند که به بهترین شکل با هویت برند شما هماهنگ باشد. این نوع انیمیشن‌ها می‌تواند تأثیر بزرگی بر روی کاربری بگذارد و جذابیت نمایش وب‌سایت شما و معرفی وب‌سایت شما را افزایش دهد.")
});

box_seo.addEventListener("click", function() {  
    show_description("سئو فرندلی", "من به طور خودآموز با سئو (بهینه‌سازی موتور جستجو) آشنا شده‌ام و از طریق استفاده از وردپرس و افزونه رنک مث، مهارت‌هایم را توسعه داده‌ام. در حال حاضر به دنبال ارتقاء رتبه وب‌سایت‌ها در نتایج جستجوی گوگل هستم. من در زمینه بهینه‌سازی محتوا، استفاده از کلمات کلیدی مرتبط و ایجاد لینک‌های داخلی مؤثر تجربه دارم. به عنوان یک فرد در حال یادگیری، همیشه به آخرین روندها و بهترین شیوه‌های سئو توجه دارم تا وب‌سایت‌هایم را بهبود بخشم. سئو یک فرایند پیچیده است که نیازمند دقت و توجه به جزئیات است. اما درک می‌کنم که برای دستیابی به نتایج بهتر، همکاری با متخصصان سئو نیز بسیار اهمیت دارد. این متخصصان می‌توانند با ارائه استراتژی‌های مناسب، به من کمک کنند تا در بهبود رتبه‌بندی و ترافیک وب‌سایت‌های خود موفق‌تر باشم.");  
});