import { Users, Clock, Presentation, CheckCircle2 } from "lucide-react";

const FrameworkSection = () => {
  const frameworks = [
    {
      icon: Users,
      label: "Team Size",
      value: "1-4 Members",
      description: "Form teams with 1 to 4 undergraduate students"
    },
    {
      icon: Clock,
      label: "Presentation Time",
      value: "15 Minutes",
      description: "10 min pitch + 5 min Q&A session"
    },
    {
      icon: Presentation,
      label: "Event Type",
      value: "Non-Coding",
      description: "Focus on mathematical reasoning, not software"
    },
    {
      icon: CheckCircle2,
      label: "Event Mode",
      value: "Offline",
      description: "Seminar Hall with projector and audio"
    }
  ];

  return (
    <section id="framework" className="py-20 lg:py-32 bg-muted/30">
      <div className="container lg:pr-96">
        {/* Section header */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
          Event Framework
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
          RMC Mathematics Ideathon 2026
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-3xl">
          An academic ideathon encouraging undergraduate students to apply mathematical concepts, logical reasoning, and structured ideation to solve real-world, theoretical, or optimization-based problems.
        </p>

        {/* Framework cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {frameworks.map((item, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-card border border-border card-shadow text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <item.icon className="w-8 h-8 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
              <p className="font-display text-2xl font-bold text-foreground mb-2">{item.value}</p>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Key points */}
        <div className="mt-16 p-8 rounded-2xl bg-card border border-border card-shadow">
          <h3 className="font-display text-xl font-semibold text-foreground mb-6">Problem Approach</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Identify a well-defined problem",
              "Apply mathematical modeling",
              "Use logical reasoning with clear assumptions",
              "Focus on feasibility and potential impact",
              "Coding or software development is not mandatory",
              "Solutions based on structured analysis"
            ].map((point, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-accent" />
                </div>
                <span className="text-foreground">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameworkSection;
