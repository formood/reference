/* ========================================
   Common Image Path
======================================== */

const IMAGE_PATH = "assets/images/websites/";


/* ========================================
   Pattern Categories
======================================== */

const PATTERN_CATEGORIES = {
    Main: ["Main", "Home", "Landing", "Intro", "Splash"],
    About: ["About", "Company", "Introduction", "Overview", "History", "CEO", "Greeting", "Vision", "Mission", "Values", "Brand", "Brand Story", "Identity", "Organization", "Team", "Clients", "Partners", "Awards", "Certification", "Location", "Directions", "ESG", "IR", "Careers", "Recruit"],
    Business: ["Business", "Service", "Solution", "Product", "Products", "Features", "Technology", "Platform", "Process", "Pricing", "Plans", "Comparison", "Product Detail", "Cart", "Checkout", "Order", "Payment", "Reservation"],
    Board: ["Notice", "News", "Newsroom", "Press", "Media", "Blog", "Article", "Magazine", "FAQ", "Q&A", "Archive", "Resources", "Download", "Community", "Review", "Event", "Announcement", "Board", "List", "Detail"],
    Form: ["Apply", "Application", "Contact", "Inquiry", "Consultation", "Request", "Quote", "Survey", "Vote", "Feedback", "Support", "Registration", "Subscription", "Newsletter", "Booking", "Form", "Complete"],
    Gallery: ["Exhibition", "Gallery", "Portfolio", "Project", "Projects", "Works", "Showcase", "Case Study", "References", "Collection", "Lookbook", "Photography", "Video", "Campaign", "Catalog"],
    Authentication: ["Login", "Logout", "Signup", "Sign In", "Sign Up", "Register", "Find ID", "Find Password", "Reset Password", "Verification", "Authentication", "Consent", "Onboarding"],
    "My Page": ["Mypage", "My Page", "My Account", "Account", "Profile", "Settings", "Dashboard", "Bookmarks", "Favorites", "Wishlist", "Order History", "Payment History", "Membership", "Points", "Coupons", "Notifications", "Withdrawal"],
    Etc: ["Privacy", "Privacy Policy", "Terms", "Terms of Service", "Cookie Policy", "Sitemap", "Search", "Search Results", "Error", "404", "500", "Maintenance", "Coming Soon", "Empty State", "Loading", "Popup", "Modal"]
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
            Main: ["main.webp"],
            About: ["about01.webp", "about02.webp"],
            Apply: ["apply01.webp", "apply02.webp"],
            Notice: ["notice01.webp", "notice02.webp", "notice03.webp"],
            Vote: ["vote01.webp", "vote02.webp"],
            Exhibition: ["exhibition.webp"],
            Archive: ["archive01.webp", "archive02.webp", "archive03.webp", "archive04.webp"],
            Privacy: ["privacy.webp"],
            Login: ["login.webp"],
            Signup: ["signup01.webp", "signup02.webp", "signup03.webp", "signup04.webp", "signup05.webp", "signup06.webp"],
            Mypage: ["mypage01.webp", "mypage02.webp", "mypage03.webp", "mypage04.webp", "mypage05.webp"]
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
            Main: ["main.webp"],
            About: ["about.webp"],
            Clients: ["clients.webp"],
            Portfolio: ["portfolio01.webp", "portfolio02.webp"],
            Contact: ["contact.webp"],
        }
    }
];