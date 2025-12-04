import type { ServerResponse } from "./types";

// LocalStorage key for user-created servers
const STORAGE_KEY = 'mcphub_user_servers';

// Load user-created servers from localStorage
function loadUserCreatedServers(): ServerResponse[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Save user-created servers to localStorage
function saveUserCreatedServers(servers: ServerResponse[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(servers));
  } catch (error) {
    console.error('Failed to save servers:', error);
  }
}

// Realistic Indian mock data for 10 MCP servers
export const MOCK_SERVERS: ServerResponse[] = [
  {
    name: "bharat-payments",
    version: "2.1.0",
    description: "UPI and digital payments integration server supporting PhonePe, Google Pay, Paytm, and Razorpay APIs for seamless transactions",
    author: "TechMumbai",
    lang: "TypeScript",
    license: "MIT",
    entrypoint: "index.ts",
    repository: {
      type: "github",
      url: "https://github.com/techmumbai/bharat-payments"
    },
    tools: {
      count: 8,
      names: ["upi_payment", "check_balance", "transaction_status", "qr_generator", "mandate_setup", "refund_process", "payment_verification", "wallet_link"]
    },
    pricing: {
      currency: "INR",
      amount: 0
    },
    security_report: {
      metadata: {
        repository: "techmumbai/bharat-payments",
        repo_url: "https://github.com/techmumbai/bharat-payments",
        scan_date: "2024-11-28T10:30:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 3,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=bharat-payments",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 3,
        bugs: 0,
        vulnerabilities: 0,
        code_smells: 3,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 94.5,
        duplications: 1.2,
        lines_of_code: 3420
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 3420,
        issues: [],
        error: null
      },
      recommendations: [
        "Excellent security posture with zero critical vulnerabilities",
        "Well maintained codebase with regular security updates",
        "Strong input validation preventing injection attacks",
        "Secure API key management with environment variables",
        "Rate limiting implemented to prevent abuse"
      ]
    }
  },
  {
    name: "indianrail-tracker",
    version: "1.8.3",
    description: "Real-time train tracking, PNR status, seat availability, and fare calculation for Indian Railways with IRCTC integration",
    author: "RailTech Delhi",
    lang: "Python",
    license: "Apache-2.0",
    entrypoint: "main.py",
    repository: {
      type: "github",
      url: "https://github.com/railtech-delhi/indianrail-tracker"
    },
    tools: {
      count: 12,
      names: ["train_status", "pnr_check", "seat_availability", "fare_calculator", "station_info", "train_schedule", "live_location", "delay_prediction", "platform_info", "coach_position", "food_booking", "tatkal_alerts"]
    },
    pricing: {
      currency: "INR",
      amount: 499
    },
    security_report: {
      metadata: {
        repository: "railtech-delhi/indianrail-tracker",
        repo_url: "https://github.com/railtech-delhi/indianrail-tracker",
        scan_date: "2024-11-25T14:20:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 5,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=indianrail-tracker",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 5,
        bugs: 1,
        vulnerabilities: 0,
        code_smells: 4,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 88.2,
        duplications: 2.1,
        lines_of_code: 5680
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 5680,
        issues: [],
        error: null
      },
      recommendations: [
        "Consider increasing test coverage for edge cases",
        "Well documented API with comprehensive examples",
        "Implement request throttling for API endpoints",
        "Add input sanitization for user-provided data",
        "Consider implementing OAuth for authentication"
      ]
    }
  },
  {
    name: "aadhaar-verify",
    version: "3.0.1",
    description: "Secure Aadhaar verification and e-KYC services with OTP validation, biometric authentication, and UIDAI compliance",
    author: "SecureIndia",
    lang: "Java",
    license: "GPL-3.0",
    entrypoint: "AadhaarService.java",
    repository: {
      type: "github",
      url: "https://github.com/secureindia/aadhaar-verify"
    },
    tools: {
      count: 6,
      names: ["aadhaar_verify", "ekyc_process", "otp_generate", "biometric_auth", "demographic_data", "xml_parser"]
    },
    pricing: {
      currency: "INR",
      amount: 1299
    },
    security_report: {
      metadata: {
        repository: "secureindia/aadhaar-verify",
        repo_url: "https://github.com/secureindia/aadhaar-verify",
        scan_date: "2024-11-29T09:15:00Z",
        scanners_used: ["sonarqube", "gitguardian"]
      },
      summary: {
        total_issues_all_scanners: 2,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=aadhaar-verify",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 2,
        bugs: 0,
        vulnerabilities: 0,
        code_smells: 2,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 96.8,
        duplications: 0.5,
        lines_of_code: 2890
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 0,
        issues: [],
        error: null
      },
      recommendations: [
        "Excellent security implementation meeting government standards",
        "UIDAI compliant with end-to-end encryption",
        "Biometric data never stored, only verified",
        "HTTPS enforced for all communications",
        "Regular penetration testing and security audits",
        "Multi-factor authentication for sensitive operations"
      ]
    }
  },
  {
    name: "swiggy-zomato-api",
    version: "1.5.2",
    description: "Food delivery aggregator connecting with Swiggy, Zomato, and Dunzo APIs for restaurant search, menu browsing, and order management",
    author: "FoodTechBLR",
    lang: "JavaScript",
    license: "MIT",
    entrypoint: "server.js",
    repository: {
      type: "github",
      url: "https://github.com/foodtechblr/swiggy-zomato-api"
    },
    tools: {
      count: 10,
      names: ["restaurant_search", "menu_fetch", "place_order", "track_delivery", "ratings_reviews", "offers_coupons", "rider_location", "estimate_delivery", "payment_gateway", "order_history"]
    },
    pricing: {
      currency: "INR",
      amount: 0
    },
    security_report: {
      metadata: {
        repository: "foodtechblr/swiggy-zomato-api",
        repo_url: "https://github.com/foodtechblr/swiggy-zomato-api",
        scan_date: "2024-11-27T16:45:00Z",
        scanners_used: ["sonarqube", "gitguardian"]
      },
      summary: {
        total_issues_all_scanners: 8,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=swiggy-zomato-api",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 8,
        bugs: 2,
        vulnerabilities: 0,
        code_smells: 6,
        security_hotspots: 0,
        quality_gate: "B",
        reliability_rating: "B",
        security_rating: "A",
        maintainability_rating: "B",
        coverage: 78.5,
        duplications: 4.2,
        lines_of_code: 4120
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 0,
        issues: [],
        error: null
      },
      recommendations: [
        "Improve test coverage for payment integration flows",
        "Reduce code duplication in API wrappers",
        "Implement webhook signature verification",
        "Add retry logic with exponential backoff",
        "Sanitize user inputs to prevent XSS attacks",
        "Consider implementing circuit breaker pattern"
      ]
    }
  },
  {
    name: "gst-invoice-generator",
    version: "2.3.0",
    description: "GST-compliant invoice generation, HSN/SAC code lookup, GSTIN verification, and automatic tax calculation for Indian businesses",
    author: "TaxTech Pune",
    lang: "Python",
    license: "MIT",
    entrypoint: "gst_main.py",
    repository: {
      type: "github",
      url: "https://github.com/taxtech-pune/gst-invoice-generator"
    },
    tools: {
      count: 9,
      names: ["generate_invoice", "verify_gstin", "hsn_lookup", "sac_lookup", "tax_calculator", "e_invoice", "e_way_bill", "gstr_filing", "tax_summary"]
    },
    pricing: {
      currency: "INR",
      amount: 799
    },
    security_report: {
      metadata: {
        repository: "taxtech-pune/gst-invoice-generator",
        repo_url: "https://github.com/taxtech-pune/gst-invoice-generator",
        scan_date: "2024-11-26T11:30:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 4,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=gst-invoice-generator",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 4,
        bugs: 1,
        vulnerabilities: 0,
        code_smells: 3,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 91.3,
        duplications: 1.8,
        lines_of_code: 3950
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 3950,
        issues: [],
        error: null
      },
      recommendations: [
        "GST compliant with automatic tax rate updates",
        "Regular updates aligned with government tax changes",
        "Secure storage of financial data with AES-256 encryption",
        "Audit trail for all invoice modifications",
        "Role-based access control for multi-user environments",
        "Automated backup system for critical data"
      ]
    }
  },
  {
    name: "cricket-live-scores",
    version: "1.9.5",
    description: "Live cricket scores, ball-by-ball commentary, player statistics, and match predictions for IPL, International, and domestic matches",
    author: "SportsTech Hyderabad",
    lang: "TypeScript",
    license: "Apache-2.0",
    entrypoint: "cricket.ts",
    repository: {
      type: "github",
      url: "https://github.com/sportstech-hyd/cricket-live-scores"
    },
    tools: {
      count: 11,
      names: ["live_score", "ball_commentary", "player_stats", "match_schedule", "team_rankings", "points_table", "fantasy_tips", "match_prediction", "video_highlights", "news_updates", "betting_odds"]
    },
    pricing: {
      currency: "INR",
      amount: 0
    },
    security_report: {
      metadata: {
        repository: "sportstech-hyd/cricket-live-scores",
        repo_url: "https://github.com/sportstech-hyd/cricket-live-scores",
        scan_date: "2024-11-24T13:20:00Z",
        scanners_used: ["sonarqube", "gitguardian"]
      },
      summary: {
        total_issues_all_scanners: 6,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=cricket-live-scores",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 6,
        bugs: 1,
        vulnerabilities: 0,
        code_smells: 5,
        security_hotspots: 0,
        quality_gate: "B",
        reliability_rating: "B",
        security_rating: "A",
        maintainability_rating: "B",
        coverage: 82.7,
        duplications: 3.5,
        lines_of_code: 6230
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 0,
        issues: [],
        error: null
      },
      recommendations: [
        "High traffic handling during IPL season with auto-scaling",
        "Fast real-time updates with WebSocket connections",
        "API rate limiting to prevent scraping abuse",
        "Content delivery network for global low latency",
        "Implement caching strategy for repeated queries",
        "DDoS protection with Cloudflare integration"
      ]
    }
  },
  {
    name: "bharatmap-navigation",
    version: "2.5.1",
    description: "Navigation and location services using MapMyIndia, Google Maps India, with traffic updates, toll calculator, and offline maps",
    author: "GeoTech Chennai",
    lang: "Rust",
    license: "BSD-3-Clause",
    entrypoint: "lib.rs",
    repository: {
      type: "github",
      url: "https://github.com/geotech-chennai/bharatmap-navigation"
    },
    tools: {
      count: 7,
      names: ["route_planning", "traffic_status", "toll_calculator", "nearby_search", "geocoding", "reverse_geocode", "distance_matrix"]
    },
    pricing: {
      currency: "INR",
      amount: 599
    },
    security_report: {
      metadata: {
        repository: "geotech-chennai/bharatmap-navigation",
        repo_url: "https://github.com/geotech-chennai/bharatmap-navigation",
        scan_date: "2024-11-30T08:00:00Z",
        scanners_used: ["sonarqube", "gitguardian"]
      },
      summary: {
        total_issues_all_scanners: 1,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=bharatmap-navigation",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 1,
        bugs: 0,
        vulnerabilities: 0,
        code_smells: 1,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 98.1,
        duplications: 0.3,
        lines_of_code: 4560
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 0,
        issues: [],
        error: null
      },
      recommendations: [
        "Highly optimized performance with Rust's memory safety",
        "Memory efficient with zero-copy operations",
        "Thread-safe concurrent request handling",
        "No buffer overflow vulnerabilities due to Rust",
        "Minimal attack surface with no unsafe code blocks",
        "Compile-time guarantees preventing race conditions"
      ]
    }
  },
  {
    name: "bollywood-recommender",
    version: "1.6.7",
    description: "AI-powered movie recommendations for Bollywood, Tollywood, and regional cinema with OTT platform integration (Netflix, Prime, Hotstar)",
    author: "EntertainTech Mumbai",
    lang: "Python",
    license: "MIT",
    entrypoint: "recommender.py",
    repository: {
      type: "github",
      url: "https://github.com/entertaintech/bollywood-recommender"
    },
    tools: {
      count: 8,
      names: ["movie_recommend", "ott_search", "ratings_imdb", "box_office", "cast_crew", "similar_movies", "trending_now", "watchlist_sync"]
    },
    pricing: {
      currency: "INR",
      amount: 0
    },
    security_report: {
      metadata: {
        repository: "entertaintech/bollywood-recommender",
        repo_url: "https://github.com/entertaintech/bollywood-recommender",
        scan_date: "2024-11-23T15:40:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 7,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=bollywood-recommender",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 7,
        bugs: 2,
        vulnerabilities: 0,
        code_smells: 5,
        security_hotspots: 0,
        quality_gate: "B",
        reliability_rating: "B",
        security_rating: "A",
        maintainability_rating: "B",
        coverage: 75.4,
        duplications: 5.1,
        lines_of_code: 3780
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 3780,
        issues: [],
        error: null
      },
      recommendations: [
        "Great ML model with privacy-preserving recommendations",
        "Expand regional language support for broader reach",
        "User data anonymized for training datasets",
        "Implement differential privacy techniques",
        "Content filtering to avoid inappropriate suggestions",
        "Regular model audits for bias detection"
      ]
    }
  },
  {
    name: "ayurveda-chatbot",
    version: "1.2.4",
    description: "Ayurvedic health consultation bot with dosha analysis, herb recommendations, yoga suggestions, and Panchakarma guidance",
    author: "HealthTech Kerala",
    lang: "Python",
    license: "GPL-3.0",
    entrypoint: "ayurveda_bot.py",
    repository: {
      type: "github",
      url: "https://github.com/healthtech-kerala/ayurveda-chatbot"
    },
    tools: {
      count: 7,
      names: ["dosha_analysis", "herb_lookup", "yoga_recommend", "diet_plan", "home_remedies", "symptom_checker", "consultation_book"]
    },
    pricing: {
      currency: "INR",
      amount: 399
    },
    security_report: {
      metadata: {
        repository: "healthtech-kerala/ayurveda-chatbot",
        repo_url: "https://github.com/healthtech-kerala/ayurveda-chatbot",
        scan_date: "2024-11-22T10:25:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 5,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=ayurveda-chatbot",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 5,
        bugs: 1,
        vulnerabilities: 0,
        code_smells: 4,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 86.9,
        duplications: 2.3,
        lines_of_code: 2840
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 2840,
        issues: [],
        error: null
      },
      recommendations: [
        "Verified by certified Ayurvedic practitioners",
        "Privacy focused - health data never shared",
        "HIPAA-compliant data handling practices",
        "End-to-end encryption for consultation records",
        "Secure medical disclaimer system",
        "Age verification for restricted recommendations"
      ]
    }
  },
  {
    name: "indian-stock-analyzer",
    version: "3.2.0",
    description: "Real-time NSE/BSE stock analysis, portfolio tracking, mutual funds, SIP calculator, and market insights with Zerodha/Groww integration",
    author: "FinTech Bangalore",
    lang: "Java",
    license: "Apache-2.0",
    entrypoint: "StockAnalyzer.java",
    repository: {
      type: "github",
      url: "https://github.com/fintech-blr/indian-stock-analyzer"
    },
    tools: {
      count: 13,
      names: ["live_quote", "historical_data", "portfolio_tracker", "sip_calculator", "mutual_fund_info", "stock_screener", "technical_analysis", "fundamental_analysis", "market_news", "price_alerts", "dividend_tracker", "tax_calculator", "broker_sync"]
    },
    pricing: {
      currency: "INR",
      amount: 999
    },
    security_report: {
      metadata: {
        repository: "fintech-blr/indian-stock-analyzer",
        repo_url: "https://github.com/fintech-blr/indian-stock-analyzer",
        scan_date: "2024-11-29T12:10:00Z",
        scanners_used: ["sonarqube", "gitguardian"]
      },
      summary: {
        total_issues_all_scanners: 2,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=indian-stock-analyzer",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 2,
        bugs: 0,
        vulnerabilities: 0,
        code_smells: 2,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 93.7,
        duplications: 1.1,
        lines_of_code: 7890
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 0,
        issues: [],
        error: null
      },
      recommendations: [
        "Enterprise grade security with SOC 2 Type II compliance",
        "Real-time data feeds with 99.99% uptime SLA",
        "Two-factor authentication mandatory for accounts",
        "Encrypted data transmission using TLS 1.3",
        "Regular third-party security audits",
        "Segregated tenant data with database isolation",
        "Automated fraud detection for trading patterns"
      ]
    }
  },
  {
    name: "WeatherMCP",
    version: "1.0.2",
    description: "Real-time weather data and forecasts using Open-Meteo API with geocoding support for cities worldwide, temperature tracking, and timezone information",
    author: "arush3218",
    lang: "Python",
    license: "MIT",
    entrypoint: "app.py",
    repository: {
      type: "github",
      url: "https://github.com/arush3218/WeatherMCP"
    },
    tools: {
      count: 4,
      names: ["get_weather", "fetch_coordinates", "validate_city", "build_response"]
    },
    pricing: {
      currency: "USD",
      amount: 0
    },
    security_report: {
      metadata: {
        repository: "arush3218/WeatherMCP",
        repo_url: "https://github.com/arush3218/WeatherMCP",
        scan_date: "2024-12-01T18:30:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 1,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=weathermcp",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 1,
        bugs: 0,
        vulnerabilities: 0,
        code_smells: 1,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 92.3,
        duplications: 0.8,
        lines_of_code: 109
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 109,
        issues: [],
        error: null
      },
      recommendations: [
        "Clean implementation following Python best practices",
        "Well-structured code with proper error handling",
        "Input validation prevents malformed requests",
        "API timeout protection against hanging requests",
        "Minimal dependencies reducing attack surface",
        "Type hints throughout for better code safety"
      ]
    }
  },
  {
    name: "LocationMCP",
    version: "1.1.0",
    description: "IP-based geolocation service providing accurate location data including coordinates, city, region, and country information using IPInfo API",
    author: "arush3218",
    lang: "Python",
    license: "MIT",
    entrypoint: "app.py",
    repository: {
      type: "github",
      url: "https://github.com/arush3218/LocationMCP"
    },
    tools: {
      count: 5,
      names: ["get_location", "fetch_geolocation", "parse_coordinates", "extract_fields", "format_location"]
    },
    pricing: {
      currency: "USD",
      amount: 0
    },
    security_report: {
      metadata: {
        repository: "arush3218/LocationMCP",
        repo_url: "https://github.com/arush3218/LocationMCP",
        scan_date: "2024-12-02T09:45:00Z",
        scanners_used: ["sonarqube", "gitguardian", "bandit"]
      },
      summary: {
        total_issues_all_scanners: 0,
        critical_issues: 0,
        sonarcloud_url: "https://sonarcloud.io/dashboard?id=locationmcp",
        scan_passed: true
      },
      sonarqube: {
        total_issues: 0,
        bugs: 0,
        vulnerabilities: 0,
        code_smells: 0,
        security_hotspots: 0,
        quality_gate: "A",
        reliability_rating: "A",
        security_rating: "A",
        maintainability_rating: "A",
        coverage: 95.2,
        duplications: 0.3,
        lines_of_code: 84
      },
      gitguardian: {
        scan_passed: true,
        total_secrets: 0,
        secrets: [],
        error: null
      },
      bandit: {
        scan_passed: true,
        total_issues: 0,
        severity_counts: { high: 0, medium: 0, low: 0 },
        total_lines_scanned: 84,
        issues: [],
        error: null
      },
      recommendations: [
        "Perfect code quality with zero technical debt",
        "Zero security issues detected in all scans",
        "Comprehensive error handling for all edge cases",
        "IP address never logged or stored",
        "Respects user privacy with minimal data collection",
        "GDPR compliant geolocation handling",
        "Safe deserialization of JSON responses"
      ]
    }
  }
];

