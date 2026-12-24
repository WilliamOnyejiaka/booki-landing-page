// Copy taken from bookirides.com
export const PHONE = "+234 705 200 8482";
export const PHONE_TEL = "tel:+2347052008482";
export const WHATSAPP = "https://wa.me/2347052008482";

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/booki_rides/" },
  { label: "TikTok", href: "https://www.tiktok.com/@booki_rides" },
  { label: "Facebook", href: "https://www.facebook.com/share/19dZMRQxkD/" },
];

export const services = [
  {
    key: "ride",
    tag: "01",
    title: "Ride-Hailing",
    desc: "Get picked up by a top-rated driver in minutes and enjoy a comfortable ride to wherever you are going.",
    long: "Our ride-hailing service makes everyday movement easier by giving you instant access to trusted drivers.",
    img: "/images/wheel.webp",
    photo: "/images/driver1.webp",
  },
  {
    key: "delivery",
    tag: "02",
    title: "Logistics Delivery",
    desc: "Send packages, documents or gifts anywhere in the city. Real-time tracking included for peace of mind.",
    long: "Send and receive packages with confidence through our fast and secure delivery service that eliminates delays.",
    img: "/images/box.webp",
    photo: "/images/driver3.webp",
  },
  {
    key: "ticket",
    tag: "03",
    title: "Seat Reservation",
    desc: "Book seats on comfortable intercity buses. Choose your seat, pay online and travel hassle-free.",
    long: "Skip the stress of crowded parks and unpredictable transport schedules by reserving your seat ahead of time.",
    img: "/images/ticket.webp",
    photo: "/images/driver2.webp",
  },
] as const;

export const features = [
  { title: "Super Fast", desc: "Average pickup time under 5 minutes.", icon: "zap" },
  { title: "Reliable & Safe", desc: "All trips are tracked and insured.", icon: "shield" },
  { title: "Secure Payments", desc: "Cashless, secure transactions.", icon: "card" },
  { title: "Verified Drivers", desc: "Background checks on all partners.", icon: "badge" },
  { title: "Multiple Cities", desc: "On-app to travel across the country.", icon: "map" },
  { title: "24/7 Support", desc: "Help is just a tap away, anytime.", icon: "headset" },
] as const;

export const steps = [
  {
    title: "Book In Seconds",
    desc: "Enter your destination, choose your service and confirm your booking with a single tap.",
  },
  {
    title: "Track Your Driver",
    desc: "Watch your driver or delivery arrive in real-time on the map and get live status updates.",
  },
  {
    title: "Arrive & Pay",
    desc: "Reach destination or receive item. Payment is handled seamlessly through the app.",
  },
];

export const testimonials = [
  {
    name: "Ifeoma Onu",
    text: "This ride app has become indispensable for me. I can book a ride instantly, and I am always picked up promptly. It is reliable, so I never have to worry about being late for a crucial meeting.",
  },
  {
    name: "Chuka Eze",
    text: "Best ride app in Aba! The drivers are professional and the app is super easy to use. I use it every day for work.",
  },
  {
    name: "Adaeze Nwosu",
    text: "The delivery service is amazing. My packages always arrive on time and in perfect condition. Highly recommended!",
  },
  {
    name: "Emeka Okafor",
    text: "I love how easy it is to book a seat for intercity travel. No more standing in long queues at bus parks!",
  },
  {
    name: "Ngozi Obi",
    text: "Safe, affordable and always on time. Bookie has completely changed how I commute every day.",
  },
];

export const faqs = [
  {
    q: "How do I book a ride on the app?",
    a: "Open the app, enter your destination, choose your ride type, and confirm your booking. A driver will be assigned to you instantly.",
  },
  {
    q: "Can I schedule a ride for later?",
    a: "Yes. When booking, pick a later pickup time and we'll match you with a driver ahead of your trip.",
  },
  {
    q: "How does seat reservation for parks work?",
    a: "Browse available seats on your route, select your preferred seat and travel date, then pay securely through the app.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept card payments, bank transfers, and Booki wallet. You can manage your payment methods in the app settings.",
  },
  {
    q: "How do I send a package through the app?",
    a: "Choose Delivery, enter pickup and drop-off locations, describe your package, and a rider will collect it. Track it live until it arrives.",
  },
  {
    q: "How do I become a driver on the platform?",
    a: "Download the driver app, sign up, upload your documents, and once verified, you can start accepting ride and delivery requests.",
  },
];

export const values = [
  { title: "Innovation", desc: "We leverage technology to simplify mobility and logistics." },
  { title: "Safety First", desc: "Every ride and delivery is handled with the highest standards of security." },
  { title: "Reliability", desc: "On-time pickups, deliveries, and reservations — always." },
];

export const lgas = ["Aba North", "Aba South", "Obingwa", "Osisioma Ngwa", "Ugwunagbo"];

