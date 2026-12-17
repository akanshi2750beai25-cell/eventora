// Master Events Seed Data for EVENTORA Platform
// 22 events across 10 categories — realistic college demo data
const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;

export const initialEvents = [
  // ── TECHNOLOGY ──────────────────────────────────────────────────────────────
  {
    id: "evt-1",
    title: "National AI & Machine Learning Summit 2026",
    category: "Technology",
    date: "2026-11-18",
    time: "09:30 AM",
    venue: "Main Auditorium, Campus Block A",
    city: "Chandigarh",
    price: 199,
    rating: 4.9,
    reviewsCount: 142,
    image: unsplash("photo-1485827404703-89b55fcc595e"),
    description: "Join industry AI pioneers, research scholars, and student developers for a deep dive into Large Language Models, Computer Vision, and Generative AI applications in healthcare and robotics.",
    highlights: [
      "Keynote by Top AI Research Scientists",
      "Hands-on Generative AI Live Coding",
      "Certificate of Participation & Swag Kit",
      "Direct Networking with Tech Recruiters"
    ],
    agenda: [
      { time: "09:30 AM", title: "Registrations & Welcome Keynote" },
      { time: "11:00 AM", title: "The Next Decade of Agentic AI & LLMs" },
      { time: "01:00 PM", title: "Networking Lunch & Poster Sessions" },
      { time: "02:30 PM", title: "Hands-on Workshop: Building AI Agents" },
      { time: "04:30 PM", title: "Panel Discussion & Student Awards" }
    ],
    organizer: {
      name: "AI & ML Student Chapter",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "aiml-chapter@eventora.edu"
    },
    totalSeats: 350,
    availableSeats: 64,
    ticketTiers: [
      { id: "tier-std", name: "Student Pass", price: 199, perks: "Access to all keynotes, e-certificate & lunch" },
      { id: "tier-vip", name: "VIP Delegate", price: 499, perks: "Front row seating, AI workshop access & swag kit" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["AI", "Machine Learning", "Tech", "Coding", "Robotics"]
  },
  {
    id: "evt-11",
    title: "HackArena 2026 — 36-Hour National Hackathon",
    category: "Technology",
    date: "2026-11-08",
    time: "10:00 AM",
    venue: "Engineering Block Innovation Hub",
    city: "Chandigarh",
    price: 0,
    rating: 4.8,
    reviewsCount: 210,
    image: unsplash("photo-1504384308090-c894fdcc538d"),
    description: "India's biggest inter-college hackathon returns for its 5th edition! 36 hours of non-stop coding, mentoring sessions, midnight snacks, and prizes worth ₹3,00,000.",
    highlights: [
      "₹3 Lakhs Prize Pool Across 6 Tracks",
      "Mentors from Google, Amazon & Startups",
      "Free Food, Beverages & Energy Drinks",
      "Cloud Credits & Dev Tool Licenses"
    ],
    agenda: [
      { time: "10:00 AM", title: "Problem Statement Reveal & Team Check-in" },
      { time: "12:00 PM", title: "Hacking Begins!" },
      { time: "09:00 PM", title: "Mentor Office Hours & Tech Talks" },
      { time: "10:00 AM+1", title: "Final Submissions Deadline" },
      { time: "12:00 PM+1", title: "Demos & Prize Ceremony" }
    ],
    organizer: {
      name: "Computer Science Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "css@eventora.edu"
    },
    totalSeats: 500,
    availableSeats: 120,
    ticketTiers: [
      { id: "tier-free", name: "Hacker Pass (Free)", price: 0, perks: "Team slot + meals + free swag bag" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Hackathon", "Coding", "Tech", "Free", "Prize"]
  },
  {
    id: "evt-12",
    title: "Web Dev Masterclass: React & Next.js 15",
    category: "Technology",
    date: "2026-11-02",
    time: "11:00 AM",
    venue: "Computer Lab Block C, Room 205",
    city: "Mohali",
    price: 299,
    rating: 4.9,
    reviewsCount: 78,
    image: unsplash("photo-1461749280684-dccba630e2f6"),
    description: "A full-day intensive React & Next.js 15 hands-on workshop. Learn server components, app router, Tailwind CSS integration, API routes, and deploying to Vercel — build a full project by day end.",
    highlights: [
      "Build a Full-Stack App from Scratch",
      "React 19 + Next.js 15 Concepts",
      "GitHub Deployment & Vercel Hosting",
      "Completion Certificate + LinkedIn Badge"
    ],
    agenda: [
      { time: "11:00 AM", title: "React Fundamentals & JSX Deep Dive" },
      { time: "01:00 PM", title: "Next.js App Router & Server Components" },
      { time: "03:00 PM", title: "API Integration & State Management" },
      { time: "05:00 PM", title: "Deployment & Project Showcase" }
    ],
    organizer: {
      name: "Full Stack Dev Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      contact: "devclub@eventora.edu"
    },
    totalSeats: 80,
    availableSeats: 22,
    ticketTiers: [
      { id: "tier-std", name: "Workshop Seat", price: 299, perks: "Full day workshop + digital resources + certificate" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["React", "NextJS", "WebDev", "Workshop", "Coding"]
  },

  // ── MUSIC ────────────────────────────────────────────────────────────────────
  {
    id: "evt-2",
    title: "VibeWave: Inter-College Music Fest",
    category: "Music",
    date: "2026-11-22",
    time: "06:00 PM",
    venue: "Grand Amphitheatre, Elante Grounds",
    city: "Chandigarh",
    price: 499,
    rating: 4.8,
    reviewsCount: 218,
    image: unsplash("photo-1501386761578-eac5c94b800a"),
    description: "The biggest college music festival of the year! Featuring top student bands, indie pop acts, DJ night, light show, food trucks, and unforgettable musical vibes.",
    highlights: [
      "5 Live Bands & Celebrity DJ Set",
      "Food Carnival with 20+ Stalls",
      "LED Stage & Laser Light Spectacle",
      "Free Glowbands for All Attendees"
    ],
    agenda: [
      { time: "06:00 PM", title: "Gates Open & Battle of Campus Bands" },
      { time: "07:30 PM", title: "Acoustic Indie Rock Showcase" },
      { time: "09:00 PM", title: "Headliner Performance" },
      { time: "10:15 PM", title: "EDM Neon Night & DJ Finale" }
    ],
    organizer: {
      name: "Campus Music Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "music@eventora.edu"
    },
    totalSeats: 800,
    availableSeats: 112,
    ticketTiers: [
      { id: "tier-gen", name: "General Access", price: 499, perks: "Entry to festival grounds and concerts" },
      { id: "tier-vip", name: "VIP Pit Pass", price: 899, perks: "Front stage pit access, 1 free beverage & fast entry" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Music", "Concert", "Fest", "DJ", "Bands"]
  },
  {
    id: "evt-13",
    title: "Unplugged Acoustic Open Mic Night",
    category: "Music",
    date: "2026-10-30",
    time: "07:00 PM",
    venue: "The Brew House Lounge, Sector 26",
    city: "Chandigarh",
    price: 149,
    rating: 4.7,
    reviewsCount: 55,
    image: unsplash("photo-1516280440614-37939bbacd81"),
    description: "An intimate evening of original acoustic performances by talented college students. Bring your guitar, ukulele, or just your voice — or just come and enjoy the chill vibes with chai & snacks.",
    highlights: [
      "Open Mic Slots for Any Instrument",
      "Live Audience Voting for Best Act",
      "Chai, Coffee & Snacks Included",
      "Prize for Audience & Judge Favourite"
    ],
    agenda: [
      { time: "07:00 PM", title: "Open Mic Warm-up Rounds" },
      { time: "08:15 PM", title: "Featured Artists Set" },
      { time: "09:15 PM", title: "Audience Choice Finals & Prize Award" }
    ],
    organizer: {
      name: "Campus Music Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "music@eventora.edu"
    },
    totalSeats: 120,
    availableSeats: 44,
    ticketTiers: [
      { id: "tier-std", name: "Audience Pass", price: 149, perks: "Entry + chai/coffee + snacks" },
      { id: "tier-performer", name: "Performer Slot", price: 49, perks: "10-min open mic slot + entry" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["OpenMic", "Acoustic", "Music", "Chill", "Live"]
  },

  // ── SPORTS ───────────────────────────────────────────────────────────────────
  {
    id: "evt-3",
    title: "Campus Premier Cricket Championship",
    category: "Sports",
    date: "2026-11-12",
    time: "03:30 PM",
    venue: "Sports Complex Stadium",
    city: "Mohali",
    price: 0,
    rating: 4.7,
    reviewsCount: 89,
    image: unsplash("photo-1531415074968-036ba1b575da"),
    description: "Cheer for your department in the high-stakes T20 Championship Final. Live commentary, cheer teams, food kiosks, and post-match trophy ceremony.",
    highlights: [
      "Free Entry for All College Students",
      "Live Stadium Commentary & Giant Screen",
      "Exciting Half-time Spectator Contests",
      "Celebrity Guest Trophy Presentation"
    ],
    agenda: [
      { time: "03:30 PM", title: "Toss & Opening Ceremony" },
      { time: "04:00 PM", title: "1st Innings Kickoff" },
      { time: "05:45 PM", title: "Innings Break & Audience Quiz" },
      { time: "06:15 PM", title: "2nd Innings & Final Chase" },
      { time: "08:00 PM", title: "Prize Distribution & Celebration" }
    ],
    organizer: {
      name: "Department Sports Board",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      contact: "sports@eventora.edu"
    },
    totalSeats: 600,
    availableSeats: 230,
    ticketTiers: [
      { id: "tier-free", name: "Free Student Entry", price: 0, perks: "Free stadium gallery seating with student ID" }
    ],
    isTrending: false,
    isFeatured: true,
    tags: ["Cricket", "Sports", "Tournament", "Free", "Campus"]
  },
  {
    id: "evt-10",
    title: "Inter-College Badminton Championship",
    category: "Sports",
    date: "2026-11-24",
    time: "09:00 AM",
    venue: "Indoor Badminton Arena, Tau Devi Lal Stadium",
    city: "Panchkula",
    price: 299,
    rating: 4.4,
    reviewsCount: 52,
    image: unsplash("photo-1626224583764-f87db24ac4ea"),
    description: "Fast-paced badminton action featuring singles and doubles tournaments across North India colleges. Cash prizes and medals for winners.",
    highlights: [
      "Yonex Synthetic Courts",
      "Certified National Referees",
      "Cash Prizes up to ₹50,000",
      "Hydration and Energy Drinks Provided"
    ],
    agenda: [
      { time: "09:00 AM", title: "Round of 32 Matches" },
      { time: "01:00 PM", title: "Quarter-Finals & Semi-Finals" },
      { time: "04:30 PM", title: "Championship Finals & Medals" }
    ],
    organizer: {
      name: "North Zone Sports Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      contact: "badminton@eventora.edu"
    },
    totalSeats: 120,
    availableSeats: 28,
    ticketTiers: [
      { id: "tier-std", name: "Tournament Participant", price: 299, perks: "Player slot + official tee" },
      { id: "tier-aud", name: "Audience Pass", price: 99, perks: "Spectator gallery access" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Badminton", "Sports", "Tournament", "Athletics"]
  },
  {
    id: "evt-14",
    title: "E-Sports LAN Party — BGMI & Valorant",
    category: "Sports",
    date: "2026-11-05",
    time: "12:00 PM",
    venue: "Gaming Zone, Student Activity Centre",
    city: "Chandigarh",
    price: 199,
    rating: 4.6,
    reviewsCount: 134,
    image: unsplash("photo-1542751371-adc38448a05e"),
    description: "Compete in BGMI Squads & Valorant 5v5 tournaments at one of the biggest college LAN parties of the season. Gaming PCs, high-speed WiFi, energy drinks and ₹1,20,000 in prizes!",
    highlights: [
      "₹1.2 Lakhs Total Prize Pool",
      "High-end Gaming Rigs Provided",
      "BGMI, Valorant & FIFA Tournaments",
      "Energy Drinks & Gaming Snacks All Day"
    ],
    agenda: [
      { time: "12:00 PM", title: "Team Check-in & Practice Lobby" },
      { time: "02:00 PM", title: "Group Stage Matches Begin" },
      { time: "06:00 PM", title: "Semi-Finals across all titles" },
      { time: "08:00 PM", title: "Grand Finals & Prize Distribution" }
    ],
    organizer: {
      name: "Campus Gaming Guild",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      contact: "gaming@eventora.edu"
    },
    totalSeats: 200,
    availableSeats: 67,
    ticketTiers: [
      { id: "tier-player", name: "Player Entry", price: 199, perks: "Tournament slot + energy drinks" },
      { id: "tier-spectator", name: "Spectator Pass", price: 49, perks: "Watch all matches live" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["Gaming", "BGMI", "Valorant", "eSports", "LAN"]
  },

  // ── CULTURAL ─────────────────────────────────────────────────────────────────
  {
    id: "evt-7",
    title: "Annual Drama & Theatre Showcase 'Awaaz'",
    category: "Cultural",
    date: "2026-11-14",
    time: "05:00 PM",
    venue: "Open Air Theatre, Sector 14",
    city: "Chandigarh",
    price: 0,
    rating: 4.8,
    reviewsCount: 110,
    image: unsplash("photo-1514306191717-452ec28c7814"),
    description: "An evening of powerful street plays (Nukkad Natak), stage dramas, classical musical ensembles, and spoken-word poetry highlighting social themes.",
    highlights: [
      "Award-winning Nukkad Natak Performances",
      "Live Acoustic Folk Musical Backing",
      "Free Entry with College Registration",
      "Cultural Art Installation Exhibit"
    ],
    agenda: [
      { time: "05:00 PM", title: "Opening Street Play Showcase" },
      { time: "06:15 PM", title: "Original Stage Drama: Parwaaz" },
      { time: "07:45 PM", title: "Spoken Word Poetry & Classical Music" }
    ],
    organizer: {
      name: "Campus Dramatics Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "drama@eventora.edu"
    },
    totalSeats: 400,
    availableSeats: 160,
    ticketTiers: [
      { id: "tier-free", name: "Free Cultural Pass", price: 0, perks: "Open seating in amphitheatre" }
    ],
    isTrending: false,
    isFeatured: true,
    tags: ["Drama", "Theatre", "Cultural", "Free", "Poetry"]
  },
  {
    id: "evt-15",
    title: "Rangmanch: Annual Cultural Fest",
    category: "Cultural",
    date: "2026-12-01",
    time: "04:00 PM",
    venue: "Main Campus Grounds",
    city: "Chandigarh",
    price: 349,
    rating: 4.9,
    reviewsCount: 189,
    image: unsplash("photo-1470229722913-7c0e2dbbafd3"),
    description: "Three days of non-stop celebration of art, culture, dance, music, and fashion. Rangmanch brings together 50+ colleges for the grandest annual cultural fest in North India.",
    highlights: [
      "50+ Participating Colleges",
      "Classical & Western Dance Competitions",
      "Fashion Show & Costume Design Contest",
      "Food Bazaar & Art Market"
    ],
    agenda: [
      { time: "04:00 PM", title: "Inauguration Ceremony & Flash Mob" },
      { time: "05:30 PM", title: "Battle of Bands Competition" },
      { time: "07:30 PM", title: "Group Dance Finale" },
      { time: "09:00 PM", title: "Celebrity Cultural Performance" }
    ],
    organizer: {
      name: "Cultural Affairs Committee",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      contact: "cultural@eventora.edu"
    },
    totalSeats: 2000,
    availableSeats: 380,
    ticketTiers: [
      { id: "tier-std", name: "Day Pass", price: 349, perks: "Full day access to all events + food coupons" },
      { id: "tier-vip", name: "3-Day VIP Pass", price: 799, perks: "All 3 days + VIP seating + backstage meet" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Cultural", "Dance", "Fest", "Music", "Fashion"]
  },

  // ── WORKSHOPS ─────────────────────────────────────────────────────────────────
  {
    id: "evt-4",
    title: "UI/UX & Product Design Bootcamp",
    category: "Workshops",
    date: "2026-11-25",
    time: "10:00 AM",
    venue: "Design Lab 304, Tech Wing",
    city: "Chandigarh",
    price: 149,
    rating: 4.9,
    reviewsCount: 95,
    image: unsplash("photo-1531482615713-2afd69097998"),
    description: "Master modern Figma prototyping, design systems, micro-interactions, and AI-assisted design workflows with senior design leads from top startups.",
    highlights: [
      "Build a Portfolio-Ready Mobile App Design",
      "Figma Pro License 6-Month Voucher",
      "Individual Design Critique & Feedback",
      "Verified Certificate of Completion"
    ],
    agenda: [
      { time: "10:00 AM", title: "Principles of Modern UI/UX Architecture" },
      { time: "11:30 AM", title: "Advanced Figma Component Systems" },
      { time: "01:30 PM", title: "Design Sprint Challenge" },
      { time: "03:30 PM", title: "Portfolio Review & Career Q&A" }
    ],
    organizer: {
      name: "Creators & Designers Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      contact: "design@eventora.edu"
    },
    totalSeats: 60,
    availableSeats: 14,
    ticketTiers: [
      { id: "tier-std", name: "Workshop Seat", price: 149, perks: "Full day access + design kit assets" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["UI/UX", "Design", "Figma", "Workshop", "Hands-on"]
  },
  {
    id: "evt-16",
    title: "Photography & Reels Creation Workshop",
    category: "Workshops",
    date: "2026-11-09",
    time: "10:00 AM",
    venue: "Media Lab, Communication Block",
    city: "Chandigarh",
    price: 199,
    rating: 4.7,
    reviewsCount: 62,
    image: unsplash("photo-1452780212441-32cf648cb519"),
    description: "Learn professional photography composition, portrait lighting, golden-hour shoots, and short-form video editing for Instagram Reels & YouTube Shorts using your phone camera.",
    highlights: [
      "Shoot on DSLR & Smartphone Both",
      "Lighting Setup & Colour Grading",
      "Capcut & Adobe Premiere Mobile",
      "Print Portfolio Included"
    ],
    agenda: [
      { time: "10:00 AM", title: "Photography Theory & Composition Rules" },
      { time: "12:00 PM", title: "Outdoor Portrait Shoot Session" },
      { time: "02:00 PM", title: "Reels Script & Editing Workshop" },
      { time: "04:00 PM", title: "Gallery Walk & Feedback" }
    ],
    organizer: {
      name: "Media & Photography Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      contact: "photo@eventora.edu"
    },
    totalSeats: 40,
    availableSeats: 18,
    ticketTiers: [
      { id: "tier-std", name: "Workshop Pass", price: 199, perks: "Full day + print portfolio + certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Photography", "Reels", "Workshop", "Creative", "Instagram"]
  },

  // ── ENTERTAINMENT / COMEDY ───────────────────────────────────────────────────
  {
    id: "evt-5",
    title: "Campus Standup Comedy Gala",
    category: "Entertainment",
    date: "2026-11-08",
    time: "07:00 PM",
    venue: "Tagore Memorial Hall",
    city: "Chandigarh",
    price: 249,
    rating: 4.6,
    reviewsCount: 167,
    image: unsplash("photo-1585699324551-f6c309eedeca"),
    description: "Get ready for non-stop laughter as Chandigarh's top standup comedians and college open-mic champions deliver hilarious sets about college life, engineering, and dating.",
    highlights: [
      "3 Celebrity Comedians + Open Mic Finalists",
      "Uncensored 2.5 Hours Comedy Special",
      "Audience Crowd Work & Roast Rounds",
      "Beverages and Snacks Available"
    ],
    agenda: [
      { time: "07:00 PM", title: "Opening Act: College Open Mic Winners" },
      { time: "07:45 PM", title: "Feature Comedian Standup" },
      { time: "08:30 PM", title: "Headlining Comedy Special" }
    ],
    organizer: {
      name: "Laugh Factory Campus",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
      contact: "comedy@eventora.edu"
    },
    totalSeats: 250,
    availableSeats: 38,
    ticketTiers: [
      { id: "tier-gen", name: "Standard Seat", price: 249, perks: "Seating in rows D-K" },
      { id: "tier-vip", name: "Front Row VIP", price: 399, perks: "Rows A-C (Roast Zone!) + 1 Drink" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Comedy", "Standup", "Entertainment", "Laughs"]
  },
  {
    id: "evt-17",
    title: "Movie Marathon Night: Marvel Edition",
    category: "Entertainment",
    date: "2026-10-31",
    time: "09:00 PM",
    venue: "Open Air Screening, Rooftop Garden",
    city: "Chandigarh",
    price: 149,
    rating: 4.5,
    reviewsCount: 88,
    image: unsplash("photo-1489599849927-2ee91cede3ba"),
    description: "Watch 3 back-to-back Marvel blockbusters under the stars on a giant inflatable screen. Bring your blankets, pillows and enjoy the ultimate outdoor cinema night with popcorn and hot chocolate.",
    highlights: [
      "Giant Inflatable Outdoor Screen (20ft)",
      "Popcorn, Nachos & Hot Drinks Included",
      "Movie Trivia Quiz with Prizes",
      "Halloween Costume Contest"
    ],
    agenda: [
      { time: "09:00 PM", title: "Trivia Quiz & Costume Contest" },
      { time: "09:30 PM", title: "Movie 1 Screening" },
      { time: "11:30 PM", title: "Snack Break & Trivia Round 2" },
      { time: "12:00 AM", title: "Movie 2 — Midnight Screening" }
    ],
    organizer: {
      name: "Film & Cinema Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
      contact: "cinema@eventora.edu"
    },
    totalSeats: 200,
    availableSeats: 78,
    ticketTiers: [
      { id: "tier-std", name: "Movie Night Pass", price: 149, perks: "Entry + popcorn + hot drink" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Movies", "Marvel", "Outdoor", "Cinema", "Night"]
  },

  // ── BUSINESS ─────────────────────────────────────────────────────────────────
  {
    id: "evt-6",
    title: "Startup Founders Pitch Arena & Shark Tank",
    category: "Business",
    date: "2026-11-28",
    time: "11:00 AM",
    venue: "Innovation & Incubation Centre",
    city: "Mohali",
    price: 99,
    rating: 4.7,
    reviewsCount: 76,
    image: unsplash("photo-1556761175-b413da4baf72"),
    description: "Witness 12 shortlisted student startups pitch their business models to angel investors and venture capitalists for ₹5,00,000 in seed funding and mentorship.",
    highlights: [
      "₹5 Lakhs Total Seed Grant Pool",
      "Venture Capitalists & Angel Mentors Panel",
      "Live Audience Investment Voting",
      "Networking Hi-Tea with Founders"
    ],
    agenda: [
      { time: "11:00 AM", title: "Keynote: From College Project to Scalable SaaS" },
      { time: "12:00 PM", title: "Pitch Round 1 (6 Startups)" },
      { time: "02:00 PM", title: "Pitch Round 2 (6 Startups)" },
      { time: "04:00 PM", title: "Investor Q&A & Funding Announcements" }
    ],
    organizer: {
      name: "E-Cell (Entrepreneurship Cell)",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      contact: "ecell@eventora.edu"
    },
    totalSeats: 180,
    availableSeats: 55,
    ticketTiers: [
      { id: "tier-std", name: "Attendee Pass", price: 99, perks: "Audience access, voting pass & Hi-Tea" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Startup", "Pitch", "Business", "Funding", "E-Cell"]
  },

  // ── EDUCATION ─────────────────────────────────────────────────────────────────
  {
    id: "evt-9",
    title: "Career in Data Science & Cloud Computing",
    category: "Education",
    date: "2026-11-16",
    time: "02:00 PM",
    venue: "Seminar Hall 1, Academic Block",
    city: "Panchkula",
    price: 0,
    rating: 4.8,
    reviewsCount: 88,
    image: unsplash("photo-1524178232363-1fb2b075b655"),
    description: "Learn career roadmaps, interview preparation strategies, resume tips, and industry certifications for high-paying roles in Data Engineering, MLOps, and AWS Cloud.",
    highlights: [
      "Roadmaps for FAANG & MNC Tech Interviews",
      "Free Cloud Certification Voucher Guide",
      "1-on-1 Resume Review Clinic",
      "Recorded Session for Revision"
    ],
    agenda: [
      { time: "02:00 PM", title: "State of Cloud & Data Careers in 2026" },
      { time: "03:15 PM", title: "Cracking System Design & ML Coding" },
      { time: "04:30 PM", title: "Resume Teardowns & Open Q&A" }
    ],
    organizer: {
      name: "Training & Placement Cell",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      contact: "tnp@eventora.edu"
    },
    totalSeats: 200,
    availableSeats: 32,
    ticketTiers: [
      { id: "tier-free", name: "Free Student Registration", price: 0, perks: "Access to seminar & digital resources" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["DataScience", "Cloud", "Career", "Free", "Education"]
  },
  {
    id: "evt-18",
    title: "GATE & UPSC Exam Strategy Masterclass",
    category: "Education",
    date: "2026-11-30",
    time: "10:00 AM",
    venue: "Lecture Hall Complex, Block B",
    city: "Chandigarh",
    price: 0,
    rating: 4.7,
    reviewsCount: 102,
    image: unsplash("photo-1434030216411-0b793f4b4173"),
    description: "A one-day intensive strategy session for GATE CSE, EE, and ME students, plus UPSC aspirants. Toppers and coaching experts share time management, topic prioritisation, and mock-test strategies.",
    highlights: [
      "GATE CSE + EE + ME Tracks Available",
      "Subject-wise Weightage & PYQ Analysis",
      "Free Study Material PDF Pack",
      "Doubt Clearing Session Included"
    ],
    agenda: [
      { time: "10:00 AM", title: "GATE 2027 Paper Pattern & Changes" },
      { time: "11:30 AM", title: "Subject-wise Strategy by Rank Holders" },
      { time: "01:30 PM", title: "Mock Test Discussion & Live Doubt Solving" }
    ],
    organizer: {
      name: "Academic Excellence Cell",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      contact: "academic@eventora.edu"
    },
    totalSeats: 300,
    availableSeats: 150,
    ticketTiers: [
      { id: "tier-free", name: "Free Registration", price: 0, perks: "Full day access + PDF study material" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["GATE", "UPSC", "Education", "Free", "Exam"]
  },

  // ── FOOD & LIFESTYLE ──────────────────────────────────────────────────────────
  {
    id: "evt-19",
    title: "Campus Food Carnival & Street Food Fest",
    category: "Lifestyle",
    date: "2026-11-21",
    time: "04:00 PM",
    venue: "Central Lawn, Campus",
    city: "Chandigarh",
    price: 0,
    rating: 4.6,
    reviewsCount: 145,
    image: unsplash("photo-1555939594-58d7cb561ad1"),
    description: "A fun-filled outdoor food carnival featuring 40+ student-run food stalls with cuisines from all over India. Live music, cooking competitions, and a food photography contest!",
    highlights: [
      "40+ Food Stalls by Student Clubs",
      "Inter-College Cooking Competition",
      "Food Photography Contest (₹5k prize)",
      "Free Entry for All Visitors"
    ],
    agenda: [
      { time: "04:00 PM", title: "Carnival Opens & Stall Launches" },
      { time: "05:00 PM", title: "Cooking Competition Begins" },
      { time: "07:00 PM", title: "Photography Contest Judging" },
      { time: "08:00 PM", title: "Award Ceremony & Live Performances" }
    ],
    organizer: {
      name: "Student Union Welfare Wing",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      contact: "welfare@eventora.edu"
    },
    totalSeats: 5000,
    availableSeats: 3200,
    ticketTiers: [
      { id: "tier-free", name: "Free Entry", price: 0, perks: "Open to all — no ticket needed!" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Food", "Carnival", "Street Food", "Free", "Fun"]
  },

  // ── FASHION ──────────────────────────────────────────────────────────────────
  {
    id: "evt-20",
    title: "StyleX: Inter-College Fashion Show",
    category: "Cultural",
    date: "2026-11-29",
    time: "06:30 PM",
    venue: "The Lalit Grand Ballroom",
    city: "Chandigarh",
    price: 399,
    rating: 4.8,
    reviewsCount: 112,
    image: unsplash("photo-1509631179647-0177331693ae"),
    description: "StyleX is the most glamorous college fashion show in the region — featuring over 80 student models across 5 themed rounds, styled by student designers from fashion design colleges.",
    highlights: [
      "80+ Student Models from 20 Colleges",
      "5 Themed Rounds including Couture & Street",
      "Celebrity Judge Panel",
      "After-Party Access Included in VIP Ticket"
    ],
    agenda: [
      { time: "06:30 PM", title: "Red Carpet Arrival & Press Calls" },
      { time: "07:00 PM", title: "Round 1: Avant-Garde Couture Walk" },
      { time: "08:00 PM", title: "Round 2: Streetwear & Athleisure" },
      { time: "09:00 PM", title: "Grand Finale & Best Designer Award" }
    ],
    organizer: {
      name: "Fashion & Style Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "fashion@eventora.edu"
    },
    totalSeats: 400,
    availableSeats: 95,
    ticketTiers: [
      { id: "tier-gen", name: "General Seating", price: 399, perks: "Show entry + welcome drink" },
      { id: "tier-vip", name: "VIP Lounge + After-Party", price: 799, perks: "Front row seating + after-party entry" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["Fashion", "Cultural", "Style", "Models", "Glamour"]
  },

  // ── MOVIES ───────────────────────────────────────────────────────────────────
  {
    id: "evt-8",
    title: "Indie Cinema Night: Student Short Films",
    category: "Movies",
    date: "2026-11-20",
    time: "06:30 PM",
    venue: "Piccadily Cine Square",
    city: "Chandigarh",
    price: 180,
    rating: 4.5,
    reviewsCount: 64,
    image: unsplash("photo-1440404653325-ab127d49abc1"),
    description: "A red-carpet celebration of independent cinema created by student filmmakers. Screenings of 8 curated short films followed by director Q&A sessions.",
    highlights: [
      "Screening of 8 Official Film Selections",
      "Complimentary Popcorn & Drink Combo",
      "Director & Cinematographer Q&A",
      "Audience Choice Best Film Award"
    ],
    agenda: [
      { time: "06:30 PM", title: "Red Carpet & Film Screening Part 1" },
      { time: "07:45 PM", title: "Intermission & Popcorn Break" },
      { time: "08:15 PM", title: "Screening Part 2 & Director Q&A" }
    ],
    organizer: {
      name: "Film & Cinema Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80",
      contact: "cinema@eventora.edu"
    },
    totalSeats: 150,
    availableSeats: 42,
    ticketTiers: [
      { id: "tier-gen", name: "Movie Pass", price: 180, perks: "Theater seat + Popcorn combo" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Cinema", "Movies", "Films", "ShortFilm", "Screening"]
  },

  // ── DANCE ─────────────────────────────────────────────────────────────────────
  {
    id: "evt-21",
    title: "Step Up: Annual Dance Championship",
    category: "Cultural",
    date: "2026-12-05",
    time: "05:00 PM",
    venue: "Chandigarh Club Auditorium",
    city: "Chandigarh",
    price: 249,
    rating: 4.9,
    reviewsCount: 176,
    image: unsplash("photo-1547153760-18fc86324498"),
    description: "The most competitive inter-college dance championship of the year. Crews of 4-10 members compete in Hip-Hop, Contemporary, Classical Fusion and Freestyle categories for the ₹2 lakh title.",
    highlights: [
      "₹2 Lakhs Prize Across Dance Categories",
      "Professional Dance Judges Panel",
      "Live DJ for Freestyle Rounds",
      "Audience Wildcard Entry Available"
    ],
    agenda: [
      { time: "05:00 PM", title: "Solo & Duet Category Performances" },
      { time: "06:30 PM", title: "Group Category — Hip-Hop & Contemporary" },
      { time: "08:00 PM", title: "Grand Finale & Championship Reveal" }
    ],
    organizer: {
      name: "Dance & Performing Arts Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      contact: "dance@eventora.edu"
    },
    totalSeats: 500,
    availableSeats: 140,
    ticketTiers: [
      { id: "tier-std", name: "Audience Pass", price: 249, perks: "Full show entry + voting access" },
      { id: "tier-competitor", name: "Competitor Team Pass", price: 799, perks: "Team of 8 + backstage access" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Dance", "Competition", "Cultural", "Championship", "HipHop"]
  },

  // ── WELLNESS ──────────────────────────────────────────────────────────────────
  {
    id: "evt-22",
    title: "Mental Wellness & Mindfulness Retreat",
    category: "Workshops",
    date: "2026-11-07",
    time: "08:00 AM",
    venue: "Yoga Garden, Health & Wellness Centre",
    city: "Panchkula",
    price: 0,
    rating: 4.8,
    reviewsCount: 93,
    image: unsplash("photo-1506126613408-eca07ce68773"),
    description: "A free full-morning retreat for students to disconnect from academic stress. Guided meditation, breathwork sessions, journaling exercises, and a panel talk on student mental health & burnout.",
    highlights: [
      "Guided Meditation & Yoga Session",
      "Burnout & Stress Management Talk",
      "Free Healthy Breakfast Included",
      "Journaling Kit & Resources Provided"
    ],
    agenda: [
      { time: "08:00 AM", title: "Sunrise Yoga & Breathwork" },
      { time: "09:30 AM", title: "Panel: Beating Academic Burnout" },
      { time: "11:00 AM", title: "Mindful Journaling Workshop" },
      { time: "12:00 PM", title: "Closing Circle & Healthy Brunch" }
    ],
    organizer: {
      name: "Student Wellness Initiative",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      contact: "wellness@eventora.edu"
    },
    totalSeats: 100,
    availableSeats: 45,
    ticketTiers: [
      { id: "tier-free", name: "Free Registration", price: 0, perks: "Full retreat + healthy breakfast + kit" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Wellness", "Mental Health", "Yoga", "Free", "Mindfulness"]
  },
// ── ADDITIONAL 32 REALISTIC EVENTS (evt-23 to evt-54) ─────────────────────────
  {
    id: "evt-23",
    title: "CodeSprint 2026 — Inter-College Competitive Programming Contest",
    category: "Technology",
    date: "2026-11-20",
    time: "02:00 PM",
    venue: "Computing Labs 1 & 2, Block C",
    city: "Mohali",
    price: 0,
    rating: 4.9,
    reviewsCount: 156,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
    description: "Test your algorithmic problem solving across 6 rigorous challenge problems. Hosted on HackerRank with live campus leaderboard, editorial breakdown, and cash prizes.",
    highlights: [
      "HackerRank Platform Testing",
      "Live Dynamic Campus Leaderboard",
      "Editorial & Solution Walkthrough",
      "Prize Pool of ₹50,000 for Top Rankers"
    ],
    agenda: [
      { time: "02:00 PM", title: "Check-in & Environment Test" },
      { time: "02:30 PM", title: "Contest Starts (3 Hours Non-Stop)" },
      { time: "05:30 PM", title: "Solutions Review & Prize Distribution" }
    ],
    organizer: {
      name: "Coding Ninjas Campus Chapter",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "codesprint@eventora.edu"
    },
    totalSeats: 200,
    availableSeats: 38,
    ticketTiers: [
      { id: "tier-free", name: "Contestant Seat", price: 0, perks: "Platform contest access & certificate" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Coding", "Competitive Programming", "Algorithms", "Free", "Tech"]
  },
  {
    id: "evt-24",
    title: "DevCon India 2026: DevOps, Cloud Native & Kubernetes Summit",
    category: "Technology",
    date: "2026-12-02",
    time: "10:00 AM",
    venue: "Auditorium Hall B, Tech Enclave",
    city: "Bengaluru",
    price: 299,
    rating: 4.8,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    description: "Learn production microservice deployments, Docker containerization, CI/CD automation with GitHub Actions, and Kubernetes cluster management directly from senior cloud architects.",
    highlights: [
      "Live Multi-Region Kubernetes Cluster Deployment",
      "Hands-on Docker Containerization Lab",
      "Free Cloud Computing Credits ($100)",
      "DevOps Career Mentorship Track"
    ],
    agenda: [
      { time: "10:00 AM", title: "Keynote: The Modern Cloud-Native Stack" },
      { time: "11:30 AM", title: "Kubernetes in Production: Zero-Downtime Deploys" },
      { time: "02:00 PM", title: "Hands-on Workshop: Automated CI/CD Pipelines" },
      { time: "04:30 PM", title: "Ask Me Anything: DevOps Architect Careers" }
    ],
    organizer: {
      name: "CNCF Student Community",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "devcon@eventora.edu"
    },
    totalSeats: 300,
    availableSeats: 82,
    ticketTiers: [
      { id: "tier-std", name: "Student Delegate Pass", price: 299, perks: "Full conference access + Cloud Credits" },
      { id: "tier-vip", name: "VIP Hands-on Lab Pass", price: 599, perks: "Priority seating + Lab environments + Swag" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["DevOps", "Cloud", "Kubernetes", "Docker", "Tech"]
  },
  {
    id: "evt-25",
    title: "PromptCraft: Generative AI, LLMs & AI Agents Intensive",
    category: "Technology",
    date: "2026-11-28",
    time: "11:00 AM",
    venue: "AI & Data Science Center, Block 7",
    city: "Chandigarh",
    price: 149,
    rating: 4.9,
    reviewsCount: 130,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",
    description: "Master advanced prompt engineering, Retrieval-Augmented Generation (RAG), vector databases, and multi-agent coordination frameworks using open-source tools.",
    highlights: [
      "Building RAG Pipelines with LangChain & LlamaIndex",
      "Fine-Tuning Local Open-Source Models",
      "Deploying Autonomous Reasoning Agents",
      "Curated AI Toolkit & Cheat Sheets"
    ],
    agenda: [
      { time: "11:00 AM", title: "Foundations of LLM Architecture & Reasoning" },
      { time: "12:30 PM", title: "Vector Databases & Semantic Embeddings Lab" },
      { time: "02:30 PM", title: "Building Autonomous Agents with Tool Calling" },
      { time: "04:00 PM", title: "Hack-a-Prompt Competition & Showcase" }
    ],
    organizer: {
      name: "AI & Data Science Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "ai-society@eventora.edu"
    },
    totalSeats: 180,
    availableSeats: 45,
    ticketTiers: [
      { id: "tier-std", name: "Workshop Pass", price: 149, perks: "Live coding access & certificate" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["AI", "Generative AI", "LLM", "Prompt Engineering", "Python"]
  },
  {
    id: "evt-26",
    title: "RoboWars & Autonomous Drone Racing Championship",
    category: "Technology",
    date: "2026-12-10",
    time: "09:00 AM",
    venue: "Mechanical Robotics Arena & Courtyard",
    city: "Chandigarh",
    price: 199,
    rating: 4.9,
    reviewsCount: 184,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1000&q=80",
    description: "The premier collegiate combat robotics and high-speed drone agility race. Witness custom 15kg and 30kg battlebots collide in a steel cage alongside FPV drone obstacle courses.",
    highlights: [
      "15kg & 30kg Combat Bot Arena Matches",
      "High-Speed FPV Obstacle Drone Race",
      "Prizes Worth ₹1,50,000",
      "Interactive Maker & 3D Printing Booths"
    ],
    agenda: [
      { time: "09:00 AM", title: "Safety Inspection & Drone Time Trials" },
      { time: "11:30 AM", title: "RoboWars 15kg Featherweight Knockouts" },
      { time: "02:30 PM", title: "FPV Drone Final Obstacle Chase" },
      { time: "04:30 PM", title: "Heavyweight 30kg Grand Finale & Awards" }
    ],
    organizer: {
      name: "Robotics & Mechatronics Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      contact: "robowars@eventora.edu"
    },
    totalSeats: 450,
    availableSeats: 110,
    ticketTiers: [
      { id: "tier-std", name: "Audience Arena Pass", price: 199, perks: "Front row cage seating & pit pass" },
      { id: "tier-team", name: "Team Registration Pass", price: 699, perks: "Bot entry in tournament & technical kit" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Robotics", "Drones", "Hardware", "Competition", "Tech"]
  },
  {
    id: "evt-27",
    title: "CyberShield 2026: Red Team Capture The Flag (CTF)",
    category: "Technology",
    date: "2026-11-24",
    time: "10:30 AM",
    venue: "Information Security Lab, Block E",
    city: "Delhi",
    price: 0,
    rating: 4.8,
    reviewsCount: 145,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80",
    description: "An intensive 24-hour jeopardy-style cybersecurity challenge covering web exploitation, reverse engineering, cryptography, digital forensics, and binary exploitation.",
    highlights: [
      "Real-world Penetration Testing Scenarios",
      "Mentorship from Certified Ethical Hackers",
      "Hall of Fame Badges & Bug Bounty Swag",
      "Cybersecurity Hiring Partner Interviews"
    ],
    agenda: [
      { time: "10:30 AM", title: "CTF Rules & Challenge Key Release" },
      { time: "11:00 AM", title: "Hacking Begins (Jeopardy Mode)" },
      { time: "05:00 PM", title: "Midway Hints & Live Scoreboard Freeze" },
      { time: "08:00 PM", title: "Final Flag Submissions & Walkthrough" }
    ],
    organizer: {
      name: "Cyber Defense & Ethical Hacking Guild",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "cybershield@eventora.edu"
    },
    totalSeats: 250,
    availableSeats: 56,
    ticketTiers: [
      { id: "tier-free", name: "Individual Hacker Pass", price: 0, perks: "Access to CTF infrastructure & certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Cybersecurity", "CTF", "Ethical Hacking", "Free", "Tech"]
  },
  {
    id: "evt-28",
    title: "BeatDrop 2026: Inter-University DJ War & Electronic Carnival",
    category: "Music",
    date: "2026-12-05",
    time: "06:30 PM",
    venue: "Open Air Amphitheatre, Campus Lake",
    city: "Chandigarh",
    price: 249,
    rating: 4.9,
    reviewsCount: 220,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80",
    description: "Top student DJs and producers go head-to-head spinning EDM, progressive house, trap, and Bollywood remixes with concert laser lighting and sub-bass staging.",
    highlights: [
      "12 University DJs Battling Live",
      "Concert Grade Laser & Pyrotechnic Effects",
      "Food & Mocktail Stalls by Student Entrepreneurs",
      "Guest Headliner DJ Performance"
    ],
    agenda: [
      { time: "06:30 PM", title: "Gates Open & Opening Warm-Up Set" },
      { time: "07:30 PM", title: "Round 1: 15-Minute EDM Face-offs" },
      { time: "09:30 PM", title: "Final 3-DJ Mashup Showdown" },
      { time: "10:30 PM", title: "Headliner Performance & Golden Mixer Award" }
    ],
    organizer: {
      name: "Campus Music & Audio Engineering Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=200&q=80",
      contact: "beatdrop@eventora.edu"
    },
    totalSeats: 600,
    availableSeats: 135,
    ticketTiers: [
      { id: "tier-std", name: "Festival Pass", price: 249, perks: "Main arena entry + LED glow band" },
      { id: "tier-vip", name: "VIP Stage Deck Pass", price: 499, perks: "Elevated stage deck + free mocktail" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Music", "EDM", "Concert", "DJ", "Nightlife"]
  },
  {
    id: "evt-29",
    title: "Swar Sandhya: Classical Sitar, Flute & Tabla Jugalbandi",
    category: "Music",
    date: "2026-11-26",
    time: "06:00 PM",
    venue: "Mini Auditorium, Humanities Block",
    city: "Chandigarh",
    price: 99,
    rating: 4.8,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    description: "An evening of serene Indian classical ragas featuring student virtuosos and guest masters on sitar, bansuri, and tabla in an intimate acoustic setting.",
    highlights: [
      "Soulful Classical Ragas & Semi-Classical Thumri",
      "Masterclass on Rhythm & Taal Systems",
      "Acoustic Natural Reverb Architecture",
      "Traditional High Tea Included"
    ],
    agenda: [
      { time: "06:00 PM", title: "Welcome & Lamp Lighting Ceremony" },
      { time: "06:30 PM", title: "Solo Sitar Raga Yaman Recital" },
      { time: "07:45 PM", title: "Bansuri & Tabla Jugalbandi" },
      { time: "09:00 PM", title: "Classical Artist Honor & Tea Fellowship" }
    ],
    organizer: {
      name: "SPIC MACAY Student Chapter",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      contact: "classical@eventora.edu"
    },
    totalSeats: 220,
    availableSeats: 72,
    ticketTiers: [
      { id: "tier-std", name: "General Admission", price: 99, perks: "Seating + Traditional tea and snacks" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Music", "Classical", "Instrumental", "Sitar", "Cultural"]
  },
  {
    id: "evt-30",
    title: "Battle of the Bands 2026: Heavy Metal to Indie Pop",
    category: "Music",
    date: "2026-12-14",
    time: "05:30 PM",
    venue: "Central Sports Grounds Stage",
    city: "Mohali",
    price: 199,
    rating: 4.8,
    reviewsCount: 195,
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1000&q=80",
    description: "16 collegiate rock bands compete across original songwriting, vocal range, drum solos, and stage presence for the golden guitar trophy.",
    highlights: [
      "16 Live Rock & Fusion Bands",
      "Original Composition Showcase",
      "Record Label Scouts in Attendance",
      "Audience Favorite Choice Voting"
    ],
    agenda: [
      { time: "05:30 PM", title: "Band Line-up Introductions" },
      { time: "06:00 PM", title: "Preliminary Knockout Sets" },
      { time: "08:30 PM", title: "Top 4 Head-to-Head Original Song Finals" },
      { time: "10:00 PM", title: "Awards & Winner Encore Performance" }
    ],
    organizer: {
      name: "Rock & Contemporary Music Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      contact: "rockbands@eventora.edu"
    },
    totalSeats: 800,
    availableSeats: 210,
    ticketTiers: [
      { id: "tier-std", name: "Festival Entry", price: 199, perks: "Full grounds access + Voting token" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["Music", "Rock", "Bands", "Live Concert", "College Fest"]
  },
  {
    id: "evt-31",
    title: "Campus Super League: 7-a-Side Floodlight Football Cup",
    category: "Sports",
    date: "2026-11-21",
    time: "05:00 PM",
    venue: "FIFA Grade Artificial Turf Arena",
    city: "Chandigarh",
    price: 99,
    rating: 4.8,
    reviewsCount: 167,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80",
    description: "High-octane 7-a-side knockout football tournament under stadium floodlights. 24 departmental teams vying for campus glory, medals, and trophies.",
    highlights: [
      "24 Departmental Teams Competing",
      "Professional Refereeing & Goal Line Replay",
      "Live Match Commentary & Campus Stream",
      "Man of the Match & Golden Boot Trophies"
    ],
    agenda: [
      { time: "05:00 PM", title: "Round of 16 Matches" },
      { time: "07:00 PM", title: "Quarter-Finals & Penalty Shootouts" },
      { time: "08:30 PM", title: "Semi-Finals Under Stadium Lights" },
      { time: "09:45 PM", title: "Grand Final & Championship Presentation" }
    ],
    organizer: {
      name: "University Sports & Athletics Board",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "football@eventora.edu"
    },
    totalSeats: 400,
    availableSeats: 90,
    ticketTiers: [
      { id: "tier-std", name: "Spectator Pass", price: 99, perks: "Bleacher seating + Energy drink coupon" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Sports", "Football", "Tournament", "Athletics", "Competition"]
  },
  {
    id: "evt-32",
    title: "SmashPoint 2026: Inter-College Badminton & Table Tennis Open",
    category: "Sports",
    date: "2026-11-29",
    time: "09:00 AM",
    venue: "Indoor Sports Complex, Courts 1-4",
    city: "Mohali",
    price: 149,
    rating: 4.7,
    reviewsCount: 92,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1000&q=80",
    description: "Annual state collegiate racket sports open featuring Men's & Women's singles and doubles tournaments with Yonex certified shuttlecocks and Stiga tables.",
    highlights: [
      "Singles & Mixed Doubles Categories",
      "Yonex Official Equipment Partners",
      "Cash Prizes for Semi-Finalists & Champions",
      "Physio Support & Energy Hydration Stations"
    ],
    agenda: [
      { time: "09:00 AM", title: "Player Registration & Warm-up" },
      { time: "10:00 AM", title: "Singles Knockout Brackets" },
      { time: "02:00 PM", title: "Doubles & Mixed Pairs Matches" },
      { time: "05:00 PM", title: "Championship Finals & Trophy Ceremony" }
    ],
    organizer: {
      name: "Badminton & Table Tennis Student Association",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "smashpoint@eventora.edu"
    },
    totalSeats: 250,
    availableSeats: 48,
    ticketTiers: [
      { id: "tier-std", name: "Player Registration", price: 149, perks: "Court entry + Match shuttles/balls + T-shirt" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Sports", "Badminton", "Table Tennis", "Fitness", "College Tournament"]
  },
  {
    id: "evt-33",
    title: "CrossFit & Functional Fitness Challenge by Cult Coaches",
    category: "Sports",
    date: "2026-12-06",
    time: "07:30 AM",
    venue: "Campus Track & Open Gym Field",
    city: "Chandigarh",
    price: 0,
    rating: 4.8,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80",
    description: "Test your stamina, agility, and functional strength across obstacle runs, kettlebell circuits, tire flips, and push-up ladders led by celebrity fitness trainers.",
    highlights: [
      "Certified Crossfit Coaches Demonstrations",
      "Body Fat & Fitness Assessment Station",
      "Electrolyte Hydration & Protein Bars Provided",
      "Top Fitness Performer Medals"
    ],
    agenda: [
      { time: "07:30 AM", title: "Dynamic Mobility & Dynamic Warmup" },
      { time: "08:15 AM", title: "Workout of the Day (WOD) Speed Circuit" },
      { time: "09:30 AM", title: "Team Tug-of-War & Obstacle Dash" },
      { time: "10:30 AM", title: "Cool-down, Protein Shakes & Recovery Tips" }
    ],
    organizer: {
      name: "Youth Fitness & Athletics Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      contact: "crossfit@eventora.edu"
    },
    totalSeats: 150,
    availableSeats: 32,
    ticketTiers: [
      { id: "tier-free", name: "Fitness Participant Pass", price: 0, perks: "Workout entry + Protein bar + Certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Fitness", "CrossFit", "Sports", "Free", "Health"]
  },
  {
    id: "evt-34",
    title: "GreenRun 2026: 10K & 5K Campus Marathon for Sustainability",
    category: "Sports",
    date: "2026-12-13",
    time: "06:00 AM",
    venue: "Main Gate Boulevard to Lakeside Loop",
    city: "Chandigarh",
    price: 149,
    rating: 4.9,
    reviewsCount: 230,
    image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=1000&q=80",
    description: "Run for cleaner air and green campuses! A scenic 5km fun-run and 10km chip-timed competitive run winding through lush university gardens and surrounding boulevards.",
    highlights: [
      "RFID Chip-Timed 10K & 5K Bib Numbers",
      "Finisher Dri-Fit T-Shirt & Brass Medal",
      "One Tree Planted for Every Runner Registered",
      "Post-Run Breakfast Buffet & Refreshments"
    ],
    agenda: [
      { time: "06:00 AM", title: "Bib Verification & Zumba Warmup" },
      { time: "06:30 AM", title: "Flag-off: 10K Timed Marathon" },
      { time: "07:00 AM", title: "Flag-off: 5K Green Fun Run" },
      { time: "08:30 AM", title: "Medal Ceremony & Breakfast Gathering" }
    ],
    organizer: {
      name: "Rotaract Club & Campus Green Council",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      contact: "greenrun@eventora.edu"
    },
    totalSeats: 500,
    availableSeats: 125,
    ticketTiers: [
      { id: "tier-5k", name: "5K Fun Run Pass", price: 149, perks: "Dri-fit Tee + Medal + Breakfast" },
      { id: "tier-10k", name: "10K Chip-Timed Pass", price: 249, perks: "Timed Bib + Tee + Finisher Trophy + Breakfast" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Marathon", "Running", "Sports", "Sustainability", "Fitness"]
  },
  {
    id: "evt-35",
    title: "National Mega Internship Fair 2026: 50+ Top Companies",
    category: "Education",
    date: "2026-11-27",
    time: "09:30 AM",
    venue: "Convention Center & Multi-Purpose Expo Hall",
    city: "Chandigarh",
    price: 0,
    rating: 4.9,
    reviewsCount: 310,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80",
    description: "Direct on-campus and remote summer internship interviews across Software Engineering, Data Science, Product Management, UI/UX Design, and Digital Marketing.",
    highlights: [
      "50+ Participating Tech & FMCG Companies",
      "On-the-Spot Summer Internship Offers",
      "Resume Review Clinic by Senior Recruiters",
      "Mock Technical & HR Interview Stalls"
    ],
    agenda: [
      { time: "09:30 AM", title: "Registration Desk & Company Booth Opening" },
      { time: "11:00 AM", title: "Round 1 Technical Screening Interviews" },
      { time: "02:00 PM", title: "HR & Leadership Final Round Interviews" },
      { time: "05:00 PM", title: "Offer Letter Handouts & Closing Note" }
    ],
    organizer: {
      name: "Central Placement & Industry Relations Cell",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      contact: "internships@eventora.edu"
    },
    totalSeats: 600,
    availableSeats: 180,
    ticketTiers: [
      { id: "tier-free", name: "Student Candidate Pass", price: 0, perks: "Access to all company booths & resume review" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Internships", "Careers", "Placement", "Jobs", "Free"]
  },
  {
    id: "evt-36",
    title: "System Design & DSA Masterclass for FAANG Placements",
    category: "Education",
    date: "2026-12-08",
    time: "02:00 PM",
    venue: "Lecture Hall Complex 3, Block F",
    city: "Chandigarh",
    price: 149,
    rating: 4.9,
    reviewsCount: 178,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    description: "Comprehensive 6-hour breakdown of high-frequency Data Structures, Graph algorithms, Dynamic Programming, and High-Level System Design (Rate Limiters, URL Shorteners, Video Streaming).",
    highlights: [
      "Taught by Ex-Google & Microsoft Engineers",
      "Interactive Whiteboarding of Distributed Systems",
      "Complete 150-Question Handpicked DSA Sheet",
      "Mock System Design Video Recordings"
    ],
    agenda: [
      { time: "02:00 PM", title: "Core Patterns in Dynamic Programming & Graphs" },
      { time: "04:00 PM", title: "Scalability, Caching & Database Sharding" },
      { time: "06:00 PM", title: "System Design Live Mock: TinyURL & Netflix" },
      { time: "07:30 PM", title: "Q&A on Salary Negotiations & Resume Shortlisting" }
    ],
    organizer: {
      name: "ACM Student Chapter & Algorithms Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "algorithms@eventora.edu"
    },
    totalSeats: 250,
    availableSeats: 62,
    ticketTiers: [
      { id: "tier-std", name: "Student Workshop Pass", price: 149, perks: "6-hour session + Curated DSA Sheets" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["DSA", "System Design", "Placements", "Coding", "Interviews"]
  },
  {
    id: "evt-37",
    title: "ResearchCon 2026: Undergraduate Engineering Research Symposium",
    category: "Education",
    date: "2026-12-15",
    time: "10:00 AM",
    venue: "Research & Development Center, Seminar Hall",
    city: "Mohali",
    price: 99,
    rating: 4.8,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80",
    description: "Undergraduate researchers present peer-reviewed papers, patents, and prototypes across AI, renewable energy, nanotechnology, and biomedical computing before IEEE evaluators.",
    highlights: [
      "IEEE Indexed Conference Proceedings",
      "Best Research Paper Cash Award of ₹30,000",
      "Poster Presentations & Hardware Demos",
      "Keynote by Distinguished CS Professors"
    ],
    agenda: [
      { time: "10:00 AM", title: "Inaugural Address & Keynote on Scholarly Publishing" },
      { time: "11:30 AM", title: "Oral Presentation Track 1: AI & Robotics" },
      { time: "02:00 PM", title: "Poster Exhibition & Prototype Evaluation" },
      { time: "04:30 PM", title: "Best Paper Awards & IEEE Certificates" }
    ],
    organizer: {
      name: "IEEE Student Branch & Research Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "researchcon@eventora.edu"
    },
    totalSeats: 200,
    availableSeats: 55,
    ticketTiers: [
      { id: "tier-std", name: "Delegate Pass", price: 99, perks: "Conference kit + Proceedings PDF + Lunch" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Research", "IEEE", "Science", "Education", "Engineering"]
  },
  {
    id: "evt-38",
    title: "Civil Services & UPSC Conclave with Serving IAS & IPS Mentors",
    category: "Education",
    date: "2026-12-19",
    time: "11:00 AM",
    venue: "University Senate Hall",
    city: "Delhi",
    price: 0,
    rating: 4.9,
    reviewsCount: 260,
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80",
    description: "Interactive guidance and strategy session with young serving civil servants on cracking UPSC CSE, mastering Optional subjects, current affairs revision, and interview preparation.",
    highlights: [
      "Fireside Chat with Young IAS/IPS Officers",
      "Detailed 12-Month Preparation Roadmap",
      "Booklist & Answer Writing Evaluation Workshop",
      "Open Q&A for Student Aspirants"
    ],
    agenda: [
      { time: "11:00 AM", title: "Prelims Strategy: Managing Negative Marking" },
      { time: "12:30 PM", title: "Mains Answer Writing & Essay Masterclass" },
      { time: "02:30 PM", title: "Panel: Work-Life as a District Magistrate & SP" },
      { time: "04:00 PM", title: "Personal Doubt Clearing & Booklist Distribution" }
    ],
    organizer: {
      name: "Public Administration Study Circle",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      contact: "upsc@eventora.edu"
    },
    totalSeats: 350,
    availableSeats: 92,
    ticketTiers: [
      { id: "tier-free", name: "Aspirant Pass", price: 0, perks: "Auditorium seating + Roadmap booklet" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["UPSC", "Civil Services", "Education", "Leadership", "Free"]
  },
  {
    id: "evt-39",
    title: "Mobile App Development with Flutter & React Native Hands-On",
    category: "Workshops",
    date: "2026-11-23",
    time: "01:00 PM",
    venue: "Software Engineering Lab 4",
    city: "Chandigarh",
    price: 199,
    rating: 4.8,
    reviewsCount: 115,
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1000&q=80",
    description: "Build and deploy a full cross-platform iOS and Android mobile app with responsive UI components, Firebase authentication, push notifications, and offline caching.",
    highlights: [
      "Build 1 Complete App From Scratch",
      "Firebase & Supabase Integration",
      "Publishing Guide for Play Store & App Store",
      "Code Templates & GitHub Repos Provided"
    ],
    agenda: [
      { time: "01:00 PM", title: "State Management & Responsive Layouts in Flutter" },
      { time: "02:30 PM", title: "REST APIs & Local Storage with SQLite" },
      { time: "04:00 PM", title: "Firebase Push Notifications & Auth" },
      { time: "05:30 PM", title: "Building APKs & Play Store Release Pipeline" }
    ],
    organizer: {
      name: "Google Developer Groups (GDG) On Campus",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "gdg@eventora.edu"
    },
    totalSeats: 140,
    availableSeats: 36,
    ticketTiers: [
      { id: "tier-std", name: "Workshop Seat", price: 199, perks: "Lab machine + Starter code pack + Certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Flutter", "Mobile", "React Native", "Apps", "Workshop"]
  },
  {
    id: "evt-40",
    title: "Drone Piloting, Aerial Photography & Avionics Workshop",
    category: "Workshops",
    date: "2026-12-04",
    time: "10:00 AM",
    venue: "Aerodynamics Lab & Open Flight Grounds",
    city: "Mohali",
    price: 299,
    rating: 4.9,
    reviewsCount: 140,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80",
    description: "Learn quadcopter flight dynamics, telemetry systems, DGCA drone regulations, and take the controls for simulated and live quadcopter flights with 4K aerial photography.",
    highlights: [
      "Hands-on Quadcopter Flight Simulators",
      "Live Flight Training with Certified Pilots",
      "Aerial 4K Cinematography Techniques",
      "DGCA Drone Pilot Certification Guidance"
    ],
    agenda: [
      { time: "10:00 AM", title: "Aerodynamics of Multirotor Aircraft" },
      { time: "11:30 AM", title: "Flight Controller Configuration (Betaflight)" },
      { time: "01:30 PM", title: "Outdoor Ground Flight Maneuvers" },
      { time: "03:30 PM", title: "Aerial Camera Gimbal Operation & 4K Filming" }
    ],
    organizer: {
      name: "Aeronautics & Drone Technology Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "drones@eventora.edu"
    },
    totalSeats: 120,
    availableSeats: 28,
    ticketTiers: [
      { id: "tier-std", name: "Cadet Flight Pass", price: 299, perks: "Flight trainer time + Drone pilot handbook" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Drones", "Aviation", "Cinematography", "Workshop", "Robotics"]
  },
  {
    id: "evt-41",
    title: "Algorithmic Trading & Financial Modeling with Python",
    category: "Workshops",
    date: "2026-12-11",
    time: "02:30 PM",
    venue: "FinTech Simulation Room, Management Block",
    city: "Delhi",
    price: 249,
    rating: 4.8,
    reviewsCount: 128,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80",
    description: "Learn quantitative trading strategies, backtesting using pandas and yfinance, risk management metrics (Sharpe ratio, drawdown), and automated broker API order execution.",
    highlights: [
      "Writing Automated Mean-Reversion & Momentum Bots",
      "Backtesting Against 5 Years of NSE Stock Data",
      "Zerodha & AngelOne API Integration Guide",
      "Complete Python Jupyter Notebook Pack"
    ],
    agenda: [
      { time: "02:30 PM", title: "Quantitative Finance Fundamentals" },
      { time: "03:45 PM", title: "Building & Backtesting Strategies in Python" },
      { time: "05:15 PM", title: "Risk Management & Portfolio Optimization" },
      { time: "06:30 PM", title: "Live Paper Trading Bot Setup via WebSockets" }
    ],
    organizer: {
      name: "Finance & Quantitative Trading Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      contact: "quant@eventora.edu"
    },
    totalSeats: 160,
    availableSeats: 42,
    ticketTiers: [
      { id: "tier-std", name: "Workshop Seat", price: 249, perks: "Jupyter notebooks + Backtest scripts + Certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["FinTech", "Trading", "Python", "Finance", "Workshop"]
  },
  {
    id: "evt-42",
    title: "Digital Storytelling, Podcast Production & Screenwriting",
    category: "Workshops",
    date: "2026-12-17",
    time: "03:00 PM",
    venue: "Media & Audio Production Studio",
    city: "Chandigarh",
    price: 149,
    rating: 4.8,
    reviewsCount: 79,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1000&q=80",
    description: "Transform your ideas into gripping narrative scripts and high-production podcasts. Covers microphone acoustics, sound design with Audacity, narrative pacing, and Spotify publishing.",
    highlights: [
      "Hands-on Studio Recording with Shure SM7B",
      "Sound Design & Audio Mastering Walkthrough",
      "Publishing to Spotify, Apple Podcasts & YouTube",
      "Script Doctoring Session for Student Writers"
    ],
    agenda: [
      { time: "03:00 PM", title: "Story Hooks & Character Arc Development" },
      { time: "04:15 PM", title: "Microphone Technique & Vocal Control" },
      { time: "05:30 PM", title: "Live Episode Recording & Audio Mixing" },
      { time: "06:45 PM", title: "Distribution, RSS Feeds & Monetization" }
    ],
    organizer: {
      name: "Media, Film & Audio Broadcasting Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      contact: "podcasts@eventora.edu"
    },
    totalSeats: 100,
    availableSeats: 29,
    ticketTiers: [
      { id: "tier-std", name: "Studio Pass", price: 149, perks: "Mic time + Raw audio files + Guidebook" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Podcasts", "Media", "Storytelling", "Audio", "Creative"]
  },
  {
    id: "evt-43",
    title: "Tarang 2026: Grand Annual Inter-College Cultural Fest",
    category: "Cultural",
    date: "2026-12-18",
    time: "10:00 AM",
    venue: "Main University Grounds & All Campus Auditoriums",
    city: "Chandigarh",
    price: 299,
    rating: 5.0,
    reviewsCount: 420,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80",
    description: "The undisputed highlight of the university year! 3 days of non-stop music concerts, celebrity fashion walks, choreography battles, art bazaars, and food streets with 10,000+ attendees.",
    highlights: [
      "3 Days of Star Nights & Celebrity Artists",
      "Over 40 Inter-College Competitive Events",
      "Food Carnival with 50+ Gourmet Trucks",
      "Cash Prizes Totaling Over ₹5,00,000"
    ],
    agenda: [
      { time: "10:00 AM", title: "Day 1: Battle of Bands & Street Drama" },
      { time: "06:00 PM", title: "Day 1 Star Night: Indie Pop Fusion" },
      { time: "10:00 AM", title: "Day 2: Fashion Show & Dance Battles" },
      { time: "06:30 PM", title: "Day 2 Star Night: Bollywood Celebrity Singer" },
      { time: "07:00 PM", title: "Day 3 Grand EDM Finale & Laser Show" }
    ],
    organizer: {
      name: "Student Welfare & Cultural Affairs Board",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "tarang@eventora.edu"
    },
    totalSeats: 1500,
    availableSeats: 340,
    ticketTiers: [
      { id: "tier-3day", name: "3-Day All-Access Festival Pass", price: 299, perks: "Entry to all 3 star nights + competitions" },
      { id: "tier-vip", name: "VIP Front Stage Pass", price: 699, perks: "Front barricade enclosure + Meet & Greet raffle" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Cultural Fest", "Star Night", "Music", "Dance", "Mega Event"]
  },
  {
    id: "evt-44",
    title: "StepUp 2026: National Western & Street Dance Championship",
    category: "Cultural",
    date: "2026-12-07",
    time: "05:00 PM",
    venue: "Main Auditorium, Block A",
    city: "Chandigarh",
    price: 199,
    rating: 4.9,
    reviewsCount: 165,
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=1000&q=80",
    description: "Jaw-dropping choreography, popping, locking, breaking, and lyrical showcases as the finest collegiate dance troupes in India battle for the national crown.",
    highlights: [
      "Solo, Duet & Mega-Crew Showdowns",
      "Judged by Renowned Bollywood Choreographers",
      "Massive LED Backdrop & Pro Stage Lighting",
      "Live Stream to Over 50,000 Viewers"
    ],
    agenda: [
      { time: "05:00 PM", title: "Solo Street Dance Battles" },
      { time: "06:30 PM", title: "Duet & Duo Choreography Showcases" },
      { time: "08:00 PM", title: "Mega-Crew 20-Person Synchronized Round" },
      { time: "09:30 PM", title: "Judges Showcase & Championship Trophy" }
    ],
    organizer: {
      name: "Dance & Choreography Guild",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      contact: "stepup@eventora.edu"
    },
    totalSeats: 650,
    availableSeats: 145,
    ticketTiers: [
      { id: "tier-std", name: "Audience Pass", price: 199, perks: "Auditorium seating + Voting rights" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["Dance", "HipHop", "Choreography", "Cultural", "Competition"]
  },
  {
    id: "evt-45",
    title: "Drishyam 2026: National Photography Exhibition & Photo-Walk",
    category: "Cultural",
    date: "2026-11-22",
    time: "08:30 AM",
    venue: "Art Gallery & Old Heritage Campus Corridor",
    city: "Jaipur",
    price: 99,
    rating: 4.8,
    reviewsCount: 104,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80",
    description: "A sunrise street photo-walk through historic city bazaars followed by a curated gallery exhibition of framed student photographs judged by National Geographic contributors.",
    highlights: [
      "Sunrise Golden Hour Photo-Walk with Mentors",
      "Curated Gallery Print Exhibition",
      "Canon & Sony Gear Testing Booths",
      "Best Portrait & Street Shots Awards"
    ],
    agenda: [
      { time: "08:30 AM", title: "Photo-Walk Briefing & Theme Reveal" },
      { time: "09:00 AM", title: "Field Shoot: Heritage Bazaars & Streets" },
      { time: "01:30 PM", title: "Curation & Digital Frame Submissions" },
      { time: "04:30 PM", title: "Gallery Opening & Awards Reception" }
    ],
    organizer: {
      name: "Shutterbugs Photography Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "shutterbugs@eventora.edu"
    },
    totalSeats: 150,
    availableSeats: 35,
    ticketTiers: [
      { id: "tier-std", name: "Photographer Pass", price: 99, perks: "Walk entry + Print submission + Gallery pass" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Photography", "Art", "Exhibition", "Photo-Walk", "Cultural"]
  },
  {
    id: "evt-46",
    title: "Jashn-e-Kavita: National Youth Poetry Slam & Open Mic Night",
    category: "Cultural",
    date: "2026-12-09",
    time: "06:30 PM",
    venue: "Courtyard Amphitheatre, Cafeteria Square",
    city: "Delhi",
    price: 0,
    rating: 4.9,
    reviewsCount: 150,
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1000&q=80",
    description: "An intimate, candlelit evening celebrating Urdu poetry, Hindi shayaris, spoken word, and soulful monologues. Warm coffee, acoustic guitar interludes, and raw artistic expression.",
    highlights: [
      "25 Shortlisted Spoken Word Poets",
      "Live Acoustic Guitar Accompaniment",
      "Free Artisan Coffee & Cookies",
      "Anthology Publication for Top 10 Poems"
    ],
    agenda: [
      { time: "06:30 PM", title: "Acoustic Warmup & Welcome Shayari" },
      { time: "07:00 PM", title: "Round 1: Spoken Word & Ghazal Recitations" },
      { time: "08:30 PM", title: "Guest Poet Feature Performance" },
      { time: "09:30 PM", title: "Open Mic Stage & Audience Applause Vote" }
    ],
    organizer: {
      name: "Literary & Debating Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      contact: "poetry@eventora.edu"
    },
    totalSeats: 250,
    availableSeats: 48,
    ticketTiers: [
      { id: "tier-free", name: "Audience & Poet Pass", price: 0, perks: "Free entry + Coffee & Cookies" }
    ],
    isTrending: false,
    isFeatured: true,
    tags: ["Poetry", "Open Mic", "Literature", "Free", "Cultural"]
  },
  {
    id: "evt-47",
    title: "GrowthHacker: Performance Marketing, SEO & Brand Strategy",
    category: "Business",
    date: "2026-11-25",
    time: "02:00 PM",
    venue: "MBA Seminar Hall, School of Business",
    city: "Mohali",
    price: 149,
    rating: 4.8,
    reviewsCount: 122,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
    description: "Master customer acquisition, Google Meta Ads optimization, viral TikTok/Reels content funnels, and data-driven marketing analytics used by hyper-growth tech startups.",
    highlights: [
      "Managing Live Google Ads & Meta Ad Budgets",
      "Advanced Technical SEO & AEO Strategies",
      "Real Case Studies from Zomato & Zepto",
      "Digital Marketer Starter Resource Pack"
    ],
    agenda: [
      { time: "02:00 PM", title: "The 2026 Growth Marketing Playbook" },
      { time: "03:15 PM", title: "Paid Ads: Copy, Creative & ROAS Optimization" },
      { time: "04:30 PM", title: "Viral Social Content & Influencer Strategy" },
      { time: "05:45 PM", title: "Live Ad Campaign Teardowns & Q&A" }
    ],
    organizer: {
      name: "Marketing & Strategy Student Forum",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=200&q=80",
      contact: "growth@eventora.edu"
    },
    totalSeats: 180,
    availableSeats: 52,
    ticketTiers: [
      { id: "tier-std", name: "Student Delegate Pass", price: 149, perks: "Session entry + Ad templates + Certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Marketing", "SEO", "Business", "Startups", "Growth"]
  },
  {
    id: "evt-48",
    title: "CaseCrack 2026: National Inter-B-School Strategy Challenge",
    category: "Business",
    date: "2026-12-12",
    time: "09:30 AM",
    venue: "Executive Boardroom & Syndicate Rooms",
    city: "Chandigarh",
    price: 0,
    rating: 4.9,
    reviewsCount: 140,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    description: "Crack a live turnaround business case for a high-growth D2C brand. Present strategic financial models, operational fixes, and marketing plans to McKinsey and BCG alumni.",
    highlights: [
      "Live Unreleased Business Case Study",
      "Evaluated by Top Tier Management Consultants",
      "Cash Prize of ₹75,000 for Winners",
      "Fast-Track Summer Internship Interviews"
    ],
    agenda: [
      { time: "09:30 AM", title: "Case Problem Briefing & Data Room Release" },
      { time: "10:30 AM", title: "Team Strategy & Deck Formulation (3 Hours)" },
      { time: "02:30 PM", title: "Final Boardroom Pitch Presentations" },
      { time: "05:00 PM", title: "Judges Feedback & Cash Prize Distribution" }
    ],
    organizer: {
      name: "Consulting & Strategy Club",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "casecrack@eventora.edu"
    },
    totalSeats: 200,
    availableSeats: 64,
    ticketTiers: [
      { id: "tier-free", name: "Team Registration (Up to 4)", price: 0, perks: "Case pack + Presentation access + Certificate" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Case Study", "Consulting", "Business", "Free", "Competition"]
  },
  {
    id: "evt-49",
    title: "FinTech & Web3 Frontier: Decentralized Finance Symposium",
    category: "Business",
    date: "2026-12-16",
    time: "11:00 AM",
    venue: "Auditorium Hall C, Tech Block",
    city: "Bengaluru",
    price: 199,
    rating: 4.8,
    reviewsCount: 118,
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=80",
    description: "Explore the bleeding edge of payments: CBDCs, cross-border UPI integration, zero-knowledge proofs, smart contract security audits, and institutional decentralized finance.",
    highlights: [
      "Smart Contract Security Audit Live Demo",
      "UPI 2.0 & Cross-Border Payment Architecture",
      "Networking with FinTech Unicorn Founders",
      "Web3 Developer Grants & Hacker Kits"
    ],
    agenda: [
      { time: "11:00 AM", title: "India's Digital Public Infrastructure & FinTech" },
      { time: "12:30 PM", title: "Smart Contract Vulnerabilities & Zero-Day Auditing" },
      { time: "02:30 PM", title: "Founder Panel: Bootstrapping vs VC in Web3" },
      { time: "04:30 PM", title: "Developer Grants Pitch & Networking Mixer" }
    ],
    organizer: {
      name: "FinTech & Blockchain Research Group",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "fintech@eventora.edu"
    },
    totalSeats: 220,
    availableSeats: 70,
    ticketTiers: [
      { id: "tier-std", name: "Delegate Pass", price: 199, perks: "Symposium access + Whitepaper book + Coffee" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["FinTech", "Blockchain", "Web3", "Business", "Payments"]
  },
  {
    id: "evt-50",
    title: "Campus Esports Arena: BGMI & Counter-Strike 2 Major",
    category: "Entertainment",
    date: "2026-11-30",
    time: "11:00 AM",
    venue: "High-Performance Gaming Lab & Arena",
    city: "Chandigarh",
    price: 149,
    rating: 4.9,
    reviewsCount: 280,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1000&q=80",
    description: "Cheer or compete in 5v5 CS2 bomb defusal and 4-man squad BGMI battle royale matches on 240Hz tournament rigs with live shoutcasting on Twitch and YouTube.",
    highlights: [
      "240Hz High-End RTX 4080 Gaming Rigs",
      "Live Professional Esports Shoutcasters",
      "Massive LED Spectator Displays & Lounge",
      "Prize Pool of ₹1,00,000 + Razer Peripherals"
    ],
    agenda: [
      { time: "11:00 AM", title: "CS2 Group Stages (Best of 1)" },
      { time: "02:00 PM", title: "BGMI Custom Rooms: Erangel & Miramar (6 Matches)" },
      { time: "05:30 PM", title: "CS2 Grand Finals (Best of 3 Maps)" },
      { time: "08:00 PM", title: "Esports Trophy Handout & Stream Highlights" }
    ],
    organizer: {
      name: "Campus Gaming & Esports League",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80",
      contact: "esports@eventora.edu"
    },
    totalSeats: 400,
    availableSeats: 88,
    ticketTiers: [
      { id: "tier-std", name: "Spectator Arena Pass", price: 149, perks: "Gaming lounge access + Energy drink" },
      { id: "tier-squad", name: "Squad Tournament Entry", price: 499, perks: "Team of 4 entry + Custom jersey" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Gaming", "Esports", "BGMI", "CS2", "Entertainment"]
  },
  {
    id: "evt-51",
    title: "Zaika Street: The Grand Campus Food & Mocktail Carnival",
    category: "Entertainment",
    date: "2026-12-03",
    time: "04:00 PM",
    venue: "Central Plaza Boulevard & Food Court",
    city: "Chandigarh",
    price: 0,
    rating: 4.9,
    reviewsCount: 340,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    description: "Savor gourmet delights from 40+ student-run culinary stalls and iconic regional street food vendors. Live acoustic sets, food eating contests, and viral culinary creations.",
    highlights: [
      "40+ Diverse Regional Food & Dessert Stalls",
      "Golgappa & Spicy Wings Eating Challenge",
      "Student Chef Master Culinary Award",
      "Live Acoustic Music Stages Throughout"
    ],
    agenda: [
      { time: "04:00 PM", title: "Carnival Gates Open & Food Tastings" },
      { time: "06:00 PM", title: "Spicy Wings & Golgappa Championship" },
      { time: "07:30 PM", title: "Acoustic Band Performances on Lawn" },
      { time: "09:30 PM", title: "Best Student Food Stall Trophy Presentation" }
    ],
    organizer: {
      name: "Hospitality & Student Entrepreneurship Society",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=200&q=80",
      contact: "foodfest@eventora.edu"
    },
    totalSeats: 1200,
    availableSeats: 310,
    ticketTiers: [
      { id: "tier-free", name: "Free Carnival Entry", price: 0, perks: "Free entry to food carnival + music stages" }
    ],
    isTrending: true,
    isFeatured: true,
    tags: ["Food Fest", "Carnival", "Entertainment", "Free", "Music"]
  },
  {
    id: "evt-52",
    title: "EcoSummit 2026: Youth Climate Action & Green Campus Hack",
    category: "Lifestyle",
    date: "2026-12-01",
    time: "09:30 AM",
    venue: "Solar Energy Park & Sustainable Tech Pavilions",
    city: "Mohali",
    price: 0,
    rating: 4.8,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80",
    description: "Pitch sustainable engineering and behavioral solutions for zero-waste campuses, solar microgrids, rainwater harvesting, and single-use plastic eradication.",
    highlights: [
      "Campus Sustainability Innovation Hackathon",
      "Seed Grant of ₹1,00,000 for Winning Pilot",
      "Exhibition of Zero-Carbon Student Tech",
      "All Registered Attendees Receive Bamboo Sapling"
    ],
    agenda: [
      { time: "09:30 AM", title: "Opening Address: Carbon-Neutral University Goals" },
      { time: "11:00 AM", title: "Green Hackathon Pitch Sessions" },
      { time: "02:00 PM", title: "Sustainable Tech Demos: Biogas & Solar" },
      { time: "04:30 PM", title: "Grant Announcement & Sapling Distribution" }
    ],
    organizer: {
      name: "Campus Sustainability & Climate Action Forum",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      contact: "ecosummit@eventora.edu"
    },
    totalSeats: 250,
    availableSeats: 75,
    ticketTiers: [
      { id: "tier-free", name: "Green Delegate Pass", price: 0, perks: "Summit entry + Free bamboo sapling + Certificate" }
    ],
    isTrending: false,
    isFeatured: false,
    tags: ["Sustainability", "Climate", "Environment", "Free", "Green"]
  },
  {
    id: "evt-53",
    title: "LifeSaver: Campus Blood Donation & Community Health Drive",
    category: "Lifestyle",
    date: "2026-11-19",
    time: "09:00 AM",
    venue: "University Dispensary & Red Cross Medical Van",
    city: "Chandigarh",
    price: 0,
    rating: 4.9,
    reviewsCount: 290,
    image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1000&q=80",
    description: "Give the gift of life. Joint voluntary blood donation camp in association with PGIMER Chandigarh and Indian Red Cross Society with free health and hemoglobin checkups.",
    highlights: [
      "Joint Camp with Doctors from PGIMER Chandigarh",
      "Free Health Screening & Blood Group Card",
      "Refreshments & Fruit Juice Basket for Donors",
      "Official Govt. Red Cross Donor Certificate"
    ],
    agenda: [
      { time: "09:00 AM", title: "Donor Registration & Health Screening" },
      { time: "09:30 AM", title: "Voluntary Blood Donation Batches" },
      { time: "01:30 PM", title: "Awareness Session: Thalassemia Support" },
      { time: "04:00 PM", title: "Closing Count & Certificate Distribution" }
    ],
    organizer: {
      name: "National Service Scheme (NSS) & Youth Red Cross",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      contact: "redcross@eventora.edu"
    },
    totalSeats: 300,
    availableSeats: 110,
    ticketTiers: [
      { id: "tier-free", name: "Voluntary Donor Pass", price: 0, perks: "Medical checkup + Fruit kit + Donor badge" }
    ],
    isTrending: false,
    isFeatured: true,
    tags: ["Health", "Blood Donation", "NSS", "Free", "Community"]
  },
  {
    id: "evt-54",
    title: "Global Mosaic: International Student Cultural Exchange",
    category: "Cultural",
    date: "2026-12-14",
    time: "04:30 PM",
    venue: "International Students Lounge, Block H",
    city: "Chandigarh",
    price: 0,
    rating: 4.9,
    reviewsCount: 168,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80",
    description: "Celebrate global diversity! Students from 20+ countries showcase traditional folk dances, ethnic cuisines, cultural attire, and language-exchange tables in an inspiring afternoon.",
    highlights: [
      "Traditional Attire Parade from 20+ Countries",
      "International Food Tasting Stalls",
      "Global Music & Cultural Dance Showcase",
      "Buddy Program for New International Freshers"
    ],
    agenda: [
      { time: "04:30 PM", title: "Parade of Nations & Flag Ceremony" },
      { time: "05:15 PM", title: "International Student Folk Performances" },
      { time: "06:45 PM", title: "World Cuisine Tasting & Language Tables" },
      { time: "08:00 PM", title: "Global Harmony Circle & Group Photo" }
    ],
    organizer: {
      name: "Office of International Affairs & Global Student Council",
      verified: true,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      contact: "international@eventora.edu"
    },
    totalSeats: 350,
    availableSeats: 95,
    ticketTiers: [
      { id: "tier-free", name: "Global Attendee Pass", price: 0, perks: "Cultural pavilion access + Food tasting pass" }
    ],
    isTrending: true,
    isFeatured: false,
    tags: ["International", "Cultural", "Exchange", "Free", "Diversity"]
  }
];
// Seed Reviews Data for EVENTORA Platform
export const initialReviews = [
  {
    id: "rev-1",
    eventId: "evt-1",
    author: "Aarav Sharma",
    college: "CSE AI & ML, 3rd Year",
    rating: 5,
    date: "2026-08-15",
    comment: "The previous edition of this AI summit was incredible! The live agent demo completely changed how I build projects. Definitely attending this year!",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-2",
    eventId: "evt-1",
    author: "Riya Verma",
    college: "ECE, 4th Year",
    rating: 5,
    date: "2026-08-18",
    comment: "Great speaker lineup and practical coding sessions. The certificate and recruiter networking are very helpful for campus placements.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-3",
    eventId: "evt-2",
    author: "Kabir Singh",
    college: "Mechanical Engg, 2nd Year",
    rating: 5,
    date: "2026-08-20",
    comment: "VibeWave was the highlight of last semester! Electric atmosphere, amazing sound systems, and great crowd management.",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80"
  },
  {
    id: "rev-4",
    eventId: "evt-4",
    author: "Simran Kaur",
    college: "IT, 3rd Year",
    rating: 5,
    date: "2026-08-21",
    comment: "Best UI/UX workshop on campus. The mentor reviewed my Figma design individually and gave valuable feedback.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
  }
];
