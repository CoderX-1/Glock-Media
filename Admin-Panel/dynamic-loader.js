import { db } from "./firebase-config.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// IndexedDB Local video resolution
let localVideoUrls = {};

async function loadLocalVideosMap() {
  try {
    const DB_NAME = "GlockMediaAssets";
    const STORE_NAME = "videos";
    const DB_VERSION = 1;
    
    const db = await new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = (e) => {
        const d = e.target.result;
        if (!d.objectStoreNames.contains(STORE_NAME)) {
          d.createObjectStore(STORE_NAME, { keyPath: "name" });
        }
      };
      request.onsuccess = (e) => resolve(e.target.result);
      request.onerror = (e) => reject(e.target.error);
    });

    const videosList = await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = (e) => reject(e.target.error);
    });

    videosList.forEach(v => {
      if (v.blob) {
        localVideoUrls[v.name] = URL.createObjectURL(v.blob);
      }
    });
  } catch (err) {
    console.warn("IndexedDB video loading bypassed or unavailable:", err);
  }
}

function resolveVideoSrc(src) {
  if (src && localVideoUrls[src]) {
    return localVideoUrls[src];
  }
  return src;
}

function validateIcon(iconStr, defaultIconHtml) {
  if (!iconStr) return defaultIconHtml;
  const trimmed = iconStr.trim();
  // Check if starts with <svg but is truncated, unclosed, or contains unescaped attributes
  if (trimmed.startsWith("<svg") && (!trimmed.includes(">") || !trimmed.endsWith("</svg>"))) {
    return defaultIconHtml;
  }
  return iconStr;
}