export const about = {
  intro:
    "A team driven by innovation and convenience, committed to connecting people and places seamlessly.",
  story:
    "We started with a simple idea: make commuting, deliveries, and travel easier for everyone. What began as a vision to connect people and places seamlessly has grown into a platform that empowers users to move with confidence and convenience.",
  mission: "To provide safe, reliable, and effortless transportation and delivery solutions for every journey.",
  vision: "To become the most trusted travel and logistics platform, transforming the way people move in cities and beyond.",
  invite:
    "Whether you're a rider, a shipper, or a traveler, we invite you to experience the difference. Download our app and discover how seamless movement can be.",
};

export const ADDRESS = "44, Umuamacha, Aba, Abia State";
export const HOURS = "Mon - Fri (9am - 5pm)";

export const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/#how", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const appSteps = [
  {
    title: "App Download",
    desc: "Install your adventure by downloading the Booki App, available for free on both Android and iOS platforms.",
  },
  {
    title: "Account Setup",
    desc: "Quickly set up your account in a matter of minutes, requiring only minimal details to start your Booki experience.",
  },
  {
    title: "Choose Location",
    desc: "Choose your location to see what's nearby. You can always adjust your search radius later.",
  },
  {
    title: "Route Confidence",
    desc: "Plan your route effortlessly with the app, ensuring a smooth journey between your location and destination.",
  },
];

// Places offered by the booking search (the live site uses Google Places; this list keeps the demo offline)
export const abaPlaces = [
  "Ariaria International Market",
  "Aba Main Market (Ekeoha)",
  "Aba Mall, Ngwa Road",
  "Abia State Polytechnic",
  "Aba Sports Club",
  "Asa Road",
  "Azikiwe Road",
  "Brass Junction",
  "Cemetery Road",
  "Eziukwu Road",
  "Faulks Road",
  "Ngwa Road",
  "Ogbor Hill",
  "Osisioma Junction",
  "Port Harcourt Road",
  "Umuamacha",
  "Umungasi",
  "Okigwe Road",
  "St. Michael's Road",
  "Aba Railway Station",
];

export const cities = ["Aba", "Umuahia", "Port Harcourt", "Owerri", "Enugu", "Uyo", "Onitsha", "Lagos", "Abuja"];

export type Post = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  img: string;
  url?: string;
  local?: boolean;
};

// Shown when the Dev.to feed can't be reached (same idea as the live site's cached posts)
export const cachedPosts: Post[] = [
  {
    id: "taxi-app-development-guide-2025",
    title: "Taxi App Development: A Complete Guide for 2025",
    excerpt: "Why 2025 is the perfect year to build a taxi app — the trends, core features and next-gen functionality shaping ride-hailing.",
    category: "Mobility",
    readTime: "15 mins read",
    author: "Osondu Chinonso",
    date: "25 Dec, 2025",
    img: "/images/driver1.webp",
    local: true,
  },
  {
    id: "yango-clone-apps",
    title: "How Yango Clone Apps Drive Ride-Hailing Business",
    excerpt: "Yango clone apps offer faster launch, lower costs, and a proven model, reducing development time and costs, and allowing quick market testing.",
    category: "Market Trends",
    readTime: "5 mins read",
    author: "Esther Sani",
    date: "5 Dec, 2025",
    img: "/images/driver2.webp",
  },
  {
    id: "personalized-ride-hailing",
    title: "The Ride-Hailing Mobile for Personalized Experiences",
    excerpt: "A quantitative study of taxi service experience, evaluating users' experiences with yellow taxi services.",
    category: "User Experience",
    readTime: "5 mins read",
    author: "Esther Sani",
    date: "5 Dec, 2025",
    img: "/images/driver4.webp",
  },
  {
    id: "travelers-attitude",
    title: "Analyzing Travelers' Attitude Towards Ride-Hailing Services",
    excerpt: "A revealed preferences study aims to determine passengers' attitude and behavior towards ride-hailing services.",
    category: "Consumer Behavior",
    readTime: "5 mins read",
    author: "Esther Sani",
    date: "5 Dec, 2025",
    img: "/images/driver3.webp",
  },
];

