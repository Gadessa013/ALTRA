import React, { useState, useEffect } from 'react';
import { 
  Layers, 
  Globe, 
  ChevronRight, 
  CheckCircle2, 
  Mail, 
  Github, 
  Twitter, 
  Linkedin,
  Menu,
  X,
  ArrowRight,
  Activity,
  Zap,
  Code, 
  BrainCircuit,
  Palette,
  Database,
  Cpu,
  Layout,
  Smartphone,
  ExternalLink,
  ArrowDown,
  ShieldCheck,
  ZapIcon,
  Scaling,
  Box,
  Search,
  PenTool,
  Terminal,
  Rocket,
  Users,
  Monitor,
  UserCircle,
  Target,
  Eye,
  ShieldAlert,
  FileText,
  Plus,
  Minus,
  Phone,
  TerminalIcon
} from 'lucide-react';

/**
 * STATIC DATA ARRAYS
 */

const team = [
  { 
    name: "John Dereck S. Timbreza", 
    role: "Full Stack Developer", 
    specialties: ["Computer Engineer", "System Specialist", "Data Analyst", "A.I. Engineer"],
    initials: "JT"
  },
  { 
    name: "Jericho S. Alcazar", 
    role: "Data Analyst", 
    specialties: ["Computer Engineer", "Fullstack Developer", "System Specialist", "A.I. Engineer"],
    initials: "JA"
  },
  { 
    name: "George Seth Reodique", 
    role: "Multimedia Operations Lead", 
    specialties: ["Social Media Manager", "Photographer & Videographer", "Inquiry Specialist"],
    initials: "GR"
  },
  { 
    name: "Ryann Joshua Lleno", 
    role: "Business Analyst", 
    specialties: ["I.T. Professional", "Research & Data Analyst", "Prompt Engineer", "System Specialist"],
    initials: "RL"
  },
  { 
    name: "Lovely Joy Arcilla", 
    role: "Design & Creative Lead", 
    specialties: ["Graphic Artist", "Visual Asset Engineer", "Virtual Assistant", "Ad Specialist"],
    initials: "LJ"
  },
  { 
    name: "Jason Millena", 
    role: "Consultant", 
    specialties: ["Strategic Partnerships Lead", "Business Analyst", "Web Developer", "Lead Generation Specialist"],
    initials: "JM"
  }
];

const services = [
  { 
    title: "Business Websites", 
    desc: "Professional, fast-loading websites built to showcase your brand and convert visitors into customers.", 
    icon: <Layout size={32}/>, 
    span: "col-span-1 md:col-span-2",
    type: "web",
    status: "RENDER_CORE: ACTIVE"
  },
  { 
    title: "Custom Web Apps", 
    desc: "Internal tools and client portals designed to streamline your business operations and data.", 
    icon: <Smartphone size={32}/>, 
    span: "col-span-1",
    type: "app",
    status: "STACK: REACT/NODE"
  },
  { 
    title: "Task Automation", 
    desc: "Automating repetitive workflows to save your team hours of manual data entry every week.", 
    icon: <Cpu size={32}/>, 
    span: "col-span-1",
    type: "auto",
    status: "LOG_EXEC: 0ms"
  },
  { 
    title: "Digital Transformation", 
    desc: "Helping established small businesses modernize their legacy systems for the digital age.", 
    icon: <Globe size={32}/>, 
    span: "col-span-1 md:col-span-2",
    type: "trans",
    status: "MIGRATE_PRTCL: v4"
  }
];

const advantages = [
  { label: "PARTNERSHIP", title: "Dedicated Team", desc: "You work directly with our developers and specialists. No middlemen, just results.", icon: <Users size={24}/> },
  { label: "EFFICIENCY", title: "Smart Spend", desc: "We focus on high-impact solutions that provide real ROI for growing businesses.", icon: <ZapIcon size={24}/> },
  { label: "RELIABILITY", title: "Rock Solid", desc: "Every project is built with maintenance and stability in mind, so your business stays online.", icon: <ShieldCheck size={24}/> },
  { label: "AGILITY", title: "Fast Pivots", desc: "As a startup, we understand the need for speed. We ship features in days, not months.", icon: <Rocket size={24}/> }
];

const techStacks = [
  { name: "Core Tech", items: ["React", "Node.js", "Python", "Tailwind CSS", "TypeScript", "Database"], icon: <Code size={20}/>, color: "from-cyan-500/10 to-blue-600/10" },
  { name: "Modern Tools", items: ["Gemini", "OpenAI", "Stripe", "n8n", "Vercel", "AWS"], icon: <BrainCircuit size={20}/>, color: "from-purple-500/10 to-indigo-600/10" },
  { name: "Design Ready", items: ["Figma", "Canva", "After Effects", "Webflow", "Spline"], icon: <Palette size={20}/>, color: "from-orange-500/10 to-red-600/10" }
];

const processSteps = [
  { title: "Discovery Call", label: "STEP_01", desc: "We meet to discuss your business pain points and define clear objectives for your digital solution.", icon: <Search className="text-cyan-500" size={24} /> },
  { title: "Solution Blueprint", label: "STEP_02", desc: "We map out a lean, effective technical plan tailored to your specific budget and timeline.", icon: <PenTool className="text-cyan-500" size={24} /> },
  { title: "Active Build", label: "STEP_03", desc: "Our dev team builds your solution with frequent updates, ensuring the product evolves with your feedback.", icon: <Terminal className="text-cyan-500" size={24} /> },
  { title: "Handover & Support", label: "STEP_04", desc: "We launch your project and provide the training or support needed to keep it running smoothly.", icon: <Rocket className="text-cyan-500" size={24} /> }
];

const projects = [
  { title: "Nexus_Finance", category: "Internal Tooling", tag: "PROJECT_0x01" },
  { title: "Ethereal_Shop", category: "Retail Presence", tag: "PROJECT_0x02" },
  { title: "Core_Automate", category: "CRM Integration", tag: "PROJECT_0x03" },
  { title: "Aura_Dashboard", category: "Client Portal", tag: "PROJECT_0x04" }
];