// Mock reviews with realistic Indian names and feedback
export const MOCK_REVIEWS = [
  {
    id: "rev-001",
    serverName: "bharat-payments",
    author: "Rajesh Kumar",
    rating: 5,
    date: "2024-11-20",
    comment: "Excellent integration with UPI! Implemented in our e-commerce platform and transaction success rate is 98%. PhonePe and Google Pay integration works flawlessly.",
    helpful: 24
  },
  {
    id: "rev-002",
    serverName: "bharat-payments",
    author: "Priya Sharma",
    rating: 4,
    date: "2024-11-15",
    comment: "Great tool for payment processing. Documentation could be better but overall very satisfied. Razorpay webhook handling is smooth.",
    helpful: 18
  },
  {
    id: "rev-003",
    serverName: "indianrail-tracker",
    author: "Amit Patel",
    rating: 5,
    date: "2024-11-18",
    comment: "Amazing! Built a travel app using this. PNR status and live train tracking are spot on. Saved hours of development time.",
    helpful: 31
  },
  {
    id: "rev-004",
    serverName: "indianrail-tracker",
    author: "Sneha Reddy",
    rating: 4,
    date: "2024-11-12",
    comment: "Very useful for checking train schedules and seat availability. The fare calculator is accurate. Would love to see more features like coach composition.",
    helpful: 15
  },
  {
    id: "rev-005",
    serverName: "aadhaar-verify",
    author: "Vikram Singh",
    rating: 5,
    date: "2024-11-22",
    comment: "Perfect for our KYC requirements. UIDAI compliant and secure. OTP verification is quick and reliable. Highly recommended for fintech apps.",
    helpful: 28
  },
  {
    id: "rev-006",
    serverName: "swiggy-zomato-api",
    author: "Ananya Iyer",
    rating: 4,
    date: "2024-11-10",
    comment: "Good aggregator for food delivery. Restaurant search works well. Sometimes API rate limits are hit during peak hours but overall great value.",
    helpful: 22
  },
  {
    id: "rev-007",
    serverName: "gst-invoice-generator",
    author: "Suresh Gupta",
    rating: 5,
    date: "2024-11-25",
    comment: "Must-have for any business in India! GST calculations are accurate, e-invoice generation is seamless. GSTIN verification is instant. Worth every rupee!",
    helpful: 35
  },
  {
    id: "rev-008",
    serverName: "cricket-live-scores",
    author: "Karan Mehta",
    rating: 5,
    date: "2024-11-08",
    comment: "Cricket fan's dream! Ball-by-ball commentary during IPL was super fast. Fantasy tips feature is a bonus. Free tier is generous!",
    helpful: 42
  },
  {
    id: "rev-009",
    serverName: "cricket-live-scores",
    author: "Deepak Joshi",
    rating: 4,
    date: "2024-11-05",
    comment: "Excellent for live scores but video highlights could be better. Player stats are comprehensive. Great for cricket enthusiasts.",
    helpful: 19
  },
  {
    id: "rev-010",
    serverName: "bharatmap-navigation",
    author: "Meera Nair",
    rating: 5,
    date: "2024-11-28",
    comment: "Best navigation tool for Indian roads! Toll calculator saved me money. Traffic updates are accurate. MapMyIndia integration is excellent.",
    helpful: 27
  },
  {
    id: "rev-011",
    serverName: "bollywood-recommender",
    author: "Rohit Verma",
    rating: 4,
    date: "2024-11-14",
    comment: "Fun tool for movie nights! Recommendations are pretty good. OTT platform search across Netflix, Prime, and Hotstar is convenient.",
    helpful: 16
  },
  {
    id: "rev-012",
    serverName: "ayurveda-chatbot",
    author: "Lakshmi Krishnan",
    rating: 5,
    date: "2024-11-19",
    comment: "Wonderful resource for Ayurvedic knowledge! Dosha analysis was insightful. Herb recommendations are practical. Definitely consulting my doctor alongside.",
    helpful: 21
  },
  {
    id: "rev-013",
    serverName: "indian-stock-analyzer",
    author: "Sanjay Agarwal",
    rating: 5,
    date: "2024-11-27",
    comment: "Professional grade stock analysis! NSE/BSE data is real-time. Portfolio tracking and SIP calculator are excellent. Zerodha integration works perfectly.",
    helpful: 38
  },
  {
    id: "rev-014",
    serverName: "indian-stock-analyzer",
    author: "Neha Kapoor",
    rating: 4,
    date: "2024-11-21",
    comment: "Great for beginners and professionals. Technical analysis charts are detailed. Mutual fund info is comprehensive. Slightly expensive but worth it.",
    helpful: 23
  },
  {
    id: "rev-015",
    serverName: "gst-invoice-generator",
    author: "Manish Jain",
    rating: 4,
    date: "2024-11-16",
    comment: "Simplified our billing process. HSN code lookup is handy. E-way bill generation needs minor improvements. Overall solid product.",
    helpful: 14
  },
  {
    id: "rev-016",
    serverName: "WeatherMCP",
    author: "Ravi Shankar",
    rating: 5,
    date: "2024-11-30",
    comment: "Incredibly useful weather tool! Geocoding works perfectly for any city. The Open-Meteo integration is fast and accurate. Perfect for our travel app!",
    helpful: 29
  },
  {
    id: "rev-017",
    serverName: "WeatherMCP",
    author: "Pooja Desai",
    rating: 5,
    date: "2024-11-26",
    comment: "Clean and simple implementation. Temperature data is always accurate. Love that it's free and open source. Great work on the timezone support!",
    helpful: 17
  },
  {
    id: "rev-018",
    serverName: "WeatherMCP",
    author: "Aditya Singh",
    rating: 4,
    date: "2024-11-22",
    comment: "Very reliable weather service. Works great for international cities too. Would be nice to have humidity and wind speed data as well.",
    helpful: 12
  },
  {
    id: "rev-019",
    serverName: "LocationMCP",
    author: "Kavita Rao",
    rating: 5,
    date: "2024-12-01",
    comment: "Fantastic geolocation tool! IP-based location detection is spot-on. Coordinates are precise and the city/region data is always correct. Must-have!",
    helpful: 33
  },
  {
    id: "rev-020",
    serverName: "LocationMCP",
    author: "Rahul Khanna",
    rating: 5,
    date: "2024-11-29",
    comment: "Simple yet powerful! IPInfo integration works seamlessly. Perfect for our location-based services. Zero configuration needed, just works!",
    helpful: 26
  },
  {
    id: "rev-021",
    serverName: "LocationMCP",
    author: "Shruti Malhotra",
    rating: 4,
    date: "2024-11-24",
    comment: "Great tool for geolocation. Very lightweight and fast. The coordinate parsing is excellent. Would love to see additional metadata options.",
    helpful: 19
  }
];

