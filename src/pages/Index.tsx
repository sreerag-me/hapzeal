import { Phone, Instagram, MessageCircle } from "lucide-react";
import hapzealLogo from "@/assets/hapzeal-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      {/* Background pattern overlay */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <pattern id="pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <circle cx="100" cy="100" r="80" fill="none" stroke="white" strokeWidth="1" />
            <path d="M0 100 Q50 50 100 0 Q150 50 200 100 Q150 150 100 200 Q50 150 0 100Z" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#pattern)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 max-w-md w-full">
        {/* Logo */}
        <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <img
            src={hapzealLogo}
            alt="Hapzeal India"
            className="w-48 h-48 sm:w-56 sm:h-56 object-contain"
          />
        </div>

        {/* Tagline */}
        <h1
          className="font-display text-foreground text-center text-sm sm:text-base tracking-[0.35em] uppercase leading-relaxed opacity-0 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          Where your
          <br />
          gladness meets its
          <br />
          zeal
        </h1>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 w-full max-w-[220px] opacity-0 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <a
            href="#"
            className="bg-primary text-primary-foreground font-display text-xs tracking-[0.3em] uppercase text-center py-3 px-6 rounded-full hover:opacity-90 transition-opacity"
          >
            View Menu
          </a>
          <a
            href="#"
            className="bg-primary text-primary-foreground font-display text-xs tracking-[0.3em] uppercase text-center py-3 px-6 rounded-full hover:opacity-90 transition-opacity"
          >
            Outlets
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 opacity-0 animate-fade-in" style={{ animationDelay: "0.7s" }}>
          <a
            href="tel:9544550955"
            className="bg-primary text-primary-foreground w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
            aria-label="Phone"
          >
            <Phone className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
          <a
            href="https://www.instagram.com/hapzeal_india"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
            aria-label="Instagram"
          >
            <Instagram className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
          <a
            href="https://wa.me/919544550955"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-primary-foreground w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center hover:scale-105 transition-transform shadow-lg"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
        </div>

        {/* Join Button */}
        <div className="opacity-0 animate-fade-in" style={{ animationDelay: "0.9s" }}>
          <a
            href="#"
            className="border-2 border-foreground text-foreground font-display text-xs tracking-[0.3em] uppercase py-3 px-8 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Join Zeal Club
          </a>
        </div>
      </div>
    </div>
  );
};

export default Index;
