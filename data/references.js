
/* ========================================
   Common Image Path
======================================== */

const IMAGE_PATH = "assets/images/websites/";


/* ========================================
   Pattern Categories
======================================== */

const PATTERN_CATEGORIES = {
    Main: [
        "Main", "Home", "Landing", "Intro", "Splash"
    ],
    About: [
        "About", "Company", "Introduction", "Overview",
        "History", "CEO", "Greeting", "Vision", "Mission",
        "Values", "Brand", "Brand Story", "Identity",
        "Organization", "Team", "Clients", "Partners",
        "Awards", "Certification", "Location", "Directions",
        "ESG", "IR", "Careers", "Recruit"
    ],
    Business: [
        "Business", "Service", "Solution", "Product",
        "Products", "Features", "Technology", "Platform",
        "Process", "Pricing", "Plans", "Comparison",
        "Product List", "Product Detail", "Cart",
        "Checkout", "Order", "Payment", "Reservation"
    ],
    Board: [
        "Notice", "Notice List", "Notice Detail",
        "News", "Newsroom", "Newsroom List", "Newsroom Detail",
        "Press", "Media", "Blog", "Blog List", "Blog Detail",
        "Article", "Magazine", "FAQ", "Q&A",
        "Archive", "Archive List", "Archive Detail",
        "Resources", "Resources List", "Resources Detail",
        "Download", "Community", "Review", "Event",
        "Announcement", "Board", "List", "Detail"
    ],
    Form: [
        "Apply", "Application", "Application Guide",
        "Contact", "Inquiry", "Consultation", "Request",
        "Quote", "Survey", "Vote", "Feedback", "Support",
        "Registration", "Subscription", "Newsletter",
        "Booking", "Form", "Complete"
    ],
    Gallery: [
        "Exhibition", "Exhibition List", "Exhibition Detail",
        "Gallery", "Gallery List", "Gallery Detail",
        "Portfolio", "Project", "Projects", "Works",
        "Showcase", "Case Study", "References",
        "Collection", "Lookbook", "Photography",
        "Video", "Campaign", "Catalog"
    ],
    Authentication: [
        "Login", "Logout", "Signup", "Sign In", "Sign Up",
        "Register", "Find ID", "Find Password",
        "Reset Password", "Verification", "Authentication",
        "Consent", "Onboarding"
    ],
    "My Page": [
        "Mypage", "My Page", "My Account", "Account",
        "Profile", "Edit Profile", "Change Password",
        "Settings", "Dashboard", "Activity",
        "Application History", "Submission History",
        "Bookmarks", "Favorites", "Wishlist",
        "Order History", "Payment History",
        "Membership", "Points", "Coupons",
        "Notifications", "Withdrawal"
    ],
    Etc: [
        "Privacy", "Privacy Policy", "Terms",
        "Terms of Service", "Cookie Policy", "Sitemap",
        "Search", "Search Results", "Error", "404", "500",
        "Maintenance", "Coming Soon", "Empty State",
        "Loading", "Popup", "Modal"
    ]
};


/* ========================================
   Website References
======================================== */