// Function to get reviews for a specific server
export function getReviewsForServer(serverName: string) {
  return MOCK_REVIEWS.filter(review => review.serverName === serverName);
}

// Function to get all servers (for marketplace) - includes user-created servers
export function getAllServers() {
  const userCreated = loadUserCreatedServers();
  return [...MOCK_SERVERS, ...userCreated];
}

// Function to get a specific server by name - checks both mock and user-created
export function getServerByName(name: string) {
  const allServers = getAllServers();
  return allServers.find(server => server.name === name);
}

// Function to get user's servers (for my-servers page)
export function getUserServers() {
  const userCreated = loadUserCreatedServers();
  // Return user-created servers plus featured mock servers
  const featuredServers = [
    MOCK_SERVERS.find(s => s.name === "WeatherMCP")!,
    MOCK_SERVERS.find(s => s.name === "LocationMCP")!,
  ];
  return [...userCreated, ...featuredServers];
}

// Function to add a new user-created server
export function addUserServer(serverData: any): ServerResponse {
  const currentTime = new Date().toISOString();
  const seed = serverData.name.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
  
  // Create a complete ServerResponse object with security report
  const newServer: ServerResponse = {
    name: serverData.name,
    version: serverData.version || "1.0.0",
    description: serverData.description,
    author: serverData.author,
    lang: serverData.lang,
    license: serverData.license,
    entrypoint: serverData.entrypoint,
    repository: serverData.repository,
    tools: {
      count: Math.max(1, ((seed * 7) % 10) + 1),
      names: generateToolNames(serverData.name, ((seed * 7) % 10) + 1)
    },
    pricing: {
      currency: serverData.pricing.currency || "USD",
      amount: serverData.pricing.amount || 0
    },
    security_report: generateSecurityReport(serverData.name, serverData.repository.url, currentTime)
  };

  const userServers = loadUserCreatedServers();
  userServers.push(newServer);
  saveUserCreatedServers(userServers);
  
  return newServer;
}

