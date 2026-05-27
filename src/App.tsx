import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { 
  Play, Pause, Volume2, VolumeX, Sparkles, Flame, Eye, TrendingUp, 
  ArrowUpRight, MessageSquare, Video, Layers, 
  Zap, Award, Users, Share2, DollarSign, RefreshCw, BarChart2, 
  Sliders, Calendar, Send, Check, ShieldCheck, X, ChevronDown, 
  ChevronUp, Star, Laptop, Cpu, Radio, PhoneCall, Mail, MapPin, 
  HelpCircle, Clock, CheckCircle2, ArrowRight, Menu, Bot, Wand2,
  Orbit, Radar, ScanLine, Glasses
} from 'lucide-react';

// ==========================================
// CONSTANTS & MOCK DATA
// ==========================================

const BRANDS = [
  "VisualJoy®", "MrBeast Team", "Alex Hormozi Style", "Iman Gadzhi Co.", 
  "Codex Ventures", "LevelUp UGC", "VlogSquad LLC", "Nighthawk Agency", 
  "AI Frontier", "Alpha Media", "Creators Inc", "Neon Syndicate"
];

const SERVICES = [
  {
    id: "reels",
    title: "Retention Reels",
    tag: "Social Growth",
    description: "High-paced, attention-grabbing vertical video with custom sound design, color grading, and dynamic kinetic typography that forces users to stop scrolling.",
    metrics: "+340% Avg Retention",
    color: "from-pink-500 to-rose-500",
    bgPattern: "radial-gradient(circle at top right, rgba(244, 63, 94, 0.15), transparent)",
    icon: "🎬"
  },
  {
    id: "ugc",
    title: "High-Converting UGC Ads",
    tag: "Paid Acquisition",
    description: "Authentic, relatable creator-led commercials built specifically for TikTok, Reels, and YouTube Shorts that convert attention into cold, hard cash.",
    metrics: "4.8x Average ROAS",
    color: "from-purple-500 to-indigo-500",
    bgPattern: "radial-gradient(circle at top right, rgba(99, 102, 241, 0.15), transparent)",
    icon: "💰"
  },
  {
    id: "shorts",
    title: "Viral Shorts Strategy",
    tag: "Algorithm Domination",
    description: "A complete script-to-screen production workflow utilizing psychological hooks, cinematic transitions, and custom 2D illustrations.",
    metrics: "12M+ Combined Views",
    color: "from-cyan-500 to-blue-500",
    bgPattern: "radial-gradient(circle at top right, rgba(6, 182, 212, 0.15), transparent)",
    icon: "🚀"
  },
  {
    id: "thumbnail",
    title: "3D Click-Bait Thumbnails",
    tag: "CTR Optimization",
    description: "Blender rendering, detailed photo-manipulation, and high-contrast color science designed to double your Click-Through Rate instantly.",
    metrics: "11.4% Average CTR",
    color: "from-amber-500 to-orange-500",
    bgPattern: "radial-gradient(circle at top right, rgba(245, 158, 11, 0.15), transparent)",
    icon: "🎯"
  },
  {
    id: "ai-content",
    title: "AI-Enhanced Editing",
    tag: "Next-Gen Tech",
    description: "Leveraging custom AI depth mapping, real-time background replacement, translation overlays, and generative soundscapes to produce high-end content at scale.",
    metrics: "3x Faster Delivery",
    color: "from-emerald-500 to-teal-500",
    bgPattern: "radial-gradient(circle at top right, rgba(16, 185, 129, 0.15), transparent)",
    icon: "🤖"
  },
  {
    id: "branding",
    title: "Creator Personal Branding",
    tag: "Ecosystem Design",
    description: "Transforming raw creators into absolute media powerhouses with consistent asset kits, visual direction guidelines, custom assets, and sound branding.",
    metrics: "$2.4M Client Revenue",
    color: "from-violet-500 to-purple-500",
    bgPattern: "radial-gradient(circle at top right, rgba(139, 92, 246, 0.15), transparent)",
    icon: "✨"
  }
];

const PORTFOLIO_PROJECTS = [
  {
    id: 1,
    title: "The $10M Blueprint Video",
    category: "Reels",
    client: "Alex Hormozi Partner",
    stats: "2.4M Views | 18% Share Rate",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#1e1b4b",
    tagColor: "bg-indigo-500/20 text-indigo-300",
    highlights: ["Retention Focus", "Kinetic Captions", "Sound Design Peak"]
  },
  {
    id: 2,
    title: "EcoBottle UGC Launch ad",
    category: "UGC Ads",
    client: "EcoBottle Global",
    stats: "5.2x ROAS | 450k Spends",
    thumbnail: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#022c22",
    tagColor: "bg-emerald-500/20 text-emerald-300",
    highlights: ["Problem-Solution Framework", "Natural Acting", "High Hook Rate"]
  },
  {
    id: 3,
    title: "AI Automation Agency Hype",
    category: "Shorts",
    client: "Cognitive Labs",
    stats: "1.1M Views | +45k Leads",
    thumbnail: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#4c0519",
    tagColor: "bg-pink-500/20 text-pink-300",
    highlights: ["3D Elements", "Visual Metaphors", "Ultra Fast Transitions"]
  },
  {
    id: 4,
    title: "GymShark Influencer Campaign",
    category: "Reels",
    client: "Fitness Elite",
    stats: "4.8M Views | +150% Followers",
    thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#0369a1",
    tagColor: "bg-sky-500/20 text-sky-300",
    highlights: ["Cinematic Grading", "Beat Synced Transitions", "Hard Cuts"]
  },
  {
    id: 5,
    title: "AI Avatars Explainer Series",
    category: "AI Content",
    client: "SynthHuman AI",
    stats: "890k Views | 94% Ret. Hook",
    thumbnail: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#3b0764",
    tagColor: "bg-purple-500/20 text-purple-300",
    highlights: ["Deepfake Polishing", "Automated Translating", "Synthetic VO Synced"]
  },
  {
    id: 6,
    title: "SaaS Dashboard Launch Teaser",
    category: "Shorts",
    client: "FlowMetrics Inc",
    stats: "1.7M Views | +230% Signups",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    videoSimColor: "#0f172a",
    tagColor: "bg-slate-500/20 text-slate-300",
    highlights: ["High Fidelity Graphics", "Isometric Views", "UI Animations"]
  }
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Viral Scripting & Hook Blueprint",
    subtitle: "Setting the Strategy",
    description: "We analyze your niche and construct a visual storyboard utilizing psychological dopamine-triggers in the first 3 seconds to guarantee massive scroll stop rates.",
    delivery: "48-Hour Storyboard Delivery"
  },
  {
    step: "02",
    title: "Cinematic High-End Assembly",
    subtitle: "The Core Editing",
    description: "Our certified master editors splice the footage, craft flawless seamless zooms, perform precise pacing corrections, and eliminate all fillers for continuous high engagement.",
    delivery: "Continuous Custom Timeline Drafts"
  },
  {
    step: "03",
    title: "Next-Gen Motion FX & Audio Design",
    subtitle: "Polishing & Sound Design",
    description: "We embed custom 3D models, sound design (impacts, risers, ambient texture), kinetic text, custom animations, and automated subtitles matching your brand style.",
    delivery: "Multi-layered Sound Integration"
  },
  {
    step: "04",
    title: "AI Thumbnail & Title Multi-Testing",
    subtitle: "Pre-Release Optimization",
    description: "Our proprietary AI analyses different color combinations, scale ratios, and font layouts to select the thumbnail with the highest predicted Click-Through-Rate (CTR).",
    delivery: "3 Custom A/B Test Options"
  },
  {
    step: "05",
    title: "Publishing Strategy & Multi-Channel Upload",
    subtitle: "Execution & Scaling",
    description: "We format the files optimized for maximum algorithmic pull on TikTok, Reels, and YouTube Shorts and deliver high-converting description templates & tag strategies.",
    delivery: "Ready to Upload Packages"
  }
];