const faqs = [
  {
    q: "What types of businesses do you typically work with?",
    a: "We specialize in Small and Medium Businesses (SMBs) that need professional digital infrastructure. Whether you are a local service provider needing automation or a growing startup requiring a bespoke web app, we scale our solutions to fit your current size while preparing for your future growth."
  },
  {
    q: "How is working with Altra different from a large agency?",
    a: "You work directly with our specialists. We remove the layers of project managers and salespeople, ensuring that your vision is translated into precise solutions. This boutique approach allows for faster pivots and a deeper understanding of your specific business logic."
  },
  {
    q: "What is the typical timeline for a precision project?",
    a: "Because we operate as an agile team, we often ship core features in days rather than months. A standard business website might take 2-3 weeks, while a more complex custom application usually ranges from 6-10 weeks depending on the technical depth required."
  },
  {
    q: "Do you provide long-term maintenance and support?",
    a: "Yes. We architect our systems for stability, but we also offer ongoing support to ensure your digital core remains updated and secure. Our handover process includes detailed documentation, and we are always just a direct message away for further refinements."
  },
  {
    q: "Can you help modernize our existing legacy systems?",
    a: "Absolutely. Digital transformation is one of our core modules. We specialize in taking older business processes—like manual spreadsheets or outdated websites—and rebuilding them into modern, fast, and scalable technical assets."
  }
];

/**
 * HELPER COMPONENTS
 */

const AltraLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <path 
      d="M12 4L3 20H18M21 20L12 4" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    <path 
      d="M9 15H15" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      opacity="0.5"
    />
  </svg>
);

const TechLogo = ({ name, className }) => {
  const icons = {
    react: (
      <g>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 12 12)" />
      </g>
    ),
    node: <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>,
    tailwind: <path d="M12 13C12 13 14 10 17 10C20 10 22 12 22 12C22 12 20 14 17 14C14 14 12 11 12 11C12 11 10 14 7 14C4 14 2 12 2 12C2 12 4 10 7 10C10 10 12 13 12 13Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>,
    python: <path d="M12 2C9.5 2 7.5 3.5 7.5 6V7.5H12V9H6V14C6 16.5 8 18.5 10.5 18.5H12V20C12 22 14 22 16.5 22C19 22 21 20 21 17.5V16H16.5V14.5H22V9C22 6.5 20 4.5 17.5 4.5H16V2.5C16 2 14.5 2 12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>,
    database: (
      <g>
        <ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M3 5V19C3 20.6569 7.02944 22 12 22C16.9706 22 21 20.6569 21 19V5" stroke="currentColor" strokeWidth="1.5"/>
      </g>
    ),
    ai: <path d="M12 2L2 7L12 12L22 7L12 2ZM2 17L12 22L22 17M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5"/>
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      {icons[name.toLowerCase()] || <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>}
    </svg>
  );
};