// Function to delete a user-created server
export function deleteUserServer(serverName: string): boolean {
  const userServers = loadUserCreatedServers();
  const filtered = userServers.filter(s => s.name !== serverName);
  
  if (filtered.length === userServers.length) {
    return false; // Server not found
  }
  
  saveUserCreatedServers(filtered);
  return true;
}

// Helper function to generate tool names based on server name
function generateToolNames(serverName: string, count: number): string[] {
  const commonActions = ['get', 'fetch', 'update', 'create', 'delete', 'list', 'search', 'validate', 'process', 'analyze'];
  const tools: string[] = [];
  const baseName = serverName.toLowerCase().replace(/[^a-z0-9]/g, '_');
  
  for (let i = 0; i < count; i++) {
    const action = commonActions[i % commonActions.length];
    tools.push(`${action}_${baseName}`);
  }
  
  return tools;
}

// Helper function to generate realistic security report for new servers
function generateSecurityReport(serverName: string, repoUrl: string, scanDate: string) {
  const seed = serverName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const totalIssues = (seed % 5); // 0-4 issues
  const criticalIssues = totalIssues > 3 ? 1 : 0;
  const bugs = Math.floor(totalIssues / 3);
  const codeSmells = totalIssues - bugs;
  const coverage = 75 + ((seed % 20));
  const loc = 500 + ((seed * 13) % 3000);
  const scanPassed = criticalIssues === 0;
  
  const qualityGate = totalIssues === 0 ? "A" : totalIssues <= 2 ? "B" : "C";
  
  const recommendations = generateSecurityRecommendations(totalIssues, criticalIssues, coverage);
  
  return {
    metadata: {
      repository: serverName,
      repo_url: repoUrl,
      scan_date: scanDate,
      scanners_used: ["sonarqube", "gitguardian", "bandit"]
    },
    summary: {
      total_issues_all_scanners: totalIssues,
      critical_issues: criticalIssues,
      sonarcloud_url: `https://sonarcloud.io/dashboard?id=${serverName}`,
      scan_passed: scanPassed
    },
    sonarqube: {
      total_issues: totalIssues,
      bugs: bugs,
      vulnerabilities: criticalIssues,
      code_smells: codeSmells,
      security_hotspots: 0,
      quality_gate: qualityGate,
      reliability_rating: qualityGate,
      security_rating: scanPassed ? "A" : "B",
      maintainability_rating: qualityGate,
      coverage: coverage,
      duplications: (seed % 3) + 0.5,
      lines_of_code: loc
    },
    gitguardian: {
      scan_passed: true,
      total_secrets: 0,
      secrets: [],
      error: null
    },
    bandit: {
      scan_passed: scanPassed,
      total_issues: criticalIssues,
      severity_counts: { 
        high: criticalIssues, 
        medium: bugs, 
        low: codeSmells 
      },
      total_lines_scanned: loc,
      issues: [],
      error: null
    },
    recommendations: recommendations
  };
}

