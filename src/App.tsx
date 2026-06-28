import { useState, useEffect, FormEvent } from "react";
import { 
  Wrench, 
  Droplets, 
  Flame, 
  Bath, 
  Wind, 
  Compass, 
  ShieldCheck, 
  Clock, 
  PhoneCall, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight, 
  Calendar, 
  Send, 
  AlertTriangle, 
  Check, 
  Info,
  ThumbsUp,
  Search,
  MessageSquare,
  Building
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types for application state
interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: any;
  averageTime: string;
  guarantee: string;
}

interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  serviceTag: string;
}

export default function App() {
  // Navigation active state
  const [activeTab, setActiveTab] = useState<string>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Custom interactive states
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [postcodeCheck, setPostcodeCheck] = useState<string>("");
  const [postcodeResult, setPostcodeResult] = useState<{
    status: "success" | "error" | null;
    message: string;
  }>({ status: null, message: "" });
  
  // Service filter query
  const [serviceSearch, setServiceSearch] = useState<string>("");

  // Contact form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    description: "",
    preferredTime: "asap"
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedData, setSubmittedData] = useState<any | null>(null);

  // Trigger scroll-based active state for sticky header highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "why-choose-us", "reviews", "coverage", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services: Service[] = [
    {
      id: "leak-detection",
      title: "Plumbing leak detection & repair",
      description: "Advanced acoustic and thermal imaging to find hidden leaks with minimal disruption.",
      longDescription: "Our trace and access specialists use state-of-the-art acoustic listening devices, thermal imaging cameras, and tracer gas to locate hidden water leaks deep within walls, concrete floors, or underground pipe networks. Once located, we carry out swift, professional repairs to prevent further structural damage and damp issues.",
      icon: Droplets,
      averageTime: "1 - 2 hours",
      guarantee: "12-Month Guarantee on parts and labor"
    },
    {
      id: "faucet-install",
      title: "Faucet installation & repair",
      description: "Expert replacement, resealing, and drip fixing for kitchen, bathroom, and utility basins.",
      longDescription: "Whether you have a persistently dripping tap costing you money or you want to upgrade to high-end modern faucets, our team provides flawless installations and durable repairs. We work with all major brands, monobloc mixers, pull-out spray faucets, and traditional pillar taps.",
      icon: Wrench,
      averageTime: "30 - 60 minutes",
      guarantee: "2-Year Installation Warranty"
    },
    {
      id: "pipe-repair",
      title: "Plumbing pipe repair",
      description: "Burst pipe burst repairs, copper pipe replacements, and modern robust polymer upgrades.",
      longDescription: "Burst or leaking pipes can cause catastrophic damage within minutes. We offer instantaneous response to burst pipes, frozen water line repairs, corroded copper line replacements, and modern low-friction MDPE or PEX installations for improved pressure and leak resilience.",
      icon: Wrench,
      averageTime: "1 - 3 hours",
      guarantee: "Full structural peace of mind assurance"
    },
    {
      id: "shower-install",
      title: "Shower installation & repair",
      description: "Thermostatic showers, electric shower systems, mixer valves, and pump upgrades.",
      longDescription: "From low hot water pressure to fluctuating shower temperatures, we diagnose and fix shower issues fast. We also specialize in pristine installations of digital thermostatic showers, power showers, wet room mixers, and high-efficiency electric showers.",
      icon: Bath,
      averageTime: "2 - 4 hours",
      guarantee: "12-Month Parts Warranty"
    },
    {
      id: "toilet-install",
      title: "Toilet installation & repair",
      description: "Fixing flush mechanisms, constant runs, water fills, leaks, and brand-new toilet installs.",
      longDescription: "A broken toilet is a major inconvenience. We repair sticky handles, silent leaks, poor flushes, and blocked siphons. We also carry out immaculate installations of back-to-wall, wall-hung, close-coupled, and modern dual-flush comfort height toilets.",
      icon: Bath,
      averageTime: "1 - 2 hours",
      guarantee: "24-Month Fault-free Guarantee"
    },
    {
      id: "water-heater",
      title: "Water heater installation & repair",
      description: "Rapid hot water restoration, boiler issues, unvented cylinders, and system optimization.",
      longDescription: "No hot water? Our engineers are trained to repair all types of hot water cylinders, immersion heaters, combi boilers, and unvented hot water systems. We replace elements, thermostats, expansion vessels, and complete system retrofits to maximize energy efficiency.",
      icon: Flame,
      averageTime: "2 - 6 hours",
      guarantee: "Up to 5 years manufacturer warranty on installs"
    },
    {
      id: "drain-cleaning",
      title: "Drain cleaning",
      description: "High-pressure jetting and advanced mechanical blockage clearing for internal & external drains.",
      longDescription: "Persistent slow drains or sewage backups require expert attention. We utilize specialized high-pressure water jetting machines and electro-mechanical rotary cables to clear tough blockages including grease, foreign objects, soap scum, and tree roots safely.",
      icon: Wind,
      averageTime: "1 hour",
      guarantee: "Blockage-free guarantee"
    },
    {
      id: "outdoor-plumbing",
      title: "Outdoor plumbing repair",
      description: "Hose bib installation, external drainage pipes, garden taps, and frost-proof garden connections.",
      longDescription: "Ensure your outdoor space is fully functional and winter-ready. We install heavy-duty brass garden bibcocks, double check valves for backflow prevention, soil pipes, downpipes, and drainage trenches for gardens and driveways.",
      icon: Compass,
      averageTime: "1 - 2 hours",
      guarantee: "Weatherproof 12-month guarantee"
    },
    {
      id: "water-tank",
      title: "Water tank installation & repair",
      description: "Cold water storage tanks, loft cistern replacements, ball valve repairs, and clean insulation.",
      longDescription: "We replace aging, contaminated, or split galvanized cold-water storage tanks in your loft space with modern, insulated, polyolefin tanks that meet current UK water regulations. We also replace noisy ball valves, floats, and copper expansion pipes.",
      icon: ShieldCheck,
      averageTime: "2 - 5 hours",
      guarantee: "10-Year Tank Shell Warranty"
    }
  ];

  const reviews: Review[] = [
    {
      id: 1,
      name: "J. Thompson",
      location: "Bury, Manchester",
      rating: 5,
      date: "2 days ago",
      text: "Woke up at 2 AM to a severe water leak spraying through our kitchen ceiling. Called GoldenFlow and they arrived within 40 minutes! The plumber was polite, located the burst pipe in the floorboard immediately, and fixed it within an hour. Professional, tidy, and extremely reassuring during an emergency.",
      serviceTag: "Emergency Leak Repair"
    },
    {
      id: 2,
      name: "Sarah M.",
      location: "Salford, Manchester",
      rating: 5,
      date: "1 week ago",
      text: "Had a new electric shower and a modern mixer tap installed in my main bathroom. The quote was highly competitive, no hidden fees. The installer did an incredibly neat job, completely sealed everything perfectly, and cleaned up so well you wouldn't even know they'd been here. Highly recommend GoldenFlow!",
      serviceTag: "Shower Installation"
    },
    {
      id: 3,
      name: "Mike R.",
      location: "Stockport, Manchester",
      rating: 5,
      date: "2 weeks ago",
      text: "Our cold water feed into the loft tank was constantly running and making a terrible noise. Called GoldenFlow on a Saturday morning. They sent someone out by midday. Replaced the ball valve and insulated the cold water pipes. Brilliant service, clear upfront pricing, and very friendly team.",
      serviceTag: "Water Tank Repair"
    }
  ];

  const coverageAreas = [
    "Manchester City Centre",
    "Bury",
    "Salford",
    "Stockport",
    "Oldham",
    "Rochdale",
    "Bolton",
    "Altrincham",
    "Sale",
    "Stretford",
    "Prestwich"
  ];

  // Postcode search simulation for Manchester coverage area
  const handlePostcodeCheck = (e: FormEvent) => {
    e.preventDefault();
    const query = postcodeCheck.trim().toUpperCase();
    if (!query) {
      setPostcodeResult({
        status: "error",
        message: "Please enter a postcode or town name."
      });
      return;
    }

    // Manchester area postcodes usually start with M, BL (Bury/Bolton), SK (Stockport), OL (Oldham/Rochdale), WA (Altrincham)
    const normalized = query.replace(/\s+/g, "");
    const prefixMatch = normalized.match(/^(M|BL|SK|OL|WA|M[0-9]|BL[0-9]|SK[0-9]|OL[0-9])/i);
    
    const isCoveredTown = coverageAreas.some(area => 
      area.toLowerCase().includes(query.toLowerCase()) || query.toLowerCase().includes(area.toLowerCase())
    );

    if (prefixMatch || isCoveredTown) {
      setPostcodeResult({
        status: "success",
        message: `✅ Yes! We serve "${query}" with 24/7 rapid emergency callout. Average response time is under 60 minutes.`
      });
    } else {
      setPostcodeResult({
        status: "error",
        message: `ℹ️ "${query}" is slightly outside our standard 24/7 express zone. Please call +44 7946 264403 to see if we can dispatch an engineer to your location.`
      });
    }
  };

  // Handle contact form submission
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      alert("Please fill in your Name, Phone Number, and Email Address so we can reach you.");
      return;
    }

    setIsSubmitting(true);
    // Simulate API call to Formspree / database
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({
        ...formData,
        submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        referenceNo: `GF-${Math.floor(100000 + Math.random() * 900000)}`
      });
      // Clear form
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        description: "",
        preferredTime: "asap"
      });
    }, 1200);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileMenuOpen(false);
    setActiveTab(id);
  };

  const filteredServices = services.filter(service => 
    service.title.toLowerCase().includes(serviceSearch.toLowerCase()) ||
    service.description.toLowerCase().includes(serviceSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col font-sans select-none overflow-x-hidden">
      
      {/* 1. STICKY TOP EMERGENCY BAR FOR MOBILE & DESKTOP */}
      <div className="bg-gold text-navy font-display font-bold py-2.5 px-4 text-center text-xs md:text-sm tracking-wider uppercase flex items-center justify-center gap-2 sticky top-0 z-50 shadow-md">
        <span className="inline-block animate-pulse w-2 h-2 rounded-full bg-red-600"></span>
        <span>⚡ EMERGENCY? CALL NOW 24/7: </span>
        <a 
          href="tel:+447946264403" 
          className="underline hover:text-navy hover:scale-105 transition-all duration-200 font-extrabold focus:outline-none focus:ring-2 focus:ring-navy px-1 py-0.5 rounded"
          aria-label="Call emergency plumber +44 7946 264403"
        >
          +44 7946 264403
        </a>
      </div>

      {/* PRIMARY HEADER */}
      <header className="bg-navy text-white py-4 px-4 md:px-8 border-b border-gold/20 shadow-lg sticky top-[38px] z-45 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => scrollToSection("home")} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="bg-gold/10 p-2.5 rounded-lg border border-gold/30 group-hover:bg-gold/20 transition-all duration-300">
              <Droplets className="w-7 h-7 text-gold animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-lg md:text-2xl tracking-tight text-white group-hover:text-gold transition-colors">
                  GOLDEN<span className="text-gold">FLOW</span>
                </span>
                <span className="text-[9px] bg-gold/10 border border-gold/30 text-gold px-1.5 py-0.5 rounded font-mono uppercase font-bold tracking-widest hidden sm:inline-block">
                  LTD
                </span>
              </div>
              <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase hidden sm:block">
                Professional Plumbing • Manchester
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            {[
              { id: "home", label: "Home" },
              { id: "services", label: "Services" },
              { id: "why-choose-us", label: "Why Us" },
              { id: "reviews", label: "Reviews" },
              { id: "coverage", label: "Coverage" },
              { id: "contact", label: "Contact" }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm tracking-wide transition-all py-1 border-b-2 hover:text-gold cursor-pointer focus:outline-none ${
                  activeTab === link.id ? "text-gold border-gold" : "text-gray-300 border-transparent"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Right Phone Call button */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">Fast Callback Response</p>
              <a 
                href="tel:+447946264403" 
                className="text-gold font-bold hover:underline transition-all text-sm"
              >
                +44 7946 264403
              </a>
            </div>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-gold hover:bg-gold-hover text-navy font-bold text-xs px-5 py-2.5 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-md hover:shadow-gold/20 focus:ring-2 focus:ring-gold focus:outline-none cursor-pointer"
            >
              Get Free Quote
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-gold transition-colors md:hidden focus:outline-none focus:ring-2 focus:ring-gold rounded"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-navy/95 border-b border-gold/20 text-white overflow-hidden sticky top-[92px] z-40 shadow-xl"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {[
                { id: "home", label: "Home" },
                { id: "services", label: "Our Services" },
                { id: "why-choose-us", label: "Why Choose Us" },
                { id: "reviews", label: "Customer Reviews" },
                { id: "coverage", label: "Our Service Areas" },
                { id: "contact", label: "Request Free Quote" }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left text-base font-medium py-2.5 px-3 rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                    activeTab === link.id ? "bg-gold text-navy" : "hover:bg-white/5 text-gray-200"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </button>
              ))}

              <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="tel:+447946264403"
                  className="w-full bg-gold hover:bg-gold-hover text-navy text-center font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 shadow-lg"
                >
                  <PhoneCall className="w-5 h-5" />
                  Call Plumber Now
                </a>
                <p className="text-center text-xs text-gray-400">
                  Registered England & Wales • 24/7 emergency response
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN CONTAINER */}
      <main className="flex-grow">
        
        {/* 1. HERO SECTION */}
        <section 
          id="home" 
          className="relative bg-navy text-white py-24 px-4 md:px-8 overflow-hidden flex items-center justify-center"
        >
          {/* Custom SVG Geometric Blueprint background (Strictly compliance: NO tacky stock photo clipart) */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D4A017" strokeWidth="1" />
                </pattern>
                <pattern id="circles" width="120" height="120" patternUnits="userSpaceOnUse">
                  <circle cx="60" cy="60" r="45" fill="none" stroke="#D4A017" strokeWidth="0.5" />
                  <circle cx="60" cy="60" r="15" fill="none" stroke="#D4A017" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              <rect width="100%" height="100%" fill="url(#circles)" className="mix-blend-overlay" />
            </svg>
          </div>

          {/* Glowing Radial Light Effects */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-10 w-96 h-96 bg-blue-900/40 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
            
            {/* Emergency badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gold/15 border border-gold text-gold font-display font-bold text-xs md:text-sm px-4 py-1.5 rounded-full mb-8 tracking-wider uppercase animate-pulse shadow-sm"
            >
              <span>⚡ Emergency Callouts Available 24/7</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-3xl leading-tight"
            >
              Manchester's Most <span className="text-gold">Trusted Plumber</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-normal leading-relaxed"
            >
              5.0★ on Google · 9.8/10 on Checkatrade · Available 24/7
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0"
            >
              <a
                href="tel:+447946264403"
                className="w-full sm:w-auto bg-gold hover:bg-gold-hover text-navy font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 text-base md:text-lg transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-gold/20"
                style={{ minHeight: "48px" }}
              >
                <PhoneCall className="w-5 h-5 shrink-0" />
                Call Now — +44 7946 264403
              </a>
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-8 py-4 rounded-xl text-base md:text-lg transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                style={{ minHeight: "48px" }}
              >
                Get a Free Quote
              </button>
            </motion.div>

            {/* Quick trust assurances under button */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-xs text-gray-400 flex items-center gap-4 flex-wrap justify-center"
            >
              <span className="flex items-center gap-1">✅ No Callout Fees</span>
              <span>•</span>
              <span className="flex items-center gap-1">⚡ 60 min Emergency Target</span>
              <span>•</span>
              <span className="flex items-center gap-1">🛡️ Fully Insured up to £5M</span>
            </motion.p>

          </div>
        </section>

        {/* 2. TRUST BAR */}
        <section className="bg-navy-dark border-y border-gold/20 py-8 px-4 md:px-8 relative z-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              
              <div className="flex flex-col items-center p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="flex text-gold mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-white font-display font-bold text-sm md:text-base">5.0 Google Rating</p>
                <p className="text-xs text-gray-400">Based on 27 Reviews</p>
              </div>

              <div className="flex flex-col items-center p-3 rounded-xl hover:bg-white/5 transition-colors">
                <span className="text-gold font-display font-extrabold text-lg md:text-2xl mb-1">9.8 / 10</span>
                <p className="text-white font-display font-bold text-sm md:text-base">Checkatrade</p>
                <p className="text-xs text-gray-400">82 Verified Submissions</p>
              </div>

              <div className="flex flex-col items-center p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="bg-gold/10 p-1.5 rounded-full mb-1.5 border border-gold/30">
                  <Clock className="w-5 h-5 text-gold animate-pulse" />
                </div>
                <p className="text-white font-display font-bold text-sm md:text-base">24/7 Available</p>
                <p className="text-xs text-gray-400">Always On-Call Local Plumbers</p>
              </div>

              <div className="flex flex-col items-center p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="bg-gold/10 p-1.5 rounded-full mb-1.5 border border-gold/30">
                  <Building className="w-5 h-5 text-gold" />
                </div>
                <p className="text-white font-display font-bold text-sm md:text-base">Companies House</p>
                <p className="text-xs text-gray-400">Registered UK Limited Co.</p>
              </div>

            </div>
          </div>
        </section>

        {/* 3. SERVICES GRID */}
        <section id="services" className="py-20 px-4 md:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-gold font-display font-bold text-sm uppercase tracking-widest block mb-2">
                What We Do
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-navy mb-4">
                Our Professional Plumbing Services
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                No job is too big or small. From urgent emergencies to cosmetic plumbing upgrades, our Manchester-based engineers are fully licensed and certified.
              </p>

              {/* Dynamic search bar inside services section */}
              <div className="mt-8 relative max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Search plumbing services... (e.g. toilet, leak)"
                  value={serviceSearch}
                  onChange={(e) => setServiceSearch(e.target.value)}
                  className="w-full px-5 py-3 pl-11 rounded-xl bg-white border border-slate-300 text-navy shadow-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                />
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
                {serviceSearch && (
                  <button 
                    onClick={() => setServiceSearch("")}
                    className="absolute right-3 top-3 text-xs bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold px-2 py-1 rounded"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.id}
                    className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between"
                  >
                    {/* Top gold line indicator */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-navy group-hover:bg-gold transition-colors duration-300"></div>

                    <div>
                      {/* Icon wrapper */}
                      <div className="w-12 h-12 rounded-xl bg-navy/5 text-navy group-hover:bg-gold/10 group-hover:text-gold transition-colors flex items-center justify-center mb-6 border border-slate-100 group-hover:border-gold/20">
                        <IconComponent className="w-6 h-6" />
                      </div>

                      {/* Title */}
                      <h3 className="font-display font-extrabold text-navy text-lg mb-3 tracking-tight group-hover:text-gold transition-colors">
                        {service.title}
                      </h3>

                      {/* Brief description */}
                      <p className="text-gray-600 text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>

                    {/* Bottom CTA within card */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1.5 uppercase">
                        <Clock className="w-3 h-3 text-gold" /> {service.averageTime} avg
                      </span>
                      <button
                        onClick={() => setSelectedService(service)}
                        className="text-navy font-display font-bold text-xs flex items-center gap-1 group-hover:text-gold transition-colors cursor-pointer focus:outline-none"
                      >
                        Read Details
                        <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredServices.length === 0 && (
                <div className="col-span-full bg-slate-100 border border-slate-300 rounded-2xl p-12 text-center text-gray-500">
                  <AlertTriangle className="w-12 h-12 text-gold mx-auto mb-4" />
                  <p className="font-bold text-lg mb-1">No services matched your search</p>
                  <p className="text-sm">Please try typing something else, or call us directly on <a href="tel:+447946264403" className="font-bold text-navy hover:underline">+44 7946 264403</a></p>
                  <button 
                    onClick={() => setServiceSearch("")} 
                    className="mt-4 bg-navy text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-gold hover:text-navy transition-colors"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

            {/* Service Area Quick Banner */}
            <div className="mt-14 bg-navy text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-gold/30 flex flex-col md:flex-row items-center justify-between gap-8">
              {/* Overlay pattern */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>
              
              <div className="relative z-10 max-w-xl">
                <span className="bg-gold/20 border border-gold/40 text-gold text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-4 inline-block">
                  🚨 FAST DISPATCH
                </span>
                <h3 className="text-2xl md:text-3xl font-display font-black tracking-tight mb-2">
                  Need an Immediate Emergency Plumbing Repair?
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We have local plumbing engineers stationed across Greater Manchester right now. Average arrival time for priority emergencies is under an hour.
                </p>
              </div>

              <div className="relative z-10 shrink-0 w-full md:w-auto flex flex-col sm:flex-row items-center gap-4">
                <a
                  href="tel:+447946264403"
                  className="w-full sm:w-auto text-center bg-gold hover:bg-gold-hover text-navy font-extrabold px-6 py-4 rounded-xl flex items-center justify-center gap-2.5 text-base shadow-lg transition-transform hover:-translate-y-0.5"
                  style={{ minHeight: "48px" }}
                >
                  <PhoneCall className="w-5 h-5 shrink-0" />
                  +44 7946 264403
                </a>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full sm:w-auto text-center bg-transparent hover:bg-white/5 border border-white/30 text-white font-bold px-6 py-4 rounded-xl text-base transition-colors"
                  style={{ minHeight: "48px" }}
                >
                  Book Priority Repair
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* 4. WHY CHOOSE US */}
        <section id="why-choose-us" className="py-20 px-4 md:px-8 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto">
            
            {/* Title block */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-gold font-display font-bold text-sm uppercase tracking-widest block mb-2">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-navy mb-4">
                Manchester’s Premier Plumbing Experts
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                We pride ourselves on professional execution, absolute transparency, and clean workmanship that stands the test of time.
              </p>
            </div>

            {/* 3-column layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60 shadow-sm relative overflow-hidden hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-navy text-gold rounded-2xl flex items-center justify-center mb-6 font-display font-bold text-xl shadow-inner">
                  ⚡
                </div>
                <h3 className="font-display font-extrabold text-navy text-lg mb-3">
                  Fast Response Guaranteed
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Plumbing emergencies don’t wait, and neither do we. With engineers active across Manchester and Bury 24/7, we target arrival within 60 minutes of your phone call.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200/50 flex items-center justify-between text-xs font-mono text-gray-500">
                  <span>Target Response:</span>
                  <span className="font-bold text-navy">&lt; 60 mins</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60 shadow-sm relative overflow-hidden hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-navy text-gold rounded-2xl flex items-center justify-center mb-6 font-display font-bold text-xl shadow-inner">
                  🛡️
                </div>
                <h3 className="font-display font-extrabold text-navy text-lg mb-3">
                  Quality Workmanship
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Our professional tradespeople are fully insured and Gas Safe trained. We use top-tier materials and copper pipe upgrades to offer extensive guarantees on all installations.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200/50 flex items-center justify-between text-xs font-mono text-gray-500">
                  <span>Work Insurance:</span>
                  <span className="font-bold text-navy">£5 Million Liability</span>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200/60 shadow-sm relative overflow-hidden hover:shadow-md transition-all">
                <div className="w-14 h-14 bg-navy text-gold rounded-2xl flex items-center justify-center mb-6 font-display font-bold text-xl shadow-inner">
                  💎
                </div>
                <h3 className="font-display font-extrabold text-navy text-lg mb-3">
                  Transparent Pricing
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  We don't believe in unpleasant surprises. We supply fully itemized, upfront written quotes with fixed hourly rates. No hidden callout charges or administrative fees.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-200/50 flex items-center justify-between text-xs font-mono text-gray-500">
                  <span>Callout Fee:</span>
                  <span className="font-bold text-emerald-600">£0.00 (None)</span>
                </div>
              </div>

            </div>

            {/* About the business summary */}
            <div className="mt-16 bg-slate-50 border border-slate-200/80 rounded-2xl p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="text-gold font-display font-bold text-xs uppercase tracking-widest block mb-1">
                    About GoldenFlow Plumbing Ltd
                  </span>
                  <h3 className="text-2xl font-display font-extrabold text-navy mb-4">
                    Serving Manchester Communities Since Day One
                  </h3>
                  <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                    <p>
                      GoldenFlow Plumbing Ltd is a registered UK company built on the cornerstone of absolute integrity. We serve domestic homeowners, private landlords, and local commercial businesses across Greater Manchester.
                    </p>
                    <p>
                      Our trade philosophy is simple: provide honest work, stay highly responsive, and keep your plumbing flowing perfectly. Whether it's restoring heating systems, tracking damp pipe leaks, or modernizing kitchen utilities, we've got you covered.
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-navy bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
                      <CheckCircle2 className="w-4 h-4 text-gold" /> Companies House Registered
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-navy bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
                      <CheckCircle2 className="w-4 h-4 text-gold" /> Fully Insured Local Tradesmen
                    </div>
                  </div>
                </div>

                <div className="bg-navy text-white rounded-2xl p-8 relative overflow-hidden border border-gold/20">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl pointer-events-none"></div>
                  <h4 className="font-display font-bold text-lg mb-4 text-gold">Our Code of Promise:</h4>
                  <ul className="space-y-3.5 text-sm text-gray-200">
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span><strong>On-Time Arrival:</strong> We respect your valuable schedule and keep you updated via SMS text.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span><strong>Spotless Cleanliness:</strong> Over-shoe protectors used inside your home; workspace left in immaculate condition.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span><strong>Expert Staff:</strong> Fully licensed and background-checked plumbers, polite and clear in explanations.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span><strong>Fair Cost:</strong> Competitive pricing matched with outstanding reliability.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 5. REVIEWS SECTION */}
        <section id="reviews" className="py-20 px-4 md:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-gold font-display font-bold text-sm uppercase tracking-widest block mb-2">
                Customer Testimonials
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-navy mb-4">
                What Manchester Says About Us
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                We believe in letting our quality speak for itself. We maintain a proud 5.0 rating on Google and a near-perfect 9.8 score on Checkatrade.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 md:p-8 shadow-sm relative hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Stars visual */}
                    <div className="flex text-gold mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                      ))}
                    </div>

                    {/* Review text */}
                    <p className="text-gray-700 text-sm md:text-base leading-relaxed italic mb-6">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Reviewer details */}
                  <div className="pt-5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="font-display font-bold text-navy text-sm md:text-base">{review.name}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-gold" /> {review.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block text-[10px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-bold">
                        {review.serviceTag}
                      </span>
                      <p className="text-[10px] text-gray-400 mt-1">{review.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Verification & links block */}
            <div className="text-center bg-white rounded-2xl border border-slate-200/60 p-8 max-w-3xl mx-auto shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="text-left">
                <h4 className="font-display font-bold text-navy text-base mb-1">
                  Are you a satisfied customer?
                </h4>
                <p className="text-xs text-gray-600">
                  Your feedback helps us remain Manchester's top-rated plumbers.
                </p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="https://g.page/r/google-reviews-placeholder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold px-5 py-3 rounded-xl transition-all flex items-center gap-2 shadow"
                  style={{ minHeight: "48px" }}
                >
                  <Star className="w-4 h-4 text-gold fill-gold" />
                  Leave Google Review
                </a>
                <a
                  href="https://www.checkatrade.com/placeholder"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold px-5 py-3 rounded-xl transition-all flex items-center gap-2"
                  style={{ minHeight: "48px" }}
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  View Checkatrade Verified
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* 6. COVERAGE MAP SECTION */}
        <section id="coverage" className="py-20 px-4 md:px-8 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Coverage Text & Quick postcode checker */}
              <div className="lg:col-span-5">
                <span className="text-gold font-display font-bold text-sm uppercase tracking-widest block mb-2">
                  Service Coverage
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-black text-navy mb-4">
                  Where We Operate
                </h2>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                  Based strategically in Manchester, our local plumbers serve all major districts and surrounding towns. We guarantee fast on-call dispatch within 1 hour for standard emergency situations.
                </p>

                {/* Postcode checker component */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 shadow-sm mb-6">
                  <h4 className="font-display font-bold text-navy text-sm mb-3">
                    Check coverage in your neighborhood:
                  </h4>
                  <form onSubmit={handlePostcodeCheck} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter Postcode (e.g. M1, BL9, SK1)"
                      value={postcodeCheck}
                      onChange={(e) => setPostcodeCheck(e.target.value)}
                      className="flex-grow px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-sm"
                    />
                    <button
                      type="submit"
                      className="bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shrink-0 cursor-pointer"
                      style={{ minHeight: "48px" }}
                    >
                      Check Area
                    </button>
                  </form>
                  
                  {/* Results notice */}
                  <AnimatePresence mode="wait">
                    {postcodeResult.status && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={`mt-4 p-3 rounded-lg text-xs leading-relaxed font-medium ${
                          postcodeResult.status === "success" 
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200" 
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                        }`}
                      >
                        {postcodeResult.message}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <p className="text-xs text-gray-500 italic flex items-center gap-2">
                  <Info className="w-4 h-4 text-gold shrink-0" />
                  Not sure if we cover your area? Just call us directly. We frequently travel slightly outside our key zones for larger projects or planned installations.
                </p>
              </div>

              {/* Coverage list card and graphical representation */}
              <div className="lg:col-span-7">
                <div className="bg-navy text-white rounded-3xl p-8 border border-gold/20 shadow-xl relative overflow-hidden">
                  
                  {/* Background SVG style representation of map / nodes */}
                  <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="50" cy="50" r="10" fill="#D4A017" />
                      <circle cx="200" cy="80" r="25" fill="#D4A017" />
                      <circle cx="450" cy="180" r="15" fill="#D4A017" />
                      <line x1="50" y1="50" x2="200" y2="80" stroke="#D4A017" strokeWidth="1.5" />
                      <line x1="200" y1="80" x2="450" y2="180" stroke="#D4A017" strokeWidth="1.5" />
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                      <h3 className="font-display font-black text-xl text-gold">
                        Key Express Coverage Towns:
                      </h3>
                      <span className="text-[10px] font-mono bg-gold/10 border border-gold/30 text-gold px-2 py-0.5 rounded uppercase">
                        Active Now
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { name: "Manchester City Centre", desc: "Central, M1 - M15" },
                        { name: "Bury", desc: "North Manchester, BL9" },
                        { name: "Salford", desc: "M3, M5, M6" },
                        { name: "Stockport", desc: "South Manchester, SK1 - SK8" },
                        { name: "Oldham", desc: "Northeast, OL1 - OL9" },
                        { name: "Rochdale", desc: "North, OL11 - OL16" },
                        { name: "Bolton", desc: "Northwest, BL1 - BL7" }
                      ].map((area, idx) => (
                        <div 
                          key={idx}
                          className="bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-colors flex items-center gap-3"
                        >
                          <div className="w-8 h-8 rounded-full bg-gold/20 text-gold flex items-center justify-center font-bold text-xs shrink-0">
                            {idx + 1}
                          </div>
                          <div>
                            <p className="font-bold text-sm text-white">{area.name}</p>
                            <p className="text-[11px] text-gray-400">{area.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Bottom map assurance */}
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
                      <span className="flex items-center gap-1.5 text-gold font-bold">
                        ⚡ Quick Response Zone Target: Under 60 Minutes
                      </span>
                      <a
                        href="tel:+447946264403"
                        className="underline hover:text-white transition-colors"
                      >
                        Call Dispatch Center
                      </a>
                    </div>

                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 7. CONTACT / QUOTE FORM */}
        <section id="contact" className="py-20 px-4 md:px-8 bg-slate-50 relative">
          <div className="max-w-4xl mx-auto">
            
            {/* Title Block */}
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-gold font-display font-bold text-sm uppercase tracking-widest block mb-2">
                Booking & Estimates
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-black text-navy mb-4">
                Request a Callback
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                Fill in the secure form below to request a callback or book a standard installation. One of our engineers will contact you shortly with a free, no-obligation quote.
              </p>
            </div>

            {/* Form card structure */}
            <div className="bg-white rounded-3xl shadow-xl border border-slate-200/80 overflow-hidden">
              
              {/* Form header details banner */}
              <div className="bg-navy text-white p-6 md:p-8 flex items-center justify-between border-b border-gold/20">
                <div>
                  <h3 className="font-display font-bold text-lg text-gold">Estimate Request Form</h3>
                  <p className="text-xs text-gray-400 mt-1">Estimated callback response: 15 minutes during business hours.</p>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">Fast Line</p>
                  <a href="tel:+447946264403" className="font-display font-bold text-gold text-sm hover:underline">+44 7946 264403</a>
                </div>
              </div>

              <div className="p-6 md:p-10">
                
                <AnimatePresence mode="wait">
                  {!submittedData ? (
                    <motion.form 
                      key="callback-form"
                      onSubmit={handleFormSubmit} 
                      className="space-y-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        
                        {/* Name field */}
                        <div>
                          <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                            Your Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="John Thompson"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-navy focus:ring-2 focus:ring-gold focus:border-transparent focus:outline-none transition-all text-sm"
                          />
                        </div>

                        {/* Phone field */}
                        <div>
                          <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +44 7946 264403"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-navy focus:ring-2 focus:ring-gold focus:border-transparent focus:outline-none transition-all text-sm"
                          />
                        </div>

                        {/* Email field */}
                        <div>
                          <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                            Email Address <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="john@example.co.uk"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-navy focus:ring-2 focus:ring-gold focus:border-transparent focus:outline-none transition-all text-sm"
                          />
                        </div>

                        {/* Service needed dropdown */}
                        <div>
                          <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                            Service Needed
                          </label>
                          <select
                            value={formData.service}
                            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-navy focus:ring-2 focus:ring-gold focus:border-transparent focus:outline-none transition-all text-sm"
                          >
                            <option value="">-- Please Select Service --</option>
                            {services.map((svc) => (
                              <option key={svc.id} value={svc.title}>
                                {svc.title}
                              </option>
                            ))}
                            <option value="Other / Not Listed">Other / Emergency Assistance</option>
                          </select>
                        </div>

                      </div>

                      {/* Preferred timeframe */}
                      <div>
                        <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                          Preferred Callback Timeframe
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { value: "asap", label: "⚡ ASAP" },
                            { value: "morning", label: "🌅 Morning" },
                            { value: "afternoon", label: "☀️ Afternoon" }
                          ].map((time) => (
                            <button
                              key={time.value}
                              type="button"
                              onClick={() => setFormData({ ...formData, preferredTime: time.value })}
                              className={`py-3 px-2 rounded-xl text-xs md:text-sm font-bold border transition-all cursor-pointer ${
                                formData.preferredTime === time.value
                                  ? "bg-navy text-white border-navy"
                                  : "bg-slate-50 text-gray-700 border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              {time.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Brief description */}
                      <div>
                        <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-2">
                          Briefly Describe the Plumbing Issue / Project
                        </label>
                        <textarea
                          rows={4}
                          placeholder="Please share details such as pipe location, dripping speed, or boiler model so our plumbing engineer can arrive prepared..."
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-navy focus:ring-2 focus:ring-gold focus:border-transparent focus:outline-none transition-all text-sm"
                        />
                      </div>

                      {/* Submit CTA */}
                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gold hover:bg-gold-hover text-navy text-center font-display font-bold py-4 rounded-xl shadow-lg shadow-gold/20 flex items-center justify-center gap-3 text-base transition-all disabled:opacity-50 cursor-pointer"
                          style={{ minHeight: "48px" }}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="w-5 h-5 border-2 border-navy border-t-transparent rounded-full animate-spin"></span>
                              Sending Request...
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5" />
                              Request a Callback
                            </>
                          )}
                        </button>
                      </div>

                      {/* Mobile phone direct action below form */}
                      <div className="pt-4 text-center border-t border-slate-100">
                        <p className="text-xs text-gray-500 mb-2">Rather speak to someone immediately?</p>
                        <a
                          href="tel:+447946264403"
                          className="inline-flex items-center gap-2 text-navy hover:text-gold font-display font-extrabold text-sm md:text-base border border-slate-300 rounded-xl px-5 py-2.5 bg-slate-50 hover:bg-slate-100 transition-all"
                          style={{ minHeight: "48px" }}
                        >
                          <PhoneCall className="w-4 h-4 text-gold animate-pulse" />
                          Direct Dial: +44 7946 264403
                        </a>
                      </div>

                    </motion.form>
                  ) : (
                    <motion.div
                      key="success-card"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center"
                    >
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      
                      <h3 className="font-display font-black text-navy text-2xl mb-2">
                        Callback Requested!
                      </h3>
                      <p className="text-emerald-800 text-sm max-w-md mx-auto mb-6">
                        Thank you, <strong>{submittedData.name}</strong>. Your plumbing callback request has been securely registered. Our duty dispatcher will contact you shortly.
                      </p>

                      {/* Booking receipt receipt */}
                      <div className="bg-white rounded-xl border border-emerald-100 p-5 text-left max-w-md mx-auto text-xs space-y-3 shadow-sm font-mono text-slate-700">
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span>Reference Code:</span>
                          <span className="font-bold text-navy">{submittedData.referenceNo}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span>Service Request:</span>
                          <span className="font-bold">{submittedData.service || "General Assistance"}</span>
                        </div>
                        <div className="flex justify-between border-b border-slate-100 pb-2">
                          <span>Preferred Time:</span>
                          <span className="font-bold uppercase text-navy">
                            {submittedData.preferredTime === "asap" ? "⚡ ASAP" : submittedData.preferredTime}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Submitted At:</span>
                          <span>{submittedData.submittedAt}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setSubmittedData(null)}
                        className="mt-8 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-all cursor-pointer"
                        style={{ minHeight: "48px" }}
                      >
                        Submit New Request
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>
        </section>

      </main>

      {/* 8. FOOTER */}
      <footer className="bg-navy text-white pt-16 pb-8 px-4 md:px-8 border-t border-gold/30">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Brand Block */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gold/10 p-2 rounded-lg border border-gold/20">
                  <Droplets className="w-6 h-6 text-gold" />
                </div>
                <span className="font-display font-extrabold text-xl tracking-tight">
                  GOLDEN<span className="text-gold">FLOW</span>
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                GoldenFlow Plumbing Ltd is a registered professional plumbing agency in Manchester, providing fully certified 24/7 emergency water repairs and modern planned utility installations.
              </p>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Trade Status</p>
                <p className="text-xs text-gray-300">Registered in England and Wales</p>
                <p className="text-[11px] text-gold font-mono">Company Number: #14839201</p>
              </div>
            </div>

            {/* Direct Services List */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-gold mb-5">
                Our Services
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                {services.map((svc) => (
                  <li key={svc.id}>
                    <button 
                      onClick={() => {
                        scrollToSection("services");
                        setServiceSearch(svc.title);
                      }}
                      className="hover:text-white hover:underline text-left transition-colors cursor-pointer focus:outline-none"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Districts */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-gold mb-5">
                Areas We Cover
              </h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-gray-400">
                {coverageAreas.map((area, idx) => (
                  <li key={idx}>
                    <button 
                      onClick={() => {
                        scrollToSection("coverage");
                        setPostcodeCheck(area);
                      }}
                      className="hover:text-white hover:underline text-left transition-colors cursor-pointer focus:outline-none"
                    >
                      • {area}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Contact Box */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-gold mb-5">
                Urgent Assistance
              </h4>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                <p className="text-xs text-gray-300">
                  Our emergency dispatcher lines are staffed 24 hours a day, 7 days a week.
                </p>
                <div className="space-y-2">
                  <span className="text-[9px] bg-red-600 text-white font-bold font-mono uppercase px-2 py-0.5 rounded tracking-wider">
                    Emergency Dispatch
                  </span>
                  <a 
                    href="tel:+447946264403" 
                    className="block font-display font-black text-lg text-white hover:text-gold transition-colors"
                  >
                    +44 7946 264403
                  </a>
                </div>
                <p className="text-[10px] text-gray-400">
                  Average dispatch arrival time: Under 1 Hour
                </p>
              </div>
            </div>

          </div>

          {/* Subfooter */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <p>© {new Date().getFullYear()} GoldenFlow Plumbing Ltd. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#home" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#home" className="hover:text-white transition-colors">Terms of Service</a>
              <span>•</span>
              <a href="#home" className="hover:text-white transition-colors">Companies House Entry</a>
            </div>
          </div>

        </div>
      </footer>

      {/* FLOATING ACTION WHATSAPP / TELEPHONE BUTTON IN GOLD */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        
        {/* Urgent Callback Quick Tooltip */}
        <div className="hidden sm:block bg-navy border border-gold/40 text-gold text-xs font-bold py-2 px-3 rounded-xl shadow-lg text-right max-w-[200px] select-none pointer-events-none animate-bounce">
          ⚡ Emergency 24/7 line active!
        </div>

        {/* The Action Button itself */}
        <a
          href="tel:+447946264403"
          className="w-14 h-14 bg-gold hover:bg-gold-hover text-navy rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-90 border-2 border-white focus:outline-none focus:ring-4 focus:ring-gold/30"
          aria-label="Call goldenflow plumber instantly"
          style={{ minWidth: "56px", minHeight: "56px" }}
        >
          <PhoneCall className="w-6 h-6 animate-pulse" />
        </a>
      </div>

      {/* SERVICE DETAILS DRAWER/MODAL POPUP */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border border-slate-200 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="bg-navy text-white p-6 relative">
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute right-4 top-4 p-2 text-white hover:text-gold transition-colors focus:outline-none"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="bg-gold/15 p-2 rounded-lg border border-gold/20 text-gold">
                    {(() => {
                      const Icon = selectedService.icon;
                      return <Icon className="w-6 h-6" />;
                    })()}
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-white pr-8">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                <div>
                  <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2">Service Overview</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {selectedService.longDescription}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                  <div>
                    <p className="text-gray-500 mb-1">Average Service Time</p>
                    <p className="font-bold text-navy flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold" /> {selectedService.averageTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Service Guarantee</p>
                    <p className="font-bold text-emerald-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> 100% Certified
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200/50 text-xs flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-amber-900">100% Transparent Price Policy</p>
                    <p className="text-amber-800 mt-1">We promise no hidden fees or weekend surcharges. Standard diagnostic assessment is completely free if repair goes ahead.</p>
                  </div>
                </div>
              </div>

              {/* Modal Footer actions */}
              <div className="bg-slate-50 border-t border-slate-200 p-6 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+447946264403"
                  className="w-full sm:w-1/2 text-center bg-gold hover:bg-gold-hover text-navy font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md transition-colors"
                  style={{ minHeight: "48px" }}
                >
                  <PhoneCall className="w-4 h-4" />
                  Call to Book Now
                </a>
                <button
                  onClick={() => {
                    setFormData({
                      ...formData,
                      service: selectedService.title
                    });
                    setSelectedService(null);
                    scrollToSection("contact");
                  }}
                  className="w-full sm:w-1/2 bg-navy text-white hover:bg-navy/90 font-bold py-3 rounded-xl text-sm transition-colors cursor-pointer"
                  style={{ minHeight: "48px" }}
                >
                  Request Online Callback
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
