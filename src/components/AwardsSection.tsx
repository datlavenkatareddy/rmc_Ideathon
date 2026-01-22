import { Trophy, Medal, Award, Star, GraduationCap } from "lucide-react";

const AwardsSection = () => {
  return (
    <section id="awards" className="py-20 lg:py-32 bg-background">
      <div className="container lg:pr-96">
        {/* Section header */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
          Awards & Prizes
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
          Recognition for Excellence
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-3xl">
          The RMC Mathematics Ideathon 2026 recognizes excellence in mathematical reasoning, innovation, and presentation. Awards are structured to encourage healthy competition while maintaining academic integrity.
        </p>

        {/* Main prizes */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          {/* First Prize */}
          <div className="relative p-8 rounded-2xl bg-gradient-to-br from-prize-gold-from to-prize-gold-to border-2 border-gold/30 overflow-hidden">
            <div className="absolute top-4 right-4">
              <Trophy className="w-16 h-16 text-gold/20" />
            </div>
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl gold-gradient flex items-center justify-center mb-5">
                <Trophy className="w-8 h-8 text-accent-foreground" />
              </div>
              <span className="text-sm font-medium text-gold">First Prize</span>
              <h3 className="font-display text-2xl font-bold text-foreground mt-1 mb-4">
                🥇 Winner
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-foreground">
                  <Star className="w-4 h-4 text-gold" />
                  Cash Award
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <Award className="w-4 h-4 text-gold" />
                  Winner Certificate
                </li>
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <span className="w-4" />
                  Outstanding problem identification, mathematical depth & presentation
                </li>
              </ul>
            </div>
          </div>

          {/* Second Prize */}
          <div className="relative p-8 rounded-2xl bg-gradient-to-br from-prize-silver-from to-prize-silver-to border-2 border-silver/30 overflow-hidden">
            <div className="absolute top-4 right-4">
              <Medal className="w-16 h-16 text-silver/20" />
            </div>
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-silver flex items-center justify-center mb-5">
                <Medal className="w-8 h-8 text-accent-foreground" />
              </div>
              <span className="text-sm font-medium text-silver">Second Prize</span>
              <h3 className="font-display text-2xl font-bold text-foreground mt-1 mb-4">
                🥈 Runner Up
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-foreground">
                  <Star className="w-4 h-4 text-silver" />
                  Cash Award
                </li>
                <li className="flex items-center gap-2 text-foreground">
                  <Award className="w-4 h-4 text-silver" />
                  Merit Certificate
                </li>
                <li className="flex items-center gap-2 text-muted-foreground text-sm">
                  <span className="w-4" />
                  Strong analytical approach and clarity of reasoning
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Other recognitions */}
        <div className="grid sm:grid-cols-3 gap-6">
          {/* Participation */}
          <div className="p-6 rounded-2xl bg-card border border-border card-shadow text-center">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <GraduationCap className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              🎓 Participation Certificate
            </h3>
            <p className="text-sm text-muted-foreground">
              All teams that complete the ideathon and present their ideas
            </p>
          </div>

          {/* Special Recognition */}
          <div className="p-6 rounded-2xl bg-card border border-border card-shadow text-center">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Star className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              🏅 Special Recognition
            </h3>
            <p className="text-sm text-muted-foreground">
              Best Mathematical Model, Best Innovative Idea, Best Presentation
            </p>
          </div>

          {/* Faculty Appreciation */}
          <div className="p-6 rounded-2xl bg-card border border-border card-shadow text-center">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
              <Award className="w-7 h-7 text-accent" />
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              🎖 Faculty Appreciation
            </h3>
            <p className="text-sm text-muted-foreground">
              Appreciation certificates and mementos for judges and faculty
            </p>
          </div>
        </div>

        {/* Note */}
        <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-border">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Note:</strong> Prizes will be awarded only after successful completion of all evaluation stages. 
            Certificates will be issued only to eligible and verified participants. 
            Special recognitions are subject to the discretion of the judging panel.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;