const sites = [

    /* ----------------------------------------
       00. Next Art AI
    ---------------------------------------- */

    {
        id: 0,
        name: "Next Art AI",
        category: "문화·예술",
        url: "https://next-art-ai.com/ko",
        folder: "호반문화재단",

        // Typography
        fonts: {
            ko: "Pretendard",
            en: "Space Mono"
        },

        // Colors
        colors: [
            "#FFFFFF",
            "#000000",
            "#E2FF51",
            "#E5B5FF",
            "#FEBED6",
            "#F78059",
            "#E6F2AC",
            "#CDEBF7",
            "#C7D5FF",
            "#F3CFFB",
            "#A7E3A1",
            "#FFE881"
        ],

        // Screens
        screens: {

            // 메인
            Main: [
                {
                    file: "main.webp",
                    menu: "메인",
                    pattern: "메인",
                    title: "메인"
                }
            ],

            // 소개
            About: [
                {
                    file: "about01.webp",
                    menu: "소개",
                    pattern: "기업소개",
                    title: "Next Art AI 소개"
                },
                {
                    file: "about02.webp",
                    menu: "소개",
                    pattern: "기업소개",
                    title: "호반문화재단 소개"
                }
            ],

            // 출품
            Apply: [
                {
                    file: "apply01.webp",
                    menu: "출품",
                    pattern: "신청 안내",
                    title: "출품 안내"
                },
                {
                    file: "apply02.webp",
                    menu: "출품",
                    pattern: "신청하기",
                    title: "출품 신청"
                }
            ],

            // 공지사항
            Notice: [
                {
                    file: "notice01.webp",
                    menu: "공지사항",
                    pattern: "공지사항 목록",
                    title: "공지사항 목록"
                },
                {
                    file: "notice02.webp",
                    menu: "공지사항",
                    pattern: "공지사항 상세",
                    title: "공지사항 상세"
                },
                {
                    file: "notice03.webp",
                    menu: "공지사항",
                    pattern: "공지사항",
                    title: "공지사항"
                }
            ],

            // 투표
            Vote: [
                {
                    file: "vote01.webp",
                    menu: "투표",
                    pattern: "투표하기",
                    title: "투표 목록"
                },
                {
                    file: "vote02.webp",
                    menu: "투표",
                    pattern: "팝업·모달",
                    title: "투표 작품 상세"
                }
            ],

            // 전시
            Exhibition: [
                {
                    file: "exhibition.webp",
                    menu: "전시",
                    pattern: "전시",
                    title: "전시 안내"
                }
            ],

            // 아카이브
            Archive: [
                {
                    file: "archive01.webp",
                    menu: "아카이브",
                    pattern: "아카이브",
                    title: "아카이브"
                },
                {
                    file: "archive02.webp",
                    menu: "아카이브",
                    pattern: "아카이브",
                    title: "아카이브"
                },
                {
                    file: "archive03.webp",
                    menu: "아카이브",
                    pattern: "아카이브",
                    title: "아카이브"
                },
                {
                    file: "archive04.webp",
                    menu: "아카이브",
                    pattern: "아카이브",
                    title: "아카이브"
                }
            ],

            // 개인정보처리방침
            Privacy: [
                {
                    file: "privacy.webp",
                    menu: "개인정보처리방침",
                    pattern: "개인정보처리방침",
                    title: "개인정보처리방침"
                }
            ],

            // 로그인
            Login: [
                {
                    file: "login.webp",
                    menu: "로그인",
                    pattern: "로그인",
                    title: "로그인"
                }
            ],

            // 회원가입
            Signup: [
                {
                    file: "signup01.webp",
                    menu: "회원가입",
                    pattern: "회원가입",
                    title: "회원 유형 선택"
                },
                {
                    file: "signup02.webp",
                    menu: "회원가입",
                    pattern: "회원가입",
                    title: "회원 유형 선택"
                },
                {
                    file: "signup03.webp",
                    menu: "회원가입",
                    pattern: "약관동의",
                    title: "약관동의"
                },
                {
                    file: "signup04.webp",
                    menu: "회원가입",
                    pattern: "회원가입",
                    title: "회원정보 입력"
                },
                {
                    file: "signup05.webp",
                    menu: "회원가입",
                    pattern: "회원가입",
                    title: "회원정보 입력"
                },
                {
                    file: "signup06.webp",
                    menu: "회원가입",
                    pattern: "회원가입",
                    title: "회원가입 완료"
                }
            ],

            // 마이페이지
            Mypage: [
                {
                    file: "mypage01.webp",
                    menu: "마이페이지",
                    pattern: "마이페이지",
                    title: "마이페이지"
                },
                {
                    file: "mypage02.webp",
                    menu: "마이페이지",
                    pattern: "출품내역",
                    title: "출품내역"
                },
                {
                    file: "mypage03.webp",
                    menu: "마이페이지",
                    pattern: "회원정보 변경",
                    title: "회원정보 변경"
                },
                {
                    file: "mypage04.webp",
                    menu: "마이페이지",
                    pattern: "비밀번호 변경",
                    title: "비밀번호 변경"
                },
                {
                    file: "mypage05.webp",
                    menu: "마이페이지",
                    pattern: "마이페이지",
                    title: "마이페이지"
                }
            ]
        }
    },


    /* ----------------------------------------
       01. 코오롱 워크웨어
    ---------------------------------------- */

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
            "#000000"
        ],

        // Screens
        screens: {

            // 메인
            Main: [
                {
                    file: "main.webp",
                    menu: "메인",
                    pattern: "메인",
                    title: "메인"
                }
            ],

            // 소개
            About: [
                {
                    file: "about.webp",
                    menu: "소개",
                    pattern: "기업소개",
                    title: "기업소개"
                }
            ],

            // 고객사
            Clients: [
                {
                    file: "clients.webp",
                    menu: "고객사",
                    pattern: "고객사·파트너사",
                    title: "고객사"
                }
            ],

            // 포트폴리오
            Portfolio: [
                {
                    file: "portfolio01.webp",
                    menu: "포트폴리오",
                    pattern: "포트폴리오",
                    title: "포트폴리오 목록"
                },
                {
                    file: "portfolio02.webp",
                    menu: "포트폴리오",
                    pattern: "포트폴리오",
                    title: "포트폴리오 상세"
                }
            ],

            // 문의하기
            Contact: [
                {
                    file: "contact.webp",
                    menu: "문의하기",
                    pattern: "문의하기",
                    title: "문의하기"
                }
            ]
        }
    },
    {
        "id": 2,
        "name": "삼성 디자인",
        "category": "IT·소프트웨어",
        "url": "https://design.samsung.com/kr/main/",
        "folder": "삼성 디자인",
        "fonts": {
            "ko": "samsungSharpSansHeadKr",
            "en": "samsungSharpSansHeadKr"
        },
        "colors": [
            "#FFFFFF",
            "#000000"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "메인",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true
                }
            ],
            "Vision": [
                {
                    "file": "vision.webp",
                    "menu": "비전·미션",
                    "pattern": "비전·미션",
                    "title": "비전·미션",
                    "thumbnail": true
                }
            ],
            "Blog": [
                {
                    "file": "blog.webp",
                    "menu": "블로그",
                    "pattern": "블로그 목록",
                    "title": "블로그 목록",
                    "thumbnail": true
                },
                {
                    "file": "blog01.webp",
                    "menu": "블로그",
                    "pattern": "블로그 상세",
                    "title": "블로그 상세",
                    "thumbnail": true
                }
            ],
            "Newsroom": [
                {
                    "file": "newsroom.webp",
                    "menu": "뉴스룸",
                    "pattern": "뉴스룸 목록",
                    "title": "뉴스룸 목록",
                    "thumbnail": true
                },
                {
                    "file": "newsroom01.webp",
                    "menu": "뉴스룸",
                    "pattern": "뉴스룸 상세",
                    "title": "뉴스룸 상세",
                    "thumbnail": true
                }
            ],
            "Careers": [
                {
                    "file": "careers.webp",
                    "menu": "채용",
                    "pattern": "채용 목록",
                    "title": "채용 목록",
                    "thumbnail": true
                },
                {
                    "file": "careers01.webp",
                    "menu": "채용",
                    "pattern": "채용 상세",
                    "title": "채용 상세",
                    "thumbnail": true
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "기업소개",
                    "pattern": "기업소개",
                    "title": "기업소개",
                    "thumbnail": true
                }
            ],
            "Privacy": [
                {
                    "file": "privacy.webp",
                    "menu": "개인정보처리방침",
                    "pattern": "개인정보처리방침",
                    "title": "개인정보처리방침",
                    "thumbnail": true
                }
            ],
            "Search": [
                {
                    "file": "search.webp",
                    "menu": "검색",
                    "pattern": "검색",
                    "title": "검색",
                    "thumbnail": true
                }
            ]
        }
    },
    {
        "id": 3,
        "name": "대한제강",
        "category": "제조·산업",
        "url": "https://www.dhscorp.kr/",
        "folder": "대한제강",
        "fonts": {
            "ko": "Pretendard",
            "en": "Pretendard"
        },
        "colors": [
            "#000000",
            "#FF472D",
            "#FF4204"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "메인",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "기업소개",
                    "pattern": "기업소개",
                    "title": "기업소개",
                    "thumbnail": true
                }
            ],
            "History": [
                {
                    "file": "history.webp",
                    "menu": "연혁",
                    "pattern": "연혁",
                    "title": "연혁",
                    "thumbnail": true
                }
            ],
            "Location": [
                {
                    "file": "location.webp",
                    "menu": "Network",
                    "pattern": "오시는 길",
                    "title": "Network",
                    "thumbnail": true
                },
                {
                    "file": "location01.webp",
                    "menu": "Network",
                    "pattern": "오시는 길",
                    "title": "Network 상세",
                    "thumbnail": true
                }
            ],
            "Technology": [
                {
                    "file": "technology.webp",
                    "menu": "Technology",
                    "pattern": "기술 소개",
                    "title": "제강공정",
                    "thumbnail": true
                }
            ],
            "Product": [
                {
                    "file": "product.webp",
                    "menu": "Technology",
                    "pattern": "제품 소개",
                    "title": "제품 소개",
                    "thumbnail": true
                }
            ],
            "Awards": [
                {
                    "file": "awards.webp",
                    "menu": "Technology",
                    "pattern": "수상·인증",
                    "title": "인증현황",
                    "thumbnail": true
                }
            ],
            "ESG": [
                {
                    "file": "esg.webp",
                    "menu": "Sustainability",
                    "pattern": "지속가능경영",
                    "title": "환경에너지경영",
                    "thumbnail": true
                }
            ],
            "Careers": [
                {
                    "file": "careers.webp",
                    "menu": "Recruit",
                    "pattern": "채용 목록",
                    "title": "인사제도",
                    "thumbnail": true
                },
                {
                    "file": "careers01.webp",
                    "menu": "Recruit",
                    "pattern": "채용 목록",
                    "title": "직무소개",
                    "thumbnail": true
                },
                {
                    "file": "careers02.webp",
                    "menu": "Recruit",
                    "pattern": "채용 목록",
                    "title": "복리후",
                    "thumbnail": true
                },
                {
                    "file": "careers03.webp",
                    "menu": "Recruit",
                    "pattern": "채용 목록",
                    "title": "채용공지",
                    "thumbnail": true
                }
            ],
            "IR": [
                {
                    "file": "ir.webp",
                    "menu": "IR",
                    "pattern": "경영공시",
                    "title": "공시정보",
                    "thumbnail": true
                },
                {
                    "file": "ir01.webp",
                    "menu": "IR",
                    "pattern": "경영공시",
                    "title": "재무상태",
                    "thumbnail": true
                },
                {
                    "file": "ir02.webp",
                    "menu": "IR",
                    "pattern": "경영공시",
                    "title": "결산공고",
                    "thumbnail": true
                },
                {
                    "file": "ir03.webp",
                    "menu": "IR",
                    "pattern": "경영공시",
                    "title": "결산공고 상세",
                    "thumbnail": true
                }
            ]
        }
    },
    {
        "id": 4,
        "name": "카카오헬스케어",
        "category": "의료·헬스케어",
        "url": "https://kakaohealthcare.com/",
        "folder": "카카오헬스케어",
        "fonts": {
            "ko": "Pretendard",
            "en": "Poppins"
        },
        "colors": [
            "#000000"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "메인",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "소개",
                    "pattern": "기업소개",
                    "title": "회사소개",
                    "thumbnail": true
                }
            ],
            "History": [
                {
                    "file": "history.webp",
                    "menu": "소개",
                    "pattern": "연혁",
                    "title": "연혁",
                    "thumbnail": true
                }
            ],
            "Location": [
                {
                    "file": "location.webp",
                    "menu": "소개",
                    "pattern": "오시는 길",
                    "title": "오시는 길",
                    "thumbnail": true
                }
            ],
            "Awards": [
                {
                    "file": "awards.webp",
                    "menu": "소개",
                    "pattern": "수상·인증",
                    "title": "정보보호 현황",
                    "thumbnail": true
                }
            ],
            "Business": [
                {
                    "file": "business.webp",
                    "menu": "사업영역",
                    "pattern": "사업소개",
                    "title": "Virtual Care",
                    "thumbnail": true
                }
            ],
            "ESG": [
                {
                    "file": "esg.webp",
                    "menu": "ESG 경영",
                    "pattern": "지속가능경영",
                    "title": "경영 정책",
                    "thumbnail": true
                },
                {
                    "file": "esg01.webp",
                    "menu": "ESG 경영",
                    "pattern": "지속가능경영",
                    "title": "경영 성과",
                    "thumbnail": true
                }
            ],
            "Newsroom": [
                {
                    "file": "newsroom.webp",
                    "menu": "뉴스",
                    "pattern": "뉴스룸 목록",
                    "title": "뉴스 목록",
                    "thumbnail": true
                },
                {
                    "file": "newsroom01.webp",
                    "menu": "뉴스",
                    "pattern": "뉴스룸 상세",
                    "title": "뉴스 상세",
                    "thumbnail": true
                }
            ]
        }
    }

];
