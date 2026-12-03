/* ========================================
   Common Image Path
======================================== */

const IMAGE_PATH = "assets/images/websites/";


/* ========================================
   Pattern Categories
======================================== */

const PATTERN_CATEGORIES = {
    Main: ["Main", "Home", "Landing"],
    About: ["About", "Company", "Introduction", "History", "CEO"],
    Business: ["Business", "Service", "Solution", "Product"],
    Board: ["Notice", "News", "FAQ", "Archive"],
    Form: ["Apply", "Contact", "Inquiry", "Vote"],
    Gallery: ["Exhibition", "Gallery", "Portfolio"],
    Authentication: ["Login", "Signup", "Find Password"],
    "My Page": ["Mypage", "Profile", "Settings"],
    Etc: ["Privacy", "Terms", "Error"]
};


/* ========================================
   Website References
======================================== */

const sites = [
    {
        id: 0,
        name: "호빈문화재단",
        category: "문화·예술",
        url: "",
        folder: "호빈문화재단",

        // Typography
        fonts: {
            ko: "Pretendard",
            en: "Space Mono"
        },

        // Colors
        colors: [
                "#FFFFFF",
                "#000000",
                "#e2ff51",
                "#e5b5ff",
                "#febed6",
                "#f78059",
                "#e6f2ac",
                "#cdebf7",
                "#c7d5ff",
                "#f3cffb",
                "#a7e3a1",
                "#ffe881"
        ],

        // Screens
        screens: {
            Main: ["main.png"],
            About: ["about01.png", "about02.png"],
            Apply: ["apply01.png", "apply02.png"],
            Notice: ["notice01.png", "notice02.png", "notice03.png"],
            Vote: ["vote01.png", "vote02.png"],
            Exhibition: ["exhibition.png"],
            Archive: ["archive01.png", "archive02.png", "archive03.png", "archive04.png"],
            Privacy: ["privacy.png"],
            Login: ["login.png"],
            Signup: ["signup01.png", "signup02.png", "signup03.png", "signup04.png", "signup05.png", "signup06.png"],
            Mypage: ["mypage01.png", "mypage02.png", "mypage03.png", "mypage04.png", "mypage05.png"]
        }
    },
    {
        id: 1,
        name: "코오롱 워크웨어",
        category: "패션·의류",
        url: "",
        folder: "코오롱 워크웨어",

        // Typography
        fonts: {
            ko: "Pretendard",
            en: "BDO Grotesk"
        },

        // Colors
        colors: [
                "#000000",
                
        ],

        // Screens
        screens: {
            Main: ["main.png"],
            About: ["about.png"],
            Clients: ["clients.png"],
            Portfolio: ["portfolio01.png", "portfolio02.png"],
            Contact: ["contact.png"],
        }
    }
];