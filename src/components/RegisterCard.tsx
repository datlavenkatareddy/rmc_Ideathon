import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";

const GOOGLE_FORM_URL = "https://forms.google.com/your-form-url";

const RegisterCard = () => {
  const handleRegister = () => {
    window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Desktop sticky card */}
      <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 w-80 z-50">
        <div className="bg-card rounded-2xl register-card-shadow border border-border overflow-hidden">
          {/* Header */}
          <div className="bg-primary p-6">
            <h3 className="font-display text-xl font-bold text-primary-foreground mb-1">
              RMC Mathematics Ideathon
            </h3>
            <p className="text-primary-foreground/70 text-sm">2026 Edition</p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-5 h-5 text-accent" />
              <span className="text-foreground">March 2026</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="text-foreground">Offline Event</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-foreground">1-4 Members per Team</span>
            </div>

            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground mb-4">
                Undergraduate students only. Cross-department teams allowed.
              </p>
              <button
                onClick={handleRegister}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-all duration-200 group"
              >
                Register Now
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fixed bottom bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border p-4 safe-area-pb">
        <button
          onClick={handleRegister}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-accent text-accent-foreground font-semibold text-lg hover:bg-accent/90 transition-all duration-200 group"
        >
          Register Now
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </>
  );
};

export default RegisterCard;
