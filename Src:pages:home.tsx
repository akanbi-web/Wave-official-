import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SiInstagram, SiWhatsapp } from "react-icons/si";
import { Menu, X, Scissors, MapPin, Clock, Phone, Star, ChevronDown } from "lucide-react";

import img1 from "@assets/IMG_2480_1779138558649.jpeg";
import img2 from "@assets/IMG_2479_1779138558649.jpeg";
import img3 from "@assets/IMG_2478_1779138558649.jpeg";
import img4 from "@assets/IMG_2477_1779138558649.jpeg";
import img5 from "@assets/IMG_2476_1779138558649.jpeg";
import img6 from "@assets/IMG_2475_1779138558649.jpeg";

const WHATSAPP_LINK = "https://wa.me/2348115001158?text=Hello%20Wave%27s%20Cut%2C%20I%20want%20to%20book%20a%20cut";
const IG_LINK = "https://www.instagram.com/akanbi04_6?igsh=Y3BzZTV4cXB0NnNp&utm_source=qr";
const IG_HANDLE = "@akanbi04_6";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const services = [
    { title: "Signature Fade", price: "₦3,500", desc: "Precision fade tailored to your head shape." },
    { title: "Shape-Up & Line", price: "₦2,000", desc: "Crisp, razor-sharp edges." },
    { title: "Full Barbing + Beard Styling", price: "₦5,000", desc: "Complete head and beard transformation." },
    { title: "Hair Coloring", price: "₦8,000+", desc: "Premium dyes and bleaching services." },
    { title: "Kids Cut", price: "₦2,500", desc: "Gentle and stylish cuts for the young ones." },
    { title: "VIP Session", price: "₦12,000", desc: "Private room, hot towel, facial wash & cut." }
  ];

  const galleryImages = [
    { src: img1, label: "Cornrow Fade" },
    { src: img2, label: "Clean Fade + Beard" },
    { src: img3, label: "Signature Taper" },
    { src: img4, label: "Precision Line-Up" },
    { src: img5, label: "Braids & Skin Fade" },
    { src: img6, label: "Dreads & Taper" },
  ];

  const igImages = [img3, img1, img5, img2, img6, img4];

  const reviews = [
    { name: "Femi O.", text: "Best barber in Lagos Island, no argument. My fade was cold." },
    { name: "Chidera M.", text: "Came in looking stressed, left looking like a CEO. Wave's Cut different." },
    { name: "Tobi A.", text: "Been going here for 6 months. My hair game went from a 6 to a 10." }
  ];

  return (
    <div className="bg-background min-h-screen text-foreground font-sans overflow-x-hidden">
      {/* Floating WhatsApp Button */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        style={{ boxShadow: "0 0 20px rgba(37,211,102,0.45)" }}
        data-testid="floating-whatsapp"
      >
        <SiWhatsapp className="w-8 h-8" />
      </a>

      {/* Navbar */}
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${isScrolled ? "bg-background/85 backdrop-blur-md border-b border-border py-4" : "bg-transparent py-6"}`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="text-3xl font-display text-primary tracking-wider" data-testid="nav-logo">
            WAVE'S CUT
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
            <a href="#gallery" className="text-sm font-medium hover:text-primary transition-colors">Gallery</a>
            <a href="#reviews" className="text-sm font-medium hover:text-primary transition-colors">Reviews</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded font-semibold text-sm transition-all"
              style={{ boxShadow: "0 0 16px rgba(212,175,55,0.4)" }}
              data-testid="nav-book-now"
            >
              Book Now
            </a>
          </nav>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-card border-b border-border py-6 px-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Services</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Gallery</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Reviews</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium hover:text-primary">Contact</a>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-6 py-3 rounded font-bold text-center mt-2"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </header>

      {/* Hero Section — split layout with real photo */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background image — rightside photo bleed */}
        <div className="absolute inset-0 flex">
          <div className="w-full md:w-1/2 bg-background" />
          <div className="hidden md:block w-1/2 relative">
            <img
              src={img3}
              alt="Wave's Cut signature style"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          </div>
        </div>

        {/* Mobile hero bg */}
        <div className="absolute inset-0 md:hidden">
          <img src={img3} alt="Wave's Cut" className="w-full h-full object-cover object-top opacity-25" />
          <div className="absolute inset-0 bg-background/70" />
        </div>

        {/* Gold glow orb */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 md:grid md:grid-cols-2 md:items-center pt-24">
          <div className="text-left">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-primary font-semibold tracking-[0.3em] uppercase text-sm mb-4"
            >
              Lagos Island's Finest
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-7xl lg:text-8xl font-display uppercase tracking-tight mb-6 leading-none"
            >
              Sharp Cuts{" "}
              <span
                className="text-primary block"
                style={{ textShadow: "0 0 40px rgba(212,175,55,0.5)" }}
              >
                Only.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-base md:text-lg text-muted-foreground max-w-md mb-10 font-light leading-relaxed"
            >
              Lagos's finest barber experience — precision cuts, premium vibes, zero compromise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-start gap-4"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded font-bold text-base transition-all hover:brightness-110"
                style={{ boxShadow: "0 0 24px rgba(212,175,55,0.5)" }}
                data-testid="hero-book-btn"
              >
                Book on WhatsApp
              </a>
              <a
                href="#gallery"
                className="w-full sm:w-auto border border-white/50 text-white px-8 py-4 rounded font-bold text-base hover:border-primary hover:text-primary transition-all"
                data-testid="hero-work-btn"
              >
                See Our Work
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown size={28} className="text-primary/60" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-4">What We <span className="text-primary">Offer</span></h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                className="bg-card border border-border p-8 rounded-lg hover:border-primary/50 transition-all duration-300 group relative overflow-hidden cursor-default"
              >
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-400" />
                <Scissors className="text-primary w-8 h-8 mb-6" />
                <div className="flex justify-between items-start mb-3 relative z-10">
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <span className="text-primary font-bold ml-2 flex-shrink-0">{service.price}</span>
                </div>
                <p className="text-muted-foreground relative z-10 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-4">The Work <span className="text-primary">Speaks</span></h2>
            <div className="w-16 h-1 bg-primary mx-auto mb-4" />
            <p className="text-muted-foreground text-sm tracking-widest uppercase">Real clients. Real results.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {galleryImages.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="aspect-[4/5] relative overflow-hidden rounded-xl group cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={`Wave's Cut — ${item.label}`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gradient overlay always present for premium feel */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {/* Label on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-primary font-display text-lg tracking-wider">{item.label}</p>
                </div>
                {/* Gold border glow on hover */}
                <div className="absolute inset-0 rounded-xl ring-0 group-hover:ring-1 ring-primary/40 transition-all duration-300" style={{ boxShadow: "inset 0 0 0 0 transparent" }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-24 bg-card/30">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-4">We're On <span className="text-primary">The Gram</span></h2>
            <p className="text-muted-foreground mb-8">Follow our daily drops and style inspiration.</p>
            <a
              href={IG_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-3 rounded-full font-semibold transition-all"
              data-testid="ig-follow-btn"
            >
              <SiInstagram /> {IG_HANDLE}
            </a>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {igImages.map((src, i) => (
              <a
                key={i}
                href={IG_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="aspect-square relative group overflow-hidden rounded-lg bg-card"
              >
                <img src={src} alt="Instagram post" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <SiInstagram className="text-white w-6 h-6" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-4">What They're <span className="text-primary">Saying</span></h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-card border border-border p-8 rounded-xl relative hover:border-primary/30 transition-colors"
              >
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(5)].map((_, j) => <Star key={j} size={15} fill="currentColor" />)}
                </div>
                <p className="text-base font-medium text-white mb-8 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {review.name.charAt(0)}
                  </div>
                  <span className="text-muted-foreground font-semibold text-sm">{review.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-primary/5 border-t border-primary/10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-4xl md:text-6xl font-display text-white mb-8">Find <span className="text-primary">Us</span></h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">Address</h4>
                    <p className="text-muted-foreground">24 Freeman Street<br />Lagos Island, Lagos</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">Hours</h4>
                    <p className="text-muted-foreground">Mon–Sat: 8am–9pm<br />Sunday: 10am–6pm</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">Phone</h4>
                    <a href="tel:+2348115001158" className="text-muted-foreground hover:text-primary transition-colors">
                      0811 500 1158
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <SiInstagram className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-bold mb-1">Instagram</h4>
                    <a href={IG_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      {IG_HANDLE}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-primary/20 rounded-xl overflow-hidden shadow-2xl"
            >
              {/* Preview image */}
              <div className="relative h-52 overflow-hidden">
                <img src={img4} alt="Wave's Cut barbershop" className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              </div>

              <div className="p-10 relative">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-[50px]" />
                <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Ready for a fresh cut?</h3>
                <p className="text-muted-foreground mb-8 relative z-10 text-sm">Skip the wait. Message us directly to secure your slot.</p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-5 rounded-lg font-bold text-base transition-all hover:brightness-110 relative z-10"
                  style={{ boxShadow: "0 0 28px rgba(212,175,55,0.4)" }}
                  data-testid="contact-whatsapp-btn"
                >
                  <SiWhatsapp size={22} />
                  Book on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-display text-white tracking-wider mb-1">WAVE'S CUT</h3>
            <p className="text-primary font-medium text-xs tracking-[0.25em] uppercase">Sharp Cuts Only.</p>
          </div>

          <div className="flex gap-6">
            <a href={IG_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <SiInstagram size={22} />
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <SiWhatsapp size={22} />
            </a>
          </div>

          <div className="text-muted-foreground text-xs text-center md:text-right leading-relaxed">
            © 2025 Wave's Cut. Lagos Island.<br />All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