const DEFAULT_CONFIG = {
  hero: {
    tagline: "Content should not merely exist — it should <span>perform</span>.",
    desc: "A digital-first media production & content growth agency specializing in YouTube, TikTok, Snapchat, Instagram & modern content ecosystems.",
    primaryBtnText: "Start Your Growth",
    primaryBtnLink: "#contact",
    secondaryBtnText: "View Projects",
    secondaryBtnLink: "#showcase",
    videoUrl: "GM_Hero_Video.mp4.mp4",
    stats: [
      { num: "50B+", label: "Views Generated" },
      { num: "20M+", label: "Subscribers" },
      { num: "10+", label: "Years Experience" }
    ]
  },
  showcase: {
    videos: [
      { src: "P1.mp4", badge: "Raw Footage", stat1: "1M+ Views", stat2: "50K+ Likes", landscape: false },
      { src: "l1.mp4", badge: "Edited", stat1: "5M+ Views", stat2: "100K+ Likes", landscape: true },
      { src: "p2.mp4", badge: "TikTok", stat1: "2M+ Views", stat2: "200K+ Likes", landscape: false },
      { src: "l2.mp4", badge: "YouTube", stat1: "10M+ Views", stat2: "500K+ Subs", landscape: true },
      { src: "p3.mp4", badge: "Instagram", stat1: "500K+ Views", stat2: "50K+ Shares", landscape: false },
      { src: "l3.mp4", badge: "Doc", stat1: "3M+ Views", stat2: "50K+ Comments", landscape: true }
    ]
  },
  about: {
    badge: "Introduction",
    title: "Who We <span class=\"g-text\">Are</span>",
    text: "We're a dedicated content growth agency helping creators and brands build a powerful presence across every platform.",
    stats: [
      { num: "50B+", label: "Views Generated" },
      { num: "20M+", label: "Subscribers Gained" },
      { num: "$200K+", label: "Client Revenue" }
    ],
    features: [
      {
        title: "Revisions",
        desc: "Not happy? We'll fix it. Every project comes with multiple revision rounds until it's perfect.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`
      },
      {
        title: "24/7 Support",
        desc: "Questions don't wait, and neither do we. Our team is always just a message away.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
      },
      {
        title: "Fast Delivery",
        desc: "Zero compromise on speed. Your content, delivered on time, every time.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
      }
    ],
    phoneVideos: [
      { src: "l1.mp4", badge: "1M+ Views" },
      { src: "l2.mp4", badge: "500K+ Likes" },
      { src: "l3.mp4", badge: "Raw Footage" },
      { src: "L5.mp4", badge: "2M+ Views" },
      { src: "L6.mp4", badge: "Edited" }
    ]
  },
  services: {
    title: "Core <span class=\"g-text\">Services</span>",
    subtitle: "End-to-end content operations from ideation to distribution.",
    list: [
      {
        title: "Content Strategy",
        desc: "Audience identification, competitor analysis, trend mapping, and growth forecasting.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>`
      },
      {
        title: "YouTube Growth",
        desc: "Channel launches, scaling, and revivals. Optimize CTR, AVD, watch time, and revenue.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>`
      },
      {
        title: "Scriptwriting",
        desc: "Retention-first scripts with strong hooks, narrative pacing, and curiosity loops.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 7.5 8.6"/><path d="M22 22l-5.5-5.5"/></svg>`
      },
      {
        title: "Video Editing",
        desc: "Long-form, Shorts, Reels, TikTok editing. Motion graphics, VFX, and color grading.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="15" x="2" y="7" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>`
      },
      {
        title: "Thumbnail Design",
        desc: "Marketing-asset thumbnails with psychological triggers and high CTR optimization.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`
      },
      {
        title: "SEO & Discoverability",
        desc: "Keyword research, metadata optimization, content clustering, and ranking strategies.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
      },
      {
        title: "Multi-Platform",
        desc: "Strategic distribution across YouTube, TikTok, Instagram, Facebook, Snapchat, and X.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>`
      },
      {
        title: "Growth Analytics",
        desc: "Data-driven decisions. CTR, retention, viewer behavior, and engagement analysis.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`
      },
      {
        title: "Audience Development",
        desc: "Channel audits, content repurposing, consulting, and community building.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
      }
    ]
  },
  process: {
    title: "How We <span class=\"g-text\">Work</span>",
    subtitle: "From first contact to final delivery, here's exactly how we work together.",
    steps: [
      {
        num: "01",
        title: "Discovery Call",
        desc: "We learn about your brand, goals, and content needs to make sure we're the perfect fit. We analyze your current content, audience, competitors, and platform performance.",
        video: "Discovery.mp4"
      },
      {
        num: "02",
        title: "Strategize & Plan",
        desc: "We build a comprehensive content strategy with defined pillars, publishing systems, and measurable growth objectives.",
        video: "Strategy.mp4"
      },
      {
        num: "03",
        title: "Create & Produce",
        desc: "Our team handles scriptwriting, research, video production, editing, thumbnail design, and motion graphics with retention-first methodology.",
        video: "Create.mp4"
      },
      {
        num: "04",
        title: "Optimize & Distribute",
        desc: "SEO optimization, metadata refinement, multi-platform distribution, and strategic repurposing for maximum reach.",
        video: "Optimise.mp4"
      },
      {
        num: "05",
        title: "Analyze & Scale",
        desc: "Data-driven decisions using our Kill / Fix / Double Down framework. Performance analytics, A/B testing, and scaling what works.",
        video: "Analyse.mp4"
      }
    ]
  },
  testimonials: {
    title: "What Clients <span class=\"g-text\">Say</span>",
    list: [
      {
        name: "James Carter",
        role: "Fitness Creator",
        text: "Working with this team completely transformed my content. My engagement tripled within the first month. The retention-first approach is game-changing.",
        rating: 5,
        avatar: "JC"
      },
      {
        name: "Kara & Nate",
        role: "Travel YouTubers",
        text: "Working with Glock Media literally changed the future trajectory of our business! We can't wait to hire them again honestly. The ROI speaks for itself.",
        rating: 5,
        avatar: "KN"
      },
      {
        name: "Sarah Kim",
        role: "Tech Channel",
        text: "The scriptwriting team understands audience psychology better than anyone. Our average view duration increased by 40% after working with them.",
        rating: 5,
        avatar: "SK"
      }
    ],
    phoneReels: [
      "T1.mp4",
      "T2.mp4",
      "T3.mp4",
      "T4.mp4",
      "T5.mp4",
      "T6.mp4"
    ]
  },
  industries: {
    title: "Who We <span class=\"g-text\">Are</span>",
    list: [
      {
        title: "Finance",
        desc: "Personal finance, investing, entrepreneurship, wealth creation.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`
      },
      {
        title: "Technology",
        desc: "Consumer tech, software, startups, platforms, and innovation.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`
      },
      {
        title: "Sports",
        desc: "Football, basketball, volleyball, combat sports.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`
      },
      {
        title: "Education",
        desc: "Online learning, academic content, tutorials.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.66 2.24 3 5 3s5-1.34 5-3v-5"/></svg>`
      },
      {
        title: "Entertainment",
        desc: "Celebrity content, pop culture, commentary.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
      },
      {
        title: "Documentary",
        desc: "Historical documentaries, investigative, geopolitical.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
      },
      {
        title: "True Crime",
        desc: "Criminal investigations, court cases, historical crime.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`
      },
      {
        title: "Health & Wellness",
        desc: "Fitness, nutrition, mental health, lifestyle.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`
      },
      {
        title: "Gaming",
        desc: "Esports, game reviews, streaming, walkthroughs.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><path d="M12 12h.01"/><path d="M8 12h.01"/><path d="M16 12h.01"/></svg>`
      },
      {
        title: "Real Estate",
        desc: "Property tours, market analysis, investment guides.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
      },
      {
        title: "Automotive",
        desc: "Car reviews, restoration, racing, industry news.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>`
      },
      {
        title: "Food & Culinary",
        desc: "Recipes, restaurant reviews, cooking tutorials.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-2.072-2.143-3-4-.928 1.857-1.928 1.857-3 4-.5 1-1 1.62-1 3a2.5 2.5 0 0 0 2.5 2.5Z"/><path d="M12 22c4.97 0 9-4.03 9-9V7.5c0-1.66-1.34-3-3-3h-12c-1.66 0-3 1.34-3 3V13c0 4.97 4.03 9 9 9Z"/></svg>`
      },
      {
        title: "Fashion & Beauty",
        desc: "Style guides, product reviews, makeup tutorials.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.4a1.6 1.6 0 0 0-2.24 0l-1.2 1.2a1.6 1.6 0 0 1-2.24 0l-1.2-1.2a1.6 1.6 0 0 0-2.24 0l-1.2 1.2a1.6 1.6 0 0 1-2.24 0l-1.2-1.2a1.6 1.6 0 0 0-2.24 0L2.6 5.8a1.6 1.6 0 0 0 0 2.24l1.2 1.2a1.6 1.6 0 0 1 0 2.24l-1.2 1.2a1.6 1.6 0 0 0 0 2.24l1.2 1.2a1.6 1.6 0 0 1 0 2.24l-1.2 1.2a1.6 1.6 0 0 0 0 2.24l2.4 2.4a1.6 1.6 0 0 0 2.24 0l1.2-1.2a1.6 1.6 0 0 1 2.24 0l1.2 1.2a1.6 1.6 0 0 0 2.24 0l1.2-1.2a1.6 1.6 0 0 1 2.24 0l1.2 1.2a1.6 1.6 0 0 0 2.24 0l2.4-2.4a1.6 1.6 0 0 0 0-2.24l-1.2-1.2a1.6 1.6 0 0 1 0-2.24l-1.2-1.2a1.6 1.6 0 0 0 0-2.24l-1.2-1.2a1.6 1.6 0 0 1 0-2.24l-1.2-1.2a1.6 1.6 0 0 0 0-2.24l-2.4-2.4Z"/></svg>`
      },
      {
        title: "Music & Arts",
        desc: "Music production, artist profiles, creative showcases.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`
      },
      {
        title: "Travel & Adventure",
        desc: "Vlogs, destination guides, adventure stories.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`
      },
      {
        title: "Science & Nature",
        desc: "Exploration, wildlife, space, environmental content.",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-3.09A2.9 2.9 0 0 0 4.5 16.5Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`
      }
    ]
  },
  faq: {
    title: "Frequently Asked <span class=\"g-text\">Questions</span>",
    list: [
      {
        q: "What platforms do you produce content for?",
        a: "We specialize in YouTube (long-form & Shorts), TikTok, Instagram Reels, Snapchat Spotlight, and Facebook. We build native systems optimized for each specific platform's algorithm."
      },
      {
        q: "How does the revisions process work?",
        a: "We provide multiple revision rounds on all deliverables. Using our frame-by-frame collaboration workspace, you can easily point out edits or adjustment points to keep things completely seamless."
      },
      {
        q: "What is your typical turnaround time?",
        a: "Turnaround depends on the scope. Standard Short-form content is delivered within 48-72 hours. Highly edited Long-form videos typically take 5-7 business days."
      },
      {
        q: "How do we communicate throughout the project?",
        a: "You'll have a dedicated account manager and access to a shared workspace where you can upload assets, give real-time video feedback, and track delivery statuses 24/7."
      }
    ]
  },
  cta: {
    badge: "Limited Availability",
    title: "Start Scaling Your <span class=\"g-text\">Media Assets</span> Today",
    desc: "We work with a highly select group of creators and enterprise brands to build long-term, high-performing content ecosystems. Secure your growth discovery call now.",
    spots: "Only 2 client spots remaining for this month",
    calendlyUrl: "https://calendly.com/shahriyarkhan593/new-meeting"
  },
  footer: {
    desc: "A digital-first media production and content growth agency helping creators and brands build scalable media assets.",
    founder: "Hammad Raza Khan",
    email: "contact@glockmedia.com",
    youtube: "#",
    instagram: "#",
    twitter: "#",
    linkedin: "#"
  }
};

async function loadDynamicContent() {
  await loadLocalVideosMap();
  let data = DEFAULT_CONFIG;
  try {
    const docRef = doc(db, "settings", "website");
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      data = snapshot.data();
    }
  } catch (err) {
    console.error("Failed to load firestore settings, using default configuration:", err);
  }

  // Render website sections dynamically
  renderHero(data.hero || DEFAULT_CONFIG.hero);
  renderShowcase(data.showcase || DEFAULT_CONFIG.showcase);
  renderAbout(data.about || DEFAULT_CONFIG.about);
  renderServices(data.services || DEFAULT_CONFIG.services);
  renderProcess(data.process || DEFAULT_CONFIG.process);
  renderTestimonials(data.testimonials || DEFAULT_CONFIG.testimonials);
  renderIndustries(data.industries || DEFAULT_CONFIG.industries);
  renderFaq(data.faq || DEFAULT_CONFIG.faq);
  renderCta(data.cta || DEFAULT_CONFIG.cta);
  renderFooter(data.footer || DEFAULT_CONFIG.footer);

  // Re-run animation observers and custom logic after dynamic injection
  initializeInteractivity();
}

function renderHero(hero) {
  if (!hero) return;
  const taglineEl = document.querySelector("#hero .hero-tagline");
  const descEl = document.querySelector("#hero .hero-desc");
  const videoEl = document.querySelector("#hero video");
  const primaryBtn = document.querySelector("#hero .btn-primary");
  const secondaryBtn = document.querySelector("#hero .btn-secondary");
  const statsContainer = document.querySelector("#hero .hero-stats");

  if (taglineEl) taglineEl.innerHTML = hero.tagline;
  if (descEl) descEl.innerText = hero.desc;
  
  if (videoEl && hero.videoUrl) {
    const resolvedUrl = resolveVideoSrc(hero.videoUrl);
    const source = videoEl.querySelector("source");
    if (source && source.getAttribute("src") !== resolvedUrl) {
      source.setAttribute("src", resolvedUrl);
      videoEl.load();
    }
  }

  if (primaryBtn) {
    primaryBtn.innerHTML = `${hero.primaryBtnText || "Start Your Growth"} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
    primaryBtn.setAttribute("href", hero.primaryBtnLink || "#contact");
  }

  if (secondaryBtn) {
    secondaryBtn.innerHTML = `${hero.secondaryBtnText || "View Projects"} <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>`;
    secondaryBtn.setAttribute("href", hero.secondaryBtnLink || "#showcase");
  }

  if (statsContainer && hero.stats) {
    statsContainer.innerHTML = hero.stats.map(stat => `
      <div class="stat-item">
        <div class="stat-num">${stat.num}</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `).join("");
  }
}

function renderShowcase(showcase) {
  if (!showcase || !showcase.videos) return;
  const track = document.querySelector("#showcase .video-track");
  if (!track) return;

  // We multiply the videos to make a double track list for seamless infinite loop scroll!
  const list = [...showcase.videos, ...showcase.videos];

  track.innerHTML = list.map(v => `
    <div class="video-card ${v.landscape ? 'landscape' : ''}">
      <video autoplay muted loop playsinline preload="metadata">
        <source src="${resolveVideoSrc(v.src)}" type="video/mp4">
      </video>
      <span class="video-badge">${v.badge}</span>
      <div class="video-stats">
        <span class="video-stat">${v.stat1}</span>
        <span class="video-stat">${v.stat2}</span>
      </div>
    </div>
  `).join("");
}

function renderAbout(about) {
  if (!about) return;
  const badge = document.querySelector("#about .intro-badge");
  const title = document.querySelector("#about .intro-title");
  const text = document.querySelector("#about .intro-text");
  const statsContainer = document.querySelector("#about .intro-stats");
  const scrollContainer = document.querySelector("#about .phone-scroll");
  const featuresContainer = document.querySelector("#about .intro-features div[style*='margin-top']");

  if (badge) badge.innerText = about.badge || "Introduction";
  if (title) title.innerHTML = about.title;
  if (text) text.innerText = about.text;

  if (statsContainer && about.stats) {
    statsContainer.innerHTML = about.stats.map(stat => `
      <div class="intro-stat-item">
        <div class="intro-stat-num">${stat.num}</div>
        <div class="intro-stat-label">${stat.label}</div>
        <div class="intro-stat-line"></div>
      </div>
    `).join("");
  }

  if (scrollContainer && about.phoneVideos) {
    // Duplicate phone videos for seamless vertical loop scroll
    const items = [...about.phoneVideos, ...about.phoneVideos];
    scrollContainer.innerHTML = items.map(v => `
      <div class="phone-video">
        <video autoplay muted loop playsinline preload="metadata">
          <source src="${resolveVideoSrc(v.src)}" type="video/mp4">
        </video>
        <span class="phone-video-badge">${v.badge}</span>
      </div>
    `).join("");
  }

  if (featuresContainer && about.features) {
    featuresContainer.innerHTML = about.features.map((f, idx) => {
      const fallbackIcon = DEFAULT_CONFIG.about.features[idx]?.icon || DEFAULT_CONFIG.about.features[0]?.icon || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
      const cleanIcon = validateIcon(f.icon, fallbackIcon);
      return `
        <div class="intro-feature">
          <div class="intro-feature-icon">
            ${cleanIcon}
          </div>
          <div>
            <div class="intro-feature-title">${f.title}</div>
            <div class="intro-feature-desc">${f.desc}</div>
          </div>
        </div>
      `;
    }).join("");
  }
}

function renderServices(services) {
  if (!services) return;
  const title = document.querySelector("#services .services-title");
  const subtitle = document.querySelector("#services .services-header p");
  const grid = document.querySelector("#services .services-grid");

  if (title) title.innerHTML = services.title || "Our Services";
  if (subtitle) subtitle.innerText = services.subtitle || "";

  if (grid && services.list) {
    const colCount = 3;
    const itemsPerCol = Math.ceil(services.list.length / colCount);
    let columnsHtml = "";
    for (let i = 0; i < colCount; i++) {
      const colItems = services.list.slice(i * itemsPerCol, (i + 1) * itemsPerCol);
      if (colItems.length === 0) continue;
      
      const colCardsHtml = colItems.map((s, idx) => {
        const globalIdx = i * itemsPerCol + idx;
        const fallbackIcon = DEFAULT_CONFIG.services.list[globalIdx]?.icon || DEFAULT_CONFIG.services.list[0]?.icon || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>`;
        const cleanIcon = validateIcon(s.icon, fallbackIcon);
        const cardNum = String(globalIdx + 1).padStart(2, "0");
        return `
          <div class="service-card reveal">
            <span class="service-card-num">${cardNum}</span>
            <div class="service-icon">
              ${cleanIcon}
            </div>
            <h3 class="service-title">${s.title}</h3>
            <p class="service-desc">${s.desc}</p>
          </div>
        `;
      }).join("");

      columnsHtml += `<div class="service-parent">${colCardsHtml}</div>`;
    }
    grid.innerHTML = columnsHtml;
  }
}

function renderProcess(process) {
  if (!process) return;
  const title = document.querySelector("#process .process-title");
  const subtitle = document.querySelector("#process .process-subtitle");
  const timeline = document.querySelector("#process .process-timeline");

  if (title) title.innerHTML = process.title || "How We Work";
  if (subtitle) subtitle.innerText = process.subtitle || "";

  if (timeline && process.steps) {
    timeline.innerHTML = process.steps.map((step, idx) => `
      <div class="process-card reveal" data-step="${step.num}">
        <div class="process-card-text">
          <div class="process-card-num">${step.num}</div>
          <h3 class="process-card-title">${step.title}</h3>
          <p class="process-card-desc">${step.desc}</p>
        </div>
        <div class="process-card-visual">
          <video autoplay muted loop playsinline preload="metadata">
            <source src="${resolveVideoSrc(step.video)}" type="video/mp4">
          </video>
        </div>
      </div>
    `).join("");
  }
}

function renderTestimonials(testimonials) {
  if (!testimonials) return;
  const title = document.querySelector("#testimonials .testimonials-title");
  const leftColTrack = document.querySelector("#testimonials .scroll-col-left .scroll-track");
  const rightColTrack = document.querySelector("#testimonials .scroll-col-right .scroll-track");
  const reelsTrack = document.querySelector("#testi-reels-track");

  if (title) title.innerHTML = testimonials.title || "What Clients Say";

  if (testimonials.list) {
    // Generate star SVGs
    const makeStars = (rating) => {
      let starsHtml = "";
      for (let i = 0; i < 5; i++) {
        starsHtml += `<svg viewBox="0 0 24 24" class="${i < rating ? 'text-[#d4a843] fill-[#d4a843]' : 'text-gray-600'}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      }
      return starsHtml;
    };

    const reviewsHtml = testimonials.list.map(t => `
      <div class="testi-card">
        <div class="testi-stars">
          ${makeStars(t.rating)}
        </div>
        <p class="testi-text">"${t.text}"</p>
        <div class="testi-author">
          <div class="testi-avatar">${t.avatar}</div>
          <div>
            <div class="testi-name">${t.name}</div>
            <div class="testi-role">${t.role}</div>
          </div>
        </div>
      </div>
    `);

    // Split reviews or duplicate for columns
    if (leftColTrack) {
      leftColTrack.innerHTML = [...reviewsHtml, ...reviewsHtml].join("");
    }
    if (rightColTrack) {
      rightColTrack.innerHTML = [...reviewsHtml, ...reviewsHtml].reverse().join("");
    }
  }

  // Reels phone videos
  if (reelsTrack && testimonials.phoneReels) {
    reelsTrack.innerHTML = testimonials.phoneReels.map(reel => `
      <div class="testi-phone-slide">
        <video autoplay muted loop playsinline preload="metadata">
          <source src="${resolveVideoSrc(reel)}" type="video/mp4">
        </video>
      </div>
    `).join("");
  }
}

function renderIndustries(industries) {
  if (!industries) return;
  const title = document.querySelector("#industries .services-title") || document.querySelector("#industries h2");
  const grid = document.querySelector("#industries .industries-grid");

  if (title) title.innerHTML = industries.title || "Industries We Serve";

  if (grid && industries.list) {
    grid.innerHTML = industries.list.map((ind, idx) => {
      const fallbackIcon = DEFAULT_CONFIG.industries.list[idx]?.icon || DEFAULT_CONFIG.industries.list[0]?.icon || `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>`;
      const cleanIcon = validateIcon(ind.icon, fallbackIcon);
      return `
        <div class="industry-card">
          <div class="industry-icon">
            ${cleanIcon}
          </div>
          <h3 class="industry-title">${ind.title}</h3>
          <p class="industry-desc">${ind.desc}</p>
        </div>
      `;
    }).join("");
  }
}

function renderFaq(faq) {
  if (!faq) return;
  const title = document.querySelector("#faq .faq-header h2") || document.querySelector("#faq h2");
  const container = document.querySelector("#faq .faq-inner");

  if (title) title.innerHTML = faq.title || "Frequently Asked Questions";

  if (container && faq.list) {
    const headerHtml = `
      <div class="faq-header reveal">
        <span class="intro-badge">FAQ</span>
        <h2 class="faq-title">${faq.title || "Frequently Asked Questions"}</h2>
      </div>
    `;

    const faqsHtml = faq.list.map((f, idx) => `
      <div class="faq-item">
        <div class="faq-question" onclick="toggleFaq(this)">
          <span class="faq-q-text">${f.q}</span>
          <div class="faq-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </div>
        </div>
        <div class="faq-answer">
          <p class="faq-a-text">${f.a}</p>
        </div>
      </div>
    `).join("");

    container.innerHTML = headerHtml + faqsHtml;
  }
}

function renderCta(cta) {
  if (!cta) return;
  const badge = document.querySelector(".cta-section .intro-badge") || document.querySelector(".cta-section .cta-badge");
  const title = document.querySelector(".cta-section .cta-title");
  const desc = document.querySelector(".cta-section .cta-desc");
  const spotsContainer = document.querySelector(".cta-section .cta-spots") || document.querySelector(".cta-spots");
  const calendlyBtns = document.querySelectorAll("a[href*='calendly.com']");

  if (badge) badge.innerText = cta.badge || "Limited Availability";
  if (title) title.innerHTML = cta.title;
  if (desc) desc.innerText = cta.desc;
  
  if (spotsContainer) {
    spotsContainer.innerHTML = `<span class="cta-spots-dot"></span><span>${cta.spots}</span>`;
  }

  if (cta.calendlyUrl) {
    calendlyBtns.forEach(btn => {
      btn.setAttribute("href", cta.calendlyUrl);
    });
  }
}

function renderFooter(footer) {
  if (!footer) return;
  const desc = document.querySelector("footer .footer-desc");
  const founder = document.querySelector("footer .footer-desc strong");
  const email = document.querySelector("footer p.footer-desc:nth-of-type(2)") || document.querySelector("footer .footer-links + p");
  
  if (desc && !founder) desc.innerText = footer.desc;
  
  const brandFounderParagraph = document.querySelector("footer .footer-grid div:nth-child(4) p:nth-child(2)");
  if (brandFounderParagraph) {
    brandFounderParagraph.innerHTML = `Founded by <strong style="color:#f5f5f5">${footer.founder}</strong>`;
  }

  const brandEmailParagraph = document.querySelector("footer .footer-grid div:nth-child(4) p:nth-child(3)");
  if (brandEmailParagraph) {
    brandEmailParagraph.innerText = footer.email;
  }

  // Update social links
  const socialIcons = document.querySelectorAll("footer .footer-social-link");
  if (socialIcons.length >= 4) {
    if (footer.youtube) socialIcons[0].setAttribute("href", footer.youtube);
    if (footer.instagram) socialIcons[1].setAttribute("href", footer.instagram);
    if (footer.twitter) socialIcons[2].setAttribute("href", footer.twitter);
    if (footer.linkedin) socialIcons[3].setAttribute("href", footer.linkedin);
  }
}

function initializeInteractivity() {
  // Re-observe scroll animations
  const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  document.querySelectorAll('.reveal').forEach(function(el) {
    revealObserver.observe(el);
  });

  const processObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add('active');
      else entry.target.classList.remove('active');
    });
  }, { threshold: 0.4, rootMargin: '-100px 0px -100px 0px' });
  
  document.querySelectorAll('.process-card').forEach(function(card) {
    processObserver.observe(card);
  });

  // Re-initialize Testimonials Reels Slideshow
  const testiPhone = document.getElementById('testi-reels');
  if (testiPhone && window.initTestiReels) {
    // If it was already defined, we re-run it
    try {
      window.initTestiReels();
    } catch (e) {
      console.log("Error re-initializing testi reels:", e);
    }
  }
}

// Global toggle for FAQ answer Accordions
window.toggleFaq = function(el) {
  var item = el.parentElement;
  var isActive = item.classList.contains('active');
  document.querySelectorAll('.faq-item').forEach(function(x) {
    x.classList.remove('active');
  });
  if (!isActive) {
    item.classList.add('active');
  }
};

// Start dynamic loading sequence immediately
document.addEventListener("DOMContentLoaded", () => {
  loadDynamicContent();
});