const TESTIMONIALS = [
  {
    name: "Cody Sanchez",
    role: "Founder, Contrarian Thinking",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    text: "VisualJoy revolutionized our organic video content! Our average view-time leaped by 70%, and we grew our overall subscriber base by 240,000 within exactly 45 days. Absolute legends.",
    viewsGained: "18.2 Million Views",
    tag: "🔥 Viral Scale"
  },
  {
    name: "Iman Gadzhi Partner",
    role: "Head of Marketing, AgencyFlo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    text: "The UGC Ads they produced for us hit a 4.9x ROAS on TikTok right out of the gate. We've scaled our ad spend to $80k/month without any drop in profitability. High-end visual art that converts.",
    viewsGained: "$380k Profit Generated",
    tag: "💰 High ROAS"
  },
  {
    name: "Nate O'Brien",
    role: "Financial Creator (1.3M+ Subs)",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    text: "I used to spend 20 hours editing my own videos. Letting VisualJoy take over let me focus entirely on scripting and business. The quality actually went UP, and retention is the highest it's ever been.",
    viewsGained: "+4.1M Monthly Views",
    tag: "📈 Automation"
  },
  {
    name: "Sarah Jenkins",
    role: "CMO, GlowSkin Skincare",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    text: "Our brand looked cheap on TikTok until VisualJoy built a custom design token strategy for us. We now look like a multi-million dollar luxury cosmetic brand. Best investment of the entire year.",
    viewsGained: "+114% Sales Jump",
    tag: "✨ Premium Rebrand"
  }
];

const PRICING_PLANS = [
  {
    name: "The Growth Accelerator",
    badge: "Most Popular for Solo Creators",
    priceMonthly: 1499,
    priceYearly: 1199,
    description: "Perfect for fast-growing creators looking to dominate TikTok, Reels, and Shorts with elite-level visual storytelling.",
    features: [
      "12 Custom Videos per Month",
      "Viral Script Assistance & Strategy Docs",
      "Elite Kinetic Typography & Sound Design",
      "Unlimited Revisions (24hr Turnaround)",
      "High-converting A/B Tested Thumbnails",
      "Dedicated Slack Channel & Project Manager"
    ],
    popular: true,
    color: "indigo-600"
  },
  {
    name: "The Omnipresent Machine",
    badge: "Perfect for Agencies & Brands",
    priceMonthly: 3499,
    priceYearly: 2799,
    description: "A complete end-to-end multi-channel organic growth system designed to establish absolute authority in your industry.",
    features: [
      "30 Custom Videos per Month",
      "Complete Showreels & Repurposed Long-Form",
      "High-Converting Hooks & Psychological Triggers",
      "Animated 3D Visual Assets & Illustrations",
      "4 Custom UGC Campaign Ads Included",
      "Strategic Analytics Reporting & Growth Advisory"
    ],
    popular: false,
    color: "purple-600"
  },
  {
    name: "Enterprise Viral Dominance",
    badge: "Custom High-End Solutions",
    priceMonthly: 7999,
    priceYearly: 6399,
    description: "Custom film crews, top 1% directors, and Hollywood level motion graphics designed to build a generation-defining brand.",
    features: [
      "Unlimited Raw Footage Splicing",
      "Hollywood Grade Motion FX & Color Grading",
      "Full Creator Ecosystem Orchestration",
      "Personalized Sound Brand Signature Design",
      "Bi-Weekly Strategy Consulting with Founders",
      "Priority Same-Day Express Delivery"
    ],
    popular: false,
    color: "rose-600"
  }
];

const FAQ_ITEMS = [
  {
    question: "How long does it take to deliver a completed video?",
    answer: "For our Growth Accelerator and Omnipresent plans, the average turnaround time is 24 to 48 hours for the first high-fidelity draft. Revisions are usually completed in under 12 hours!"
  },
  {
    question: "Do you write scripts and generate hooks or just edit?",
    answer: "We do both! We believe editing is only as good as the script structural flow. We provide psychologically-proven script outlines, viral visual hooks, and continuous visual pacing strategies to make sure your audience doesn't drop off."
  },
  {
    question: "Can we supply raw camera footage from any device?",
    answer: "Yes! Whether you record on a professional RED camera, a mirrorless Sony camera, or a modern high-end iPhone, we color-grade, denoise, and adapt the raw assets to fit pristine social standards."
  },
  {
    question: "What is your refund or satisfaction policy?",
    answer: "We offer unlimited revisions to ensure you are 100% in love with the visual aesthetics. If within the first 14 days you feel our workflow doesn't match your goals, we'll provide a full refund with zero questions asked."
  }
];

// ==========================================
// CUSTOM HOOKS
// ==========================================

const useScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setProgress(Math.min(100, Math.max(0, progress)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return progress;
};

const useMousePosition = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return position;
};

// ==========================================
// SUB-COMPONENTS
// ==========================================

const ParticleBackground = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `rgba(${Math.random() * 255}, ${Math.random() * 100 + 100}, ${Math.random() * 255}, 0.6)`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 5}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

const ScrollProgressBar = () => {
  const progress = useScrollProgress();
  
  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-50">
      <div 
        className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
      <div 
        className="absolute top-0 w-4 h-4 -translate-y-1/2 rounded-full bg-white shadow-lg shadow-pink-500/50"
        style={{ left: `${progress}%` }}
      />
    </div>
  );
};

const CursorTrail = () => {
  const mousePos = useMousePosition();
  const [trails, setTrails] = useState([]);
  
  useEffect(() => {
    setTrails(prev => {
      const newTrails = [...prev, { x: mousePos.x, y: mousePos.y, id: Date.now() }];
      return newTrails.slice(-8);
    });
  }, [mousePos]);
  
  return (
    <>
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="hidden md:block fixed pointer-events-none rounded-full transition-all duration-300"
          style={{
            left: trail.x,
            top: trail.y,
            width: `${8 - index}px`,
            height: `${8 - index}px`,
            background: `rgba(236, 72, 153, ${0.3 - index * 0.03})`,
            transform: 'translate(-50%, -50%)',
            opacity: 1 - index * 0.1,
          }}
        />
      ))}
    </>
  );
};