export const guideArticle = {
  intro:
    "Consumer demand for fast, affordable, and reliable transportation continues to rise. At the same time, advancements in technology have made it easier and more efficient to develop taxi, ride-sharing, and logistics apps.",
  trends: [
    ["AI-powered route optimization", "Predictive algorithms reduce travel times and fuel consumption."],
    ["Electrification and green mobility", "EV-compatible fleets attract eco-conscious users."],
    ["Digital wallets & contactless payments", "More users prefer seamless, secure in-app payments."],
    ["Hyperlocal delivery demand", "Logistics and ride-hailing apps are merging into multi-service platforms."],
    ["Fleet automation & IoT tracking", "Real-time monitoring enhances safety and efficiency."],
  ],
  core:
    "Developing a high-performing taxi app requires building three key components: Passenger App, Driver App, and Admin Panel. Each needs its own set of essential features.",
  advanced: [
    "AI-based Demand Prediction",
    "Dynamic Pricing Models",
    "EV Compatibility & Charging Station Locators",
    "In-app Safety Toolkit (SOS, emergency contacts, driver verification)",
    "Integrated Logistics & Delivery Services",
    "Subscription Plans for Riders",
    "Loyalty Points & Reward Programs",
  ],
  closing: "These features elevate user experience and give your platform a cutting-edge advantage.",
};

// Terms of Service text from bookirides.com/terms. The live page has two template placeholders
// ("[Your Company Name]" and "[Minimum Age, e.g., 18]"); they are filled in below — confirm with legal.
export const terms: { title: string; body: string[]; list?: string[] }[] = [
  {
    title: "1. Definitions",
    body: [
      "“Booki,” “we,” “us,” or “our” refers to BookiRides, the provider of the Service.",
      "“User” or “you” refers to any individual or entity that accesses or uses the Service.",
      "“Rider” refers to a User who requests and receives transportation services through the Service.",
      "“Driver” refers to a User who provides transportation services through the Service.",
      "“Transportation Services” refers to the services provided by Drivers to Riders, facilitated through the Service.",
      "“Content” refers to any text, graphics, images, music, software, audio, video, information, or other materials.",
    ],
  },
  {
    title: "2. Eligibility",
    body: [
      "You must be at least 18 years old to use the Service. By using the Service, you represent and warrant that you meet this eligibility requirement.",
    ],
  },
  {
    title: "3. Account Registration",
    body: [
      "To use certain features of the Service, you may be required to create an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete. You are responsible for safeguarding your account password and for all activities that occur under your account.",
    ],
  },
  {
    title: "4. Transportation Services",
    body: [
      "Riders: You may request Transportation Services through the Service. You agree to pay all fares, fees, and charges associated with your use of the Service, including but not limited to base fares, distance charges, surge pricing, and cancellation fees.",
      "Drivers: You may provide Transportation Services through the Service, subject to your compliance with all applicable laws, regulations, and these Terms. You are responsible for maintaining all necessary licenses, permits, and insurance.",
      "Service Limitations: We do not provide transportation services. We are a technology platform that connects Riders and Drivers. We are not responsible for the actions or omissions of Riders or Drivers.",
    ],
  },
  {
    title: "5. Payments",
    body: [
      "All payments for Transportation Services will be processed through our designated payment processor. You authorize us to charge your payment method for all fares, fees, and charges incurred through your use of the Service.",
    ],
  },
  {
    title: "6. User Conduct",
    body: ["You agree not to:"],
    list: [
      "Use the Service for any illegal or unauthorized purpose.",
      "Interfere with or disrupt the Service or servers or networks connected to the Service.",
      "Attempt to gain unauthorized access to the Service or other users' accounts.",
      "Use any robot, spider, scraper, or other automated means to access the Service.",
      "Post or transmit any Content that is unlawful, harmful, threatening, abusive, harassing, tortious, defamatory, vulgar, obscene, libelous, invasive of another's privacy, hateful, or racially, ethnically, or otherwise objectionable.",
    ],
  },
  {
    title: "7. Intellectual Property",
    body: [
      "The Service and its Content are protected by copyright, trademark, and other intellectual property laws. You may not use any Content for commercial purposes without our prior written consent.",
    ],
  },
  {
    title: "8. Disclaimer of Warranties",
    body: [
      "THE SERVICE IS PROVIDED “AS IS” AND “AS AVAILABLE,” WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.",
    ],
  },
  {
    title: "9. Limitation of Liability",
    body: [
      "IN NO EVENT SHALL WE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING, BUT NOT LIMITED TO, LOSS OF PROFITS, DATA, USE, OR GOODWILL, ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE SERVICE.",
    ],
  },
  {
    title: "10. Indemnification",
    body: [
      "You agree to indemnify and hold us harmless from any claims, losses, damages, liabilities, costs, and expenses (including attorneys' fees) arising out of or relating to your use of the Service, your violation of these Terms, or your violation of any rights of another.",
    ],
  },
  {
    title: "11. Termination",
    body: ["We may terminate your access to the Service at any time, with or without cause, and with or without notice."],
  },
  {
    title: "12. Governing Law",
    body: ["These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria."],
  },
  {
    title: "13. Changes to Terms",
    body: [
      "We may modify these Terms at any time. We will post the revised Terms on the Service and update the effective date. Your continued use of the Service after the Effective Date constitutes your acceptance of the revised Terms.",
    ],
  },
];
