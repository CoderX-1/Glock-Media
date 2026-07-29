/* ============================================================
   GLOCK MEDIA — CONTENT DATABASE
   ============================================================
   THIS IS THE ONLY FILE YOU EVER NEED TO EDIT.

   ▸ To publish a NEW BLOG POST:
       1. Copy any post object inside GLOCK.posts
       2. Paste it at the TOP of the list
       3. Change the slug, title, category, excerpt, image,
          author, date, readTime and body content
       4. Save. Done — it appears on the blog page automatically.

   ▸ To change a FEATURED post: set featured: true (only one).

   ▸ To edit site-wide copy (nav, footer, contact info):
       edit the GLOCK.site object below.

   Categories must match GLOCK.categories ids.
   ============================================================ */

window.GLOCK = {

//   /* ---------- Site-wide content ---------- */
//   site: {
//     brand: "Glock Media",
//     tagline: "A digital-first media production & content growth agency specializing in YouTube, TikTok, Snapchat, Instagram & modern content ecosystems.",
//     email: "hello@glockmedia.com",
//     phone: "+1 (234) 567-890",
//     calendly: "https://calendly.com/shahriyarkhan593/new-meeting",
//     stats: {
//       views: "50B+",
//       subscribers: "20M+",
//       revenue: "$200K+",
//       articles: "150+",
//       readers: "2M+"
//     },
//     nav: [
//       { label: "Home", href: "/" },
//       { label: "About", href: "/about" },
//       { label: "Services", href: "/services" },
//       { label: "Portfolio", href: "/portfolio" },
//       { label: "Blog", href: "/blog" }
//     ],
//     cta: { label: "Start Your Growth", href: "/contact" },
//     footerColumns: [
//       {
//         title: "Company",
//         links: [
//           { label: "About Us", href: "/about" },
//           { label: "Services", href: "/services" },
//           { label: "Portfolio", href: "/portfolio" },
//           { label: "Blog", href: "/blog" },
//           { label: "Contact", href: "/contact" }
//         ]
//       },
//       {
//         title: "Services",
//         links: [
//           { label: "Scriptwriting", href: "/services/scriptwriting" },
//           { label: "Video Editing", href: "/services/video-editing" },
//           { label: "Channel Management", href: "/services/channel-management" },
//           { label: "Growth Strategy", href: "/services/growth-strategy" }
//         ]
//       },
//       {
//         title: "Resources",
//         links: [
//           { label: "Blog", href: "/blog" },
//           { label: "Case Studies", href: "#" },
//           { label: "Free Tools", href: "#" },
//           { label: "Newsletter", href: "#" }
//         ]
//       }
//     ],
//     socials: [
//       { label: "YouTube", icon: "youtube", href: "#" },
//       { label: "Instagram", icon: "instagram", href: "#" },
//       { label: "Twitter", icon: "twitter", href: "#" },
//       { label: "LinkedIn", icon: "linkedin", href: "#" }
//     ],
//     copyright: "© 2026 Glock Media. All rights reserved."
//   },

//   /* ---------- Loading screen ---------- */
//   loader: {
//     enabled: true,
//     minTime: 2100,
//     statusWords: ["SCRIPTING", "CUTTING", "GRADING", "SCORING", "RENDERING", "EXPORTING"]
//   },

//   /* ---------- Blog categories (id must match post.category) ---------- */
//   categories: [
//     { id: "strategy", label: "Strategy" },
//     { id: "scriptwriting", label: "Scriptwriting" },
//     { id: "editing", label: "Editing" },
//     { id: "growth", label: "Growth" },
//     { id: "platforms", label: "Platforms" },
//     { id: "monetization", label: "Monetization" }
//   ],

//   /* ---------- Authors ---------- */
//   authors: {
//     "hammad-khan": {
//       name: "Hammad Raza Khan",
//       role: "Founder & CEO",
//       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
//       bio: "Hammad founded Glock Media to give creators the production & growth engine traditionally reserved for major media companies. He oversees strategy across channels generating billions of views."
//     },
//     "marcus-chen": {
//       name: "Marcus Chen",
//       role: "Head of Strategy",
//       avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
//       bio: "Marcus leads content strategy for creators generating over 2 billion monthly views. He writes about the intersection of creativity, technology, and audience psychology."
//     },
//     "sarah-kim": {
//       name: "Dr. Sarah Kim",
//       role: "Content Psychologist",
//       avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
//       bio: "Sarah studies why people watch, click and subscribe. She turns cognitive science into retention frameworks used across every Glock Media production."
//     },
//     "david-park": {
//       name: "David Park",
//       role: "Growth Lead",
//       avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
//       bio: "David runs the Kill / Fix / Double Down testing program across all managed channels. Data first, opinions second."
//     }
//   },

  /* ---------- BLOG POSTS — new posts go at the TOP ---------- */
  // posts: [
  //   {
  //     slug: "ai-reshaping-content-creation-2026",
  //     title: "How AI is Reshaping Content Creation: What Creators Need to Know in 2026",
  //     excerpt: "The landscape of digital content is undergoing its most dramatic transformation yet. From AI-powered scriptwriting to automated editing, we break down which tools are actually worth your time — and which are just hype.",
  //     category: "platforms",
  //     image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=750&fit=crop",
  //     author: "marcus-chen",
  //     date: "2026-07-08",
  //     readTime: 12,
  //     featured: true,
  //     toc: [
  //       { id: "section-1", label: "The Three Pillars" },
  //       { id: "section-2", label: "Scriptwriting Revolution" },
  //       { id: "section-3", label: "Video Editing" },
  //       { id: "section-4", label: "The Dark Side" },
  //       { id: "section-5", label: "The 60/40 Rule" },
  //       { id: "section-6", label: "What Is Next" }
  //     ],
  //     body: [
  //       { "p": "In the span of just 18 months, artificial intelligence has moved from a curiosity in the creator economy to an indispensable tool. But here is what most creators get wrong: AI is not replacing creativity, it is amplifying it. The teams generating billions of views are not using AI to make content faster. They are using it to make content <strong>better</strong>." },
  //       { "h2": "The Three Pillars of AI-Powered Content", "id": "section-1" },
  //       { "p": "After analyzing over 2,000 channels that have integrated AI into their workflow, we have identified three distinct areas where the technology is creating measurable impact:" },
  //       { "takeaways": {
  //           "title": "Key Takeaways",
  //           "items": [
  //             "AI scriptwriting tools increase first-draft speed by 3x but require human editing for voice authenticity",
  //             "Automated thumbnail A/B testing using AI vision models improves CTR by an average of 23%",
  //             "AI-powered audience sentiment analysis reveals content gaps invisible to traditional analytics",
  //             "The most successful creators use AI for 40% of production, not 100%"
  //           ]
  //       }},
  //       { "h2": "Scriptwriting: The AI Revolution Nobody Talks About", "id": "section-2" },
  //       { "p": "Everyone is focused on AI video generation. But the real game-changer is happening in the script. The best tools do not just generate text — they analyze your top-performing videos, identify your unique linguistic patterns, and draft scripts that sound like <em>you</em> wrote them at 3 AM fueled by ambition." },
  //       { "image": {
  //           "src": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&h=600&fit=crop",
  //           "alt": "AI and creativity",
  //           "caption": "The intersection of human creativity and machine intelligence is where the magic happens."
  //       }},
  //       { "p": "The key insight? AI excels at structure and pattern recognition. It can map the narrative arc of your highest-retention videos and replicate that framework. But it still struggles with the emotional nuance, the cultural references, and the personal stories that make content truly connect." },
  //       { "quote": "The creators who will dominate in 2027 are not the ones using the most AI. They are the ones who know exactly where human judgment ends and machine efficiency begins." },
  //       { "h2": "Video Editing: From Days to Hours", "id": "section-3" },
  //       { "p": "The editing workflow has been completely reimagined. AI-powered tools can now:" },
  //       { "list": [
  //           "Automatically identify and extract the most engaging moments from raw footage",
  //           "Generate B-roll suggestions based on script context",
  //           "Apply consistent color grading across an entire content library",
  //           "Create multi-platform cuts from a single master edit",
  //           "Auto-generate captions with 99.2% accuracy in 47 languages"
  //       ]},
  //       { "stats": [
  //           { "number": "3x", "label": "Faster Drafting" },
  //           { "number": "23%", "label": "CTR Improvement" },
  //           { "number": "47", "label": "Languages Supported" }
  //       ]},
  //       { "h2": "The Dark Side: What AI Cannot Fix", "id": "section-4" },
  //       { "p": "Here is the uncomfortable truth: AI is making mediocre content faster, not making fast content better. We are seeing an explosion of generic, soulless videos that hit all the algorithmic marks but fail to build any real audience connection." },
  //       { "p": "The creators who will thrive are those who use AI as a <strong>force multiplier</strong> for their unique perspective, not as a replacement for it. Your voice, your stories, your specific way of seeing the world — that is the moat. AI is just the shovel." },
  //       { "pullquote": {
  //           "text": "AI does not replace the creator. It replaces the creator's least valuable hours — the repetitive, mechanical work that drains creative energy.",
  //           "author": "Marcus Chen, Head of Strategy at Glock Media"
  //       }},
  //       { "h2": "Our Recommendation: The 60/40 Rule", "id": "section-5" },
  //       { "p": "Based on our work with channels ranging from 10K to 10M subscribers, we have developed what we call the <strong>60/40 Rule</strong>:" },
  //       { "list": [
  //           "<strong>60% human</strong>: Strategy, storytelling, on-camera presence, community engagement, brand partnerships",
  //           "<strong>40% AI-assisted</strong>: Research, first drafts, editing automation, thumbnail generation, analytics interpretation, distribution"
  //       ]},
  //       { "p": "This ratio shifts based on your niche and content type, but the principle holds: maintain creative control while leveraging AI for scale." },
  //       { "h2": "What Is Next", "id": "section-6" },
  //       { "p": "The next 12 months will see AI integration move from optional to essential. But the winners will not be the creators with the most advanced AI stack. They will be the creators who never forgot that behind every view is a human being looking for connection, entertainment, or education." },
  //       { "p": "AI is the how. Your humanity is the why. Do not confuse the two." }
  //     ]
  //   },

  //   {
  //     slug: "retention-first-scriptwriting-framework",
  //     title: "The Retention-First Scriptwriting Framework We Use for Every Video",
  //     excerpt: "Our proprietary 5-act structure that keeps viewers watching until the last second. Includes the exact hook formulas, open-loop placements and transition phrases we deploy across billions of views.",
  //     category: "scriptwriting",
  //     image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=750&fit=crop",
  //     author: "sarah-kim",
  //     date: "2026-06-28",
  //     readTime: 16,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "Why Scripts Fail" },
  //       { id: "section-2", label: "The 5-Act Framework" },
  //       { id: "section-3", label: "Hook Formulas" },
  //       { id: "section-4", label: "Open Loops" },
  //       { id: "section-5", label: "Templates" }
  //     ],
  //     body: [
  //       { "p": "Seventy percent of your audience decides whether to keep watching within the first 30 seconds. That decision has almost nothing to do with your production value — and almost everything to do with your script's opening architecture." },
  //       { "h2": "Why Most Scripts Fail Before Minute One", "id": "section-1" },
  //       { "p": "The average creator opens with an introduction. The top 1% open with a <strong>curiosity debt</strong> — a promise so specific and so valuable that clicking away feels like losing money. That difference is not talent. It is structure." },
  //       { "quote": "Your hook is not an introduction. It is a contract the viewer expects you to fulfill — and the algorithm measures how well you honor it." },
  //       { "h2": "The 5-Act Retention Framework", "id": "section-2" },
  //       { "p": "Every script we produce at Glock Media follows the same skeleton, regardless of niche or length:" },
  //       { "takeaways": {
  //           "title": "The 5 Acts",
  //           "items": [
  //             "Act 1 — The Hook (0–30s): state the stakes, open the curiosity gap",
  //             "Act 2 — The Setup (10%): establish credibility and context fast",
  //             "Act 3 — The Build (40%): escalating value with open loops every 60–90 seconds",
  //             "Act 4 — The Payoff (30%): deliver the promise with maximum density",
  //             "Act 5 — The Bridge (10%): CTA woven into the final value beat, never bolted on"
  //           ]
  //       }},
  //       { "h2": "Three Hook Formulas That Never Miss", "id": "section-3" },
  //       { "list": [
  //           "<strong>The Bold Claim:</strong> 'Everything you know about X is wrong — and here is the data to prove it.'",
  //           "<strong>The Time Bomb:</strong> 'In the next 8 minutes, I will show you exactly how we took this channel from 0 to 100K — step by step.'",
  //           "<strong>The Pattern Interrupt:</strong> Open mid-action or mid-story, forcing the brain to demand the missing context."
  //       ]},
  //       { "h2": "Open Loops: The Retention Engine", "id": "section-4" },
  //       { "p": "An open loop is a question raised but deliberately unanswered — and it is the single most powerful retention device in existence. Place one every 60 to 90 seconds, always resolving the previous loop in the same breath you open the next." },
  //       { "h2": "Steal Our Templates", "id": "section-5" },
  //       { "p": "We have turned this framework into fill-in-the-blank templates for talking-head, documentary, listicle and tutorial formats. The framework is the strategy; the template is the speed." },
  //       { "pullquote": {
  //           "text": "Great scripts are not written. They are engineered — one loop, one payoff, one retained viewer at a time.",
  //           "author": "Dr. Sarah Kim, Content Psychologist at Glock Media"
  //       }}
  //     ]
  //   },

  //   {
  //     slug: "youtube-algorithm-q2-2026",
  //     title: "YouTube Algorithm Deep Dive: What Changed in Q2 2026",
  //     excerpt: "Our data team analyzed 10,000+ videos to map the latest algorithm shifts — and the findings rewrite several rules creators still treat as gospel.",
  //     category: "growth",
  //     image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=750&fit=crop",
  //     author: "david-park",
  //     date: "2026-06-18",
  //     readTime: 14,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "What We Analyzed" },
  //       { id: "section-2", label: "The Big Shifts" },
  //       { id: "section-3", label: "CTR vs Retention" },
  //       { id: "section-4", label: "Action Plan" }
  //     ],
  //     body: [
  //       { "p": "Every quarter, we run the same exercise: pull the performance data across every channel we manage and every competitor we track, then map what the algorithm is actually rewarding — not what the gurus say it rewards." },
  //       { "h2": "What We Analyzed", "id": "section-1" },
  //       { "p": "10,000+ videos across 40 niches, spanning channels from 5K to 15M subscribers. We tracked CTR, average view duration, suggested traffic share, browse placement and returning-viewer ratios." },
  //       { "h2": "The Three Big Shifts", "id": "section-2" },
  //       { "takeaways": {
  //           "title": "Q2 2026 Findings",
  //           "items": [
  //             "Suggested traffic now weighs session time 2x heavier than raw CTR",
  //             "The first 90 days of a channel's life carry a measurable 'new channel' boost — but only with consistent uploads",
  //             "Shorts-to-longform funnels are being actively rewarded with browse placement"
  //           ]
  //       }},
  //       { "h2": "CTR vs Retention: The Balance Changed", "id": "section-3" },
  //       { "p": "For years the formula was simple: get the click, hold the viewer. In Q2 the weighting tilted. Videos with a modest 4–6% CTR but elite session time are out-distributing 10%+ CTR videos with average retention. The algorithm is optimizing for <strong>satisfaction per impression</strong>, not clicks." },
  //       { "stats": [
  //           { "number": "10K+", "label": "Videos Analyzed" },
  //           { "number": "2x", "label": "Session Time Weight" },
  //           { "number": "90", "label": "Day New-Channel Window" }
  //       ]},
  //       { "h2": "Your Action Plan", "id": "section-4" },
  //       { "list": [
  //           "Audit your last 20 uploads: which drove session time, not just views?",
  //           "Kill formats with high CTR but sub-40% retention — they are now liabilities",
  //           "Build one Shorts series explicitly designed to funnel into your best longform video",
  //           "Upload consistently for the next 90 days — the compounding window is real"
  //       ]}
  //     ]
  //   },

  //   {
  //     slug: "finance-creator-blueprint",
  //     title: "The Finance Creator's Blueprint: Building Trust in a Skeptical Niche",
  //     excerpt: "Why finance channels with the highest production value often underperform — and how authenticity beats polish in the personal finance space.",
  //     category: "strategy",
  //     image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=750&fit=crop",
  //     author: "david-park",
  //     date: "2026-07-05",
  //     readTime: 8,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "The Trust Deficit" },
  //       { id: "section-2", label: "Authenticity Beats Polish" },
  //       { id: "section-3", label: "The Blueprint" }
  //     ],
  //     body: [
  //       { "p": "Finance is the only niche where a creator filming on a phone in their car can out-pull a studio production. Understanding why is the key to the entire vertical." },
  //       { "h2": "The Trust Deficit", "id": "section-1" },
  //       { "p": "Finance audiences have been burned — by courses, by gurus, by 2021. Every polished video now triggers the same subconscious question: <em>what is this person selling me?</em> High production value, paradoxically, raises suspicion." },
  //       { "h2": "Why Authenticity Beats Polish", "id": "section-2" },
  //       { "p": "The finance creators winning right now share one trait: <strong>verifiable transparency</strong>. Real portfolio numbers. Real losses discussed alongside wins. Real timelines. The audience does not need you to be rich — they need you to be real." },
  //       { "quote": "In finance content, trust is the only currency that compounds faster than money." },
  //       { "h2": "The Blueprint", "id": "section-3" },
  //       { "list": [
  //           "Show real numbers — blurred screenshots perform worse than honest ranges",
  //           "Document, don't lecture: 'watch me build this' beats 'here is how you do it'",
  //           "Disclose incentives in the first 60 seconds, not the description",
  //           "Consistency over virality: finance audiences subscribe to journeys, not videos"
  //       ]}
  //     ]
  //   },

  //   {
  //     slug: "sports-highlights-short-form-domination",
  //     title: "Why Sports Highlights Channels Are Dominating Short-Form in 2026",
  //     excerpt: "The data behind the explosion of sports content on TikTok and YouTube Shorts — and the editing techniques driving 80% retention rates.",
  //     category: "editing",
  //     image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&h=750&fit=crop",
  //     author: "marcus-chen",
  //     date: "2026-07-03",
  //     readTime: 6,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "The Numbers" },
  //       { id: "section-2", label: "The Editing Formula" },
  //       { id: "section-3", label: "Rights & Risks" }
  //     ],
  //     body: [
  //       { "p": "Sports highlights are the quiet giants of short-form. While everyone debates AI and faceless channels, highlight editors are pulling 80% average retention on content they did not even film." },
  //       { "h2": "The Numbers Behind the Boom", "id": "section-1" },
  //       { "stats": [
  //           { "number": "80%", "label": "Avg. Retention" },
  //           { "number": "3.2x", "label": "Share Rate vs Average" },
  //           { "number": "61%", "label": "Of Sports Views Are Short-Form" }
  //       ]},
  //       { "p": "Sports content has a built-in advantage: the climax is guaranteed. Every highlight is a story with a payoff the viewer can feel coming. The only question is whether your edit gets out of the way." },
  //       { "h2": "The Editing Formula", "id": "section-2" },
  //       { "list": [
  //           "Cut to the action in under 1.5 seconds — no intros, ever",
  //           "Slow-motion only on the peak moment, never the build-up",
  //           "Hard cuts on sound beats; the crowd noise is your soundtrack",
  //           "End 0.5 seconds after the payoff — let the loop do the rest"
  //       ]},
  //       { "h2": "Rights & Risks", "id": "section-3" },
  //       { "p": "The legal line is commentary and transformation. Clips with original analysis, graphics and narrative structure are defensible; raw re-uploads are a takedown queue. Build the moat with your edit, not just the footage." }
  //     ]
  //   },

  //   {
  //     slug: "educational-content-science-viral",
  //     title: "The Science of Educational Content: Making Complex Topics Go Viral",
  //     excerpt: "How top educational creators use cognitive load theory and narrative structure to make quantum physics feel like a Netflix binge.",
  //     category: "scriptwriting",
  //     image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&h=750&fit=crop",
  //     author: "sarah-kim",
  //     date: "2026-06-25",
  //     readTime: 10,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "Cognitive Load" },
  //       { id: "section-2", label: "Story First" },
  //       { id: "section-3", label: "The Framework" }
  //     ],
  //     body: [
  //       { "p": "The best educational channels do not simplify complex topics — they sequence them. The difference sounds subtle. The retention gap is enormous." },
  //       { "h2": "Cognitive Load: The Invisible Killer", "id": "section-1" },
  //       { "p": "Your viewer's working memory holds roughly four chunks of new information at once. Most educational scripts dump twenty in the first minute. The viewer does not feel informed — they feel tired, and they leave without knowing why." },
  //       { "h2": "Story First, Syllabus Second", "id": "section-2" },
  //       { "p": "Every great educational video is a story wearing a lesson's clothes. A character (even if that character is an idea), a conflict (a problem unsolved), and a resolution (the concept clicking into place). Structure the emotion first; hang the information on it." },
  //       { "quote": "People forget facts by Friday. They remember stories for years. Teach through the story and you get both." },
  //       { "h2": "The Sequencing Framework", "id": "section-3" },
  //       { "list": [
  //           "One new concept per 60–90 second block — never two",
  //           "Anchor every abstraction to a physical, visual example",
  //           "Use the 'so that' chain: each fact must connect to the next with 'so that', never 'and then'",
  //           "End with the question the next video answers"
  //       ]}
  //     ]
  //   },

  //   {
  //     slug: "celebrity-commentary-50m-niche",
  //     title: "Celebrity Commentary Channels: The $50M Niche Nobody Saw Coming",
  //     excerpt: "Inside the business model of entertainment news creators who turned gossip into a legitimate media empire.",
  //     category: "monetization",
  //     image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=750&fit=crop",
  //     author: "david-park",
  //     date: "2026-06-22",
  //     readTime: 7,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "The Business Model" },
  //       { id: "section-2", label: "Why It Works" },
  //       { id: "section-3", label: "The Playbook" }
  //     ],
  //     body: [
  //       { "p": "Commentary channels were supposed to be a fad. Instead they quietly built one of the most durable business models in the creator economy — and the revenue numbers are starting to leak." },
  //       { "h2": "The Business Model", "id": "section-1" },
  //       { "p": "The top commentary channels run like digital tabloids with a face: daily uploads, infinite content supply (celebrities never stop), and CPMs boosted by brand-safe presentation. The best ones layer memberships, podcasts and clip channels on top." },
  //       { "h2": "Why It Works Psychologically", "id": "section-2" },
  //       { "p": "Parasocial on parasocial. Viewers are not following the celebrity — they are following the commentator's <em>take</em> on the celebrity. That is a transferable, ownable audience. The celebrity is the topic; the creator is the product." },
  //       { "h2": "The Playbook", "id": "section-3" },
  //       { "list": [
  //           "Pick a lane: one celebrity ecosystem beats covering everyone",
  //           "Speed is the moat — first credible take wins the search results",
  //           "Build a verdict format: audiences return for consistent judgment frameworks",
  //           "Diversify off-platform early: podcast and newsletter from day one"
  //       ]}
  //     ]
  //   },

  //   {
  //     slug: "monetization-beyond-ads-revenue-streams",
  //     title: "Monetization Beyond Ads: How Top Creators Build Revenue Streams",
  //     excerpt: "The creators earning $500K+/month are diversifying. Here are the 7 revenue models actually working in 2026.",
  //     category: "monetization",
  //     image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=1200&h=750&fit=crop",
  //     author: "hammad-khan",
  //     date: "2026-06-15",
  //     readTime: 10,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "The AdSense Ceiling" },
  //       { id: "section-2", label: "The 7 Models" },
  //       { id: "section-3", label: "Where To Start" }
  //     ],
  //     body: [
  //       { "p": "AdSense is the only revenue stream that pays you last, takes the biggest cut, and can be demonetized overnight. Yet for most creators it is 90% of income. That is not a business — it is a dependency." },
  //       { "h2": "The AdSense Ceiling", "id": "section-1" },
  //       { "p": "A million monthly views in a mid-CPM niche earns roughly $3–8K from ads. The same audience, properly monetized, is worth 10x that. The gap is not effort — it is architecture." },
  //       { "h2": "The 7 Models That Actually Work", "id": "section-2" },
  //       { "takeaways": {
  //           "title": "Revenue Stack, Ranked By Ceiling",
  //           "items": [
  //             "1. Digital products & courses — highest margin, full ownership",
  //             "2. Community/memberships — recurring revenue, algorithm-proof",
  //             "3. Brand partnerships — flat fees scale faster than rev-share",
  //             "4. Affiliate systems — passive but needs trust density",
  //             "5. Services & consulting — fastest to first dollar",
  //             "6. Licensing content — your back catalog is an asset",
  //             "7. AdSense — the floor, never the ceiling"
  //           ]
  //       }},
  //       { "h2": "Where To Start", "id": "section-3" },
  //       { "p": "Pick the model closest to money you already make. Sell the service if people ask you for help. Build the product when the same question arrives fifty times. Stack the rest in order — and never let any single stream exceed 40% of total revenue." },
  //       { "pullquote": {
  //           "text": "Views are vanity. Revenue diversity is sanity. Build the stack before you need it.",
  //           "author": "Hammad Raza Khan, Founder of Glock Media"
  //       }}
  //     ]
  //   },

  //   {
  //     slug: "fitness-content-2026-perfect-body-dead",
  //     title: "Fitness Content in 2026: Why the 'Perfect Body' Narrative Is Dead",
  //     excerpt: "The shift from aesthetic-focused to functional fitness content — and how creators are building deeper audience loyalty.",
  //     category: "strategy",
  //     image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=750&fit=crop",
  //     author: "sarah-kim",
  //     date: "2026-06-12",
  //     readTime: 9,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "The Shift" },
  //       { id: "section-2", label: "What Replaced It" },
  //       { id: "section-3", label: "Creator Playbook" }
  //     ],
  //     body: [
  //       { "p": "For a decade, fitness content sold an image. In 2026, it sells a feeling — and the creators who missed the shift are watching their engagement decay in real time." },
  //       { "h2": "The Shift Nobody Announced", "id": "section-1" },
  //       { "p": "Aesthetic transformation content — the before/after, the 90-day shred — still gets views. But it no longer gets <strong>subscribers</strong>. The audience learned that the after-photo is a moment, not a life. They want the life." },
  //       { "h2": "What Replaced It", "id": "section-2" },
  //       { "list": [
  //           "Functional fitness: strength for real life, not the mirror",
  //           "Longevity content: training for your 70-year-old self",
  //           "Mental health crossover: the gym as therapy, openly discussed",
  //           "Process documentation: bad workouts shown alongside good ones"
  //       ]},
  //       { "h2": "The Creator Playbook", "id": "section-3" },
  //       { "p": "Show the workout you did not want to do. Track the metric that is not weight. The fitness creators compounding in 2026 are the ones their audience would recognize at the grocery store — not just on the thumbnail." }
  //     ]
  //   },

  //   {
  //     slug: "esports-documentaries-next-frontier",
  //     title: "Esports Documentaries: The Next Frontier of Gaming Content",
  //     excerpt: "How long-form storytelling is capturing non-gaming audiences — and why every major gaming creator should be thinking documentary.",
  //     category: "editing",
  //     image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&h=750&fit=crop",
  //     author: "marcus-chen",
  //     date: "2026-06-08",
  //     readTime: 11,
  //     featured: false,
  //     toc: [
  //       { id: "section-1", label: "The Breakout" },
  //       { id: "section-2", label: "Why Docs Work" },
  //       { id: "section-3", label: "Getting Started" }
  //     ],
  //     body: [
  //       { "p": "The most-watched gaming video of the last year was not a gameplay video. It was a 47-minute documentary about a dead MMO — and half its audience had never played the game." },
  //       { "h2": "The Breakout Genre", "id": "section-1" },
  //       { "p": "Gaming documentaries are doing for esports what Drive to Survive did for Formula 1: converting outsiders into fans through story. The games are the setting. The humans are the content." },
  //       { "h2": "Why Docs Work Where Gameplay Plateaus", "id": "section-2" },
  //       { "p": "Gameplay content has a ceiling: your addressable audience is people who play the game. Documentaries smash that ceiling because the appeal is narrative, not mechanics. The retention curves look completely different — doc audiences watch like Netflix audiences." },
  //       { "stats": [
  //           { "number": "47", "label": "Min Avg. Doc Length" },
  //           { "number": "2.1x", "label": "Watch Time vs Gameplay" },
  //           { "number": "48%", "label": "Viewers Who Don't Play" }
  //       ]},
  //       { "h2": "Getting Started", "id": "section-3" },
  //       { "list": [
  //           "Start with a story you already know cold — community lore is free research",
  //           "Structure it like a heist: assemble the characters, then the conflict",
  //           "Invest in sound design before motion graphics — docs live on audio",
  //           "One great doc per quarter beats weekly mid content"
  //       ]}
  //     ]
  //   }
  // ],

  /* ============================================================
     PORTFOLIO — add your work here.
     type: "longform"      → landscape video card, plays YouTube on click
           "shortform"     → vertical 9:16 card, plays YouTube on click
           "scriptwriting" → vertical document card, opens the script
                             right on the site (Google Doc / Drive
                             preview) with an "Open in Google Docs /
                             Drive" button, just like the video watch link
           "thumbnail"     → gallery item, opens image lightbox
     For videos: paste a FULL link — YouTube or Google Drive both work.
       YouTube:  "https://www.youtube.com/watch?v=XXXX"
       GDrive:   share the file ("anyone with the link") and paste
                 "https://drive.google.com/file/d/FILE_ID/view"
     For scripts (field: doc): share the doc ("anyone with the link")
     and paste the FULL link — Google Docs or Google Drive both work:
       Google Docs:  "https://docs.google.com/document/d/FILE_ID/edit"
       GDrive file:  "https://drive.google.com/file/d/FILE_ID/view"
     Scripts also need an  image:  field — a cover graphic for the card
     (the doc itself has no thumbnail, so pick any poster/still image).
     "pages" is optional and shows a small page-count badge on the card.
     Thumbnails: use  image: "one.jpg"   for a single design, OR
                  variants: ["a.jpg","b.jpg","c.jpg"]  for A/B versions
                  visitors can flip through in the lightbox.
     ============================================================ */
  portfolio: [
    /* ---------- Long-form videos ---------- */
    {
      id: "Volley-Ball",
      type: "longform",
      title: "From 0 to 500K: The WealthPath Documentary Series",
      niche: "Sports Channel",
      client: "VolleyBall",
      video: "https://drive.google.com/file/d/1V1neRf2D6ih0j98YQe3J6WUWvrbtUlfC/view?usp=sharing",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=675&fit=crop",
      views: "2.4M",
      duration: "18:42",
      description: "Full production & growth strategy for a 6-part documentary series that took a finance brand from zero to category leader."
    },
    {
      id: "tech-ai-documentary",
      type: "longform",
      title: "The Rise of AI Creators — Tech Documentary",
      niche: "Technology",
      client: "NovaTech Media",
      video: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=675&fit=crop",
      views: "1.8M",
      duration: "22:15",
      description: "Script-to-screen production: research, scripting, edit, color and sound design for a flagship channel documentary."
    },
    {
      id: "fitness-transformation-film",
      type: "longform",
      title: "90 Days: A Fitness Transformation Film",
      niche: "Fitness",
      client: "Apex Athletics",
      video: "https://www.youtube.com/watch?v=RgKAFK5djSk",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=675&fit=crop",
      views: "3.1M",
      duration: "15:30",
      description: "Cinematic transformation storytelling — the retention-first edit that turned a vlog into a brand-defining film."
    },
    {
      id: "true-crime-storytime",
      type: "longform",
      title: "True Crime Storytime — Production Package",
      niche: "Entertainment",
      client: "Midnight Files",
      video: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=675&fit=crop",
      views: "5.6M",
      duration: "24:08",
      description: "Weekly storytime format: scripts, sound design, motion graphics and thumbnail system that tripled the channel's RPM."
    },

    /* ---------- Short-form videos ---------- */
    {
      id: "shorts-hook-sprint",
      type: "shortform",
      title: "The 30-Day Hook Sprint",
      niche: "Education",
      client: "LearnFast",
      video: "https://www.youtube.com/watch?v=9bZkp7q19f0",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=1067&fit=crop",
      views: "12M",
      duration: "0:58",
      description: "30 Shorts in 30 days — every hook engineered, every cut timed. 12M views, 340K new subs."
    },
    {
      id: "tiktok-finance-series",
      type: "shortform",
      title: "Money Facts TikTok Series",
      niche: "Finance",
      client: "WealthPath",
      video: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz1234567/view?usp=sharing",
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&h=1067&fit=crop",
      views: "8.4M",
      duration: "0:45",
      description: "Vertical-native finance content with kinetic captions and pattern-interrupt editing."
    },
    {
      id: "sports-highlight-edits",
      type: "shortform",
      title: "Game-Day Highlight Edits",
      niche: "Sports",
      client: "Courtside Clips",
      video: "https://www.youtube.com/watch?v=e-ORhEE9VVg",
      image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=1067&fit=crop",
      views: "21M",
      duration: "0:32",
      description: "Sub-1.5s cold opens, beat-matched cuts, loop-optimized endings. 80% average retention."
    },
    {
      id: "brand-launch-reels",
      type: "shortform",
      title: "Product Launch Reels Pack",
      niche: "Business",
      client: "Lumen Co.",
      video: "https://www.youtube.com/watch?v=hTWKbfoikeg",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=1067&fit=crop",
      views: "4.7M",
      duration: "0:41",
      description: "A 12-reel launch system — teasers, reveals and social proof cuts that sold out the drop."
    },
    {
      id: "podcast-clip-machine",
      type: "shortform",
      title: "Podcast Clip Machine",
      niche: "Podcast",
      client: "The Deep Dive Pod",
      video: "https://www.youtube.com/watch?v=e-ORhEE9VVg",
      image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&h=1067&fit=crop",
      views: "9.2M",
      duration: "0:52",
      description: "Weekly podcast-to-Shorts pipeline: moment detection, kinetic captions, vertical reframing."
    },
    {
      id: "tech-review-shorts",
      type: "shortform",
      title: "60-Second Tech Verdicts",
      niche: "Technology",
      client: "NovaTech Media",
      video: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=1067&fit=crop",
      views: "6.8M",
      duration: "0:59",
      description: "Rapid-fire review format — verdict-first scripting with beat-matched product shots."
    },
    {
      id: "fitness-myth-busters",
      type: "shortform",
      title: "Fitness Myth-Buster Series",
      niche: "Fitness",
      client: "Apex Athletics",
      video: "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
      image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=1067&fit=crop",
      views: "15M",
      duration: "0:47",
      description: "Contrarian hooks + proof-driven edits. The series that tripled the channel in 60 days."
    },
    {
      id: "education-micro-lessons",
      type: "shortform",
      title: "Micro-Lesson Shorts",
      niche: "Education",
      client: "LearnFast",
      video: "https://www.youtube.com/watch?v=9bZkp7q19f0",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=1067&fit=crop",
      views: "7.3M",
      duration: "0:55",
      description: "One concept per Short, sequenced for binge-watching. 61% of viewers watched 3+ in a row."
    },

    /* ---------- Scriptwriting samples ---------- */
    /* Replace the "doc" links below with your own Google Doc / Drive
       share links ("anyone with the link" access). "image" is the
       card's cover graphic — swap for your own poster/still. */
         {
      id: "Crime-Documentary",
      type: "scriptwriting",
      title: "HSHSHS",
      niche: "Crime Documentary",
      client: "Dr. Insanity",
      doc: "https://docs.google.com/document/d/1WPanR637BU-MrjDOdJrJTMr9d4LfiMgS/edit?usp=drive_link&ouid=112302339331626713297&rtpof=true&sd=true",
      image: "https://drive.google.com/file/d/1FaEadMg1bJihGf1EM69CFd-hxHC1nYVF/view?usp=sharing",
          },
       {
      id: "MLB",
      type: "scriptwriting",
      title: "WealthPath Documentary — Full Script",
      niche: "Sports",
      client: "MLB YouTube",
      doc: "https://docs.google.com/document/d/1WPanR637BU-MrjDOdJrJTMr9d4LfiMgS/edit?usp=drive_link&ouid=112302339331626713297&rtpof=true&sd=true",
      image: "https://drive.google.com/file/d/1KWtEufHnipgBwF6YD5EIhhJ0dXFF5fXW/view?usp=sharing",
          },
     {
      id: "wealthpath-documentary-script",
      type: "scriptwriting",
      title: "WealthPath Documentary — Full Script",
      niche: "Finance",
      client: "WealthPath",
      doc: "https://docs.google.com/document/d/1CQ7h4KnMG--JZ1o_eP90bdd8d4eBwhMl-BT-gakcUOg/edit?usp=sharing",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=800&fit=crop",
      pages: "14",
      description: "Full narrative script for the 6-part WealthPath documentary series — cold open, act breaks and narration lines included."
    },
    // {
    //   id: "wealthpath-documentary-script",
    //   type: "scriptwriting",
    //   title: "WealthPath Documentary — Full Script",
    //   niche: "Sports",
    //   client: "WealthPath",
    //   doc: "https://docs.google.com/document/d/1CQ7h4KnMG--JZ1o_eP90bdd8d4eBwhMl-BT-gakcUOg/edit?usp=sharing",
    //   image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=800&fit=crop",
    //   pages: "14",
    //   description: "Full narrative script for the 6-part WealthPath documentary series — cold open, act breaks and narration lines included."
    // },
    {
      id: "shorts-hook-sprint-scripts",
      type: "scriptwriting",
      title: "30-Day Hook Sprint — Short Scripts Pack",
      niche: "Education",
      client: "LearnFast",
      doc: "https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUvWxYz7654321/view?usp=sharing",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=800&fit=crop",
      pages: "9",
      description: "30 individually timed Shorts scripts — hook, payoff and CTA lines mapped second-by-second."
    },
    {
      id: "true-crime-storytime-script",
      type: "scriptwriting",
      title: "True Crime Storytime — Episode Script",
      niche: "Entertainment",
      client: "Midnight Files",
      doc: "https://docs.google.com/document/d/1XyZaBcDeFgHiJkLmNoPqRsTuVwXyZ98765/edit?usp=sharing",
      image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=600&h=800&fit=crop",
      pages: "11",
      description: "Weekly storytime episode script — pacing notes, sound design cues and retention checkpoints built in."
    },
    {
      id: "tech-review-shorts-script",
      type: "scriptwriting",
      title: "60-Second Tech Verdicts — Script Template",
      niche: "Technology",
      client: "NovaTech Media",
      doc: "https://drive.google.com/file/d/1MnOpQrStUvWxYz1234567AbCdEfGhIj/view?usp=sharing",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=800&fit=crop",
      pages: "3",
      description: "Verdict-first review script template — beat-matched product shot cues and CTA variants."
    },

    /* ---------- Thumbnails ---------- */
    {
      id: "Volley-Ball-Zone-Thumbnails",
      type: "thumbnail",
      title: "VolleyBall Sports Channel Thumbnails",
      niche: "Sports",
      // client: "NovaTech Media",
      variants:[
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/1.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/2.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/3.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/4.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/5.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/6.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/7.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/8.png",
  "assets/Thumbnails/Sports/Volley-Ball-Zone-Thumbnails/9.png",
  
  
      ],
      ctr: "10.8%",
      description: "Documentary-grade key art with cinematic color and single-focal-point composition."
    },
    {
      id: "ATA-PODCAST",
      type: "thumbnail",
      title: "ATA PodCast Channel Thumbnails",
      niche: "Podcast",
      // client: "Apex Athletics",
    variants:[
  "assets/Thumbnails/Podcast/ATA-PODCAST/1.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/2.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/3.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/4.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/5.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/6.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/7.png",
  "assets/Thumbnails/Podcast/ATA-PODCAST/8.png",
      ],
      ctr: "11.6%",
      description: "Transformation-focused frames — emotion-first faces, high-contrast grading, zero clutter."
    },
    {
      id: "DC-MARVEL",
      type: "thumbnail",
      title: "DC-MARVEL Channel Thumbnails",
      niche: "DC-Marvel",
      // client: "Pixel Archives",
      variants:[
  "assets/Thumbnails/DC-MARVEL/1.png",
  "assets/Thumbnails/DC-MARVEL/2.png",
  "assets/Thumbnails/DC-MARVEL/3.png",
  "assets/Thumbnails/DC-MARVEL/4.png",
  "assets/Thumbnails/DC-MARVEL/5.png",
  "assets/Thumbnails/DC-MARVEL/6.png",
  "assets/Thumbnails/DC-MARVEL/7.png",
  "assets/Thumbnails/DC-MARVEL/8.png",
  "assets/Thumbnails/DC-MARVEL/9.png",
  "assets/Thumbnails/DC-MARVEL/10.png",
  "assets/Thumbnails/DC-MARVEL/11.png",
  "assets/Thumbnails/DC-MARVEL/12.png",

  
      ],
      ctr: "9.9%",
      description: "Story-driven key art that made non-gamers click — 48% of doc views came from browse."
    },
    {

      id: "Fish-Fanatic",
      type: "thumbnail",
      title: "Fish Fanatic Channel Thumbnails ",
      niche: "Animation",
      // client: "Lumen Co.",
       variants:[
  "assets/Thumbnails/Animation/Fish-Fanatic/1.png",
  "assets/Thumbnails/Animation/Fish-Fanatic/2.png",
  "assets/Thumbnails/Animation/Fish-Fanatic/3.png",
  "assets/Thumbnails/Animation/Fish-Fanatic/4.png",
  "assets/Thumbnails/Animation/Fish-Fanatic/5.png",
  "assets/Thumbnails/Animation/Fish-Fanatic/6.png",
        ],
      ctr: "10.2%",
      description: "Data-forward compositions — one chart, one face, one number. CTR up 61% vs. previous designs."
    },
    {
      id: "Superior-HVAC-Repairing",
      type: "thumbnail",
      title: "Superior HVAC Plumbing Water Thumbnail",
      niche: "Services",
        variants:[
    "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/1.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/2.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/3.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/4.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/5.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/6.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/7.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/8.png",
  "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/9.png",
    "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/10.png",
      "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/11.png",
        "assets/Thumbnails/Services/Superior-HVAC-Plumbing-Water/12.png"
  
        ],
      ctr: "9.4%",
      description: "Curiosity-gap compositions that make complex topics feel like one-click answers."
    },
    {id: "Superior-HVAC-Plumbing-Water",
      type: "thumbnail",
      title: "Superior HVAC Repairing Channel Thumbnail",
      niche: "Services",
        variants:[
    "assets/Thumbnails/Services/Superior-HVAC-Repairing/1.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/2.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/3.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/4.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/5.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/6.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/7.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/8.png",
  "assets/Thumbnails/Services/Superior-HVAC-Repairing/9.png"
  
        ],
      ctr: "9.4%",
      description: "Curiosity-gap compositions that make complex topics feel like one-click answers."
    },
  {id: "Superior-Water-Purification",
      type: "thumbnail",
      title: "Superior Water Purification Channel Thumbnail",
      niche: "Services",
        variants:[
    "assets/Thumbnails/Services/Superior-Water-Purification/1.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/2.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/3.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/4.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/5.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/6.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/7.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/8.png",
  "assets/Thumbnails/Services/Superior-Water-Purification/9.png",
    "assets/Thumbnails/Services/Superior-Water-Purification/10.png",
      "assets/Thumbnails/Services/Superior-Water-Purification/11.png",
        "assets/Thumbnails/Services/Superior-Water-Purification/12.png",
          "assets/Thumbnails/Services/Superior-Water-Purification/13.png",
    
  
        ],
      ctr: "9.4%",
      description: "Curiosity-gap compositions that make complex topics feel like one-click answers."
    },
  {

      id: "KPOP-Demon-Hunters",
      type: "thumbnail",
      title: "KPOP Demon Hunters Channel Thumbnails ",
      niche: "Animation",
      // client: "Lumen Co.",
       variants:[
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/1.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/2.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/3.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/4.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/5.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/6.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/7.png",
  "assets/Thumbnails/Animation/KPOP-Demon-Hunters/8.png",
        ],
      },
  //  {
  //   id: "Volley-Ball-Zone-Thumbnails",
  //     type: "thumbnail",
  //     title: "KPOP Demon Hunters Channel Thumbnails ",
  //     niche: "Tech",
  //     // client: "Lumen Co.",
  //      variants:[
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/1.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/2.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/3.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/4.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/5.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/6.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/7.png",
  // "assets/Thumbnails/Tech/Volley-Ball-Zone-Thumbnails/8.png",
  //       ],
  //     },

    // Case Study//
      {
      id: "volleyball-zone",
      type: "CaseStudy",
      client: "Volleyball Zone",
      title: "From Dormant & Burning Ad Spend to a Monetized Volleyball Brand",
      niche: "Sports · Channel Growth",
      cover: "assets/cases-film/volleyball-zone/1.jpg",
      stats: ["5.1M views · 365 days", "+923% subs YoY", "10 slides"],
      slides: [
        "assets/cases-film/volleyball-zone/1.jpg",
        "assets/cases-film/volleyball-zone/2.jpg",
        "assets/cases-film/volleyball-zone/3.jpg",
        "assets/cases-film/volleyball-zone/4.jpg",
        "assets/cases-film/volleyball-zone/5.jpg",
        "assets/cases-film/volleyball-zone/6.jpg",
        "assets/cases-film/volleyball-zone/7.jpg",
        "assets/cases-film/volleyball-zone/8.jpg",
        "assets/cases-film/volleyball-zone/9.jpg",
        "assets/cases-film/volleyball-zone/10.jpg"
      ]
    },
    {
      id: "tmi-growth",
      type:"CaseStudy",
      client: "The Multiverse Index",
      title: "A Brand-New Channel Winning YouTube's Algorithm in 14 Months",
      niche: "Entertainment · Channel Launch",
      cover: "assets/cases-film/tmi-growth/1.jpg",
      stats: ["392.2K lifetime views", "97% new viewers", "8 slides"],
      slides: [
        "assets/cases-film/tmi-growth/1.jpg",
        "assets/cases-film/tmi-growth/2.jpg",
        "assets/cases-film/tmi-growth/3.jpg",
        "assets/cases-film/tmi-growth/4.jpg",
        "assets/cases-film/tmi-growth/5.jpg",
        "assets/cases-film/tmi-growth/6.jpg",
        "assets/cases-film/tmi-growth/7.jpg",
        "assets/cases-film/tmi-growth/8.jpg"
      ]
    }
  ],
 
  

  /* ============================================================
     SHOWREEL MARQUEE — the scrolling video strip under the hero.
     Drop your own short clips (mp4) into assets/clips/ and point
     to them here. Keep clips short (5-10s), they loop muted.
       orientation: "v" = vertical tile, "h" = horizontal tile
       platform:    small gold badge on the tile
       stats:       the little result pills at the tile bottom
     ============================================================ */
  marquee: [
    { clip: "assets/clips/reel-1.mp4", orientation: "v", platform: "TikTok",      stats: ["2M+ Views", "200K+ Likes"] },
    { clip: "assets/clips/reel-2.mp4", orientation: "h", platform: "YouTube",     stats: ["10M+ Views", "500K+ Subs"] },
    { clip: "assets/clips/reel-3.mp4", orientation: "v", platform: "Instagram",   stats: ["500K+ Views", "50K+ Shares"] },
    { clip: "assets/clips/reel-4.mp4", orientation: "h", platform: "Netflix",         stats: ["3M+ Views", "50K+ Comments"] },
    { clip: "assets/clips/reel-5.mp4", orientation: "v", platform: "Raw Footage", stats: ["1M+ Views", "50K+ Likes"] },
    { clip: "assets/clips/reel-6.mp4", orientation: "h", platform: "Edited",      stats: ["5M+ Views", "100K+ Likes"] },
    { clip: "assets/clips/reel-7.mp4", orientation: "v", platform: "Snapchat",    stats: ["800K+ Views", "90K+ Shares"] },
    { clip: "assets/clips/reel-8.mp4", orientation: "h", platform: "YouTube",     stats: ["12M+ Views", "700K+ Subs"] }
  ],

  /* ============================================================
     TRUSTED BY — client / agency logos in the slim scrolling strip.
     Drop each logo image into assets/clients/ (PNG or SVG with
     transparent background looks best) and add a line below.
     ============================================================ */
  clients: [
    { name: "WealthPath",       logo: "assets/clients/client-1.svg" },
    { name: "NovaTech Media",   logo: "assets/clients/client-2.svg" },
    { name: "Apex Athletics",   logo: "assets/clients/client-3.svg" },
    { name: "Midnight Files",   logo: "assets/clients/client-4.svg" },
    { name: "Lumen Co.",        logo: "assets/clients/client-5.svg" },
    { name: "The Deep Dive Pod",logo: "assets/clients/client-6.svg" },
    { name: "Courtside Clips",  logo: "assets/clients/client-7.svg" },
    { name: "LearnFast",        logo: "assets/clients/client-8.svg" }
  ],

  /* ============================================================
     TESTIMONIALS — your Upwork feedback screenshots.
     Screenshot a great review, drop it into assets/testimonials/,
     then add a line: shot (image path), client (name/label),
     project (what the job was), rating (1-5 stars shown on card).
     Clicking a card opens the full screenshot.
     ============================================================ */
  testimonials: [
    { shot: "assets/testimonials/review-1.png", client: "Upwork Client", project: "YouTube Automation Channel", rating: 5 },
    { shot: "assets/testimonials/review-2.png", client: "Upwork Client", project: "Documentary Edit + Thumbnails", rating: 5 },
    { shot: "assets/testimonials/review-3.png", client: "Upwork Client", project: "30 Shorts Monthly Retainer", rating: 5 },
    { shot: "assets/testimonials/review-4.png", client: "Upwork Client", project: "Channel Rebrand + Key Art", rating: 5 }
  ]
};
