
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
        "id": 0,
        "name": "Next Art AI",
        "category": "문화·예술",
        "url": "https://next-art-ai.com/ko",
        "folder": "호반문화재단",
        "fonts": {
            "ko": "Pretendard",
            "en": "Space Mono"
        },
        "colors": [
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
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "HOME",
                    "pattern": "메인",
                    "title": "메인",
                    "bookmarkIndex": 0
                }
            ],
            "About": [
                {
                    "file": "about02.webp",
                    "menu": "ABOUT",
                    "pattern": "기업소개",
                    "title": "호반문화재단",
                    "bookmarkIndex": 2
                },
                {
                    "file": "about01.webp",
                    "menu": "ABOUT",
                    "pattern": "브랜드 소개",
                    "title": "Next Art AI",
                    "bookmarkIndex": 1
                }
            ],
            "Notice": [
                {
                    "file": "notice01.webp",
                    "menu": "NOTICE",
                    "pattern": "공지사항",
                    "title": "Notice(소식)",
                    "type": "목록",
                    "bookmarkIndex": 5
                },
                {
                    "file": "notice02.webp",
                    "menu": "NOTICE",
                    "pattern": "공지사항",
                    "title": "Notice(소식)",
                    "type": "상세",
                    "bookmarkIndex": 6
                },
                {
                    "file": "notice03.webp",
                    "menu": "NOTICE",
                    "pattern": "FAQ",
                    "title": "FAQ(자주묻는질문)",
                    "bookmarkIndex": 7
                }
            ],
            "Exhibition": [
                {
                    "file": "exhibition.webp",
                    "menu": "EXHIBITION",
                    "pattern": "전시",
                    "title": "Exhibition",
                    "bookmarkIndex": 10
                },
                {
                    "file": "exhibition01.webp",
                    "menu": "EXHIBITION",
                    "pattern": "전시",
                    "title": "Exhibition",
                    "bookmarkIndex": 28,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "exhibition02.webp",
                    "menu": "EXHIBITION",
                    "pattern": "전시",
                    "title": "Exhibition",
                    "bookmarkIndex": 29,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Popup_2": [
                {
                    "file": "popup01.webp",
                    "menu": "EXHIBITION",
                    "pattern": "전시",
                    "title": "Exhibition",
                    "bookmarkIndex": 31,
                    "thumbnail": true,
                    "type": "상세",
                    "form": "드롭다운"
                }
            ],
            "Archive": [
                {
                    "file": "archive01.webp",
                    "menu": "ARCHIVE",
                    "pattern": "아카이브",
                    "title": "History(지난 어워드)",
                    "bookmarkIndex": 11,
                    "type": "목록"
                },
                {
                    "file": "archive02.webp",
                    "menu": "ARCHIVE",
                    "pattern": "아카이브",
                    "title": "History(지난 어워드)",
                    "bookmarkIndex": 12,
                    "type": "상세"
                },
                {
                    "file": "archive03.webp",
                    "menu": "ARCHIVE",
                    "pattern": "아카이브",
                    "title": "Winners",
                    "bookmarkIndex": 13,
                    "type": "목록"
                },
                {
                    "file": "archive04.webp",
                    "menu": "ARCHIVE",
                    "pattern": "아카이브",
                    "title": "Winners",
                    "bookmarkIndex": 14,
                    "type": "상세"
                }
            ],
            "Popup": [
                {
                    "file": "popup.webp",
                    "menu": "APPLY",
                    "pattern": "신청",
                    "title": "출품 접수 마감",
                    "bookmarkIndex": 30,
                    "thumbnail": true,
                    "form": "팝업·모달"
                }
            ],
            "Apply": [
                {
                    "file": "apply01.webp",
                    "menu": "APPLY",
                    "pattern": "신청",
                    "title": "Overview",
                    "bookmarkIndex": 3,
                    "type": "상세"
                },
                {
                    "file": "apply02.webp",
                    "menu": "APPLY",
                    "pattern": "신청",
                    "title": "Apply(출품하기)",
                    "type": "입력",
                    "bookmarkIndex": 4
                }
            ],
            "Vote": [
                {
                    "file": "vote01.webp",
                    "menu": "VOTE",
                    "pattern": "투표",
                    "title": "Vote(투표하기)",
                    "type": "목록",
                    "bookmarkIndex": 8
                }
            ],
            "Vote_2": [
                {
                    "file": "vote02.webp",
                    "menu": "VOTE",
                    "pattern": "투표",
                    "title": "Vote(투표하기)",
                    "bookmarkIndex": 9,
                    "type": "목록",
                    "form": "드로어"
                }
            ],
            "Login": [
                {
                    "file": "login.webp",
                    "menu": "LOGIN",
                    "pattern": "로그인",
                    "title": "로그인",
                    "type": "입력",
                    "bookmarkIndex": 16
                }
            ],
            "Signup": [
                {
                    "file": "signup01.webp",
                    "menu": "Sign Up",
                    "pattern": "회원가입",
                    "title": "회원 유형 선택",
                    "bookmarkIndex": 17
                },
                {
                    "file": "signup02.webp",
                    "menu": "Sign Up",
                    "pattern": "회원가입",
                    "title": "회원 유형 선택",
                    "bookmarkIndex": 18
                },
                {
                    "file": "signup04.webp",
                    "menu": "Sign Up",
                    "pattern": "회원가입",
                    "title": "회원정보 입력",
                    "type": "입력",
                    "bookmarkIndex": 20
                },
                {
                    "file": "signup05.webp",
                    "menu": "Sign Up",
                    "pattern": "회원가입",
                    "title": "회원정보 입력",
                    "type": "입력",
                    "bookmarkIndex": 21
                },
                {
                    "file": "signup06.webp",
                    "menu": "Sign Up",
                    "pattern": "회원가입",
                    "title": "회원가입 완료",
                    "type": "완료",
                    "bookmarkIndex": 22
                },
                {
                    "file": "signup03.webp",
                    "menu": "Sign Up",
                    "pattern": "약관동의",
                    "title": "약관동의",
                    "bookmarkIndex": 19
                }
            ],
            "Mypage": [
                {
                    "file": "mypage01.webp",
                    "menu": "My page",
                    "pattern": "마이페이지",
                    "title": "마이페이지",
                    "bookmarkIndex": 23
                },
                {
                    "file": "mypage03.webp",
                    "menu": "My page",
                    "pattern": "회원정보",
                    "title": "계정 정보 변경",
                    "type": "입력",
                    "bookmarkIndex": 25
                },
                {
                    "file": "mypage04.webp",
                    "menu": "My page",
                    "pattern": "회원정보",
                    "title": "비밀번호 변경",
                    "type": "입력",
                    "bookmarkIndex": 26
                },
                {
                    "file": "mypage02.webp",
                    "menu": "My page",
                    "pattern": "활동내역",
                    "title": "내 출품 내역",
                    "bookmarkIndex": 24
                },
                {
                    "file": "mypage05.webp",
                    "menu": "My page",
                    "pattern": "회원탈퇴",
                    "title": "회원탈퇴",
                    "bookmarkIndex": 27
                }
            ],
            "Privacy": [
                {
                    "file": "privacy.webp",
                    "menu": "PRIVACY",
                    "pattern": "개인정보처리방침",
                    "title": "Privacy Policy",
                    "bookmarkIndex": 15
                }
            ],
            "Terms": [
                {
                    "file": "terms.webp",
                    "menu": "TERMS",
                    "pattern": "이용약관",
                    "title": "Terms of Use",
                    "bookmarkIndex": 32,
                    "thumbnail": true
                }
            ]
        },
        "nextBookmarkIndex": 33
    },

    /* ----------------------------------------
       01. 코오롱 워크웨어
    ---------------------------------------- */
    {
        "id": 1,
        "name": "코오롱 워크웨어",
        "category": "패션·뷰티",
        "url": "https://www.kolonworkwear.com/",
        "folder": "코오롱 워크웨어",
        "fonts": {
            "ko": "Pretendard",
            "en": "BDO Grotesk"
        },
        "colors": [
            "#000000"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "Home",
                    "pattern": "메인",
                    "title": "메인",
                    "bookmarkIndex": 0
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "About",
                    "pattern": "브랜드 소개",
                    "title": "About",
                    "bookmarkIndex": 1
                }
            ],
            "Clients": [
                {
                    "file": "clients.webp",
                    "menu": "Clients",
                    "pattern": "고객사·파트너사",
                    "title": "Clients",
                    "bookmarkIndex": 2
                }
            ],
            "Portfolio": [
                {
                    "file": "portfolio01.webp",
                    "menu": "Portfolio",
                    "pattern": "포트폴리오",
                    "title": "Portfolio",
                    "type": "목록",
                    "bookmarkIndex": 3
                },
                {
                    "file": "portfolio02.webp",
                    "menu": "Portfolio",
                    "pattern": "포트폴리오",
                    "title": "Portfolio",
                    "type": "상세",
                    "bookmarkIndex": 4,
                    "form": "팝업·모달"
                }
            ],
            "Contact": [
                {
                    "file": "contact.webp",
                    "menu": "Contact",
                    "pattern": "문의",
                    "title": "Contact",
                    "type": "입력",
                    "bookmarkIndex": 5
                }
            ]
        },
        "nextBookmarkIndex": 6
    },

    /* ----------------------------------------
       02. 삼성 디자인
    ---------------------------------------- */
    {
        "id": 2,
        "name": "삼성 디자인",
        "category": "IT·테크",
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
                    "menu": "Home",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true,
                    "bookmarkIndex": 0
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "About",
                    "pattern": "기업소개",
                    "title": "About",
                    "thumbnail": true,
                    "bookmarkIndex": 8
                }
            ],
            "Vision": [
                {
                    "file": "vision.webp",
                    "menu": "Vision",
                    "pattern": "비전·미션",
                    "title": "Vision",
                    "thumbnail": true,
                    "bookmarkIndex": 1
                }
            ],
            "Careers": [
                {
                    "file": "careers.webp",
                    "menu": "Career",
                    "pattern": "채용공고",
                    "title": "Career",
                    "thumbnail": true,
                    "type": "목록",
                    "bookmarkIndex": 6
                },
                {
                    "file": "careers01.webp",
                    "menu": "Career",
                    "pattern": "채용공고",
                    "title": "Career",
                    "thumbnail": true,
                    "type": "상세",
                    "bookmarkIndex": 7
                }
            ],
            "Newsroom": [
                {
                    "file": "newsroom.webp",
                    "menu": "News",
                    "pattern": "뉴스",
                    "title": "News",
                    "thumbnail": true,
                    "type": "목록",
                    "bookmarkIndex": 4
                },
                {
                    "file": "newsroom01.webp",
                    "menu": "News",
                    "pattern": "뉴스",
                    "title": "News",
                    "thumbnail": true,
                    "type": "상세",
                    "bookmarkIndex": 5
                }
            ],
            "Blog": [
                {
                    "file": "blog.webp",
                    "menu": "Stories",
                    "pattern": "스토리",
                    "title": "Stories",
                    "thumbnail": true,
                    "type": "목록",
                    "bookmarkIndex": 2
                },
                {
                    "file": "blog01.webp",
                    "menu": "Stories",
                    "pattern": "스토리",
                    "title": "Stories",
                    "thumbnail": true,
                    "type": "상세",
                    "bookmarkIndex": 3
                }
            ],
            "Search": [
                {
                    "file": "search.webp",
                    "menu": "검색",
                    "pattern": "검색",
                    "title": "검색",
                    "thumbnail": true,
                    "bookmarkIndex": 10,
                    "type": "입력"
                }
            ],
            "Privacy": [
                {
                    "file": "privacy.webp",
                    "menu": "개인정보처리방침",
                    "pattern": "개인정보처리방침",
                    "title": "개인정보처리방침",
                    "thumbnail": true,
                    "bookmarkIndex": 9
                }
            ]
        },
        "nextBookmarkIndex": 11
    },

    /* ----------------------------------------
       03. 대한제강
    ---------------------------------------- */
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
                    "menu": "Home",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true,
                    "bookmarkIndex": 0
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "About",
                    "pattern": "기업소개",
                    "title": "Company",
                    "thumbnail": true,
                    "bookmarkIndex": 1
                }
            ],
            "History": [
                {
                    "file": "history01.webp",
                    "menu": "About",
                    "pattern": "연혁",
                    "title": "History",
                    "bookmarkIndex": 17,
                    "thumbnail": true
                }
            ],
            "Awards": [
                {
                    "file": "awards.webp",
                    "menu": "Technology",
                    "pattern": "수상·인증",
                    "title": "인증현황",
                    "thumbnail": true,
                    "bookmarkIndex": 7
                }
            ],
            "Location": [
                {
                    "file": "location02.webp",
                    "menu": "About",
                    "pattern": "사업장 안내",
                    "title": "Network",
                    "bookmarkIndex": 18,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "location03.webp",
                    "menu": "About",
                    "pattern": "사업장 안내",
                    "title": "Network",
                    "bookmarkIndex": 19,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Technology": [
                {
                    "file": "technology.webp",
                    "menu": "Technology",
                    "pattern": "기술",
                    "title": "제강공정",
                    "thumbnail": true,
                    "bookmarkIndex": 5
                },
                {
                    "file": "technology01.webp",
                    "menu": "Technology",
                    "pattern": "기술",
                    "title": "압연공정",
                    "bookmarkIndex": 20,
                    "thumbnail": true
                }
            ],
            "Product": [
                {
                    "file": "product.webp",
                    "menu": "Technology",
                    "pattern": "제품",
                    "title": "제품소개",
                    "thumbnail": true,
                    "bookmarkIndex": 6
                }
            ],
            "ESG": [
                {
                    "file": "esg.webp",
                    "menu": "Sustainability",
                    "pattern": "ESG",
                    "title": "환경에너지경영",
                    "thumbnail": true,
                    "bookmarkIndex": 8
                }
            ],
            "Screen": [
                {
                    "file": "screen.webp",
                    "menu": "Sustainability",
                    "pattern": "ESG",
                    "title": "안전보건경영",
                    "bookmarkIndex": 21,
                    "thumbnail": true
                },
                {
                    "file": "screen01.webp",
                    "menu": "Sustainability",
                    "pattern": "ESG",
                    "title": "품질경영",
                    "bookmarkIndex": 22,
                    "thumbnail": true
                },
                {
                    "file": "screen02.webp",
                    "menu": "Sustainability",
                    "pattern": "ESG",
                    "title": "준법경영",
                    "bookmarkIndex": 23,
                    "thumbnail": true
                },
                {
                    "file": "screen03.webp",
                    "menu": "Sustainability",
                    "pattern": "ESG",
                    "title": "인권경영",
                    "bookmarkIndex": 24,
                    "thumbnail": true
                }
            ],
            "IR": [
                {
                    "file": "ir.webp",
                    "menu": "IR",
                    "pattern": "IR",
                    "title": "공시정보",
                    "thumbnail": true,
                    "bookmarkIndex": 13
                },
                {
                    "file": "ir01.webp",
                    "menu": "IR",
                    "pattern": "IR",
                    "title": "재무상태표",
                    "thumbnail": true,
                    "bookmarkIndex": 14
                },
                {
                    "file": "ir02.webp",
                    "menu": "IR",
                    "pattern": "IR",
                    "title": "결산공고",
                    "thumbnail": true,
                    "bookmarkIndex": 15,
                    "type": "목록"
                },
                {
                    "file": "ir03.webp",
                    "menu": "IR",
                    "pattern": "IR",
                    "title": "결산공고",
                    "thumbnail": true,
                    "type": "상세",
                    "bookmarkIndex": 16
                }
            ],
            "Screen_2": [
                {
                    "file": "screen04.webp",
                    "menu": "IR",
                    "pattern": "IR",
                    "title": "실적보고서",
                    "bookmarkIndex": 25,
                    "thumbnail": true
                }
            ],
            "Careers": [
                {
                    "file": "careers.webp",
                    "menu": "Recruit",
                    "pattern": "인사제도",
                    "title": "인사제도",
                    "thumbnail": true,
                    "bookmarkIndex": 9
                },
                {
                    "file": "careers01.webp",
                    "menu": "Recruit",
                    "pattern": "직무소개",
                    "title": "직무소개",
                    "thumbnail": true,
                    "bookmarkIndex": 10
                },
                {
                    "file": "careers02.webp",
                    "menu": "Recruit",
                    "pattern": "복리후생",
                    "title": "복리후생",
                    "thumbnail": true,
                    "bookmarkIndex": 11
                },
                {
                    "file": "careers03.webp",
                    "menu": "Recruit",
                    "pattern": "채용공고",
                    "title": "채용공지",
                    "thumbnail": true,
                    "type": "목록",
                    "bookmarkIndex": 12
                }
            ]
        },
        "nextBookmarkIndex": 26
    },

    /* ----------------------------------------
       04. 카카오헬스케어
    ---------------------------------------- */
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
            "#FFE500",
            "#FFC300",
            "#FF9C00",
            "#282828"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "Home",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true,
                    "bookmarkIndex": 0
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "소개",
                    "pattern": "기업소개",
                    "title": "회사소개",
                    "thumbnail": true,
                    "bookmarkIndex": 1
                }
            ],
            "History": [
                {
                    "file": "history.webp",
                    "menu": "소개",
                    "pattern": "연혁",
                    "title": "연혁",
                    "thumbnail": true,
                    "bookmarkIndex": 2
                }
            ],
            "Location": [
                {
                    "file": "location.webp",
                    "menu": "소개",
                    "pattern": "오시는 길",
                    "title": "오시는 길",
                    "thumbnail": true,
                    "bookmarkIndex": 3
                }
            ],
            "Business": [
                {
                    "file": "business.webp",
                    "menu": "사업영역",
                    "pattern": "사업",
                    "title": "Virtual Care",
                    "thumbnail": true,
                    "bookmarkIndex": 5
                }
            ],
            "ESG": [
                {
                    "file": "esg.webp",
                    "menu": "ESG 경영",
                    "pattern": "ESG",
                    "title": "경영 정책",
                    "thumbnail": true,
                    "bookmarkIndex": 6
                },
                {
                    "file": "esg01.webp",
                    "menu": "ESG 경영",
                    "pattern": "ESG",
                    "title": "경영 성과",
                    "thumbnail": true,
                    "bookmarkIndex": 7
                }
            ],
            "Awards": [
                {
                    "file": "awards.webp",
                    "menu": "소개",
                    "pattern": "정보보호",
                    "title": "정보보호 현황",
                    "thumbnail": true,
                    "bookmarkIndex": 4
                }
            ],
            "Newsroom": [
                {
                    "file": "newsroom.webp",
                    "menu": "뉴스",
                    "pattern": "뉴스",
                    "title": "뉴스",
                    "thumbnail": true,
                    "type": "목록",
                    "bookmarkIndex": 8
                },
                {
                    "file": "newsroom01.webp",
                    "menu": "뉴스",
                    "pattern": "뉴스",
                    "title": "뉴스",
                    "thumbnail": true,
                    "type": "상세",
                    "bookmarkIndex": 9
                }
            ],
            "Privacy": [
                {
                    "file": "privacy.webp",
                    "menu": "영상정보처리기기 운영·관리 방침",
                    "pattern": "개인정보처리방침",
                    "title": "영상정보처리기기 운영·관리 방침",
                    "thumbnail": true,
                    "bookmarkIndex": 10
                }
            ]
        },
        "nextBookmarkIndex": 11
    },
    {
        "id": 5,
        "name": "구찌오스트리아",
        "category": "식품·외식",
        "url": "https://www.gucciosteria.com/ko/seoul",
        "folder": "구찌오스트리아",
        "fonts": {
            "ko": "Gucci Sans Pro / Gucci Serif",
            "en": "Gucci Sans Pro / Gucci Serif"
        },
        "colors": [
            "#143f2b"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "Home",
                    "pattern": "메인",
                    "title": "메인",
                    "thumbnail": true,
                    "bookmarkIndex": 0
                }
            ],
            "About": [
                {
                    "file": "about.webp",
                    "menu": "ABOUT",
                    "pattern": "기업소개",
                    "title": "ABOUT",
                    "bookmarkIndex": 9,
                    "thumbnail": true
                }
            ],
            "Greeting": [
                {
                    "file": "greeting.webp",
                    "menu": "CHEF",
                    "pattern": "인사말",
                    "title": "셰프소개",
                    "thumbnail": true,
                    "bookmarkIndex": 1
                }
            ],
            "Product": [
                {
                    "file": "product.webp",
                    "menu": "MENU",
                    "pattern": "제품",
                    "title": "MENU",
                    "type": "목록",
                    "thumbnail": true,
                    "bookmarkIndex": 3
                },
                {
                    "file": "product01.webp",
                    "menu": "MENU",
                    "pattern": "제품",
                    "title": "아라카르트",
                    "type": "상세",
                    "thumbnail": true,
                    "bookmarkIndex": 4
                }
            ],
            "Contact": [
                {
                    "file": "contact.webp",
                    "menu": "CONTACT",
                    "pattern": "문의",
                    "title": "CONTACT",
                    "thumbnail": true,
                    "bookmarkIndex": 2
                }
            ],
            "Product_2": [
                {
                    "file": "product02.webp",
                    "menu": "SHOP",
                    "pattern": "상품",
                    "title": "FOOD&SPIRITS",
                    "type": "목록",
                    "thumbnail": true,
                    "bookmarkIndex": 5
                },
                {
                    "file": "product03.webp",
                    "menu": "SHOP",
                    "pattern": "상품",
                    "title": "FOOD&SPIRITS",
                    "type": "상세",
                    "thumbnail": true,
                    "bookmarkIndex": 6
                },
                {
                    "file": "product04.webp",
                    "menu": "SHOP",
                    "pattern": "상품",
                    "title": "EXPERIENCES",
                    "type": "목록",
                    "thumbnail": true,
                    "bookmarkIndex": 7
                },
                {
                    "file": "product05.webp",
                    "menu": "SHOP",
                    "pattern": "상품",
                    "title": "EXPERIENCES",
                    "type": "상세",
                    "thumbnail": true,
                    "bookmarkIndex": 8
                }
            ]
        },
        "nextBookmarkIndex": 10
    },
    {
        "id": 6,
        "name": "굿닥",
        "category": "의료·헬스케어",
        "url": "https://www.goodoc.co.kr/",
        "folder": "굿닥",
        "fonts": {
            "ko": "Pretendard",
            "en": "Pretendard"
        },
        "colors": [
            "#6de1af",
            "#479dff",
            "#0e4ba0",
            "#a8aebd",
            "#16181d"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "홈",
                    "pattern": "메인",
                    "title": "홈",
                    "bookmarkIndex": 0,
                    "thumbnail": true
                }
            ],
            "Popup": [
                {
                    "file": "popup.webp",
                    "menu": "홈",
                    "pattern": "메인",
                    "title": "비대면진료 안내",
                    "bookmarkIndex": 22,
                    "thumbnail": true,
                    "form": "팝업·모달"
                }
            ],
            "Service": [
                {
                    "file": "service.webp",
                    "menu": "비대면 진료",
                    "pattern": "서비스",
                    "title": "비대면 진료 안내",
                    "bookmarkIndex": 1,
                    "thumbnail": true
                }
            ],
            "Notice": [
                {
                    "file": "notice.webp",
                    "menu": "공지사항",
                    "pattern": "공지사항",
                    "title": "공지사항",
                    "bookmarkIndex": 3,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "notice01.webp",
                    "menu": "공지사항",
                    "pattern": "공지사항",
                    "title": "공지사항",
                    "bookmarkIndex": 4,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Blog": [
                {
                    "file": "blog.webp",
                    "menu": "굿케어",
                    "pattern": "스토리",
                    "title": "건강 매거진",
                    "bookmarkIndex": 5,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "blog01.webp",
                    "menu": "굿케어",
                    "pattern": "스토리",
                    "title": "건강 매거진",
                    "bookmarkIndex": 6,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Blog_2": [
                {
                    "file": "blog02.webp",
                    "menu": "굿케어",
                    "pattern": "정보 안내",
                    "title": "우리동네 백신정보",
                    "bookmarkIndex": 7,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "blog03.webp",
                    "menu": "굿케어",
                    "pattern": "정보 안내",
                    "title": "우리동네 백신정보",
                    "bookmarkIndex": 8,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Search": [
                {
                    "file": "search06.webp",
                    "menu": "굿케어",
                    "pattern": "정보 안내",
                    "title": "질병 사전",
                    "bookmarkIndex": 17,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "search07.webp",
                    "menu": "굿케어",
                    "pattern": "정보 안내",
                    "title": "굿케어",
                    "bookmarkIndex": 18,
                    "type": "상세",
                    "thumbnail": true
                },
                {
                    "file": "search04.webp",
                    "menu": "굿케어",
                    "pattern": "정보 안내",
                    "title": "의약품 찾기",
                    "bookmarkIndex": 15,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "search05.webp",
                    "menu": "굿케어",
                    "pattern": "정보 안내",
                    "title": "의약품 찾기",
                    "bookmarkIndex": 16,
                    "type": "상세",
                    "thumbnail": true
                },
                {
                    "file": "search.webp",
                    "menu": "병원 찾기",
                    "pattern": "검색",
                    "title": "병원 찾기",
                    "bookmarkIndex": 11,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "search01.webp",
                    "menu": "병원 찾기",
                    "pattern": "검색",
                    "title": "병원 찾기",
                    "bookmarkIndex": 12,
                    "type": "상세",
                    "thumbnail": true
                },
                {
                    "file": "search02.webp",
                    "menu": "심야 어린이병원",
                    "pattern": "검색",
                    "title": "심야 어린이병원",
                    "bookmarkIndex": 13,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "search03.webp",
                    "menu": "심야 어린이병원",
                    "pattern": "검색",
                    "title": "심야 어린이병원",
                    "bookmarkIndex": 14,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Popup_2": [
                {
                    "file": "popup01.webp",
                    "menu": "병원 찾기",
                    "pattern": "뷰어",
                    "title": "지역 선택",
                    "bookmarkIndex": 23,
                    "thumbnail": true,
                    "form": "팝업·모달",
                    "type": "상세"
                },
                {
                    "file": "popup02.webp",
                    "menu": "병원 찾기",
                    "pattern": "뷰어",
                    "title": "진료과 선택",
                    "bookmarkIndex": 24,
                    "thumbnail": true,
                    "form": "팝업·모달",
                    "type": "상세"
                }
            ],
            "Service_2": [
                {
                    "file": "service01.webp",
                    "menu": "비대면 진료",
                    "pattern": "신청",
                    "title": "비대면 진료 신청",
                    "bookmarkIndex": 2,
                    "type": "입력",
                    "thumbnail": true
                }
            ],
            "FAQ": [
                {
                    "file": "faq.webp",
                    "menu": "24시간 건강톡",
                    "pattern": "상담",
                    "title": "24시간 건강톡",
                    "bookmarkIndex": 9,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "faq01.webp",
                    "menu": "24시간 건강톡",
                    "pattern": "상담",
                    "title": "24시간 건강톡",
                    "bookmarkIndex": 10,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Consultation": [
                {
                    "file": "consultation.webp",
                    "menu": "상담하기",
                    "pattern": "상담",
                    "title": "성장 클리닉",
                    "bookmarkIndex": 19,
                    "thumbnail": true
                },
                {
                    "file": "consultation01.webp",
                    "menu": "상담하기",
                    "pattern": "상담",
                    "title": "발달 클리닉",
                    "bookmarkIndex": 20,
                    "thumbnail": true
                }
            ],
            "Login": [
                {
                    "file": "login.webp",
                    "menu": "로그인/가입",
                    "pattern": "로그인",
                    "title": "로그인/가입",
                    "bookmarkIndex": 21,
                    "thumbnail": true,
                    "form": "팝업·모달"
                }
            ]
        },
        "nextBookmarkIndex": 25
    },
    {
        "id": 7,
        "name": "세이프유",
        "category": "제조·산업",
        "url": "https://upleat-safeu.com/",
        "folder": "세이프",
        "fonts": {
            "ko": "Pretendard",
            "en": "Pretendard"
        },
        "colors": [
            "#FF5000",
            "#FF9D14",
            "#EDFF00",
            "#74C40B",
            "#AFC804",
            "#B7CF12",
            "#BBD600"
        ],
        "screens": {
            "Main": [
                {
                    "file": "main.webp",
                    "menu": "Home",
                    "pattern": "메인",
                    "title": "Home",
                    "bookmarkIndex": 0,
                    "thumbnail": true
                }
            ],
            "Landing": [
                {
                    "file": "landing.webp",
                    "menu": "스마트 안전장비 THINGS",
                    "pattern": "랜딩페이지",
                    "title": "스마트 안전장비 THINGS",
                    "bookmarkIndex": 1,
                    "thumbnail": true
                },
                {
                    "file": "landing01.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "랜딩페이지",
                    "title": "AI 안전관리 솔루션 WORKS (1)",
                    "bookmarkIndex": 2,
                    "thumbnail": true
                },
                {
                    "file": "landing02.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "랜딩페이지",
                    "title": "AI 안전관리 솔루션 WORKS (2)",
                    "bookmarkIndex": 3,
                    "thumbnail": true
                }
            ],
            "Solution": [
                {
                    "file": "solution.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "솔루션",
                    "title": "프로모션 팝업",
                    "bookmarkIndex": 4,
                    "form": "팝업·모달",
                    "thumbnail": true
                },
                {
                    "file": "solution01.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "솔루션",
                    "title": "건설",
                    "bookmarkIndex": 5,
                    "type": "상세",
                    "thumbnail": true
                },
                {
                    "file": "solution02.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "솔루션",
                    "title": "AI 위험성평가",
                    "bookmarkIndex": 6,
                    "type": "상세",
                    "thumbnail": true
                },
                {
                    "file": "solution03.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "솔루션",
                    "title": "한랭 질환 관리",
                    "bookmarkIndex": 7,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Product": [
                {
                    "file": "product.webp",
                    "menu": "스마트 안전장비 THINGS",
                    "pattern": "제품",
                    "title": "스마트 턱끈센서",
                    "bookmarkIndex": 8,
                    "type": "상세",
                    "thumbnail": true
                },
                {
                    "file": "product02.webp",
                    "menu": "스마트 안전장비 THINGS",
                    "pattern": "제품",
                    "title": "제품 전체 보기",
                    "bookmarkIndex": 10,
                    "type": "목록",
                    "thumbnail": true
                }
            ],
            "Resources": [
                {
                    "file": "resources.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "인사이트",
                    "title": "안전 인사이트",
                    "bookmarkIndex": 11,
                    "type": "목록",
                    "thumbnail": true
                },
                {
                    "file": "resources01.webp",
                    "menu": "AI 안전관리 솔루션 WORKS",
                    "pattern": "인사이트",
                    "title": "안전 인사이트",
                    "bookmarkIndex": 12,
                    "type": "상세",
                    "thumbnail": true
                }
            ],
            "Product_2": [
                {
                    "file": "product01.webp",
                    "menu": "스마트 안전장비 THINGS",
                    "pattern": "뷰어",
                    "title": "이미지 상세보기",
                    "bookmarkIndex": 9,
                    "thumbnail": true,
                    "type": "상세",
                    "form": "팝업·모달"
                }
            ],
            "Apply": [
                {
                    "file": "apply.webp",
                    "menu": "무료 체험하기",
                    "pattern": "신청",
                    "title": "무료 체험하기",
                    "bookmarkIndex": 13,
                    "type": "입력",
                    "thumbnail": true
                }
            ],
            "Contact": [
                {
                    "file": "contact.webp",
                    "menu": "문의하기",
                    "pattern": "문의",
                    "title": "문의하기",
                    "bookmarkIndex": 14,
                    "form": "팝업·모달",
                    "thumbnail": true
                }
            ],
            "Empty": [
                {
                    "file": "empty.webp",
                    "menu": "채팅",
                    "pattern": "채팅",
                    "title": "챗봇",
                    "bookmarkIndex": 22,
                    "thumbnail": true,
                    "type": "대화",
                    "form": "플로팅 패널"
                }
            ],
            "Login": [
                {
                    "file": "login.webp",
                    "menu": "Login",
                    "pattern": "로그인",
                    "title": "아이디 로그인",
                    "bookmarkIndex": 15,
                    "type": "입력",
                    "thumbnail": true
                },
                {
                    "file": "login01.webp",
                    "menu": "Login",
                    "pattern": "로그인",
                    "title": "준회원 로그인",
                    "bookmarkIndex": 16,
                    "type": "입력",
                    "thumbnail": true
                }
            ],
            "Signup": [
                {
                    "file": "signup.webp",
                    "menu": "회원가입",
                    "pattern": "회원가입",
                    "title": "본인인증",
                    "bookmarkIndex": 17,
                    "type": "입력",
                    "thumbnail": true
                },
                {
                    "file": "signup01.webp",
                    "menu": "회원가입",
                    "pattern": "회원가입",
                    "title": "정보입력",
                    "bookmarkIndex": 18,
                    "type": "입력",
                    "thumbnail": true
                }
            ],
            "FindPassword": [
                {
                    "file": "findpassword.webp",
                    "menu": "계정 찾기",
                    "pattern": "계정 찾기",
                    "title": "아이디 찾기",
                    "bookmarkIndex": 19,
                    "type": "입력",
                    "thumbnail": true
                },
                {
                    "file": "findpassword01.webp",
                    "menu": "계정 찾기",
                    "pattern": "계정 찾기",
                    "title": "비밀번호 재설정",
                    "bookmarkIndex": 20,
                    "type": "입력",
                    "thumbnail": true
                }
            ],
            "Terms": [
                {
                    "file": "terms.webp",
                    "menu": "서비스 이용약관",
                    "pattern": "이용약관",
                    "title": "서비스 이용약관",
                    "bookmarkIndex": 21,
                    "thumbnail": true
                }
            ]
        },
        "nextBookmarkIndex": 23
    }

];
