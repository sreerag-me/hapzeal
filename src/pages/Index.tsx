import { Phone, Instagram, MessageCircle, Globe, Navigation, MapPin, Users, Headset, Star } from "lucide-react";
import hapzealLogo from "@/assets/hapzeal-logo.png";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-start px-4 py-8 relative overflow-x-hidden font-body text-foreground selection:bg-primary/20">
      {/* Elite Background System */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Dynamic Theme Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-primary/15 blur-[120px] animate-pulse-soft" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent/10 blur-[100px] animate-pulse-soft" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-secondary/5 blur-[150px]" />

        {/* Subtle Grain/Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.02] contrast-125 brightness-100 pointer-events-none"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-[380px] gap-6">
        {/* Profile Section */}
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="opacity-0 animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full scale-90 group-hover:scale-110 transition-transform duration-500" />
              <img
                src={hapzealLogo}
                alt="Logo"
                className="relative w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-[0_0_20px_rgba(0,0,0,0.05)]"
              />
            </div>
          </div>
          <div className="opacity-0 animate-fade-in space-y-1 px-4" style={{ animationDelay: "0.3s" }}>
            <h1 className="text-foreground/40 text-[10px] sm:text-xs font-medium tracking-[0.2em] uppercase font-heading">
              Hapzeal Premium
            </h1>
            <p className="text-foreground/80 text-xs sm:text-sm font-medium italic tracking-wide">
              "Where your gladness meets its zeal"
            </p>
          </div>
        </div>

        {/* Primary Actions */}
        <div className="flex flex-col w-full gap-3 px-2 opacity-0 animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <Button
            className="h-12 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onClick={() => window.location.href = '#'}
          >
            View Menu
          </Button>
          <Button
            variant="outline"
            className="h-12 rounded-xl border-2 border-primary/20 bg-card/30 backdrop-blur-2xl font-bold text-base hover:bg-card/50 hover:border-primary/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            onClick={() => window.location.href = '#'}
          >
            Our Outlets
          </Button>
        </div>

        {/* Short Cards 1x3 Grid */}
        <div className="grid grid-cols-3 gap-2 w-full px-2 opacity-0 animate-fade-in" style={{ animationDelay: "0.7s" }}>
          {[
            { label: "Phone", icon: Phone, href: "tel:9544550955" },
            { label: "Instagram", icon: Instagram, href: "https://www.instagram.com/hapzeal_india" },
            { label: "WhatsApp", icon: MessageCircle, href: "https://wa.me/919544550955" },
          ].map((card, index) => (
            <a
              key={index}
              href={card.href}
              target={card.href.startsWith('http') ? "_blank" : undefined}
              rel={card.href.startsWith('http') ? "noopener noreferrer" : undefined}
              className="
                group flex flex-col items-center justify-center p-3 aspect-square rounded-[1.25rem] 
                border border-border/50 bg-card/30 backdrop-blur-2xl
                transition-all duration-500 hover:bg-card/50 hover:border-border hover:-translate-y-1 hover:shadow-lg
                active:scale-[0.95]
              "
            >
              <div className="mb-1.5 p-1.5 rounded-lg bg-foreground/[0.03] group-hover:bg-primary/10 transition-colors duration-500">
                <card.icon className="w-4 h-4 text-foreground/70 group-hover:text-primary transition-colors duration-500" />
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-foreground/40 group-hover:text-foreground/80 transition-colors duration-500 text-center">
                {card.label}
              </span>
            </a>
          ))}
        </div>

        {/* Secondary Links Section */}
        <div className="flex flex-col w-full gap-3 px-2 opacity-0 animate-fade-in" style={{ animationDelay: "0.9s" }}>
          {[
            { label: "Join Zeal Club", icon: Star, href: "#", primary: true },
            { label: "Official Website", icon: Globe, href: "#" },
            { label: "Customer Care", icon: Headset, href: "#" },
          ].map((link, index) => (
            <a
              key={index}
              href={link.href}
              className={`
                group w-full px-5 py-3 rounded-[1.5rem] 
                border border-border/50 bg-card/30 backdrop-blur-2xl
                flex items-center gap-3 transition-all duration-500
                hover:bg-card/50 hover:border-border hover:-translate-y-1 hover:shadow-md
                active:scale-[0.98]
                ${link.primary ? 'border-primary/30 bg-primary/5' : ''}
              `}
            >
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-foreground/[0.03] border border-border group-hover:bg-foreground/[0.05] transition-all duration-500 ${link.primary ? 'bg-primary/10 border-primary/20' : ''}`}>
                <link.icon className={`w-4 h-4 text-foreground/70 group-hover:text-foreground transition-colors duration-500 ${link.primary ? 'text-primary group-hover:text-primary' : ''}`} />
              </div>
              <span className={`text-xs font-semibold tracking-wide text-foreground/80 group-hover:text-foreground transition-colors duration-500 ${link.primary ? 'text-primary/90 font-bold' : ''}`}>
                {link.label}
              </span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-4 opacity-0 animate-fade-in text-center" style={{ animationDelay: "1.1s" }}>
          <p className="text-foreground/20 text-[9px] uppercase tracking-[0.3em] font-bold">
            EST. 2025 • HAPZEAL INDIA
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
