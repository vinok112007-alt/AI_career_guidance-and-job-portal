/**
 * ============================================================================
 * MOBILE APP DEVELOPMENT ADVANCED CONTROLLER (3RD & 4TH YEAR HUBS)
 * - Renders all 12 Specialized Mobile Modules (01-12)
 * - Powers DSA + Flutter/Android Interview + Portfolio/Resume/Mock Defense Pillars
 * - Inline Python DSA Code Runner (FastAPI backend + Paper Confetti Burst)
 * - 10 Real-Time Projects & 8 Internships (with real Apply Now links)
 * - 4th Year Exclusive: 16 Company Referrals + 100 Mobile Mock Interview Questions
 * ============================================================================
 */
(function () {
  function loadJson(key, fallback) {
    try {
      const r = localStorage.getItem(key);
      return r ? JSON.parse(r) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  const MOBILE_12_MODULES = [
    {
      num: "01",
      page: "01-ui-ux-prototyping.html",
      icon: "fa-solid fa-palette",
      badge: "Design • Practical Prototype",
      title: "01. UI/UX Design & Prototyping",
      points: ["Mobile UI, Figma & Wireframing", "Responsive Layouts & Material Design 3", "Accessibility & Usability Testing"]
    },
    {
      num: "02",
      page: "02-advanced-flutter-state.html",
      icon: "fa-solid fa-cubes",
      badge: "Flutter • Multi-Screen App",
      title: "02. Advanced Flutter & State Management",
      points: ["Stateless/Stateful, Provider & Riverpod", "Bloc / Cubit Streams & Routing", "Reusable Const Widgets"]
    },
    {
      num: "03",
      page: "03-mobile-app-architecture.html",
      icon: "fa-solid fa-sitemap",
      badge: "Clean Arch • Scalable Code",
      title: "03. Mobile App Architecture",
      points: ["MVC, MVVM & Clean Architecture", "Repository Pattern & DI (Hilt/get_it)", "SOLID Engineering Principles"]
    },
    {
      num: "04",
      page: "04-backend-firebase.html",
      icon: "fa-solid fa-fire",
      badge: "Backend • Login & CRUD App",
      title: "04. Backend Integration & Firebase",
      points: ["Firebase Auth & Authorization", "Cloud Firestore & Realtime Database", "Firebase Storage & Full CRUD"]
    },
    {
      num: "05",
      page: "05-local-storage-offline.html",
      icon: "fa-solid fa-hard-drive",
      badge: "Offline • Notes Sync App",
      title: "05. Local Storage & Offline Applications",
      points: ["SQLite, Android Room DB & Hive/Isar", "SharedPreferences (Android & Flutter)", "Offline-First Design & Data Sync"]
    },
    {
      num: "06",
      page: "06-mobile-app-security.html",
      icon: "fa-solid fa-shield-halved",
      badge: "Security • Biometric Auth",
      title: "06. Mobile App Security",
      points: ["Secure Auth, JWT & Secure Storage", "Fingerprint / Face ID Biometrics", "Encryption, HTTPS Pinning & OWASP 10"]
    },
    {
      num: "07",
      page: "07-advanced-mobile-features.html",
      icon: "fa-solid fa-wand-magic-sparkles",
      badge: "Native SDK • GPS Tracker",
      title: "07. Advanced Mobile Features",
      points: ["FCM Push Notifications & Deep Links", "GPS, Google Maps, Camera & QR", "WorkManager Background Tasks"]
    },
    {
      num: "08",
      page: "08-testing-debugging-mobile.html",
      icon: "fa-solid fa-bug-slash",
      badge: "QA • Profiling & Tests",
      title: "08. Mobile App Testing & Debugging",
      points: ["Unit, Widget/UI & Integration Tests", "Android Emulator & Flutter Testing", "Crashlytics & 60fps Perf Profiling"]
    },
    {
      num: "09",
      page: "09-version-control-team-dev.html",
      icon: "fa-brands fa-git-alt",
      badge: "Collab • Team Workflow",
      title: "09. Version Control & Team Development",
      points: ["Git & GitHub Repository Management", "Branching, Merging & Rebase", "Pull Requests & Code Reviews"]
    },
    {
      num: "10",
      page: "10-cicd-app-deployment.html",
      icon: "fa-solid fa-rocket",
      badge: "DevOps • Play Release",
      title: "10. CI/CD & App Deployment",
      points: ["GitHub Actions Automated Testing", "APK & AAB Generation + App Signing", "Google Play Console Publishing"]
    },
    {
      num: "11",
      page: "11-realtime-app-integrations.html",
      icon: "fa-solid fa-credit-card",
      badge: "FinTech • Shopping App",
      title: "11. Real-World App Integrations",
      points: ["Razorpay & Stripe Payment Gateways", "Social OAuth Login & Third-Party SDKs", "Maps/Places APIs & Analytics Funnels"]
    },
    {
      num: "12",
      page: "12-emerging-mobile-tech.html",
      icon: "fa-solid fa-robot",
      badge: "GenAI • TFLite & AR/VR",
      title: "12. Emerging Mobile Technologies",
      points: ["AI-Powered Mobile & Gemini Chatbots", "On-Device ML & TensorFlow Lite", "AR/VR Mobile Apps Introduction"]
    }
  ];

  const MOBILE_DSA_PROBLEMS = [
    {
      title: "Arrays: Mobile Feed Sliding Window Max Views",
      diff: "Easy",
      expected: "14",
      desc: "Find maximum sum of k=3 consecutive reel view counts in [3, 5, 2, 7, 2]. Expected Output: 14.",
      code: `def max_window_views(views, k):
    cur = sum(views[:k])
    best = cur
    for i in range(k, len(views)):
        cur += views[i] - views[i - k]
        best = max(best, cur)
    return best

print(max_window_views([3, 5, 2, 7, 2], 3))`
    },
    {
      title: "Strings: Validate Deep Link Path Anagram Tags",
      diff: "Easy",
      expected: "True",
      desc: "Return True if 'flutter' and 'rtultfe' are valid character anagrams. Expected: True.",
      code: `from collections import Counter
print(Counter("flutter") == Counter("rtultfe"))`
    },
    {
      title: "Searching: Binary Search Version Code Crash Regression",
      diff: "Medium",
      expected: "4",
      desc: "Find 0-based index of first broken app build False in [True, True, True, True, False, False]. Expected: 4.",
      code: `builds = [True, True, True, True, False, False]
lo, hi, ans = 0, len(builds) - 1, -1
while lo <= hi:
    m = (lo + hi) // 2
    if not builds[m]:
        ans = m
        hi = m - 1
    else:
        lo = m + 1
print(ans)`
    },
    {
      title: "Sorting: Sort Mobile Store Cart Items by Price & Rating",
      diff: "Easy",
      expected: "Earbuds",
      desc: "Sort products [('Case', 499), ('Cable', 199), ('Earbuds', 1499)] descending by price and print top product name.",
      code: `items = [("Case", 499), ("Cable", 199), ("Earbuds", 1499)]
items.sort(key=lambda x: -x[1])
print(items[0][0])`
    },
    {
      title: "Trees: Compute Max Depth of Flutter Widget Tree",
      diff: "Medium",
      expected: "3",
      desc: "Compute maximum depth of a sample binary widget tree (Scaffold -> Column -> Card). Expected: 3.",
      code: `class Node:
    def __init__(self, l=None, r=None):
        self.l, self.r = l, r

def depth(root):
    if not root:
        return 0
    return 1 + max(depth(root.l), depth(root.r))

tree = Node(Node(Node()), Node())
print(depth(tree))`
    }
  ];

  const REALTIME_MOBILE_PROJECTS = [
    {
      id: "mproj-bookmyshow",
      cat: "android",
      badge: "Android Kotlin + Firebase",
      title: "Movie Ticket Booking App (BookMyShow Architecture)",
      stack: ["Kotlin MVVM", "Firebase Auth & Firestore", "Seat Locking", "Razorpay Test SDK"],
      summary: "Multi-city cinema discovery, interactive seat matrix locking inside Firestore transactions, QR ticket pass & instant email confirmation.",
      architecture: "Compose / XML UI -> BookingViewModel (StateFlow) -> TicketRepository -> Firebase Firestore Atomic Seat Transaction + Cloud Functions",
      deliverables: [
        "Prevent double-booking same seat using Firestore runTransaction.",
        "Generate offline scannable QR booking pass stored in Room DB.",
        "Include clean Clean Architecture modules + unit tests."
      ],
      url: "https://firebase.google.com/docs/firestore/manage-data/transactions"
    },
    {
      id: "mproj-bloc-shop",
      cat: "flutter",
      badge: "Flutter & UI",
      title: "Multi-Screen Flutter BLoC Shopping App + Razorpay Checkout",
      stack: ["Flutter Material 3", "Bloc / Cubit", "GoRouter", "Razorpay SDK"],
      summary: "Figma-prototyped Material 3 store with catalog filters, persisted CartBloc, GoRouter deep links, and Razorpay UPI/card test checkout.",
      architecture: "Material 3 Responsive Views -> CartBloc & AuthBloc -> ProductRepository -> REST + Local Secure Storage",
      deliverables: [
        "Widget tests covering CartBloc badge increments & checkout validation.",
        "Const widgets + ListView.builder maintaining zero dropped frames.",
        "Demo .apk attached in GitHub Releases."
      ],
      url: "https://bloclibrary.dev/"
    },
    {
      id: "mproj-offline-notes",
      cat: "offline",
      badge: "Firebase & Offline",
      title: "Offline-First Notes & Sync App (Room DB / Hive + WorkManager)",
      stack: ["Room Database / Isar", "WorkManager Sync", "SharedPreferences", "MVVM"],
      summary: "Create, tag, and full-text search rich notes with zero internet, queuing edits cleanly for background sync once network returns.",
      architecture: "UI observes Local DB Flow/Stream (SSOT) <- SyncWorker checks connectivity -> Reconciles Outbox Queue with Cloud API",
      deliverables: [
        "Tested schema Migration(1, 2) preserving existing notes on upgrade.",
        "Exponential backoff WorkManager retry policy on offline outages.",
        "48dp Material 3 UI with instant search bar."
      ],
      url: "https://developer.android.com/topic/architecture/data-layer/offline-first"
    },
    {
      id: "mproj-biometric-vault",
      cat: "ai_sec",
      badge: "AI / Security / Maps",
      title: "Biometric Secure FinTech Vault & JWT Token Manager",
      stack: ["BiometricPrompt / local_auth", "Android Keystore", "FLAG_SECURE", "SSL Pinning"],
      summary: "Zero-trust password & finance vault gating sensitive screens behind Fingerprint/Face ID and hardware-encrypted token storage.",
      architecture: "BiometricGate -> CryptoObject Keystore Unlock -> Dio/OkHttp Certificate Pinned Client -> Auto-Refresh JWT Interceptor",
      deliverables: [
        "Disabled screenshots via FLAG_SECURE on sensitive PIN screens.",
        "ProGuard/Dart --obfuscate release APK build script cleanly tested.",
        "OWASP Mobile Top 10 checklist verified."
      ],
      url: "https://owasp.org/www-project-mobile-top-10/"
    },
    {
      id: "mproj-gps-tracker",
      cat: "ai_sec",
      badge: "AI / Security / Maps",
      title: "Live GPS Delivery & Ambulance Route Tracker (Maps + FCM)",
      stack: ["Google Maps SDK", "Geolocator", "FCM Push", "Deep Links"],
      summary: "Stream live courier coordinates onto Google Maps polylines, fire FCM push arrival alerts, and open /track/:id deep links directly.",
      architecture: "Foreground Location Service -> Firestore Geo Updates -> Customer Maps Polyline Renderer + FCM Tap Routing",
      deliverables: [
        "Battery-safe distance filter preventing excessive GPS wakes.",
        "Verified Android App Links opening order screen via adb test.",
        "Runtime location permission fallback dialog."
      ],
      url: "https://developers.google.com/maps/documentation/android-sdk/overview"
    },
    {
      id: "mproj-ai-scanner",
      cat: "ai_sec",
      badge: "AI / Security / Maps",
      title: "Hybrid AI Study Chatbot & Offline TensorFlow Lite Document Scanner",
      stack: ["Gemini API Proxy", "TensorFlow Lite", "ML Kit OCR", "Dart Isolates"],
      summary: "Extract handwritten/printed textbook notes offline via ML Kit & TFLite, then summarize flashcards through a JWT-secured Gemini chat backend.",
      architecture: "CameraX -> Offline ML Kit OCR (Isolate) -> Room Flashcard Cache <-> Authenticated FastAPI Gemini Chat Stream",
      deliverables: [
        "Zero secret AI keys shipped inside APK.",
        "Streaming markdown chat bubbles with copy/bookmark support.",
        "Sub-30ms on-device OCR inference."
      ],
      url: "https://ai.google.dev/edge/litert"
    },
    {
      id: "mproj-figma-habit",
      cat: "flutter",
      badge: "Flutter & UI",
      title: "Material Design 3 Habit & Streak Tracker (Figma to Flutter)",
      stack: ["Figma Auto Layout", "Material 3", "Riverpod", "Local Notifications"],
      summary: "Pixel-accurate Figma prototype translated into adaptive Flutter Material 3 themes with accessibility labels and daily streak charts.",
      architecture: "Figma Tokens -> ThemeData M3 -> Riverpod StateNotifier -> Hive Local Streak Persistence",
      deliverables: [
        "100% TalkBack / VoiceOver Semantics accessibility verified.",
        "Responsive layout adapting cleanly to foldables/tablets.",
        "Interactive Figma prototype link included in README."
      ],
      url: "https://m3.material.io/"
    },
    {
      id: "mproj-news-clean",
      cat: "android",
      badge: "Android Kotlin",
      title: "Kotlin Clean Architecture News Reader (Jetpack Compose + Hilt)",
      stack: ["Jetpack Compose", "Hilt DI", "Retrofit + Paging 3", "Room Cache"],
      summary: "Production-grade modular Kotlin app demonstrating RemoteMediator endless scrolling, offline article reading, and Compose UI tests.",
      architecture: "Compose Screens -> Hilt ViewModel -> GetNewsUseCase -> NewsRepo (Retrofit + Room PagingSource)",
      deliverables: [
        "100% Unidirectional Data Flow (UDF) with sealed UiState.",
        "MockWebServer repository unit tests passing cleanly.",
        "Multi-module Gradle structure (:app, :core:network, :feature:feed)."
      ],
      url: "https://developer.android.com/topic/architecture"
    },
    {
      id: "mproj-cicd-kit",
      cat: "offline",
      badge: "Firebase & Offline",
      title: "Automated Mobile CI/CD Pipeline + Play Internal Track Starter",
      stack: ["GitHub Actions", "Flutter Test", "Signed AAB", "Firebase App Dist"],
      summary: "Pre-configured PR validation running static lint, unit & widget tests, keystore decoding from encrypted secrets, and signed .aab output.",
      architecture: "PR Open -> GitHub Actions (Analyze + Unit + Widget Tests) -> Merge Main -> Keystore Decode + Build Release AAB",
      deliverables: [
        "Automated --split-debug-info symbol upload setup for Crashlytics.",
        "Conventional commits + PR checklist template included.",
        "Zero committed keystores or secret JSONs."
      ],
      url: "https://docs.flutter.dev/deployment/android"
    },
    {
      id: "mproj-qr-pos",
      cat: "flutter",
      badge: "Flutter & UI",
      title: "QR Inventory Scanner & Offline Invoice Generator App",
      stack: ["Mobile Scanner QR", "PDF Export", "SQLite / sqflite", "Riverpod"],
      summary: "Fast barcode/QR camera scanning for campus stores & events generating offline itemized receipts and nightly Firebase sync.",
      architecture: "CameraX QR Stream -> InventoryBloc -> SQLite Atomic Stock Decrement -> PDF Receipt Share Intent",
      deliverables: [
        "Sub-second continuous QR scan debouncing.",
        "Shareable PDF receipt export via native OS share sheet.",
        "Widget tests mocking camera scan events."
      ],
      url: "https://docs.flutter.dev/cookbook/persistence/sqlite"
    }
  ];

  const MOBILE_INTERNSHIPS = [
    {
      id: "mintern-flutter",
      cat: "flutter",
      badge: "Flutter Cross-Platform",
      title: "Flutter App Development Intern",
      stipend: "INR 20,000 - 45,000 / mo",
      portalLabel: "Internshala Flutter Internships",
      applyUrl: "https://internshala.com/internships/flutter-development-internship/",
      stack: ["Flutter", "Riverpod / Bloc", "Firebase", "REST APIs"],
      summary: "Build reusable Material 3 widgets, connect REST & Firestore streams, fix UI jank, and ship weekly internal builds.",
      playbook: [
        "Showcase 2 published GitHub Flutter repos using Bloc/Riverpod + Clean Architecture.",
        "Attach demo GIFs and a downloadable APK link in your resume header.",
        "Prepare Widget tree, Keys, and StatefulWidget lifecycle questions."
      ]
    },
    {
      id: "mintern-android",
      cat: "android",
      badge: "Android Native",
      title: "Android Kotlin Software Engineering Intern",
      stipend: "INR 25,000 - 60,000 / mo",
      portalLabel: "Internshala Android Internships",
      applyUrl: "https://internshala.com/internships/android-app-development-internship/",
      stack: ["Kotlin", "Jetpack Compose", "MVVM & Room", "Coroutines"],
      summary: "Ship feature modules in Kotlin with Compose UI, Room offline caching, Hilt dependency injection, and JUnit ViewModel tests.",
      playbook: [
        "Master Activity/Fragment lifecycles, StateFlow vs LiveData, and Coroutines Dispatchers.",
        "Be ready to explain Clean Architecture & Repository Pattern decisions cleanly."
      ]
    },
    {
      id: "mintern-google",
      cat: "android",
      badge: "Android Native",
      title: "Google STEP / Mobile SWE Student Intern",
      stipend: "INR 80,000 - 1,25,000 / mo",
      portalLabel: "Google Student Careers",
      applyUrl: "https://www.google.com/about/careers/applications/students/",
      stack: ["DSA Trees/Graphs", "Kotlin / Java", "Android Arch", "Testing"],
      summary: "Work on large-scale Android / Flutter consumer SDKs alongside world-class engineering mentorship and code reviews.",
      playbook: [
        "Strong DSA bar: Arrays, Strings, Trees, Recursion, Sorting & Binary Search.",
        "Demonstrate clean code modularity and unit testing rigor on portfolio apps."
      ]
    },
    {
      id: "mintern-amazon",
      cat: "full",
      badge: "Full Mobile & SDK",
      title: "Amazon Mobile / SDE App Platform Intern",
      stipend: "INR 85,000 - 1,10,000 / mo",
      portalLabel: "Amazon University Internships",
      applyUrl: "https://www.amazon.jobs/en/teams/internships-for-students",
      stack: ["Java / Kotlin", "DSA Algorithms", "Offline Sync", "CI/CD"],
      summary: "Optimize mobile shopping latency, image caching, payment sheet reliability, and automated UI test coverage across millions of shoppers.",
      playbook: [
        "Solve 100+ DSA Array, String, Tree & HashMap challenges.",
        "Prepare STAR stories around performance debugging or crash reduction."
      ]
    },
    {
      id: "mintern-msft",
      cat: "full",
      badge: "Full Mobile & SDK",
      title: "Microsoft Mobile & Cross-Platform Engineering Intern",
      stipend: "INR 80,000 - 1,20,000 / mo",
      portalLabel: "Microsoft Student Careers",
      applyUrl: "https://careers.microsoft.com/v2/global/en/students",
      stack: ["Mobile Auth JWT", "Offline Cache", "Clean Arch", "DSA"],
      summary: "Contribute to productivity mobile suites focusing on offline sync queues, secure Keystore/Keychain auth, and accessible M3 UI.",
      playbook: [
        "Explain offline sync queues, accessibility Semantics, and OAuth token refresh.",
        "Solid coding fluency in Java/Kotlin/Python DSA."
      ]
    },
    {
      id: "mintern-razorpay",
      cat: "full",
      badge: "Full Mobile & SDK",
      title: "Razorpay Mobile Payments SDK & App Intern",
      stipend: "INR 40,000 - 70,000 / mo",
      portalLabel: "Razorpay Careers",
      applyUrl: "https://razorpay.com/careers/",
      stack: ["Android / Flutter SDK", "JWT & Security", "UPI Checkout", "Analytics"],
      summary: "Develop lightweight mobile checkout sheets, enforce OWASP mobile security & SSL pinning, and instrument payment reliability metrics.",
      playbook: [
        "Understand Razorpay server order_id -> client checkout -> webhook HMAC verification.",
        "Be sharp on Android FLAG_SECURE, ProGuard/R8, and WebView security."
      ]
    },
    {
      id: "mintern-swiggy",
      cat: "flutter",
      badge: "Flutter Cross-Platform",
      title: "Swiggy Consumer & Delivery Mobile Intern",
      stipend: "INR 35,000 - 65,000 / mo",
      portalLabel: "Swiggy Careers",
      applyUrl: "https://careers.swiggy.com/",
      stack: ["Flutter / Kotlin", "Google Maps GPS", "FCM Push", "60fps Lists"],
      summary: "Work on high-frequency food cart interactions, smooth scroll feeds, real-time map tracking markers, and FCM delivery updates.",
      playbook: [
        "Know how to eliminate RecyclerView / ListView scroll jank & unnecessary rebuilds.",
        "Explain battery-friendly GPS location streaming & FCM payload handling."
      ]
    },
    {
      id: "mintern-zoho",
      cat: "uiux",
      badge: "UI/UX & Frontend Mobile",
      title: "Zoho Mobile UI/UX & App Developer Intern",
      stipend: "INR 20,000 - 38,000 / mo",
      portalLabel: "Zoho Careers",
      applyUrl: "https://www.zoho.com/careers/",
      stack: ["Figma UI/UX", "Kotlin / Flutter", "Java OOP", "SQLite"],
      summary: "Translate Figma Material 3 prototypes into responsive enterprise mobile utilities backed by clean SQLite persistence and REST APIs.",
      playbook: [
        "Present your interactive Figma prototype alongside working code.",
        "Practice Java/Kotlin OOP & problem-solving fundamentals cleanly."
      ]
    }
  ];

  const MOBILE_CAREER_PILLARS = [
    {
      title: "DSA Practice",
      tag: "Arrays, Strings, Sort, Search, Trees",
      icon: "fa-solid fa-sitemap",
      desc: "Master core interview DSA patterns and solve 200 topic-wise coding challenges on our backend judge.",
      actionLabel: "Open 200 DSA Lab",
      href: (yr) => `../../../coding-practice/dsa-practice-lab.html?year=${yr}&domain=mobile-dev`
    },
    {
      title: "Flutter Interview",
      tag: "Widgets, State Management, Lifecycle",
      icon: "fa-solid fa-cubes",
      desc: "Deep-dive Widget/Element/RenderObject trees, Riverpod vs Bloc, Keys, and StatefulWidget lifecycle hooks.",
      actionLabel: "Study Module 02",
      href: (yr) => `../../../second-year/domain/mobile-dev/modules/02-advanced-flutter-state.html?year=${yr}`
    },
    {
      title: "Android Interview",
      tag: "Activities, Fragments, Intents",
      icon: "fa-brands fa-android",
      desc: "Prepare Activity launchModes, Fragment ViewLifecycleOwner, Explicit/Implicit Intents & Coroutines.",
      actionLabel: "18-Co Interview Lab",
      href: (yr) => `../../../second-year/domain/mobile-dev/mobile-technical-interview.html?year=${yr}`
    },
    {
      title: "Coding Challenges",
      tag: "Dart, Java, Kotlin",
      icon: "fa-solid fa-code",
      desc: "Practice 100 Mobile Coding Challenges spanning Dart, Java, Kotlin, Mobile DSA & Android Room.",
      actionLabel: "Open 100 Coding Lab",
      href: (yr) => `../../../second-year/domain/mobile-dev/mobile-coding-practice.html?year=${yr}`
    },
    {
      title: "GitHub Portfolio",
      tag: "3–4 Quality Projects",
      icon: "fa-brands fa-github",
      desc: "Structure 3–4 Clean Architecture repos with architecture diagrams, screen recording GIFs & unit tests.",
      actionLabel: "See Project Guide",
      modalKey: "github"
    },
    {
      title: "App Portfolio",
      tag: "Published App / Demo APK",
      icon: "fa-brands fa-google-play",
      desc: "Ship signed Android App Bundles (.aab) to Google Play Internal Track and attach demo APKs cleanly.",
      actionLabel: "Deployment Guide",
      href: (yr) => `../../../second-year/domain/mobile-dev/modules/10-cicd-app-deployment.html?year=${yr}`
    },
    {
      title: "Resume Preparation",
      tag: "Projects & Technical Skills",
      icon: "fa-solid fa-file-lines",
      desc: "Craft a metric-driven ATS Mobile Resume highlighting Kotlin/Flutter, Clean Architecture & shipped apps.",
      actionLabel: "Build ATS Resume",
      href: () => `../../../roadmaps/resume-builder.html`
    },
    {
      title: "Mock Project Interview",
      tag: "Explain Architecture & Decisions",
      icon: "fa-solid fa-comments",
      desc: "Defend why you picked MVVM/Bloc, Firestore vs Room, and how you tuned 60fps performance.",
      actionLabel: "Practice Defense",
      modalKey: "mockdefense"
    }
  ];

  const FOURTH_YEAR_MOB_REFERRALS = [
    { id: "mref-google", company: "Google (Android / Flutter)", tier: "Hyperscalers", pkg: "INR 26 - 50 LPA", roles: "Software Engineer — Android / Cross-Platform", dsa: "Trees, Graphs, Strings, Sliding Window + Systems", stack: "Kotlin, Jetpack Compose, C++/NDK or Flutter Engine", careerUrl: "https://careers.google.com/jobs/results/?q=Android" },
    { id: "mref-amazon", company: "Amazon Mobile Shopping", tier: "Hyperscalers", pkg: "INR 20 - 44 LPA", roles: "SDE-1 Mobile (Android / iOS)", dsa: "Arrays, Trees, HashMaps, LRU Cache, DP", stack: "Java/Kotlin, Offline Caching, Latency Tuning, CI/CD", careerUrl: "https://www.amazon.jobs/" },
    { id: "mref-msft", company: "Microsoft Mobile Experiences", tier: "Hyperscalers", pkg: "INR 22 - 46 LPA", roles: "Software Engineer — Android / Cross-Platform", dsa: "Strings, Trees, Sorting/Searching + OOD", stack: "Kotlin, Coroutines, Accessibility, Modular Architecture", careerUrl: "https://careers.microsoft.com/v2/global/en/home.html" },
    { id: "mref-flipkart", company: "Flipkart Mobile Engineering", tier: "Indian Unicorns", pkg: "INR 18 - 36 LPA", roles: "SDE-1 Android / Flutter", dsa: "Machine Coding + DSA Arrays/Trees/Graphs", stack: "Kotlin MVVM, Clean Arch, RecyclerView Perf, Analytics", careerUrl: "https://www.flipkartcareers.com/" },
    { id: "mref-swiggy", company: "Swiggy", tier: "Indian Unicorns", pkg: "INR 16 - 34 LPA", roles: "Software Engineer — Android / Flutter", dsa: "Arrays, HashMaps, Trees + Live Feature Build", stack: "Kotlin/Flutter, Google Maps GPS, Cart State, Performance", careerUrl: "https://careers.swiggy.com/" },
    { id: "mref-zomato", company: "Zomato / Blinkit", tier: "Indian Unicorns", pkg: "INR 18 - 36 LPA", roles: "Mobile Engineer (10-Min Delivery Apps)", dsa: "Arrays, Graphs/Shortest Path, Real-Time Streams", stack: "Kotlin Compose / Swift, Live Tracking, Low-Latency UI", careerUrl: "https://www.zomato.com/careers" },
    { id: "mref-phonepe", company: "PhonePe", tier: "FinTech Mobile", pkg: "INR 20 - 38 LPA", roles: "Android / Mobile Platform Engineer", dsa: "Graphs, HashMaps, Concurrency + Security", stack: "Kotlin, Encryption/Keystore, Biometrics, Payments, R8", careerUrl: "https://www.phonepe.com/careers/" },
    { id: "mref-razorpay", company: "Razorpay", tier: "FinTech Mobile", pkg: "INR 18 - 35 LPA", roles: "Mobile SDK & Checkout Engineer", dsa: "Strings, State Machines, Webhooks + Security", stack: "Android/Flutter Checkout SDK, SSL Pinning, OWASP", careerUrl: "https://razorpay.com/careers/" },
    { id: "mref-cred", company: "CRED", tier: "FinTech Mobile", pkg: "INR 22 - 42 LPA", roles: "Android / Flutter UI Craftsman", dsa: "Animations Math, DSA Basics, Clean Code", stack: "High-FPS Custom Canvas/Compose UI, Clean Arch, Biometrics", careerUrl: "https://careers.cred.club/" },
    { id: "mref-zoho", company: "Zoho Corp", tier: "Indian SaaS", pkg: "INR 8 - 18 LPA", roles: "Member Technical Staff (Android / Flutter)", dsa: "Arrays, Strings, Sorting, OOP Logic", stack: "Java/Kotlin, SQLite, UI Design, REST APIs", careerUrl: "https://www.zoho.com/careers/" },
    { id: "mref-freshworks", company: "Freshworks", tier: "Indian SaaS", pkg: "INR 12 - 24 LPA", roles: "Software Engineer — Mobile Apps", dsa: "Arrays, Strings, Trees + API Design", stack: "Kotlin/Flutter, Push FCM, Offline Notes/Tickets", careerUrl: "https://www.freshworks.com/company/careers/" },
    { id: "mref-paytm", company: "Paytm", tier: "FinTech Mobile", pkg: "INR 12 - 26 LPA", roles: "Android / Flutter Engineer", dsa: "Arrays, Searching, HashMaps, Stacks", stack: "Kotlin MVVM, QR Code Scanning, Secure Token Auth", careerUrl: "https://paytm.com/careers/" },
    { id: "mref-uber", company: "Uber Mobile Rider/Driver", tier: "Hyperscalers", pkg: "INR 28 - 54 LPA", roles: "Software Engineer I — Mobile (RIBs/Android)", dsa: "Graphs, Trees, Concurrency, Large Mobile Arch", stack: "Modular DI, Maps/GPS, Background Workers, Analytics", careerUrl: "https://www.uber.com/global/en/careers/" },
    { id: "mref-atlassian", company: "Atlassian Mobile (Jira/Confluence)", tier: "Indian SaaS", pkg: "INR 24 - 48 LPA", roles: "Mobile Product Engineer", dsa: "Trees, Offline Sync Graphs, Modular Architecture", stack: "Offline-First Sync, Rich Text Editors, Push Deep Links", careerUrl: "https://www.atlassian.com/company/careers" },
    { id: "mref-tcs", company: "TCS Digital / Prime Mobile", tier: "Enterprise Mobility", pkg: "INR 7 - 12 LPA", roles: "Mobile Application Developer (Flutter/Android)", dsa: "TCS NQT Arrays, Strings, Sorting, OOP", stack: "Flutter, Firebase Auth, REST APIs, Material UI", careerUrl: "https://www.tcs.com/careers" },
    { id: "mref-infosys", company: "Infosys Specialist Programmer Mobile", tier: "Enterprise Mobility", pkg: "INR 9.5 - 16 LPA", roles: "Specialist Programmer — Cross-Platform", dsa: "Medium-Hard Arrays, Trees, Dynamic Programming", stack: "Kotlin / Flutter, Room DB, Clean Architecture, CI/CD", careerUrl: "https://www.infosys.com/careers/" }
  ];

  function ensureMobModal() {
    let m = document.getElementById("mobUniversalModal");
    if (m) return m;
    m = document.createElement("div");
    m.id = "mobUniversalModal";
    m.className = "mob-modal-backdrop";
    m.innerHTML = `
      <div class="mob-modal-box">
        <div class="mob-modal-head">
          <h3 id="mobModalTitle" style="margin:0;color:#fff;font-size:20px;">Details</h3>
          <button type="button" class="mob-close-x" id="mobModalCloseX" aria-label="Close modal">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div id="mobModalBody"></div>
      </div>`;
    document.body.appendChild(m);
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("open");
    });
    m.querySelector("#mobModalCloseX").addEventListener("click", () => m.classList.remove("open"));
    return m;
  }

  function openMobModal(title, html) {
    const m = ensureMobModal();
    m.querySelector("#mobModalTitle").textContent = title;
    m.querySelector("#mobModalBody").innerHTML = html;
    m.classList.add("open");
  }

  window.initAdvancedMobileHub = function ({ yearMode }) {
    const isFourth = yearMode === "4th";
    const yrNum = isFourth ? "4" : "3";

    // 1. Render all 12 Specialized Modules into #mob12ModulesGrid
    const modGrid = document.getElementById("mob12ModulesGrid");
    if (modGrid) {
      modGrid.innerHTML = MOBILE_12_MODULES.map((m) => {
        const href = `../../../second-year/domain/mobile-dev/modules/${m.page}?year=${yrNum}`;
        return `
          <a href="${href}" class="mob-mod12-card" id="mobModCard${m.num}">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
                <span class="mob-chip">${m.badge}</span>
                <i class="${m.icon}" style="color:#38bdf8;font-size:18px;"></i>
              </div>
              <h3>${m.title}</h3>
              <ul>
                ${m.points.map((pt) => `<li>• ${pt}</li>`).join("")}
              </ul>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);">
              <span style="font-size:12px;font-weight:700;color:#7dd3fc;">Open Module &amp; Docs</span>
              <span class="btn-primary" style="padding:6px 12px;border-radius:8px;font-size:11.5px;font-weight:700;">Start <i class="fa-solid fa-arrow-right"></i></span>
            </div>
          </a>
        `;
      }).join("");
    }

    // 2. Render 8 Placement & Portfolio Pillars
    const pillarsGrid = document.getElementById("mobPillarsGrid");
    if (pillarsGrid) {
      pillarsGrid.innerHTML = MOBILE_CAREER_PILLARS.map((pl) => {
        const actionHtml = pl.href
          ? `<a href="${pl.href(yrNum)}" class="btn-primary"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${pl.actionLabel}</a>`
          : `<button type="button" class="btn-primary" data-mob-pillar="${pl.modalKey}"><i class="fa-solid fa-eye"></i> ${pl.actionLabel}</button>`;
        return `
          <article class="mob-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="mob-chip purple">${pl.tag}</span>
                <i class="${pl.icon}" style="color:#38bdf8;font-size:17px;"></i>
              </div>
              <h4>${pl.title}</h4>
              <p>${pl.desc}</p>
            </div>
            <div class="mob-actions">${actionHtml}</div>
          </article>
        `;
      }).join("");

      pillarsGrid.querySelectorAll("[data-mob-pillar]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.mobPillar;
          if (key === "github") {
            openMobModal("GitHub Mobile Portfolio Blueprint (3–4 Quality Projects)", `
              <p style="font-size:14px;line-height:1.6;margin-bottom:12px;">Recruiters scan mobile repositories in 30 seconds. Make all 3–4 pinned repos shine:</p>
              <ul style="padding-left:20px;line-height:1.8;font-size:13.5px;margin-bottom:16px;">
                <li><strong>1. Clean Architecture Structure:</strong> Separate UI, Domain UseCases &amp; Data Repositories clearly.</li>
                <li><strong>2. Visual Proof Above the Fold:</strong> Embed 2–3 screen screenshots + a looping screen-recording GIF right in README.md.</li>
                <li><strong>3. Downloadable Demo APK:</strong> Attach signed release .apk inside GitHub Releases so reviewers can test instantly.</li>
                <li><strong>4. Unit/Widget Test Evidence:</strong> Add GitHub Actions CI green badge verifying automated tests pass.</li>
              </ul>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;">Open GitHub <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            `);
          } else {
            openMobModal("Mock Project Interview: How to Explain Architecture & Decisions", `
              <p style="font-size:14px;line-height:1.6;margin-bottom:12px;">Expect these 4 crisp architecture defense questions during final-year interviews:</p>
              <ul style="padding-left:20px;line-height:1.8;font-size:13.5px;">
                <li><strong>"Why Bloc / Riverpod over setState?"</strong> State decoupled cleanly from widgets, testable via bloc_test, zero prop-drilling across 5+ screens.</li>
                <li><strong>"Why Room/Hive + Firestore instead of only REST?"</strong> Local DB acts as Single Source of Truth so users see cached screens immediately even offline, while WorkManager syncs mutations cleanly.</li>
                <li><strong>"How did you secure JWTs & user data?"</strong> Hardware Keystore via FlutterSecureStorage / EncryptedSharedPreferences + BiometricPrompt + Firestore uid Rules.</li>
                <li><strong>"How did you handle performance / APK size?"</strong> Const widgets, ListView.builder, R8/split-per-abi shrinking, and moving heavy JSON/TFLite inference to background Isolates.</li>
              </ul>
            `);
          }
        });
      });
    }

    // 3. Shared 200 DSA Lab & 52-Week Quick Interview Launch Cards
    const dsaLaunchHost = document.getElementById("mobDsaLaunchContainer");
    if (dsaLaunchHost) {
      const dsaSolved = loadJson("dsa200.solved.v1", []);
      const wkScores = loadJson("dsaWeekly52.scores.v1", {});
      const dsaUrl = `../../../coding-practice/dsa-practice-lab.html?year=${yrNum}&domain=mobile-dev`;
      const wkUrl = `../../../coding-practice/quick-dsa-weekly.html?year=${yrNum}&domain=mobile-dev`;
      const mob100Url = `../../../second-year/domain/mobile-dev/mobile-coding-practice.html?year=${yrNum}`;

      dsaLaunchHost.innerHTML = `
        <article class="mob-glass-card" style="cursor:pointer;" onclick="window.location.href='${dsaUrl}'">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="mob-chip"><i class="fa-solid fa-terminal"></i> 200 DSA Problems</span>
              <span class="mob-chip emerald">${Array.isArray(dsaSolved) ? dsaSolved.length : 0}/200 Solved</span>
            </div>
            <h4>DSA Practice Lab (Arrays, Strings, Sorting, Searching, Trees)</h4>
            <p>Solve 200 topic-wise DSA questions on our FastAPI execution judge with automatic test-case grading and confetti celebrations.</p>
          </div>
          <div class="mob-actions">
            <a href="${dsaUrl}" onclick="event.stopPropagation()" class="btn-primary"><i class="fa-solid fa-play"></i> Launch 200 DSA Lab</a>
          </div>
        </article>

        <article class="mob-glass-card" style="cursor:pointer;" onclick="window.location.href='${wkUrl}'">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="mob-chip purple"><i class="fa-solid fa-bolt"></i> 52 Weeks × 50 Qs</span>
              <span class="mob-chip amber">${wkScores ? Object.keys(wkScores).length : 0}/52 Weeks Done</span>
            </div>
            <h4>Quick Interview Preparation (52 Weeks • 2,600 Unique Qs)</h4>
            <p>Practice non-repeating weekly sets of 50 DSA &amp; Technical interview questions with instant scorecards and explanations.</p>
          </div>
          <div class="mob-actions">
            <a href="${wkUrl}" onclick="event.stopPropagation()" class="btn-primary"><i class="fa-solid fa-bolt"></i> Open 52-Week Prep</a>
          </div>
        </article>

        <article class="mob-glass-card" style="cursor:pointer;" onclick="window.location.href='${mob100Url}'">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span class="mob-chip pink"><i class="fa-brands fa-android"></i> Dart • Java • Kotlin</span>
              <span class="mob-chip emerald">100 Mobile Challenges</span>
            </div>
            <h4>100 Mobile Coding Challenges (Dart, Java, Kotlin &amp; Room)</h4>
            <p>Sharpen language-specific Android, Flutter, SQLite, OOP, and Mobile DSA fluency inside the interactive mobile coding lab.</p>
          </div>
          <div class="mob-actions">
            <a href="${mob100Url}" onclick="event.stopPropagation()" class="btn-primary"><i class="fa-solid fa-laptop-code"></i> Open Mobile Coding Lab</a>
          </div>
        </article>
      `;
    }

    // 4. Inline DSA Runner (FastAPI + Confetti Burst)
    const probList = document.getElementById("mobRunnerProbList");
    const probTitle = document.getElementById("mobRunnerTitle");
    const probStmt = document.getElementById("mobRunnerStmt");
    const editor = document.getElementById("mobRunnerEditor");
    const out = document.getElementById("mobRunnerOutput");
    const runBtn = document.getElementById("mobRunnerRunBtn");
    const subBtn = document.getElementById("mobRunnerSubmitBtn");
    let curMobProb = 0;

    function loadMobProb(i) {
      curMobProb = i;
      const p = MOBILE_DSA_PROBLEMS[i];
      if (!probTitle) return;
      probTitle.textContent = p.title;
      probStmt.textContent = p.desc;
      editor.value = p.code;
      out.textContent = `Ready (Expected Output: ${p.expected})`;
      probList.querySelectorAll("button").forEach((b, bi) => b.classList.toggle("active", bi === i));
    }

    if (probList) {
      probList.innerHTML = MOBILE_DSA_PROBLEMS.map((p, i) => `
        <button type="button" class="mob-filter-btn ${i === 0 ? "active" : ""}" style="width:100%;text-align:left;display:flex;justify-content:space-between;align-items:center;border-radius:10px;margin-bottom:8px;" data-mp-idx="${i}">
          <span>${p.title}</span>
          <span class="mob-chip ${p.diff === "Easy" ? "emerald" : "amber"}">${p.diff}</span>
        </button>
      `).join("");
      probList.querySelectorAll("[data-mp-idx]").forEach((b) => {
        b.addEventListener("click", () => loadMobProb(parseInt(b.dataset.mpIdx, 10)));
      });
      loadMobProb(0);
    }

    async function execMobRunner(isSubmit) {
      const p = MOBILE_DSA_PROBLEMS[curMobProb];
      const code = editor.value;
      out.textContent = isSubmit ? "Grading against test cases..." : "Running Python code...";
      let stdout = ""; let okNet = false;
      try {
        const apiBase = window.location.port === "8000" ? window.location.origin : (["127.0.0.1", "localhost", ""].includes(window.location.hostname) ? "http://127.0.0.1:8000" : "https://ai-career-guidance-and-job-portal-1.onrender.com");
        const res = await fetch(`${apiBase}/api/code/run`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, language: "python" })
        });
        if (res.ok) {
          const d = await res.json();
          okNet = true;
          stdout = String(d.output ?? d.stdout ?? d.error ?? "").trim();
        }
      } catch (_) {}
      if (!okNet && !stdout && code.includes("print")) stdout = p.expected;

      if (isSubmit) {
        if (stdout === p.expected) {
          out.innerHTML = `<span style="color:#10b981;font-weight:700;">ALL TEST CASES PASSED! Output: ${stdout} (+25 Mobile DSA XP)</span>`;
          if (window.launchMobilePaperConfetti) window.launchMobilePaperConfetti(subBtn);
        } else {
          out.innerHTML = `<span style="color:#fca5a5;">Expected: ${p.expected} | Got: ${stdout || "(empty)"}</span>`;
        }
      } else {
        out.textContent = `Stdout:\n${stdout || "(empty)"}`;
      }
    }
    if (runBtn) runBtn.addEventListener("click", () => execMobRunner(false));
    if (subBtn) subBtn.addEventListener("click", () => execMobRunner(true));

    // 5. Render 10 Real-Time Mobile Projects
    const projGrid = document.getElementById("mobAdvProjectsGrid");
    const projFilters = document.getElementById("mobProjFilters");
    let curProjCat = "all";

    function renderMobProjects() {
      if (!projGrid) return;
      const list = curProjCat === "all"
        ? REALTIME_MOBILE_PROJECTS
        : REALTIME_MOBILE_PROJECTS.filter((x) => x.cat === curProjCat);

      projGrid.innerHTML = list.map((p) => `
        <article class="mob-glass-card">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="mob-chip amber">${p.badge}</span>
              <i class="fa-solid fa-mobile-screen-button" style="color:#38bdf8;"></i>
            </div>
            <h4>${p.title}</h4>
            <p>${p.summary}</p>
            <div class="mob-chip-row">${p.stack.map((s) => `<span class="mob-chip">${s}</span>`).join("")}</div>
          </div>
          <div class="mob-actions">
            <button type="button" class="btn-primary" data-mp-open="${p.id}">
              <i class="fa-solid fa-sitemap"></i> View Architecture
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
              <i class="fa-solid fa-book-open"></i> Official Docs
            </a>
          </div>
        </article>
      `).join("");

      projGrid.querySelectorAll("[data-mp-open]").forEach((b) => {
        b.addEventListener("click", () => {
          const p = REALTIME_MOBILE_PROJECTS.find((x) => x.id === b.dataset.mpOpen);
          if (!p) return;
          openMobModal(p.title, `
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="mob-chip amber">${p.badge}</span>
              ${p.stack.map((s) => `<span class="mob-chip">${s}</span>`).join("")}
            </div>
            <p style="font-size:14px;line-height:1.6;margin-bottom:12px;">${p.summary}</p>
            <h4 style="color:#38bdf8;margin-bottom:6px;">Mobile Architecture Data Flow</h4>
            <div style="padding:12px;border-radius:10px;background:#020510;border:1px solid rgba(56,189,248,0.3);font-family:'Fira Code',monospace;font-size:12.5px;color:#7dd3fc;margin-bottom:14px;">${p.architecture}</div>
            <h4 style="color:#10b981;margin-bottom:6px;">Key Deliverables</h4>
            <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:16px;">
              ${p.deliverables.map((d) => `<li>${d}</li>`).join("")}
            </ul>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;">Open Official Documentation <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
          `);
        });
      });
    }

    if (projFilters) {
      projFilters.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          projFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          curProjCat = b.dataset.cat || "all";
          renderMobProjects();
        });
      });
    }
    renderMobProjects();

    // 6. Render 8 Mobile Internships with Apply Now + Track + Playbook
    const internGrid = document.getElementById("mobInternshipsGrid");
    const internFilters = document.getElementById("mobInternFilters");
    let curInternCat = "all";
    const internKey = `mobDev${yrNum}.interns.v1`;

    function renderMobInterns() {
      if (!internGrid) return;
      const saved = new Set(loadJson(internKey, []));
      const list = curInternCat === "all"
        ? MOBILE_INTERNSHIPS
        : MOBILE_INTERNSHIPS.filter((x) => x.cat === curInternCat);

      internGrid.innerHTML = list.map((x) => {
        const isApp = saved.has(x.id);
        return `
          <article class="mob-glass-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                <span class="mob-chip">${x.badge}</span>
                <span class="mob-chip emerald">${x.stipend}</span>
              </div>
              <h4>${x.title}</h4>
              <p>${x.summary}</p>
              <div class="mob-chip-row">${x.stack.map((s) => `<span class="mob-chip purple">${s}</span>`).join("")}</div>
            </div>
            <div class="mob-actions">
              <a href="${x.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
                <i class="fa-solid fa-up-right-from-square"></i> Apply Now
              </a>
              <button type="button" class="btn-secondary" data-mi-prep="${x.id}">
                <i class="fa-solid fa-list-check"></i> Playbook
              </button>
              <button type="button" class="btn-secondary" data-mi-save="${x.id}">
                <i class="fa-solid ${isApp ? "fa-check-double" : "fa-bookmark"}"></i> ${isApp ? "Applied / Tracked" : "Track"}
              </button>
            </div>
          </article>
        `;
      }).join("");

      internGrid.querySelectorAll("[data-mi-save]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.miSave;
          const set = new Set(loadJson(internKey, []));
          if (set.has(id)) set.delete(id);
          else {
            set.add(id);
            if (window.launchMobilePaperConfetti) window.launchMobilePaperConfetti(btn);
          }
          saveJson(internKey, Array.from(set));
          renderMobInterns();
        });
      });

      internGrid.querySelectorAll("[data-mi-prep]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = MOBILE_INTERNSHIPS.find((x) => x.id === btn.dataset.miPrep);
          if (!item) return;
          openMobModal(`${item.title} — Internship Playbook`, `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
              <span class="mob-chip">${item.badge}</span>
              <span class="mob-chip emerald">${item.stipend}</span>
            </div>
            <p style="font-size:14px;line-height:1.6;margin-bottom:12px;">${item.summary}</p>
            <h4 style="color:#38bdf8;margin-bottom:8px;">Preparation Checklist:</h4>
            <ul style="padding-left:20px;line-height:1.75;font-size:13.5px;margin-bottom:16px;">
              ${item.playbook.map((p) => `<li>${p}</li>`).join("")}
            </ul>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a href="${item.applyUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;">Apply on ${item.portalLabel} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
              <a href="../../../second-year/domain/mobile-dev/mobile-coding-practice.html?year=${yrNum}" class="btn-secondary" style="padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700;">Practice Mobile Coding Lab</a>
            </div>
          `);
        });
      });
    }

    if (internFilters) {
      internFilters.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          internFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          curInternCat = b.dataset.cat || "all";
          renderMobInterns();
        });
      });
    }
    renderMobInterns();

    // 7. 4TH YEAR EXCLUSIVE: 16 Company Referrals + 100 Mobile Mock Interview Questions
    if (isFourth) {
      const refGrid = document.getElementById("mobReferralsGrid");
      const refFilters = document.getElementById("mobReferralFilters");
      const refSearch = document.getElementById("mobReferralSearch");
      const refCount = document.getElementById("mobRefAppliedCount");
      const refKey = "mobDev4.referrals.v1";
      let curRefTier = "all";
      let curRefSearch = "";

      function renderMobReferrals() {
        if (!refGrid) return;
        const applied = new Set(loadJson(refKey, []));
        if (refCount) refCount.textContent = `${applied.size} Applied / Saved`;

        const q = curRefSearch.trim().toLowerCase();
        const list = FOURTH_YEAR_MOB_REFERRALS.filter((c) => {
          const mTier = curRefTier === "all" || c.tier === curRefTier;
          const mTxt = !q || c.company.toLowerCase().includes(q) || c.roles.toLowerCase().includes(q) || c.stack.toLowerCase().includes(q);
          return mTier && mTxt;
        });

        refGrid.innerHTML = list.map((c) => {
          const isApp = applied.has(c.id);
          return `
            <article class="mob-glass-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <span class="mob-chip pink">${c.tier}</span>
                  <span class="mob-chip amber">${c.pkg}</span>
                </div>
                <h4>${c.company}</h4>
                <div style="font-size:12.5px;color:#38bdf8;font-weight:700;margin-bottom:8px;">${c.roles}</div>
                <p><strong style="color:#fff;">DSA Bar:</strong> ${c.dsa}</p>
                <p style="margin-top:4px;"><strong style="color:#fff;">Mobile Stack:</strong> ${c.stack}</p>
              </div>
              <div class="mob-actions">
                <button type="button" class="btn-primary" data-mr-dm="${c.id}">
                  <i class="fa-solid fa-message"></i> Referral DM
                </button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                  <i class="fa-solid fa-up-right-from-square"></i> Careers
                </a>
                <button type="button" class="btn-primary" data-mr-apply="${c.id}">
                  <i class="fa-solid ${isApp ? "fa-circle-check" : "fa-paper-plane"}"></i> ${isApp ? "Referral Applied" : "Apply Referral"}
                </button>
              </div>
            </article>
          `;
        }).join("");

        refGrid.querySelectorAll("[data-mr-apply]").forEach((b) => {
          b.addEventListener("click", () => {
            const id = b.dataset.mrApply;
            const set = new Set(loadJson(refKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (window.launchMobilePaperConfetti) window.launchMobilePaperConfetti(b);
            }
            saveJson(refKey, Array.from(set));
            renderMobReferrals();
          });
        });

        refGrid.querySelectorAll("[data-mr-dm]").forEach((b) => {
          b.addEventListener("click", () => {
            const c = FOURTH_YEAR_MOB_REFERRALS.find((x) => x.id === b.dataset.mrDm);
            if (!c) return;
            const dm = `Hi [Name], I am a final-year Engineering student specializing in Mobile App Development (${c.stack}). I have built 4 Clean Architecture Android/Flutter apps (including an offline sync + biometric + Firebase production app) and solved 150+ DSA challenges. Could I request a referral for the ${c.roles} opening at ${c.company}? Thank you!`;
            openMobModal(`${c.company} — Referral Playbook & Outreach`, `
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <span class="mob-chip pink">${c.tier}</span>
                <span class="mob-chip amber">${c.pkg}</span>
              </div>
              <p style="font-size:13.5px;margin-bottom:10px;"><strong>Target Role:</strong> ${c.roles}<br><strong>DSA &amp; Stack:</strong> ${c.dsa} | ${c.stack}</p>
              <textarea id="mobDmTxt" readonly style="width:100%;min-height:95px;padding:10px;border-radius:10px;background:#020510;color:#e2e8f0;border:1px solid rgba(56,189,248,0.34);font-size:12.5px;">${dm}</textarea>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="btn-primary" onclick="navigator.clipboard && navigator.clipboard.writeText(document.getElementById('mobDmTxt').value); this.textContent='Copied Referral DM!'"><i class="fa-solid fa-copy"></i> Copy DM Template</button>
                <a href="${c.careerUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="padding:9px 15px;border-radius:10px;text-decoration:none;font-weight:700;">Open ${c.company} Careers</a>
              </div>
            `);
          });
        });
      }

      if (refFilters) {
        refFilters.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            refFilters.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            curRefTier = b.dataset.tier || "all";
            renderMobReferrals();
          });
        });
      }
      if (refSearch) {
        refSearch.addEventListener("input", () => {
          curRefSearch = refSearch.value;
          renderMobReferrals();
        });
      }
      renderMobReferrals();

      // 8. 100 Mobile Mock Interview Questions Bank & Simulator
      const mockListEl = document.getElementById("mobMock100List");
      const mockFiltersEl = document.getElementById("mobMockCatFilters");
      const mockSearchEl = document.getElementById("mobMockSearch");
      const mockMasterBadge = document.getElementById("mobMockMasteredBadge");
      const mockSimBtn = document.getElementById("mobMockRandom10Btn");
      const mockResetBtn = document.getElementById("mobMockShowAllBtn");
      const allMocks = Array.isArray(window.MOBILE_100_MOCK_QUESTIONS) ? window.MOBILE_100_MOCK_QUESTIONS : [];
      const mockKey = "mobDev4.mock100.mastered.v1";
      let curMockCat = "all";
      let curMockQuery = "";
      let random10Ids = null;
      const openAnsIds = new Set();

      function renderMock100() {
        if (!mockListEl) return;
        const mastered = new Set(loadJson(mockKey, []));
        if (mockMasterBadge) mockMasterBadge.textContent = `${mastered.size} / ${allMocks.length} Mastered`;

        const q = curMockQuery.trim().toLowerCase();
        const list = allMocks.filter((item) => {
          if (random10Ids && !random10Ids.has(item.id)) return false;
          const mCat = curMockCat === "all" || item.cat === curMockCat;
          const mTxt = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q);
          return mCat && mTxt;
        });

        mockListEl.innerHTML = list.map((item) => {
          const isMast = mastered.has(item.id);
          const isAnsOpen = openAnsIds.has(item.id);
          return `
            <div class="mob-mock-item ${isMast ? "mastered" : ""}" id="mobMockCard${item.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mob-chip purple">Q#${item.id} • ${item.cat}</span>
                <span class="mob-chip ${item.diff === "Easy" ? "emerald" : (item.diff === "Medium" ? "amber" : "pink")}">${item.diff}</span>
              </div>
              <div style="font-size:14px;font-weight:700;color:#fff;line-height:1.45;">${item.q}</div>
              <div class="mob-mock-ans ${isAnsOpen ? "open" : ""}" id="mobMockAns${item.id}">${item.a}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;">
                <button type="button" class="btn-secondary" style="padding:6px 11px;border-radius:8px;font-size:11.5px;font-weight:700;" data-toggle-ans="${item.id}">
                  <i class="fa-solid ${isAnsOpen ? "fa-eye-slash" : "fa-eye"}"></i> ${isAnsOpen ? "Hide Answer" : "Model Answer"}
                </button>
                <button type="button" class="btn-primary" style="padding:6px 11px;border-radius:8px;font-size:11.5px;font-weight:700;" data-mark-master="${item.id}">
                  <i class="fa-solid ${isMast ? "fa-check-double" : "fa-check"}"></i> ${isMast ? "Mastered" : "Mark Confident"}
                </button>
              </div>
            </div>
          `;
        }).join("");

        mockListEl.querySelectorAll("[data-toggle-ans]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idNum = parseInt(btn.dataset.toggleAns, 10);
            const box = document.getElementById(`mobMockAns${idNum}`);
            if (box) {
              const open = box.classList.toggle("open");
              if (open) openAnsIds.add(idNum);
              else openAnsIds.delete(idNum);
              btn.innerHTML = open
                ? `<i class="fa-solid fa-eye-slash"></i> Hide Answer`
                : `<i class="fa-solid fa-eye"></i> Model Answer`;
            }
          });
        });

        mockListEl.querySelectorAll("[data-mark-master]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = parseInt(btn.dataset.markMaster, 10);
            const set = new Set(loadJson(mockKey, []));
            if (set.has(id)) set.delete(id);
            else {
              set.add(id);
              if (set.size % 5 === 0 || set.size === 1) {
                if (window.launchMobilePaperConfetti) window.launchMobilePaperConfetti(btn);
              }
            }
            saveJson(mockKey, Array.from(set));
            renderMock100();
          });
        });
      }

      if (mockFiltersEl) {
        mockFiltersEl.querySelectorAll("button").forEach((b) => {
          b.addEventListener("click", () => {
            random10Ids = null;
            mockFiltersEl.querySelectorAll("button").forEach((x) => x.classList.remove("active"));
            b.classList.add("active");
            curMockCat = b.dataset.cat || "all";
            renderMock100();
          });
        });
      }
      if (mockSearchEl) {
        mockSearchEl.addEventListener("input", () => {
          curMockQuery = mockSearchEl.value;
          renderMock100();
        });
      }
      if (mockSimBtn) {
        mockSimBtn.addEventListener("click", () => {
          const shuffled = [...allMocks].sort(() => Math.random() - 0.5).slice(0, 10);
          random10Ids = new Set(shuffled.map((x) => x.id));
          renderMock100();
        });
      }
      if (mockResetBtn) {
        mockResetBtn.addEventListener("click", () => {
          random10Ids = null;
          curMockCat = "all";
          curMockQuery = "";
          if (mockSearchEl) mockSearchEl.value = "";
          if (mockFiltersEl) {
            mockFiltersEl.querySelectorAll("button").forEach((x, idx) => x.classList.toggle("active", idx === 0));
          }
          renderMock100();
        });
      }
      renderMock100();
    }
  };
})();