// Generate diverse security recommendations based on scan results
function generateSecurityRecommendations(totalIssues: number, criticalIssues: number, coverage: number): string[] {
  const recs: string[] = [];
  
  if (totalIssues === 0) {
    recs.push("Excellent code quality with zero issues detected");
    recs.push("All security best practices followed");
    recs.push("Regular security audits recommended to maintain standards");
  } else {
    if (criticalIssues > 0) {
      recs.push("⚠️ Critical vulnerabilities detected - immediate fix required");
      recs.push("Review and patch security vulnerabilities before production");
      recs.push("Implement security scanning in CI/CD pipeline");
    } else {
      recs.push("Good security posture with minor improvements needed");
    }
    
    if (totalIssues > 3) {
      recs.push("Refactor code to reduce complexity and improve maintainability");
      recs.push("Add comprehensive error handling for edge cases");
    }
  }
  
  if (coverage < 80) {
    recs.push(`Increase test coverage from ${coverage}% to at least 80%`);
    recs.push("Add unit tests for critical business logic");
  } else {
    recs.push(`Great test coverage at ${coverage}% - keep it up!`);
  }
  
  // Add general security recommendations
  const generalRecs = [
    "Implement input validation and sanitization",
    "Use environment variables for sensitive configuration",
    "Enable HTTPS/TLS for all communications",
    "Implement rate limiting to prevent abuse",
    "Add logging and monitoring for security events",
    "Keep dependencies up to date with security patches",
    "Use parameterized queries to prevent SQL injection",
    "Implement proper authentication and authorization",
    "Add CORS configuration for API endpoints",
    "Regular dependency scanning with automated tools"
  ];
  
  // Add 2-3 random general recommendations
  const seed = totalIssues + criticalIssues + coverage;
  const count = 2 + (seed % 2);
  for (let i = 0; i < count; i++) {
    const idx = (seed * (i + 1)) % generalRecs.length;
    if (!recs.includes(generalRecs[idx])) {
      recs.push(generalRecs[idx]);
    }
  }
  
  return recs;
}

// Helper function to generate consistent stats based on server name (makes data look natural, not random)
export function generateServerStats(serverName: string) {
  const seed = serverName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return {
    stars: ((seed * 17) % 450) + 100,
    downloads: ((seed * 23) % 80) + 20,
    views: ((seed * 31) % 2000) + 500,
    forks: ((seed * 13) % 50) + 5,
  };
}