/**
 * MAIN APP COMPONENT
 */

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTeamOpen, setIsTeamOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const theme = {
    bg: darkMode ? 'bg-[#050505]' : 'bg-[#F1F5F9]', // Slightly deeper slate for light mode to show glass better
    text: darkMode ? 'text-zinc-100' : 'text-slate-900',
    textMuted: darkMode ? 'text-zinc-500' : 'text-slate-500',
    border: darkMode ? 'border-white/10' : 'border-indigo-200/50',
    card: darkMode 
      ? 'bg-white/[0.03] backdrop-blur-2xl border-white/10 shadow-2xl hover:bg-white/[0.06]' 
      : 'bg-white/70 backdrop-blur-xl border-indigo-100 shadow-[0_10px_40px_rgba(79,70,229,0.06)] hover:bg-white/90',
    tag: darkMode ? 'bg-white/5 text-cyan-400 border-white/10' : 'bg-indigo-50 text-indigo-700 border-indigo-100 shadow-sm',
    nav: darkMode 
      ? (isScrolled ? 'bg-[#050505]/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent') 
      : (isScrolled ? 'bg-white/80 backdrop-blur-md border-b border-indigo-100 shadow-sm' : 'bg-transparent'),
    shapeStroke: darkMode ? 'stroke-white/10' : 'stroke-indigo-600/10'
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 ${theme.bg} ${theme.text} font-sans selection:bg-cyan-500/30 overflow-x-hidden relative ${!mobileMenuOpen ? 'cursor-none' : ''}`}>
      
      {/* GLOBAL STYLES & HUD TEXTURES */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes subtle-glitch {
          0% { opacity: 0.1; }
          50% { opacity: 0.2; }
          100% { opacity: 0.1; }
        }
        .animate-float-slow { animation: float 20s ease-in-out infinite; }
        .animate-float-slower { animation: float 28s ease-in-out infinite reverse; }

        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { 
          background: ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(79,70,229,0.2)'}; 
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover { background: #4f46e5; }

        .modal-active { animation: modalIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        
        .grid-pattern {
          background-image: radial-gradient(${darkMode ? 'rgba(255,255,255,0.05)' : 'rgba(79,70,229,0.07)'} 1px, transparent 1px);
          background-size: 30px 30px;
        }

        .grain-texture {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
          opacity: ${darkMode ? '0.04' : '0.03'};
          pointer-events: none;
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* NOISE & HUD ACCENTS */}
      <div className="fixed inset-0 grain-texture z-[1]"></div>
      
      {/* CORNER CROSSHAIRS */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
        {/* Top Left */}
        <div className={`absolute top-10 left-10 w-8 h-8 border-t border-l ${darkMode ? 'border-white' : 'border-indigo-600'}`}></div>
        <div className={`absolute top-11 left-11 font-mono text-[8px] font-black ${darkMode ? 'text-white' : 'text-indigo-600'}`}>44.02 // 12.01</div>
        {/* Top Right */}
        <div className={`absolute top-10 right-10 w-8 h-8 border-t border-r ${darkMode ? 'border-white' : 'border-indigo-600'}`}></div>
        {/* Bottom Left */}
        <div className={`absolute bottom-10 left-10 w-8 h-8 border-b border-l ${darkMode ? 'border-white' : 'border-indigo-600'}`}></div>
        {/* Bottom Right */}
        <div className={`absolute bottom-10 right-10 w-8 h-8 border-b border-r ${darkMode ? 'border-white' : 'border-indigo-600'}`}></div>
        
        {/* SIDE MEASUREMENT TICKS */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 opacity-30">
          {[...Array(12)].map((_, i) => (
            <div key={i} className={`h-px ${i % 4 === 0 ? (darkMode ? 'w-4 bg-cyan-500' : 'w-4 bg-indigo-500') : (darkMode ? 'w-2 bg-white/40' : 'w-2 bg-indigo-900/40')}`}></div>
          ))}
        </div>
      </div>

      {/* SYSTEM MODALS */}
      {(isTeamOpen || isPrivacyOpen || isTermsOpen) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/80 backdrop-blur-xl transition-all duration-500">
          <div className={`w-full max-w-5xl rounded-3xl border overflow-hidden shadow-2xl modal-active ${darkMode ? 'bg-zinc-900 border-white/10' : 'bg-white border-indigo-200'}`}>
            <div className={`px-4 sm:px-6 py-4 border-b flex items-center justify-between font-mono text-[10px] sm:text-xs font-black uppercase tracking-widest ${theme.border} ${darkMode ? 'bg-black/50' : 'bg-indigo-50/50'}`}>
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/50"></div>
                  <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/50"></div>
                </div>
                <span className="opacity-40 ml-2 sm:ml-4 overflow-hidden text-ellipsis whitespace-nowrap max-w-[150px] sm:max-w-none">
                  {isTeamOpen ? 'Directory / ALTRA_TEAM.exe' : isPrivacyOpen ? 'Protocol / PRIVACY_POLICY.txt' : 'Protocol / TERMS_OF_ENGAGEMENT.sys'}
                </span>
              </div>
              <button onClick={() => { setIsTeamOpen(false); setIsPrivacyOpen(false); setIsTermsOpen(false); }} className="hover:text-red-500 transition-colors p-1"><X size={18} /></button>
            </div>
            <div className="p-5 sm:p-8 md:p-12 overflow-y-auto max-h-[75vh]">
              {isTeamOpen && (
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  {team.map((member, i) => (
                    <div key={i} className={`p-5 sm:p-6 rounded-2xl sm:rounded-3xl border flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start transition-all hover:border-cyan-500/50 ${theme.card} ${theme.border}`}>
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-indigo-600/20 flex items-center justify-center text-cyan-500 font-mono font-black text-lg border border-cyan-500/30 flex-shrink-0">{member.initials}</div>
                      <div className="space-y-3 text-center sm:text-left">
                        <div>
                          <h3 className="text-base sm:text-lg font-black uppercase tracking-tight leading-tight">{member.name}</h3>
                          <p className="text-[9px] sm:text-[10px] font-mono font-bold text-cyan-500 mt-1 uppercase tracking-widest">{member.role}</p>
                        </div>
                        <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                          {member.specialties.map((spec, j) => (
                            <span key={j} className={`text-[8px] sm:text-[9px] font-mono font-black border px-2 py-0.5 rounded opacity-60 ${darkMode ? 'border-white/5 bg-white/5' : 'border-indigo-100 bg-indigo-100/50'}`}>{spec.toUpperCase()}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {(isPrivacyOpen || isTermsOpen) && (
                <div className="space-y-6 sm:space-y-8 font-medium leading-relaxed opacity-80">
                   <div className="flex items-center gap-4 sm:gap-6 mb-4 sm:mb-6">
                      {isPrivacyOpen ? <ShieldCheck size={32} className="text-cyan-500" /> : <FileText size={32} className="text-cyan-500" />}
                      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight italic">
                        {isPrivacyOpen ? 'Privacy Protocol v2.1' : 'Engagement Terms'}
                      </h2>
                   </div>
                   <p className="text-base sm:text-lg">
                    {isPrivacyOpen 
                      ? "At ALTRA, we treat your business data as a high-stakes technical asset. We do not engage in broad-spectrum data mining. Any information shared during our 'Dialogue' is stored with zero-trust encryption protocols." 
                      : "Engagement with ALTRA is defined as a technical partnership. We build 'with you,' meaning success is dependent on the shared clarity of the project blueprint. Timeline precision is maintained via agile sprints."
                    }
                   </p>
                </div>
              )}
              <div className="mt-8 sm:mt-12 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-dashed border-cyan-500/20 text-center">
                <p className="font-mono text-[9px] sm:text-[10px] opacity-40 uppercase font-black tracking-[0.3em]">ALTRA CORE SYSTEMS // ARCHITECTING FUTURES</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CURSOR */}
      <div className="fixed w-8 h-8 pointer-events-none z-[9999] mix-blend-difference hidden md:block" style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%)' }}>
        <div className="absolute top-1/2 left-0 w-full h-px bg-white/50"></div>
        <div className="absolute left-1/2 top-0 w-px h-full bg-white/50"></div>
        <div className={`absolute inset-0 border border-white/20 transition-all duration-300 ${isHovering ? 'scale-150 rotate-45 border-cyan-400' : 'scale-100'}`}></div>
      </div>

      {/* BACKGROUND SHAPES & GRID */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden grid-pattern">
        {/* Ambient Glows - Made more prominent in Light Mode for depth */}
        <div className={`absolute top-[-10%] left-[-10%] w-[50vw] h-[50vh] blur-[120px] rounded-full animate-float-slow transition-opacity duration-1000 ${darkMode ? 'bg-cyan-500/5' : 'bg-cyan-200/20'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vh] blur-[120px] rounded-full animate-float-slower transition-opacity duration-1000 ${darkMode ? 'bg-indigo-500/5' : 'bg-indigo-300/20'}`}></div>

        <svg className="w-full h-full" viewBox="0 0 1400 1000">
           <circle cx="10%" cy="20%" r="120" fill="none" className={`${theme.shapeStroke} animate-float-slow`} strokeWidth="1" strokeDasharray="15 5" />
           <rect x="75%" y="15%" width="200" height="200" fill="none" className={`${theme.shapeStroke} animate-float-slower`} strokeWidth="1" transform="rotate(35)" />
           <path d="M400,100 L500,300 L300,300 Z" fill="none" className={`${theme.shapeStroke} animate-float-slow`} strokeWidth="1" />
           <rect x="20%" y="65%" width="450" height="280" fill="none" className={`${theme.shapeStroke}`} strokeWidth="0.5" />
           <circle cx="85%" cy="80%" r="200" fill="none" className={`${theme.shapeStroke}`} strokeWidth="0.5" />
        </svg>
      </div>

      {/* NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${theme.nav} ${isScrolled ? 'py-3 sm:py-4' : 'py-5 sm:py-8'}`}>
        <div className="max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 flex justify-between items-center">
          <div className="flex items-center gap-3 sm:gap-4 group" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center text-white p-2 md:p-2.5 shadow-xl shadow-cyan-500/20 group-hover:rotate-12 transition-transform">
              <AltraLogo className="w-full h-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono tracking-[0.2em] sm:tracking-[0.3em] text-base sm:text-lg md:text-xl font-black italic uppercase">Altra</span>
              <span className="text-[7px] sm:text-[8px] md:text-[10px] font-mono tracking-widest opacity-40 -mt-1 uppercase font-black">SOLUTIONS_LAB_v1.3</span>
            </div>
          </div>

          <div className="hidden lg:flex gap-12 items-center">
            <div className={`flex gap-10 text-[11px] font-mono uppercase tracking-[0.3em] font-black ${theme.textMuted}`}>
              <a href="#vantage" className="hover:text-cyan-500 transition-colors">About</a>
              <a href="#services" className="hover:text-cyan-500 transition-colors">Services</a>
              <button onClick={() => setIsTeamOpen(true)} className="hover:text-cyan-500 transition-colors uppercase">Team</button>
              <a href="#tech" className="hover:text-cyan-500 transition-colors">Tools</a>
              <a href="#faq" className="hover:text-cyan-500 transition-colors">FAQ</a>
            </div>
            <button onClick={() => setDarkMode(!darkMode)} className={`p-3 rounded-xl border transition-all ${theme.border} ${theme.card}`} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
              <div className={`w-3.5 h-3.5 rounded-full transition-all duration-500 shadow-inner ${darkMode ? 'bg-cyan-400 shadow-[0_0_15px_cyan]' : 'bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.5)]'}`}></div>
            </button>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-2 relative z-[60]" aria-label="Toggle Menu">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className={`lg:hidden fixed inset-0 z-50 p-6 pt-24 sm:p-8 sm:pt-32 ${theme.bg} border-t ${theme.border} flex flex-col gap-6 sm:gap-8 overflow-y-auto`}>
            <div className="flex flex-col gap-6 sm:gap-8 text-2xl sm:text-3xl font-black uppercase italic tracking-tighter">
              <a href="#vantage" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <button className="text-left" onClick={() => { setIsTeamOpen(true); setMobileMenuOpen(false); }}>Team</button>
              <a href="#tech" onClick={() => setMobileMenuOpen(false)}>Tools</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <div className="h-px w-full bg-indigo-500/10 my-2"></div>
              <button onClick={() => { setDarkMode(!darkMode); setMobileMenuOpen(false); }} className="text-left flex items-center justify-between">
                <span className="text-lg opacity-40 font-mono tracking-widest">{darkMode ? 'LIGHT_MODE' : 'DARK_MODE'}</span>
                <div className={`w-6 h-6 rounded-full border-2 ${darkMode ? 'bg-cyan-400 border-white/20' : 'bg-indigo-600 border-indigo-900/20'}`}></div>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-20 md:pt-64 md:pb-48 px-5 sm:px-6 md:px-10 min-h-screen flex items-center">
        <div className="max-w-[1440px] mx-auto w-full relative z-10">
          <div className={`inline-flex items-center gap-3 sm:gap-4 border px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 rounded-full text-[9px] sm:text-[10px] md:text-sm font-mono font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-8 sm:mb-10 md:mb-14 ${theme.tag}`}>
            <span className={`w-2 md:w-2.5 h-2 md:h-2.5 rounded-full animate-pulse ${darkMode ? 'bg-cyan-500' : 'bg-indigo-600'}`}></span>
            Operational_Status: Ready
          </div>
          <h1 className="text-[12vw] sm:text-7xl md:text-[120px] lg:text-[140px] font-black tracking-tighter mb-10 md:mb-20 leading-[0.95] md:leading-[0.78] uppercase relative">
            Precision <br />
            <span className={`bg-clip-text text-transparent bg-gradient-to-r transition-all duration-1000 ${darkMode ? 'from-cyan-400 via-white to-purple-400' : 'from-indigo-600 via-slate-800 to-indigo-950'}`}>Solutions.</span>
          </h1>
          <div className="grid lg:grid-cols-12 gap-8 md:gap-20 items-end">
            <div className="lg:col-span-7">
              <p className={`text-lg sm:text-xl md:text-2xl lg:text-3xl leading-[1.3] md:leading-[1.4] font-medium tracking-normal opacity-90 ${theme.text}`}>
                We are a dedicated team of specialists building precision-engineered digital assets for growing businesses. Accurate, effective, and built to scale.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:items-end">
              <a href="#contact" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)} className="flex items-center gap-5 sm:gap-8 group font-mono text-sm sm:text-base md:text-lg font-black uppercase tracking-[0.2em] sm:tracking-[0.3em]">
                <span className={`w-14 h-14 sm:w-16 sm:h-16 md:w-24 md:h-24 rounded-xl sm:rounded-[1.5rem] md:rounded-[2.5rem] border flex items-center justify-center transition-all group-hover:bg-cyan-500 group-hover:border-cyan-500 group-hover:text-black group-hover:-rotate-45 ${theme.border} ${theme.card}`}><ArrowRight className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10"/></span>
                Inquire_Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE ALTRA */}
      <section id="vantage" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t relative overflow-hidden ${theme.border}`}>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 md:gap-24 items-center">
            <div className="space-y-6 sm:space-y-8 md:space-y-12 text-center lg:text-left">
              <div className="font-mono text-[9px] sm:text-[10px] md:text-sm font-black text-indigo-500 tracking-[0.4em] sm:tracking-[0.5em] uppercase italic">The_Difference</div>
              <h2 className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">Why Altra?</h2>
              <p className={`text-base sm:text-lg md:text-3xl leading-relaxed font-medium opacity-80 ${theme.text}`}>We act as your in-house technical partner. We focus on building what you actually need to grow, avoiding unnecessary complexity.</p>
              <div className="pt-2 sm:pt-4">
                <button onClick={() => setIsTeamOpen(true)} className={`inline-flex items-center gap-4 sm:gap-6 px-6 py-4 sm:px-8 sm:py-5 md:px-10 md:py-6 rounded-xl sm:rounded-2xl md:rounded-3xl font-mono text-[9px] sm:text-[10px] md:text-sm font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] transition-all border ${darkMode ? 'bg-cyan-500 border-cyan-500 text-black hover:bg-transparent hover:text-cyan-400' : 'bg-slate-900 border-slate-900 text-white hover:bg-transparent hover:text-slate-900 shadow-xl shadow-indigo-500/10'}`}>Meet_The_Team.txt <ChevronRight size={16}/></button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {advantages.map((adv, i) => (
                <div key={i} className={`p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] border transition-all group ${theme.card} ${theme.border} hover:border-indigo-400`}>
                  <div className="font-mono text-[8px] sm:text-[9px] font-black tracking-[0.3em] sm:tracking-[0.4em] opacity-30 mb-5 md:mb-6 italic uppercase">{adv.label}</div>
                  <div className={`p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl md:rounded-2xl w-fit mb-5 md:mb-6 transition-all ${darkMode ? 'bg-white/5 text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black' : 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white shadow-inner'}`}>{adv.icon}</div>
                  <h3 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight mb-2 sm:mb-3 break-words">{adv.title}</h3>
                  <p className="text-[12px] sm:text-[13px] md:text-sm leading-relaxed opacity-60 font-medium">{adv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section id="mission" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t relative overflow-hidden ${theme.border} ${darkMode ? 'bg-cyan-950/5' : 'bg-indigo-100/30'}`}>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 sm:gap-16 md:gap-24 items-start">
            <div className="lg:col-span-4 text-center lg:text-left">
              <div className="font-mono text-[9px] sm:text-[10px] md:text-sm font-black text-indigo-500 mb-5 sm:mb-8 tracking-[0.4em] sm:tracking-[0.5em] uppercase italic">Nucleus_Protocol</div>
              <h2 className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-[0.95] md:leading-[0.9] mb-8 sm:mb-12">Mission <br className="hidden lg:block" />& Vision</h2>
              <div className="max-w-xs mx-auto lg:mx-0 mt-4 sm:mt-8">
                <p className={`text-base sm:text-lg md:text-2xl leading-relaxed font-medium italic opacity-70 ${darkMode ? 'text-cyan-400' : 'text-indigo-600'}`}>"Precision engineering is a dialogue—we build with you to ensure long-term stability."</p>
              </div>
            </div>
            <div className="lg:col-span-8 grid md:grid-cols-2 gap-6 sm:gap-10 md:gap-16">
              <div className={`p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] border transition-all relative group ${theme.card} ${theme.border} hover:border-indigo-300`}>
                <div className="absolute top-8 right-8 sm:top-10 sm:right-10 opacity-10"><Target size={48} className="md:w-16 md:h-16" /></div>
                <div className="font-mono text-[8px] sm:text-[9px] md:text-xs font-black text-indigo-500 mb-4 sm:mb-6 tracking-[0.3em] sm:tracking-[0.4em] uppercase">The_Mission</div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-4 sm:mb-6 uppercase tracking-tight">Empowering Growth</h3>
                <p className={`text-base sm:text-lg leading-relaxed opacity-70 font-medium ${theme.text}`}>Our mission is to provide small and medium businesses with the technical leverage they need to compete. We bridge the gap between complex engineering and practical solutions.</p>
              </div>
              <div className={`p-8 sm:p-12 rounded-[2.5rem] sm:rounded-[3.5rem] border transition-all relative group ${theme.card} ${theme.border} hover:border-indigo-300`}>
                <div className="absolute top-8 right-8 sm:top-10 sm:right-10 opacity-10"><Eye size={48} className="md:w-16 md:h-16" /></div>
                <div className="font-mono text-[8px] sm:text-[9px] md:text-xs font-black text-indigo-500 mb-4 sm:mb-6 tracking-[0.3em] sm:tracking-[0.4em] uppercase">The_Vision</div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-4 sm:mb-6 uppercase tracking-tight">Digital Stability</h3>
                <p className={`text-base sm:text-lg leading-relaxed opacity-70 font-medium ${theme.text}`}>We envision a landscape where every growing enterprise has access to stable, high-performance infrastructure. We aim to be your primary architectural partner.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section id="services" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t relative overflow-hidden ${theme.border}`}>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="mb-12 sm:mb-20 md:mb-32">
            <div className="font-mono text-[9px] sm:text-[10px] md:text-sm font-black text-indigo-600 mb-5 sm:mb-6 md:mb-8 tracking-[0.4em] sm:tracking-[0.5em] uppercase italic">Service_List</div>
            <h2 className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-none">How we help</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {services.map((service, i) => (
              <div key={i} className={`p-8 sm:p-10 md:p-14 rounded-2xl sm:rounded-[2.5rem] md:rounded-[3.5rem] border transition-all relative group overflow-hidden flex flex-col justify-between min-h-[350px] sm:min-h-[400px] md:min-h-[450px] ${service.span} ${theme.card} ${theme.border} hover:border-indigo-400`}>
                
                {/* TECHNICAL DECORATIONS */}
                {service.type === 'web' && (
                  <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity ${darkMode ? 'opacity-[0.03] group-hover:opacity-[0.07]' : 'opacity-[0.06] group-hover:opacity-[0.1]'}`}>
                    <svg className="absolute -right-10 -bottom-10 w-2/3 h-full" viewBox="0 0 400 400" fill="none">
                       <rect x="50" y="50" width="300" height="200" rx="10" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" />
                       <circle cx="70" cy="70" r="5" fill="currentColor" />
                       <circle cx="85" cy="70" r="5" fill="currentColor" />
                       <circle cx="100" cy="70" r="5" fill="currentColor" />
                       <line x1="50" y1="90" x2="350" y2="90" stroke="currentColor" strokeWidth="1" />
                       <rect x="70" y="110" width="100" height="10" rx="2" fill="currentColor" />
                       <rect x="70" y="130" width="260" height="60" rx="5" stroke="currentColor" strokeWidth="1" />
                       <text x="360" y="380" className="font-mono text-[10px] fill-current" textAnchor="end">[ ARCH_GUIDE_V2.0 ]</text>
                    </svg>
                  </div>
                )}

                {service.type === 'app' && (
                  <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity ${darkMode ? 'opacity-[0.03] group-hover:opacity-[0.07]' : 'opacity-[0.06] group-hover:opacity-[0.1]'}`}>
                    <svg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full" viewBox="0 0 400 400" fill="none">
                      <rect x="100" y="100" width="200" height="200" rx="20" stroke="currentColor" strokeWidth="1" />
                      <path d="M120 150 H280 M120 180 H240 M120 210 H260" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                      <circle cx="200" cy="260" r="15" stroke="currentColor" strokeWidth="1" />
                    </svg>
                  </div>
                )}

                {service.type === 'auto' && (
                  <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity ${darkMode ? 'opacity-[0.03] group-hover:opacity-[0.07]' : 'opacity-[0.06] group-hover:opacity-[0.1]'}`}>
                    <svg className="absolute -right-10 top-1/2 -translate-y-1/2 w-1/2 h-full" viewBox="0 0 200 400" fill="none">
                       <path d="M20,50 L150,50 L150,150 L20,150 Z" stroke="currentColor" strokeWidth="1" />
                       <path d="M150,100 L180,100 L180,300 L150,300" stroke="currentColor" strokeWidth="1" />
                       <circle cx="20" cy="50" r="4" fill="currentColor" />
                       <circle cx="150" cy="150" r="4" fill="currentColor" />
                       <text x="10" y="380" className="font-mono text-[8px] fill-current rotate-90">EXECUTION_FLOW_NODE_09</text>
                    </svg>
                  </div>
                )}

                {service.type === 'trans' && (
                  <div className={`absolute inset-0 pointer-events-none overflow-hidden transition-opacity ${darkMode ? 'opacity-[0.03] group-hover:opacity-[0.07]' : 'opacity-[0.06] group-hover:opacity-[0.1]'}`}>
                    <svg className="absolute -right-20 -top-20 w-1/2 h-full rotate-12" viewBox="0 0 400 400" fill="none">
                       <path d="M50,350 Q200,350 200,200 T350,50" stroke="currentColor" strokeWidth="2" strokeDasharray="15 8" />
                       <rect x="180" y="180" width="40" height="40" rx="8" fill="currentColor" opacity="0.3" />
                       <circle cx="50" cy="350" r="10" fill="currentColor" />
                       <circle cx="350" cy="50" r="10" fill="currentColor" />
                       <text x="230" y="205" className="font-mono text-[10px] fill-current italic">MIGRATION_PATH</text>
                    </svg>
                  </div>
                )}

                {/* STATUS MARKER */}
                <div className={`absolute bottom-10 right-10 md:right-14 font-mono text-[8px] tracking-[0.5em] font-black select-none uppercase group-hover:opacity-30 transition-opacity hidden sm:block ${darkMode ? 'opacity-[0.1]' : 'opacity-[0.2]'}`}>
                  {service.status || 'SYS_LOAD: OPTIMAL'}
                </div>

                <div className="absolute top-8 sm:top-10 right-10 sm:right-12 font-mono text-[9px] sm:text-[10px] md:text-sm opacity-20 tracking-[0.2em] sm:tracking-[0.3em] font-black uppercase italic">SVC_0{i+1}</div>
                <div className={`p-4 sm:p-5 md:p-6 w-fit rounded-xl sm:rounded-2xl md:rounded-3xl transition-all shadow-xl mb-8 sm:mb-10 md:mb-12 relative z-10 ${darkMode ? 'bg-white/5 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black shadow-cyan-500/10' : 'bg-indigo-600 text-white group-hover:bg-indigo-700 shadow-indigo-500/20'}`}>{service.icon}</div>
                <div className="relative z-10">
                  <h3 className="text-2xl sm:text-3xl md:text-5xl font-black mb-4 sm:mb-6 md:mb-8 uppercase tracking-tighter group-hover:text-indigo-600 transition-colors break-words">{service.title}</h3>
                  <p className={`text-base sm:text-lg md:text-xl leading-relaxed opacity-70 font-medium ${theme.text}`}>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE TOOLKIT */}
      <section id="tech" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t ${theme.border} ${darkMode ? 'bg-cyan-900/[0.03]' : 'bg-indigo-900/[0.03]'}`}>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="mb-12 sm:mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl text-center md:text-left">
               <div className="font-mono text-[9px] sm:text-[10px] md:text-sm font-black text-indigo-500 mb-5 sm:mb-6 md:mb-8 tracking-[0.4em] sm:tracking-[0.5em] uppercase italic">The_Arsenal</div>
               <h2 className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-none mb-4">The Toolkit</h2>
               <p className="text-sm sm:text-base md:text-lg opacity-60 font-medium">Reliable technologies we use to build stable business solutions.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {techStacks.map((stack, i) => (
              <div key={i} className={`p-6 sm:p-8 md:p-12 rounded-2xl sm:rounded-[2.5rem] md:rounded-[3.5rem] border transition-all relative overflow-hidden group shadow-2xl flex flex-col min-h-full ${theme.card} ${theme.border} hover:border-indigo-400`}>
                <div className="flex items-center gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12 relative z-10">
                   <div className={`p-2.5 sm:p-3 md:p-4 rounded-lg sm:rounded-xl shadow-xl ${darkMode ? 'bg-white/5 text-cyan-400' : 'bg-white text-indigo-600 shadow-indigo-200'}`}>{stack.icon}</div>
                   <h3 className="text-lg sm:text-xl md:text-2xl font-black tracking-tight text-indigo-500 break-words">{stack.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2 md:gap-3 relative z-10">
                  {stack.items.map((item, j) => (
                    <div key={j} className={`px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 rounded-full border flex items-center gap-2 md:gap-3 transition-all whitespace-nowrap ${theme.border} ${darkMode ? 'bg-black/60 hover:bg-white/10 hover:border-cyan-500/30' : 'bg-white hover:bg-indigo-50/50 hover:shadow-2xl shadow-indigo-100/50'}`}>
                      <TechLogo name={item === "Tailwind CSS" ? "tailwind" : item === "MS Designer" ? "ai" : item.toLowerCase()} className={`w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 flex-shrink-0 ${darkMode ? 'text-cyan-400' : 'text-indigo-500'}`} />
                      <span className="text-[10px] sm:text-[11px] md:text-sm font-bold tracking-tight uppercase leading-none">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROAD TO SUCCESS (PROCESS) - MOBILE OPTIMIZED */}
      <section id="process" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t relative overflow-hidden ${theme.border}`}>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="mb-12 sm:mb-16 md:mb-20 max-w-3xl text-center md:text-left">
             <div className="font-mono text-[9px] sm:text-[10px] md:text-sm font-black text-indigo-600 mb-5 sm:mb-6 tracking-[0.4em] sm:tracking-[0.5em] uppercase italic">The_Workflow</div>
             <h2 className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter italic mb-4 sm:mb-6 leading-none">The Road to Success</h2>
             <p className="text-sm sm:text-base md:text-lg opacity-60 font-medium">A straightforward approach to getting your project from concept to live reality.</p>
          </div>
          <div className="relative space-y-8 sm:space-y-12 md:space-y-16">
            {/* Optimized Line - aligned with icons on mobile */}
            <div className={`absolute left-6 sm:left-7 md:left-1/2 top-0 bottom-0 w-px ${darkMode ? 'bg-gradient-to-b from-cyan-500 via-cyan-500/20 to-transparent' : 'bg-gradient-to-b from-indigo-500 via-indigo-500/20 to-transparent'}`}></div>
            
            {processSteps.map((step, i) => (
              <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-start md:items-center gap-6 sm:gap-10 relative`}>
                <div className="w-full md:w-[42%] pl-14 sm:pl-16 md:pl-0 group">
                  <div className={`p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-[2.5rem] border transition-all relative overflow-hidden min-h-none md:min-h-[220px] ${theme.card} ${theme.border} hover:border-indigo-400`}>
                    <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-[0.03] font-black text-4xl sm:text-6xl italic select-none">{step.label}</div>
                    <div className="flex items-center gap-4 sm:gap-5 mb-4 sm:mb-6">
                       <div className={`p-2 sm:p-3 rounded-lg sm:rounded-2xl shadow-lg ${darkMode ? 'bg-white/5' : 'bg-indigo-50 shadow-inner'}`}>{step.icon}</div>
                       <div className={`h-px flex-grow ${darkMode ? 'bg-gradient-to-r from-cyan-500/30 to-transparent' : 'bg-gradient-to-r from-indigo-500/30 to-transparent'}`}></div>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 sm:mb-4 uppercase tracking-tighter group-hover:text-indigo-600 transition-colors break-words">{step.title}</h3>
                    <p className={`text-sm sm:text-base md:text-lg leading-relaxed opacity-70 font-medium ${theme.text}`}>{step.desc}</p>
                  </div>
                </div>
                
                {/* Mobile Icon Holder */}
                <div className="absolute left-6 sm:left-7 md:left-1/2 top-8 sm:top-10 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14 rounded-full border flex items-center justify-center font-mono font-black text-[10px] sm:text-xs md:text-sm transition-all ${darkMode ? 'bg-black border-cyan-500 text-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.2)]' : 'bg-white border-indigo-600 text-indigo-600 shadow-lg shadow-indigo-100'}`}>0{i+1}</div>
                </div>
                
                <div className="hidden md:block w-[42%]"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t relative overflow-hidden ${theme.border}`}>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 sm:gap-16 md:gap-24">
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="font-mono text-[9px] sm:text-[10px] md:text-sm font-black text-indigo-500 mb-6 md:mb-8 tracking-[0.4em] sm:tracking-[0.5em] uppercase italic">System_Query</div>
              <h2 className="text-3xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter italic leading-[0.95] md:leading-[0.9] mb-8 sm:mb-10 md:mb-12">Frequent <br className="hidden md:block" />Questions</h2>
              <p className={`text-base sm:text-lg md:text-xl opacity-60 font-medium leading-relaxed max-w-sm mx-auto lg:mx-0`}>Decoding our engagement protocols for potential partners.</p>
            </div>
            <div className="lg:col-span-7 space-y-4 md:space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className={`rounded-2xl md:rounded-[2.5rem] border transition-all overflow-hidden ${theme.card} ${theme.border} ${activeFaq === i ? 'border-indigo-400' : ''}`}>
                  <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full p-6 sm:p-8 flex items-center justify-between text-left group">
                    <span className={`text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight pr-4 sm:pr-6 md:pr-8 group-hover:text-indigo-600 transition-colors`}>{faq.q}</span>
                    <div className={`p-1.5 sm:p-2 rounded-full border transition-all flex-shrink-0 ${activeFaq === i ? (darkMode ? 'bg-cyan-500 border-cyan-500 text-black' : 'bg-indigo-600 border-indigo-600 text-white') : (darkMode ? 'border-white/10 opacity-40 group-hover:opacity-100 group-hover:border-cyan-500 group-hover:text-cyan-500' : 'border-indigo-100 opacity-60 group-hover:opacity-100 group-hover:border-indigo-500 group-hover:text-indigo-500')}`}>
                      {activeFaq === i ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  <div className={`transition-all duration-500 ease-in-out ${activeFaq === i ? 'max-h-[500px] opacity-100 border-t border-indigo-50' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                    <div className="p-6 sm:p-10 text-base sm:text-lg leading-relaxed opacity-70 font-medium">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className={`py-20 md:py-48 px-5 sm:px-6 md:px-10 border-t relative overflow-hidden text-center ${theme.border}`}>
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full md:w-[800px] h-[300px] md:h-[400px] blur-[80px] md:blur-[150px] opacity-10 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600`}></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className={`inline-flex items-center gap-3 border px-4 py-1.5 md:px-6 md:py-2 rounded-full text-[8px] sm:text-[9px] md:text-xs font-mono font-black uppercase tracking-[0.2em] mb-8 md:mb-12 ${darkMode ? 'border-zinc-800 text-cyan-400 bg-cyan-500/5' : 'border-indigo-200 text-indigo-600 bg-white shadow-sm shadow-indigo-100'}`}>
            <span className={`w-2 h-2 rounded-full animate-pulse ${darkMode ? 'bg-cyan-500' : 'bg-indigo-600'}`}></span>
            System_Status: Available_for_Deployment
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-[100px] font-black uppercase tracking-tighter leading-[1] md:leading-[0.85] mb-8 md:mb-12">
            Ready to <br />
            <span className={`transition-all duration-1000 ${darkMode ? 'text-zinc-100' : 'text-slate-900'}`}>Scale?</span>
          </h2>
          <p className="text-base sm:text-lg md:text-2xl opacity-60 font-medium mb-10 md:mb-16 max-w-2xl mx-auto leading-relaxed">
            Where business intelligence meets uncompromising engineering and creative strategy. We are ready to deploy a dedicated team to transform your digital presence.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-6">
            <a href="mailto:luckymishaps@gmail.com" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)} className={`w-full sm:w-auto flex items-center justify-center gap-4 px-8 py-5 sm:px-10 sm:py-6 md:px-12 md:py-7 rounded-xl sm:rounded-2xl md:rounded-3xl font-mono font-black uppercase tracking-widest text-[10px] sm:text-[11px] md:text-sm transition-all hover:scale-105 shadow-xl ${darkMode ? 'bg-cyan-500 text-black hover:bg-cyan-400 shadow-cyan-500/10' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20'}`}>
              <Mail size={18} className="sm:w-5 sm:h-5" /> Initialize_Project.sh
            </a>
          </div>
        </div>
      </section>

      {/* COMPACT FOOTER */}
      <footer className={`py-12 md:py-16 px-5 sm:px-6 md:px-10 border-t ${theme.border} relative z-10 ${darkMode ? 'bg-[#050505]' : 'bg-white'}`}>
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-10">
            <div className="flex items-center gap-3 sm:gap-4 group">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white p-2 shadow-lg shadow-indigo-500/10">
                <AltraLogo className="w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-black tracking-tight italic uppercase">ALTRA</span>
                <span className="text-[7px] sm:text-[8px] font-mono opacity-30 tracking-[0.2em] sm:tracking-[0.3em] font-black -mt-1">LABS_2026</span>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 sm:gap-8 md:gap-16 items-center text-center md:text-left">
              <div className="flex flex-col items-center md:items-start">
                 <span className="text-[7px] sm:text-[8px] font-mono opacity-30 uppercase tracking-widest font-black mb-1">Deployment_Email</span>
                 <a href="mailto:luckymishaps@gmail.com" className="text-xs sm:text-sm font-mono font-black hover:text-indigo-600 transition-colors uppercase tracking-widest break-all">luckymishaps@gmail.com</a>
              </div>
              <div className="flex flex-col items-center md:items-start">
                 <span className="text-[7px] sm:text-[8px] font-mono opacity-30 uppercase tracking-widest font-black mb-1">Direct_Protocol</span>
                 <a href="tel:09198297707" className="text-xs sm:text-sm font-mono font-black hover:text-indigo-600 transition-colors tracking-widest">09198297707</a>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              <div className="flex gap-6">
                <Twitter size={14} className="opacity-30 hover:opacity-100 hover:text-indigo-600 cursor-pointer transition-all sm:w-4 sm:h-4" />
                <Github size={14} className="opacity-30 hover:opacity-100 hover:text-indigo-600 cursor-pointer transition-all sm:w-4 sm:h-4" />
                <Linkedin size={14} className="opacity-30 hover:opacity-100 hover:text-indigo-600 cursor-pointer transition-all sm:w-4 sm:h-4" />
              </div>
              <div className="hidden md:block h-4 w-px bg-indigo-500/10"></div>
              <div className="flex gap-5 sm:gap-6 text-[8px] sm:text-[9px] font-mono font-black uppercase tracking-widest opacity-40">
                <button onClick={() => setIsPrivacyOpen(true)} className="hover:text-indigo-600 transition-colors">Privacy</button>
                <button onClick={() => setIsTermsOpen(true)} className="hover:text-indigo-600 transition-colors">Terms</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}