const GlowingCard = ({ children, className = '', onClick, onMouseEnter, onMouseLeave }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);
  
  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    }
  };
  
  return (
    <div
      ref={cardRef}
      className={`relative group ${className}`}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div 
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(236, 72, 153, 0.15), transparent 50%)`,
        }}
      />
      {children}
    </div>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

export default function App() {
  // Navigation & Page State
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');

  // Interactive Calculator State
  const [calcFollowers, setCalcFollowers] = useState(25000);
  const [calcVideosMonth, setCalcVideosMonth] = useState(15);
  const [calcConversionRate, setCalcConversionRate] = useState(1.5);
  const [calcAov, setCalcAov] = useState(99);

  // Before/After Slider Interaction State
  const [beforeAfterOffset, setBeforeAfterOffset] = useState(50);
  const beforeAfterRef = useRef(null);
  const containerWidth = useRef(0);

  // Showreel Media Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [videoProgress, setVideoProgress] = useState(35);
  const [fakeViews, setFakeViews] = useState(128490);

  // AI Chatbot Widget State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: "Hey! I'm JoyAI, your viral growth partner. Ask me about our strategies, pricing, or calculate your retention score!" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Theme Config & Interactive Cursor
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [pricingCycle, setPricingCycle] = useState('monthly');

  // Form Submission State
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  
  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(null);

  // Live telemetry simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setFakeViews(prev => prev + Math.floor(Math.random() * 8) + 1);
      if (isPlaying) {
        setVideoProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }
    }, 200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Handle scroll events
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Formatted views computation for the calculator
  const calcResults = useMemo(() => {
    const estViewsPerVideo = Math.floor(calcFollowers * 0.85 + 2500);
    const totalViewsMonth = estViewsPerVideo * calcVideosMonth;
    const totalConversions = Math.floor(totalViewsMonth * (calcConversionRate / 100));
    const monthlyRevenue = totalConversions * calcAov;
    return {
      monthlyViews: totalViewsMonth.toLocaleString(),
      conversions: totalConversions.toLocaleString(),
      revenue: monthlyRevenue.toLocaleString()
    };
  }, [calcFollowers, calcVideosMonth, calcConversionRate, calcAov]);

  // Handle Before/After Dragging
  const handleBeforeAfterMove = useCallback((clientX) => {
    if (!beforeAfterRef.current) return;
    const rect = beforeAfterRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    containerWidth.current = rect.width;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setBeforeAfterOffset(percentage);
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (e.touches && e.touches[0]) {
      handleBeforeAfterMove(e.touches[0].clientX);
    }
  }, [handleBeforeAfterMove]);

  const handleMouseMove = useCallback((e) => {
    if (e.buttons === 1) {
      handleBeforeAfterMove(e.clientX);
    }
  }, [handleBeforeAfterMove]);

  const handleMouseUp = useCallback(() => {
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  const handleMouseDown = useCallback(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove, handleMouseUp]);

  // AI Chat Assistant Logic
  const handleSendMessage = useCallback((e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { role: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    const prompt = chatInput.toLowerCase();
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      let responseText = "That's a fantastic question! We build high-converting content with psychological hooks. Can I hook you up with our lead strategy consultant for a custom audit?";
      
      if (prompt.includes('price') || prompt.includes('cost') || prompt.includes('pricing') || prompt.includes('plan')) {
        responseText = "Our plans start at $1499/mo (or $1199 billed annually). Our most popular plan is 'The Growth Accelerator' which includes 12 high-end custom videos and dedicated strategist access!";
      } else if (prompt.includes('reels') || prompt.includes('shorts') || prompt.includes('tiktok')) {
        responseText = "We specialize in high-retention short form! We use fast-paced splices, premium typography, custom SFX, and dopamine-loops to stop the scroll. Our clients average +340% view retention.";
      } else if (prompt.includes('how') || prompt.includes('process') || prompt.includes('workflow')) {
        responseText = "Our workflow is fully digital and streamlined. Step 1: Hook Strategy, Step 2: High-End Assembly, Step 3: Motion FX & Sound, Step 4: A/B Thumbnail test, Step 5: High-Impact Release.";
      } else if (prompt.includes('calculator') || prompt.includes('views') || prompt.includes('revenue')) {
        responseText = "You can use our interactive Viral Growth Calculator right on this page! It computes expected monthly conversions based on your average viewer counts and product AOV.";
      }

      setChatMessages(prev => [...prev, { role: 'assistant', text: responseText }]);
      setIsTyping(false);
    }, 1200);
  }, [chatInput]);

  // Switch navigation helper
  const navigateTo = useCallback((tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Filtered portfolio
  const filteredPortfolio = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="relative min-h-screen bg-[#0A0A0F] text-slate-100 font-sans selection:bg-purple-500/30 selection:text-white overflow-x-hidden">
      
      <ScrollProgressBar />
      <CursorTrail />
      <ParticleBackground />
      
      {/* GLOWING DYNAMIC BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-purple-600/5 blur-[120px] animate-pulse" />
        <div className="absolute top-[50%] right-[-5%] w-[50%] h-[50%] rounded-full bg-pink-600/5 blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-[10%] left-[30%] w-[35%] h-[35%] rounded-full bg-indigo-600/5 blur-[130px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black 40%, transparent 70%)',
          }}
        />
      </div>

      {/* NAVBAR */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#0A0A0F]/80 backdrop-blur-xl py-4 border-b border-white/5 shadow-lg shadow-purple-500/5' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => navigateTo('home')}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 p-[1.5px] shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                <div className="w-full h-full bg-[#0A0A0F] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-pink-400 animate-pulse" />
                </div>
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="text-xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-white via-slate-200 to-purple-300 bg-clip-text text-transparent">
                visual
              </span>
              <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent text-2xl">
                joy
              </span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-full p-1.5 backdrop-blur-md">
            {[
              { id: 'home', label: 'Home', icon: <Orbit className="w-3.5 h-3.5" /> },
              { id: 'services', label: 'Services', icon: <Wand2 className="w-3.5 h-3.5" /> },
              { id: 'portfolio', label: 'Showcase', icon: <ScanLine className="w-3.5 h-3.5" /> },
              { id: 'pricing', label: 'Plans', icon: <Radar className="w-3.5 h-3.5" /> },
              { id: 'ai-tools', label: 'Creator AI', icon: <Bot className="w-3.5 h-3.5" /> },
              { id: 'contact', label: 'Connect', icon: <Glasses className="w-3.5 h-3.5" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => navigateTo(tab.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                  activeTab === tab.id 
                    ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 border border-pink-500/30 shadow-lg shadow-pink-500/10' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right Action Trigger */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={() => navigateTo('contact')}
              className="relative px-6 py-2.5 rounded-full text-sm font-semibold overflow-hidden group border border-white/10 hover:border-pink-500/30 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-2 text-white group-hover:scale-105 transition-transform duration-200">
                Book a 15-Min Call 
                <PhoneCall className="w-4 h-4 text-pink-400 group-hover:text-white transition-colors" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-white/10 py-6 px-6 shadow-2xl animate-in slide-in-from-top-5">
            <div className="flex flex-col gap-4">
              {[
                { id: 'home', label: 'Home Overview' },
                { id: 'services', label: 'Our Services' },
                { id: 'portfolio', label: 'Viral Portfolio' },
                { id: 'pricing', label: 'Premium Plans' },
                { id: 'ai-tools', label: 'Creator AI Suite' },
                { id: 'contact', label: 'Contact Agency' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => navigateTo(tab.id)}
                  className={`w-full text-left py-3 px-4 rounded-xl text-lg font-medium transition-all duration-300 ${
                    activeTab === tab.id 
                      ? 'bg-gradient-to-r from-pink-500/10 to-purple-600/10 border-l-4 border-pink-500 text-pink-300' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <hr className="border-white/10 my-2" />
              <button 
                onClick={() => navigateTo('contact')}
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(219,39,119,0.3)] hover:shadow-[0_4px_30px_rgba(219,39,119,0.5)] transition-all duration-300"
              >
                <PhoneCall className="w-5 h-5" /> Schedule 15-Min Briefing
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 pt-20">

        {/* HOME COMPONENT / MAIN LANDING GRID */}
        {activeTab === 'home' && (
          <>
            {/* HERO SECTION */}
            <section className="relative min-h-[92vh] flex items-center justify-center px-6 overflow-hidden pt-12">
              
              {/* Dynamic Animated Wave Background */}
              <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="wave-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ec4899" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="#a855f7" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
                    </linearGradient>
                    <linearGradient id="wave-grad-2" x1="100%" y1="0%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>
                  <path d="M0,400 C200,300 400,500 600,400 C800,300 1000,200 1200,350 C1300,420 1400,380 1440,350 L1440,800 L0,800 Z" fill="url(#wave-grad-1)">
                    <animate attributeName="d" dur="20s" repeatCount="indefinite" values="M0,400 C200,300 400,500 600,400 C800,300 1000,200 1200,350 C1300,420 1400,380 1440,350 L1440,800 L0,800 Z;M0,350 C200,450 400,300 600,450 C800,600 1000,250 1200,400 C1300,350 1400,420 1440,380 L1440,800 L0,800 Z;M0,400 C200,300 400,500 600,400 C800,300 1000,200 1200,350 C1300,420 1400,380 1440,350 L1440,800 L0,800 Z" />
                  </path>
                  <path d="M0,450 C200,550 400,350 600,450 C800,550 1000,400 1200,500 C1300,450 1400,480 1440,450 L1440,800 L0,800 Z" fill="url(#wave-grad-2)">
                    <animate attributeName="d" dur="15s" repeatCount="indefinite" values="M0,450 C200,550 400,350 600,450 C800,550 1000,400 1200,500 C1300,450 1400,480 1440,450 L1440,800 L0,800 Z;M0,500 C200,400 400,550 600,400 C800,250 1000,450 1200,350 C1300,500 1400,430 1440,500 L1440,800 L0,800 Z;M0,450 C200,550 400,350 600,450 C800,550 1000,400 1200,500 C1300,450 1400,480 1440,450 L1440,800 L0,800 Z" />
                  </path>
                </svg>
              </div>

              <div className="max-w-7xl mx-auto text-center relative z-10 flex flex-col items-center">
                
                {/* Social Proof Badge */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500/10 to-purple-600/10 border border-pink-500/30 px-4 py-2 rounded-full mb-8 backdrop-blur-sm animate-float">
                  <Sparkles className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: '6s' }} />
                  <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-200 bg-clip-text text-transparent">
                    Used by top 1% founders. Loved by developers.
                  </span>
                </div>

                {/* Main Viral Heading */}
                <h1 className="text-5xl sm:text-7xl md:text-9xl font-black tracking-tighter leading-[0.9] text-white max-w-6xl mb-8">
                  Your Vision <br className="hidden sm:block" />
                  <span className="relative inline-block">
                    <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent italic font-serif">
                      Our Digital Reality.
                    </span>
                    <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 rounded-full blur-sm" />
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mb-12 font-medium leading-relaxed">
                  We turn bold ideas into high-converting modern designs and retention-focused video masterpieces that don't just look amazing—they scale your creator brand instantly.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md px-6">
                  <button 
                    onClick={() => navigateTo('contact')}
                    className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm bg-white text-black hover:bg-pink-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_10px_40px_rgba(236,72,153,0.3)] transform hover:scale-105"
                  >
                    Book a 15-min call
                    <div className="w-6 h-6 rounded-full bg-purple-600 text-white flex items-center justify-center group-hover:bg-white group-hover:text-purple-600 transition-all duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
                  
                  <button 
                    onClick={() => navigateTo('portfolio')}
                    className="w-full sm:w-auto px-8 py-4 rounded-full font-bold text-sm bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-all duration-300 flex items-center justify-center gap-2 hover:border-pink-500/30 hover:scale-105"
                  >
                    View Our Showreel <Play className="w-4 h-4 text-pink-400" />
                  </button>
                </div>

                {/* Hero Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-20 pt-10 border-t border-white/10 w-full max-w-5xl px-6">
                  {[
                    { value: "450M+", label: "Aggregate Views Gained", icon: <Eye className="text-pink-500 w-5 h-5" /> },
                    { value: "4.9x", label: "Average Client ROAS", icon: <TrendingUp className="text-purple-500 w-5 h-5" /> },
                    { value: "94.2%", label: "Scroll Hook Stop Rate", icon: <Flame className="text-orange-500 w-5 h-5" /> },
                    { value: "140+", label: "Creator Partners", icon: <Users className="text-blue-500 w-5 h-5" /> }
                  ].map((stat, i) => (
                    <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left group cursor-default">
                      <div className="flex items-center gap-2 mb-2 group-hover:scale-110 transition-transform duration-300">
                        {stat.icon}
                        <span className="text-2xl sm:text-3xl font-black text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 transition-all duration-300">
                          {stat.value}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* INFINITE BRAND MARQUEE */}
            <section className="py-16 bg-gradient-to-r from-zinc-950 via-[#0A0A0F] to-zinc-950 border-y border-white/5 relative overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10" />
              
              <div className="flex whitespace-nowrap overflow-hidden">
                <div className="flex gap-16 animate-marquee shrink-0 hover:[animation-play-state:paused]">
                  {[...BRANDS, ...BRANDS, ...BRANDS].map((brand, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-lg font-bold text-slate-600 tracking-wider hover:text-white transition-all duration-300 cursor-default">
                      <Zap className="w-4 h-4 text-pink-500/50 fill-pink-500/50 hover:text-pink-500 hover:fill-pink-500 transition-all" />
                      <span>{brand}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* SERVICES SECTION */}
            <section className="py-32 px-6 max-w-7xl mx-auto relative">
              <div className="text-center mb-20">
                <div className="inline-flex items-center gap-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm">
                  <Layers className="w-3.5 h-3.5" /> What We Do Best
                </div>
                <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6">
                  Surgical Visual Interventions.
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                  We design state-of-the-art social media pathways, custom animated workflows, and paid UGC ads calibrated to achieve massive conversions.
                </p>
              </div>

              {/* Bento Grid layout for Services */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.map((serv, index) => (
                  <GlowingCard key={serv.id} className="h-full">
                    <div 
                      style={{ backgroundImage: serv.bgPattern }}
                      className="group relative p-8 rounded-3xl bg-zinc-900/40 border border-white/10 hover:border-pink-500/30 transition-all duration-500 h-full flex flex-col hover:-translate-y-2"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-indigo-500/10 blur-2xl group-hover:scale-150 transition-transform duration-500" />
                      
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{serv.icon}</span>
                          <span className="text-xs font-bold uppercase px-3 py-1.5 bg-white/5 border border-white/10 text-slate-400 rounded-full">
                            {serv.tag}
                          </span>
                        </div>
                        <span className={`text-xs font-black px-3 py-1.5 rounded-full bg-gradient-to-r ${serv.color} text-white shadow-lg`}>
                          {serv.metrics}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 transition-all duration-300">
                        {serv.title}
                      </h3>
                      
                      <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                        {serv.description}
                      </p>

                      <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                        <span className="text-xs text-slate-500 font-bold group-hover:text-slate-300 transition-colors">
                          EXPLORE WORK
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-pink-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                      </div>
                    </div>
                  </GlowingCard>
                ))}
              </div>
            </section>

            {/* SHOWREEL SECTION */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
              <div className="bg-gradient-to-br from-zinc-900/60 to-purple-950/20 border border-white/10 rounded-[40px] overflow-hidden p-8 sm:p-12 relative group/showreel">
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-pink-500/50 to-transparent group-hover:via-pink-500 transition-all duration-500" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-1.5 bg-pink-500/10 text-pink-300 border border-pink-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm">
                      <Video className="w-3.5 h-3.5" /> High-Ticket Production
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-6">
                      Behold Our <br />
                      <span className="relative inline-block">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">
                          2026 Showreel.
                        </span>
                        <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-sm" />
                      </span>
                    </h2>
                    <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                      Press play to unlock a 60-second dopamine overdrive showcasing our highest production clips, custom edits, viral color presets, and master motion designs.
                    </p>

                    {/* Stats Counter HUD inside Showreel */}
                    <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
                      <div className="space-y-1">
                        <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                          100%
                        </div>
                        <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                          Algorithmic Match
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                          4K UHD
                        </div>
                        <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                          Pristine Delivery
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    {/* Simulated Cinematic Video Player */}
                    <div className="relative aspect-video rounded-2xl bg-zinc-950 border border-white/10 overflow-hidden shadow-2xl group/player hover:border-pink-500/30 transition-all duration-500">
                      
                      {/* Active Video Simulation Container */}
                      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                        {isPlaying ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-950">
                            {/* Animated digital landscape */}
                            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.4)_0%,transparent_70%)] animate-pulse" />
                            
                            {/* Floating code matrix objects */}
                            <div className="absolute top-4 left-4 font-mono text-[9px] text-pink-400 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-pink-500/20">
                              PRORES_422_HQ.mov
                            </div>
                            <div className="absolute bottom-4 right-4 font-mono text-[9px] text-emerald-400 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-emerald-500/20">
                              FPS: 60.00 | COLOR: REC.709
                            </div>

                            {/* Soundwave bars */}
                            <div className="flex gap-1.5 items-end h-20 pointer-events-none">
                              {[...Array(20)].map((_, i) => (
                                <div 
                                  key={i} 
                                  className="w-1 bg-gradient-to-t from-purple-500 to-pink-500 rounded-full animate-soundWave" 
                                  style={{ 
                                    height: `${Math.floor(Math.random() * 60) + 10}px`,
                                    animationDelay: `${i * 0.05}s`
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        ) : (
                          <>
                            <img 
                              src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop" 
                              alt="Showreel Preview" 
                              className="w-full h-full object-cover opacity-60 group-hover/player:scale-105 transition-transform duration-700" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                          </>
                        )}
                      </div>

                      {/* Video Player Floating Overlay Buttons */}
                      <div className="absolute inset-0 flex flex-col justify-between p-6 z-10">
                        <div className="flex justify-between items-center">
                          <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-xs font-semibold text-white border border-white/10 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
                            Live Broadcast
                          </span>
                          <span className="text-xs font-mono bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/5 text-slate-300">
                            Telemetry: {fakeViews.toLocaleString()} views
                          </span>
                        </div>

                        {/* Middle Big Play Trigger */}
                        <div className="self-center">
                          <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 text-white flex items-center justify-center shadow-2xl transform group-hover/player:scale-110 active:scale-95 transition-all duration-300 hover:shadow-pink-500/50"
                          >
                            {isPlaying ? <Pause className="w-8 h-8 text-white" /> : <Play className="w-8 h-8 text-white translate-x-1" />}
                          </button>
                        </div>

                        {/* Player Bottom Bar HUD */}
                        <div className="bg-black/60 backdrop-blur-xl p-4 rounded-xl border border-white/10 flex items-center gap-4">
                          <button 
                            onClick={() => setIsMuted(!isMuted)} 
                            className="text-white hover:text-pink-400 transition-colors"
                          >
                            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                          </button>

                          {/* Progress slider */}
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full relative overflow-hidden cursor-pointer">
                            <div 
                              className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-100 rounded-full"
                              style={{ width: `${videoProgress}%` }}
                            />
                          </div>

                          <span className="text-xs font-mono text-slate-300 whitespace-nowrap">
                            0:{Math.floor((videoProgress / 100) * 60).toString().padStart(2, '0')} / 1:00
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* INTERACTIVE PORTFOLIO FILTERABLE SECTION */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm">
                    <Award className="w-3.5 h-3.5" /> High Impact Artifacts
                  </div>
                  <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
                    Our Viral Case Studies.
                  </h2>
                </div>

                {/* Filter Navigation Category */}
                <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-zinc-900/60 border border-white/10 p-2 rounded-full backdrop-blur-sm">
                  {['All', 'Reels', 'UGC Ads', 'Shorts', 'AI Content'].map(category => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase transition-all duration-300 ${
                        activeCategory === category 
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-500/30' 
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bento Grid layout for work showcase */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPortfolio.map((project) => (
                  <GlowingCard key={project.id}>
                    <div className="group bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-pink-500/20 transition-all duration-500 hover:-translate-y-2">
                      {/* Thumbnail Simulated Player Area */}
                      <div className="relative aspect-[4/3] bg-zinc-950 overflow-hidden">
                        <img 
                          src={project.thumbnail} 
                          alt={project.title}
                          className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        
                        {/* Floating Play Icon on Card Hover */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="w-16 h-16 rounded-full bg-white/90 text-black flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform backdrop-blur-sm">
                            <Play className="w-6 h-6 fill-black translate-x-0.5" />
                          </div>
                        </div>

                        {/* Top client badge */}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1.5 bg-black/60 backdrop-blur-xl border border-white/15 text-[10px] font-bold uppercase tracking-wider text-slate-200 rounded-full">
                            {project.client}
                          </span>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="p-6 border-t border-white/5">
                        <div className="flex justify-between items-center mb-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${project.tagColor}`}>
                            {project.category}
                          </span>
                          <span className="text-xs text-pink-400 font-bold flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" /> {project.stats}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-400 group-hover:to-purple-400 transition-all duration-300">
                          {project.title}
                        </h3>

                        {/* Highlight Badges */}
                        <div className="flex flex-wrap gap-2">
                          {project.highlights.map((h, i) => (
                            <span key={i} className="text-[10px] bg-white/5 text-slate-400 px-3 py-1 rounded-lg border border-white/5 hover:border-pink-500/20 hover:text-pink-300 transition-all duration-300">
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </GlowingCard>
                ))}
              </div>

              {/* BEFORE/AFTER DRAG SLIDER WIDGET */}
              <div className="mt-32 bg-gradient-to-br from-zinc-900/60 to-purple-950/20 border border-white/10 rounded-[40px] p-8 sm:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-600/20 text-pink-300 border border-pink-500/30 rounded-full backdrop-blur-sm">
                      Interactive Visual Enhancement
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white mt-6 mb-6">
                      Drag to Reveal Raw to Viral Contrast.
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                      See how our proprietary editing process transforms bland raw footage into high-engagement assets.
                    </p>
                    <ul className="space-y-4">
                      {[
                        "Raw Log to vibrant cinematic Rec.709 color grade",
                        "Addition of responsive tracking subtitles",
                        "Cinematic frame reframing and custom sound triggers",
                        "Retention curves optimized by up to 2.4x"
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Slider Canvas Area */}
                  <div className="lg:col-span-7">
                    <div 
                      ref={beforeAfterRef}
                      onMouseDown={handleMouseDown}
                      onTouchMove={handleTouchMove}
                      className="relative w-full aspect-video rounded-2xl bg-black border border-white/10 overflow-hidden select-none cursor-ew-resize group"
                    >
                      {/* Before State */}
                      <div className="absolute inset-0">
                        <img 
                          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" 
                          alt="Before Grading" 
                          className="w-full h-full object-cover filter grayscale sepia brightness-75"
                          draggable="false"
                        />
                        <div className="absolute right-4 bottom-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-bold text-slate-400 border border-white/10">
                          RAW LOG CAMERA
                        </div>
                      </div>

                      {/* After State */}
                      <div 
                        className="absolute inset-y-0 left-0 right-0 overflow-hidden"
                        style={{ width: `${beforeAfterOffset}%` }}
                      >
                        <div className="absolute top-0 left-0 h-full" style={{ width: containerWidth.current || '100%' }}>
                          <img 
                            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" 
                            alt="After Grading" 
                            className="w-full h-full object-cover filter saturate-150 contrast-125"
                            draggable="false"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-purple-950/50 via-transparent to-transparent" />
                          
                          {/* Sound wave overlay */}
                          <div className="absolute bottom-16 left-4 flex gap-0.5 items-end h-10">
                            {[...Array(8)].map((_, idx) => (
                              <div key={idx} className="w-1 bg-pink-400 rounded-full animate-soundWave" style={{ height: `${20 + idx * 8}px`, animationDelay: `${idx * 0.1}s` }} />
                            ))}
                          </div>
                          
                          <div className="absolute left-4 bottom-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg">
                            VISUALJOY VIRAL GRADE
                          </div>
                        </div>
                      </div>

                      {/* Drag Handler */}
                      <div 
                        className="absolute inset-y-0 w-1 bg-gradient-to-b from-pink-500 to-purple-600 cursor-ew-resize group-hover:w-1.5 transition-all duration-300"
                        style={{ left: `${beforeAfterOffset}%` }}
                      >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-2xl border-2 border-pink-500 group-hover:scale-110 transition-transform duration-300">
                          <Sliders className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                    <p className="text-center text-xs text-slate-500 mt-4 font-semibold">
                      ← Drag the center slider left/right to compare →
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* INTERACTIVE VIRAL CALCULATOR WIDGET */}
            <section className="py-32 px-6 max-w-7xl mx-auto relative">
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-indigo-950/10 via-transparent to-transparent opacity-30" />

              <div className="bg-gradient-to-br from-zinc-900/40 to-indigo-950/20 border border-white/10 rounded-[40px] p-8 sm:p-16 overflow-hidden relative">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-5">
                    <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-emerald-500/15 text-emerald-300 border border-emerald-500/20 rounded-full backdrop-blur-sm">
                      Algorithm Projections 2026
                    </span>
                    <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight mt-6 mb-6">
                      Creator Growth <br />
                      <span className="relative inline-block">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                          Calculator.
                        </span>
                        <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-sm" />
                      </span>
                    </h3>
                    <p className="text-slate-400 leading-relaxed mb-8 text-lg">
                      Select your social stats, post frequency, and business model metrics. Our predictive models compute organic traffic valuation and automated sales conversions.
                    </p>

                    <div className="p-6 rounded-2xl bg-zinc-950/60 border border-white/5 space-y-4 backdrop-blur-sm">
                      <div className="flex items-center gap-3">
                        <Zap className="w-5 h-5 text-amber-400" />
                        <span className="text-xs text-slate-400 font-bold">ALGORITHMIC MULTIPLIER USED</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Model factors in hook-retention amplification, platform distribution loops, and multi-channel SEO indexing based on 450M+ views dataset.
                      </p>
                    </div>
                  </div>

                  {/* Calculator Input Slider Panel */}
                  <div className="lg:col-span-7 bg-zinc-950/50 rounded-3xl border border-white/10 p-8 sm:p-10 backdrop-blur-sm">
                    <div className="space-y-8">
                      
                      {[
                        { 
                          label: "Average Views per Post", 
                          value: calcFollowers.toLocaleString(), 
                          unit: "views",
                          min: 5000, 
                          max: 250000, 
                          step: 5000,
                          state: calcFollowers,
                          setState: setCalcFollowers,
                          color: "pink"
                        },
                        { 
                          label: "Videos Published / Month", 
                          value: calcVideosMonth, 
                          unit: "Videos",
                          min: 4, 
                          max: 30, 
                          step: 1,
                          state: calcVideosMonth,
                          setState: setCalcVideosMonth,
                          color: "purple"
                        },
                        { 
                          label: "Conversion Rate to Funnel", 
                          value: calcConversionRate, 
                          unit: "%",
                          min: 0.5, 
                          max: 5, 
                          step: 0.1,
                          state: calcConversionRate,
                          setState: setCalcConversionRate,
                          color: "indigo"
                        },
                        { 
                          label: "Product AOV (Average Order Value)", 
                          value: calcAov, 
                          unit: "USD",
                          min: 10, 
                          max: 500, 
                          step: 10,
                          state: calcAov,
                          setState: setCalcAov,
                          color: "emerald",
                          prefix: "$"
                        }
                      ].map((input, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between text-sm font-semibold mb-3">
                            <span className="text-slate-300">{input.label}:</span>
                            <span className={`text-${input.color}-400 font-bold`}>
                              {input.prefix || ''}{input.value}{input.unit !== 'USD' ? ` ${input.unit}` : ''}
                            </span>
                          </div>
                          <input 
                            type="range" 
                            min={input.min} 
                            max={input.max} 
                            step={input.step}
                            value={input.state}
                            onChange={(e) => input.setState(Number(e.target.value))}
                            className={`w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-${input.color}-500 hover:accent-${input.color}-400 transition-all`}
                          />
                          <div className="flex justify-between text-[10px] text-slate-600 mt-2">
                            <span>{input.prefix || ''}{input.min}{input.unit !== 'USD' ? ` ${input.unit}` : ''}</span>
                            <span>{input.prefix || ''}{input.max.toLocaleString()}{input.unit !== 'USD' ? ` ${input.unit}` : ''}</span>
                          </div>
                        </div>
                      ))}

                      {/* Projections Output Panel */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-white/10 mt-8">
                        
                        <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 text-center md:text-left backdrop-blur-sm hover:border-pink-500/20 transition-all duration-300">
                          <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Projected Mo. Views</span>
                          <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                            {calcResults.monthlyViews}
                          </span>
                        </div>

                        <div className="p-5 rounded-xl bg-zinc-900/80 border border-white/5 text-center md:text-left backdrop-blur-sm hover:border-purple-500/20 transition-all duration-300">
                          <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Est. Conversions</span>
                          <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
                            {calcResults.conversions}
                          </span>
                        </div>

                        <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center md:text-left backdrop-blur-sm hover:border-emerald-400 transition-all duration-300">
                          <span className="text-[10px] text-emerald-400 font-bold uppercase block mb-2">Mo. Revenue Growth</span>
                          <span className="text-2xl font-black text-emerald-400">${calcResults.revenue}</span>
                        </div>

                      </div>

                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* PROCESS TIMELINE SECTION */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
              <div className="text-center mb-24">
                <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-pink-500/15 text-pink-300 border border-pink-500/20 rounded-full backdrop-blur-sm">
                  Step-by-Step Blueprint
                </span>
                <h3 className="text-4xl sm:text-6xl font-black text-white mt-6 mb-6">
                  The Organic Growth Factory.
                </h3>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                  How we partner together to automate your short-form system, ensuring absolute professional alignment.
                </p>
              </div>

              <div className="space-y-16 relative before:absolute before:inset-y-0 before:left-8 sm:before:left-1/2 before:w-[2px] before:bg-gradient-to-b before:from-pink-500 before:via-purple-500 before:to-indigo-500/20">
                {PROCESS_STEPS.map((step, index) => (
                  <div key={index} className={`flex flex-col sm:flex-row items-stretch gap-8 relative ${index % 2 === 1 ? 'sm:flex-row-reverse' : ''}`}>
                    
                    {/* Circle timeline dot */}
                    <div className="absolute left-8 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#0A0A0F] border-2 border-pink-500 flex items-center justify-center text-sm font-bold text-pink-400 z-10 shadow-[0_0_20px_rgba(236,72,153,0.4)] group-hover:scale-110 transition-transform duration-300">
                      {step.step}
                    </div>

                    <div className="w-full sm:w-1/2 pl-20 sm:pl-0 sm:px-16 flex flex-col justify-center">
                      <div className="p-8 rounded-2xl bg-zinc-900/40 border border-white/5 hover:border-pink-500/20 transition-all duration-300 hover:-translate-y-1">
                        <span className="text-xs text-pink-400 font-bold uppercase tracking-wider">{step.subtitle}</span>
                        <h4 className="text-xl font-bold text-white mt-3 mb-4">{step.title}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">{step.description}</p>
                        
                        <div className="flex items-center gap-3 pt-6 border-t border-white/5 text-xs text-slate-500 font-semibold">
                          <Clock className="w-4 h-4 text-pink-500" />
                          <span>Guaranteed Deliverable: {step.delivery}</span>
                        </div>
                      </div>
                    </div>

                    <div className="hidden sm:block w-1/2" />
                  </div>
                ))}
              </div>
            </section>

            {/* TESTIMONIALS SLIDER SECTION */}
            <section className="py-32 px-6 max-w-7xl mx-auto">
              <div className="text-center mb-20">
                <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 rounded-full backdrop-blur-sm">
                  Client Endorsements
                </span>
                <h3 className="text-4xl sm:text-6xl font-black text-white mt-6 mb-6">
                  Loved by Industry Giants.
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {TESTIMONIALS.map((t, idx) => (
                  <GlowingCard key={idx}>
                    <div className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 relative overflow-hidden h-full flex flex-col justify-between hover:border-pink-500/20 transition-all duration-500">
                      
                      <div>
                        {/* Quote Mark */}
                        <span className="text-8xl font-serif text-pink-500/10 absolute top-4 left-6 pointer-events-none leading-none">"</span>
                        
                        {/* Star Rating */}
                        <div className="flex gap-1.5 mb-8">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                          ))}
                        </div>

                        <p className="text-slate-300 text-base leading-relaxed mb-8 relative z-10 italic">
                          "{t.text}"
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-8 border-t border-white/5">
                        <div className="flex items-center gap-4">
                          <img 
                            src={t.avatar} 
                            alt={t.name} 
                            className="w-14 h-14 rounded-full object-cover border-2 border-white/10" 
                            loading="lazy"
                          />
                          <div>
                            <div className="text-base font-bold text-white">{t.name}</div>
                            <div className="text-xs text-slate-500">{t.role}</div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm text-pink-400 font-bold block">{t.tag}</span>
                          <span className="text-xs text-slate-500 font-semibold">{t.viewsGained}</span>
                        </div>
                      </div>

                    </div>
                  </GlowingCard>
                ))}
              </div>
            </section>

            {/* HIGH CONVERTING BIG FOOTER CTA */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
              <div className="relative rounded-[48px] bg-gradient-to-br from-pink-600 via-purple-700 to-indigo-900 overflow-hidden p-8 sm:p-20 text-center group">
                
                {/* Visual Glow overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_0%,transparent_60%)] group-hover:opacity-75 transition-opacity duration-500" />
                
                {/* Animated border */}
                <div className="absolute inset-0 rounded-[48px] border-2 border-white/10 group-hover:border-white/20 transition-all duration-500" />

                <div className="relative z-10 max-w-3xl mx-auto">
                  <span className="text-xs font-bold uppercase tracking-widest px-6 py-3 bg-white/10 text-white border border-white/20 rounded-full mb-8 inline-block backdrop-blur-sm">
                    Let's Build Viral Content Together
                  </span>
                  
                  <h3 className="text-4xl sm:text-7xl font-black text-white tracking-tighter leading-none mb-8">
                    Let's Jam and scale your creator brand.
                  </h3>

                  <p className="text-slate-200 text-lg sm:text-xl mb-12 max-w-xl mx-auto font-medium">
                    Stop letting amateur editing choke your reach. Lock in a custom retention system backed by continuous strategy.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button 
                      onClick={() => navigateTo('contact')}
                      className="w-full sm:w-auto px-10 py-5 bg-white text-black hover:bg-zinc-950 hover:text-white transition-all rounded-full font-bold text-base shadow-2xl flex items-center justify-center gap-2 transform hover:scale-105 active:scale-95"
                    >
                      Schedule Free Strategy Call <PhoneCall className="w-5 h-5" />
                    </button>
                    
                    <button 
                      onClick={() => navigateTo('pricing')}
                      className="w-full sm:w-auto px-10 py-5 bg-white/10 hover:bg-white/20 text-white rounded-full font-bold text-base border border-white/10 transition-all flex items-center justify-center gap-2 backdrop-blur-sm transform hover:scale-105 active:scale-95"
                    >
                      Explore Our Plans <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>

              </div>
            </section>
          </>
        )}

        {/* SERVICES PAGE */}
        {activeTab === 'services' && (
          <section className="py-16 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-1.5 bg-purple-500/10 text-purple-300 border border-purple-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
                <Wand2 className="w-3.5 h-3.5" /> Our Expertise
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">
                What We Build
              </h1>
              <p className="text-slate-400 max-w-xl mx-auto text-lg">
                An fully realized content workflow tailored for high-ticket clients, elite business personalities, and scaled marketing agencies.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
              {SERVICES.map((serv, index) => (
                <div key={index} className="p-8 rounded-3xl bg-zinc-900/40 border border-white/10 space-y-6 hover:border-pink-500/20 transition-all duration-300 hover:-translate-y-2">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${serv.color} flex items-center justify-center text-2xl`}>
                    {serv.icon}
                  </div>
                  <div>
                    <span className="text-xs text-pink-400 font-bold uppercase tracking-wider block mb-1">{serv.tag}</span>
                    <h3 className="text-2xl font-bold text-white">{serv.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{serv.description}</p>
                  
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-500">PROJECTED RETURN:</span>
                    <span className="text-emerald-400 font-bold">{serv.metrics}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Interactive Section inside Services page */}
            <div className="bg-zinc-900/20 border border-white/10 rounded-[32px] p-8 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                    The Creator Engagement Paradigm.
                  </h3>
                  <p className="text-slate-400 text-base leading-relaxed mb-8">
                    A typical standard video loses 60% of the audience in the initial three seconds because of weak visual framing and unoptimized pacing. We correct this drop off pattern.
                  </p>
                  <div className="space-y-6">
                    {[
                      { num: "01", t: "Attention Retaining Hook Framing", d: "Rhythmic keyframing and extreme visual speed transitions matching conversational sub-text." },
                      { num: "02", t: "Custom soundscapes", d: "Adding custom low-frequency drops, digital clicks, and atmospheric music overlays." },
                      { num: "03", t: "Color science presets", d: "Custom Rec.709 color spectrum tuning matching modern luxury brand templates." }
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-4">
                        <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">{step.num}</span>
                        <div>
                          <h4 className="font-bold text-white text-base">{step.t}</h4>
                          <p className="text-sm text-slate-500 mt-1">{step.d}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 bg-zinc-950 border border-white/10 rounded-2xl">
                  <span className="text-xs text-pink-400 font-mono font-bold block mb-6">LIVE WORKFLOW SIMULATION ENGINE</span>
                  
                  <div className="space-y-4 font-mono text-xs">
                    <div className="p-4 bg-white/5 rounded-lg border-l-2 border-pink-500">
                      <p className="text-slate-300 font-bold">Input Frame Splice Processing</p>
                      <p className="text-slate-500 mt-2">Status: Refined frame bounds & trimmed filler content with zero-loss rendering</p>
                    </div>

                    <div className="p-4 bg-white/5 rounded-lg border-l-2 border-purple-500">
                      <p className="text-slate-300 font-bold">Soundscape Mapping Engine</p>
                      <p className="text-slate-500 mt-2">Status: Injected sub-bass transitions, background hum removal complete</p>
                    </div>

                    <div className="p-4 bg-white/5 rounded-lg border-l-2 border-indigo-500">
                      <p className="text-slate-300 font-bold">Automatic Captions Deployment</p>
                      <p className="text-slate-500 mt-2">Status: Tracking vocal sync and auto-styling with corporate font presets</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* PORTFOLIO PAGE */}
        {activeTab === 'portfolio' && (
          <section className="py-16 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
                <ScanLine className="w-3.5 h-3.5" /> Our Work
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">
                Viral Artifacts
              </h1>
              <p className="text-slate-400 max-w-xl mx-auto text-lg">
                Discover a filterable collection of recent viral campaigns, custom TikTok reels, high-ROAS ads, and YouTube short-form videos.
              </p>
            </div>

            <div className="flex justify-center gap-2 mb-16">
              {['All', 'Reels', 'UGC Ads', 'Shorts', 'AI Content'].map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-full text-xs font-bold uppercase transition-all duration-300 ${
                    activeCategory === category 
                      ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-purple-500/30' 
                      : 'bg-zinc-900 text-slate-400 hover:text-white border border-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolio.map((project) => (
                <GlowingCard key={project.id}>
                  <div className="bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-pink-500/20 transition-all duration-300">
                    <div className="aspect-[4/3] bg-zinc-950 relative overflow-hidden group">
                      <img 
                        src={project.thumbnail} 
                        alt={project.title} 
                        className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-xl px-3 py-1.5 rounded-lg text-[10px] font-mono border border-white/10 text-white">
                        {project.client}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${project.tagColor}`}>
                          {project.category}
                        </span>
                        <span className="text-xs font-bold text-pink-400">{project.stats}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-4">{project.title}</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.highlights.map((h, i) => (
                          <span key={i} className="text-[10px] bg-white/5 text-slate-400 px-3 py-1 rounded-lg border border-white/5">
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlowingCard>
              ))}
            </div>
          </section>
        )}

        {/* PRICING PAGE */}
        {activeTab === 'pricing' && (
          <section className="py-16 px-6 max-w-7xl mx-auto">
            
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
                <Radar className="w-3.5 h-3.5" /> Investment
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">
                Premium Growth Plans
              </h1>
              <p className="text-slate-400 max-w-xl mx-auto mb-10 text-lg">
                No complex contracts, no secret hourly fees. Pay flat predictable monthly pricing. Upgrade or cancel anytime.
              </p>

              {/* Toggle Pricing Cycle */}
              <div className="inline-flex items-center gap-1.5 bg-zinc-900/60 p-2 rounded-full border border-white/10 backdrop-blur-sm">
                <button
                  onClick={() => setPricingCycle('monthly')}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                    pricingCycle === 'monthly' 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-500/30' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Monthly Payment
                </button>
                <button
                  onClick={() => setPricingCycle('yearly')}
                  className={`px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                    pricingCycle === 'yearly' 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-500/30' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Billed Yearly (Save 20%)
                </button>
              </div>
            </div>

            {/* Pricing Card List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
              {PRICING_PLANS.map((plan, index) => (
                <GlowingCard key={index}>
                  <div 
                    className={`relative p-8 rounded-[32px] bg-zinc-900/40 border transition-all duration-300 h-full flex flex-col ${
                      plan.popular 
                        ? 'border-pink-500 shadow-[0_0_30px_rgba(236,72,153,0.15)] bg-gradient-to-b from-zinc-900/60 to-purple-950/25' 
                        : 'border-white/10 hover:border-purple-500/20'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full shadow-xl">
                        Highly Recommended
                      </span>
                    )}

                    <div className="mb-8">
                      <span className="text-xs text-pink-400 font-bold uppercase tracking-widest">{plan.badge}</span>
                      <h3 className="text-2xl font-bold text-white mt-3">{plan.name}</h3>
                      <p className="text-slate-400 text-sm mt-3 leading-relaxed">{plan.description}</p>
                    </div>

                    <div className="mb-8 pt-8 border-t border-white/5">
                      <span className="text-5xl font-black text-white">
                        ${pricingCycle === 'monthly' ? plan.priceMonthly.toLocaleString() : plan.priceYearly.toLocaleString()}
                      </span>
                      <span className="text-slate-500 text-sm">/ month</span>
                    </div>

                    <button 
                      onClick={() => navigateTo('contact')}
                      className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 mb-8 ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:shadow-xl hover:shadow-pink-500/30 transform hover:scale-105' 
                          : 'bg-white text-black hover:bg-zinc-800 hover:text-white border border-white/10'
                      }`}
                    >
                      Lock In This Plan
                    </button>

                    <ul className="space-y-4 flex-grow">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex gap-3 items-start text-sm text-slate-300">
                          <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </GlowingCard>
              ))}
            </div>

            {/* Pricing FAQ Integration */}
            <div className="max-w-4xl mx-auto bg-zinc-900/30 border border-white/10 rounded-3xl p-8 sm:p-12">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-12">
                Pricing Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {FAQ_ITEMS.map((faq, idx) => (
                  <div key={idx} className="border border-white/10 rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                    >
                      <h4 className="font-bold text-white text-base pr-4">{faq.question}</h4>
                      {openFaq === idx ? (
                        <ChevronUp className="w-5 h-5 text-pink-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {openFaq === idx && (
                      <div className="px-6 pb-6">
                        <p className="text-sm text-slate-400 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </section>
        )}

        {/* AI CREATOR TOOLS PAGE */}
        {activeTab === 'ai-tools' && (
          <section className="py-16 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-1.5 bg-violet-500/10 text-violet-300 border border-violet-500/20 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
                <Bot className="w-3.5 h-3.5" /> AI Suite
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-white mb-6">
                Creator AI Suite
              </h1>
              <p className="text-slate-400 max-w-xl mx-auto text-lg">
                Access simplified mock algorithms we use internally to evaluate color tones, retention, and hook probability.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-8">
                  Verify Your Visual Hook Performance.
                </h3>
                <p className="text-slate-400 text-lg leading-relaxed mb-8">
                  Upload a draft thumbnail image or description, and our integrated neural scoring models will evaluate compliance with current YouTube & TikTok compression standards.
                </p>
                <div className="p-6 bg-zinc-900/60 border border-white/15 rounded-2xl space-y-4">
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-pink-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Runs dynamic optical color contrast evaluations using modern luminance math models.
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Computes compliance with the 1/3 scale mobile thumb overlap zones on social feeds.
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic Mock Upload Interface */}
              <div className="bg-zinc-950 border border-white/10 rounded-3xl p-8 space-y-6">
                <span className="text-xs font-mono text-pink-400 tracking-wider block font-bold">
                  VIRAL SCORER WIDGET
                </span>
                
                <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center bg-white/5 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:border-pink-500/30 group">
                  <Sparkles className="w-16 h-16 text-pink-400 mx-auto mb-6 animate-bounce group-hover:scale-110 transition-transform" />
                  <p className="text-base font-bold text-white mb-2">Drag & drop your thumbnail image here</p>
                  <p className="text-sm text-slate-500">Accepts PNG, JPG, or WEBP. Max size 4MB.</p>
                </div>

                <div className="p-6 bg-zinc-900/50 rounded-xl space-y-3">
                  <p className="text-sm text-slate-300 font-bold mb-4">Simulator Scoring Report:</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500">Predicted Scroll Hook CTR:</span>
                    <span className="text-emerald-400 font-bold">11.4% (Top tier)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500">Luminance Contrast score:</span>
                    <span className="text-purple-400 font-bold">92 / 100</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500">Mobile Thumb Safe Zone:</span>
                    <span className="text-indigo-400 font-bold">98% Compliant</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT PAGE */}
        {activeTab === 'contact' && (
          <section className="py-16 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              
              {/* Left Column info */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider px-4 py-2 bg-pink-500/15 text-pink-300 border border-pink-500/20 rounded-full backdrop-blur-sm">
                    Initiate Onboarding
                  </span>
                  <h1 className="text-4xl sm:text-6xl font-black text-white mt-6 mb-8">
                    Let's Build <br />
                    <span className="relative inline-block">
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">
                        Something Viral.
                      </span>
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-sm" />
                    </span>
                  </h1>
                  <p className="text-slate-400 leading-relaxed text-lg mb-12">
                    Ready to scale your organic channels? Complete the onboarding brief and our creative team will formulate a customized visual blueprint.
                  </p>
                </div>

                {/* Contact info list */}
                <div className="space-y-6">
                  <div className="flex gap-4 items-center p-4 rounded-xl bg-zinc-900/40 border border-white/10 hover:border-pink-500/20 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-pink-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-bold uppercase">Send us an email</div>
                      <div className="text-base font-semibold text-white">hello@visualjoy.com</div>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center p-4 rounded-xl bg-zinc-900/40 border border-white/10 hover:border-pink-500/20 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-bold uppercase">Agency Headquarters</div>
                      <div className="text-base font-semibold text-white">Austin, TX | Los Angeles, CA</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column Form */}
              <div className="lg:col-span-7 bg-zinc-900/40 border border-white/10 rounded-[32px] p-8 sm:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/10 to-indigo-500/10 blur-2xl" />

                {contactSubmitted ? (
                  <div className="text-center py-16 space-y-6">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-black text-white">Brief Successfully Lodged!</h3>
                    <p className="text-slate-400 text-base max-w-sm mx-auto">
                      Our lead director will analyze your social footprint and contact you on Slack or email within exactly 12 hours.
                    </p>
                    <button 
                      onClick={() => setContactSubmitted(false)}
                      className="px-8 py-3 bg-white/10 hover:bg-white/15 text-white rounded-xl text-sm font-bold transition-all duration-300"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-slate-400 font-bold uppercase block mb-2">Your Name *</label>
                        <input 
                          type="text" 
                          required
                          placeholder="Alex Hormozi" 
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-pink-500 text-white placeholder:text-slate-600 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 font-bold uppercase block mb-2">Email Address *</label>
                        <input 
                          type="email" 
                          required
                          placeholder="alex@acme.com" 
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-pink-500 text-white placeholder:text-slate-600 transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs text-slate-400 font-bold uppercase block mb-2">Social Influence Handle</label>
                        <input 
                          type="text" 
                          placeholder="@creatorname" 
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-pink-500 text-white placeholder:text-slate-600 transition-all duration-300"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 font-bold uppercase block mb-2">Estimated View Metric</label>
                        <select 
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-pink-500 text-slate-400 transition-all duration-300"
                        >
                          <option>Under 10k monthly views</option>
                          <option>10k - 100k monthly views</option>
                          <option>100k - 1M monthly views</option>
                          <option>Over 1M monthly views</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-400 font-bold uppercase block mb-2">Project Objectives & Vision</label>
                      <textarea 
                        rows="4"
                        placeholder="Detail your goals... Is it Reels, UGC Ads, or scaling a financial YouTube channel?"
                        className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-pink-500 text-white placeholder:text-slate-600 transition-all duration-300 resize-none"
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-xl hover:shadow-pink-500/30 text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-[0.98]"
                    >
                      Transmit Creative Brief <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}

              </div>
            </div>
          </section>
        )}

      </main>

      {/* FOOTER SECTION */}
      <footer className="bg-zinc-950 border-t border-white/10 py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Branding Column */}
            <div className="space-y-6">
              <div 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={() => navigateTo('home')}
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-black text-white">
                  visual<span className="text-pink-500">joy</span>
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                Elite organic digital interventions, custom animated video editing, and paid social UGC scale systems for creators and modern commerce agencies.
              </p>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6">Quick Navigation</h4>
              <ul className="space-y-4 text-sm font-semibold text-slate-500">
                {['home', 'services', 'portfolio', 'pricing', 'ai-tools'].map((tab) => (
                  <li key={tab}>
                    <button 
                      onClick={() => navigateTo(tab)}
                      className="hover:text-white transition-colors uppercase tracking-wider"
                    >
                      {tab === 'portfolio' ? 'Showcase' : tab === 'ai-tools' ? 'Creator AI' : tab}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal / Resources */}
            <div>
              <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6">Agreements & Strategy</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund Guarantee</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Affiliate Creator Portal</a></li>
              </ul>
            </div>

            {/* Newsletter form column */}
            <div>
              <h4 className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-6">Weekly Retention Insights</h4>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Receive the exactly 3 highest-converting script hooks used on social feeds every Thursday morning.
              </p>
              {newsletterSubmitted ? (
                <p className="text-sm text-emerald-400 font-bold">Successfully subscribed!</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setNewsletterSubmitted(true); }} className="flex gap-2">
                  <input 
                    type="email" 
                    required
                    placeholder="Enter email" 
                    className="flex-1 bg-zinc-900 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-pink-500 text-white placeholder:text-slate-600"
                  />
                  <button type="submit" className="px-6 py-3 bg-pink-600 text-white rounded-lg text-sm font-bold hover:bg-pink-500 transition-all duration-300">
                    Join
                  </button>
                </form>
              )}
            </div>

          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <span className="text-xs text-slate-600 font-semibold uppercase tracking-wider">
              © 2026 VisualJoy Agency Ltd. All rights reserved globally.
            </span>
            <span className="text-xs text-slate-600 font-mono">
              Designed for high conversion and optimal algorithmic score.
            </span>
          </div>
        </div>
      </footer>

      {/* FLOATING CHATBOT WIDGET */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        
        {/* Chat window panel */}
        {isChatOpen && (
          <div className="w-80 sm:w-96 bg-zinc-900 border border-white/15 rounded-2xl shadow-2xl overflow-hidden mb-4 animate-in slide-in-from-bottom-5 flex flex-col h-[450px]">
            
            {/* Chat header */}
            <div className="bg-gradient-to-r from-pink-500 to-purple-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white uppercase">JoyAI Assistant</div>
                  <div className="text-[10px] text-pink-200">System Online</div>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat messages viewport */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-sm bg-black/40">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-xl max-w-[80%] leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-100 border border-pink-500/30' 
                      : 'bg-zinc-800 text-slate-200 border border-white/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-zinc-800 text-slate-400 p-4 rounded-xl border border-white/5 flex gap-1.5 items-center">
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Chat input footer */}
            <form onSubmit={handleSendMessage} className="p-4 bg-zinc-950 border-t border-white/10 flex gap-2">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about pricing or hooks..."
                className="flex-1 bg-zinc-900 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-500 placeholder:text-slate-500"
              />
              <button 
                type="submit"
                className="p-2.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg text-white hover:opacity-90 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        )}

        {/* Floating Bubble Trigger */}
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-pink-500/50 relative group"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
          <MessageSquare className="w-7 h-7 text-white relative z-10" />
        </button>

      </div>

    </div>
  );
}