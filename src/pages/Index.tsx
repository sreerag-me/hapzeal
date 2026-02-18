import { Phone, Instagram, MessageCircle, IceCream, Cherry, CakeSlice } from "lucide-react";
import hapzealLogo from "@/assets/hapzeal-logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden">
      {/* Decorative floating shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-foreground/5 blur-3xl animate-pulse-soft" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/4 right-10 text-foreground/10 animate-float" style={{ "--rotate": "12deg", animationDelay: "0s" } as React.CSSProperties}>
          <IceCream className="w-16 h-16" />
        </div>
        <div className="absolute bottom-1/4 left-8 text-foreground/10 animate-float" style={{ "--rotate": "-12deg", animationDelay: "1s" } as React.CSSProperties}>
          <Cherry className="w-12 h-12" />
        </div>
        <div className="absolute top-1/2 right-1/4 text-foreground/10 animate-float" style={{ "--rotate": "6deg", animationDelay: "2s" } as React.CSSProperties}>
          <CakeSlice className="w-14 h-14" />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-7 max-w-sm w-full">
        {/* Logo */}
        <div className="opacity-0 animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <img
            src={hapzealLogo}
            alt="Hapzeal India - Ice Cream & Desserts"
            className="w-44 h-44 sm:w-52 sm:h-52 object-contain drop-shadow-2xl"
          />
        </div>

        {/* Tagline */}
        <div className="text-center opacity-0 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <h1 className="font-display text-foreground text-2xl sm:text-3xl font-semibold leading-snug">
            Ice Cream & Desserts
          </h1>
          <p className="text-foreground/70 text-sm sm:text-base mt-2 font-body tracking-wide italic">
            Where your gladness meets its zeal
          </p>
        </div>

        {/* Glass card with action buttons */}
        <div
          className="w-full bg-card backdrop-blur-md rounded-3xl border border-border p-5 flex flex-col gap-3 shadow-xl opacity-0 animate-fade-in"
          style={{ animationDelay: "0.5s" }}
        >
          <a
            href="#"
            className="bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wider uppercase text-center py-3.5 rounded-2xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            🍦 View Menu
          </a>
          <a
            href="#"
            className="bg-accent text-accent-foreground font-body font-semibold text-sm tracking-wider uppercase text-center py-3.5 rounded-2xl hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            📍 Our Outlets
          </a>
          <a
            href="#"
            className="bg-foreground/10 text-foreground font-body font-semibold text-sm tracking-wider uppercase text-center py-3.5 rounded-2xl border border-border hover:bg-foreground/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            ⭐ Join Zeal Club
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 opacity-0 animate-fade-in" style={{ animationDelay: "0.7s" }}>
          <a
            href="tel:9544550955"
            className="bg-card backdrop-blur-md border border-border text-foreground w-14 h-14 rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg"
            aria-label="Phone"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href="https://www.instagram.com/hapzeal_india"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card backdrop-blur-md border border-border text-foreground w-14 h-14 rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://wa.me/919544550955"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card backdrop-blur-md border border-border text-foreground w-14 h-14 rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-lg"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-5 h-5" />
          </a>
        </div>

        {/* Footer */}
        <p className="text-foreground/40 text-xs font-body opacity-0 animate-fade-in" style={{ animationDelay: "0.9s" }}>
          © 2025 Hapzeal India
        </p>
      </div>
    </div>
  );
};

export default Index;
