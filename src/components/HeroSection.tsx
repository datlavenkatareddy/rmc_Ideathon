import { ArrowRight, Calendar, Users, Clock } from "lucide-react";

interface HeroSectionProps {
  onRegisterClick: () => void;
}

const HeroSection = ({ onRegisterClick }: HeroSectionProps) => {
  return (
    <section className="hero-gradient min-h-screen relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-hero-accent/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-hero-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-hero-accent/5 to-transparent rounded-full" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--hero-text)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--hero-text)) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="container relative z-10 pt-20 pb-32 lg:pt-32 lg:pb-40">
        <div className="max-w-4xl mx-auto text-center lg:text-left lg:max-w-none lg:pr-96">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-hero-accent/10 border border-hero-accent/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-hero-accent animate-pulse" />
            <span className="text-sm font-medium text-hero-accent">Registration Open</span>
          </div>

          {/* Main headline */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-hero-text mb-6 tracking-tight">
            <span className="block">Create.</span>
            <span className="block gradient-text">Compete.</span>
            <span className="block">Conquer.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-hero-muted max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            RMC Mathematics Ideathon 2026 — Where analytical minds transform abstract ideas into impactful solutions through mathematical reasoning and structured innovation.
          </p>

          {/* CTA for mobile */}
          <button
            onClick={onRegisterClick}
            className="lg:hidden inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-hero-accent text-white font-semibold text-lg hover:bg-hero-accent/90 transition-all duration-200 hover:gap-3 group"
          >
            Register Now
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Quick stats */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-8 mt-16">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-hero-accent/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-hero-accent" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-hero-text">1-4</p>
                <p className="text-sm text-hero-muted">Team Members</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-hero-accent/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-hero-accent" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-hero-text">15 min</p>
                <p className="text-sm text-hero-muted">Final Pitch</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-hero-accent/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-hero-accent" />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-hero-text">Offline</p>
                <p className="text-sm text-hero-muted">Event Mode</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-hero-muted animate-float">
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <div className="w-6 h-10 rounded-full border-2 border-hero-muted/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 rounded-full bg-hero-muted animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
