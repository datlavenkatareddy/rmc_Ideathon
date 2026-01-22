import { FileText, Users, Presentation, Award } from "lucide-react";

const TimelineSection = () => {
  const stages = [
    {
      icon: FileText,
      phase: "Stage 1",
      title: "Registration & Idea Submission",
      date: "Opens Soon",
      description: "Complete registration and submit your idea using the official format.",
      details: [
        "Problem statement",
        "Mathematical approach or model",
        "Key assumptions",
        "Expected outcome or impact"
      ]
    },
    {
      icon: Users,
      phase: "Stage 2",
      title: "Shortlisting",
      date: "TBA",
      description: "Faculty panel reviews all submissions and shortlists teams based on criteria.",
      details: [
        "Problem relevance",
        "Logical structure",
        "Mathematical soundness",
        "Innovation and feasibility"
      ]
    },
    {
      icon: Presentation,
      phase: "Stage 3",
      title: "Final Presentation",
      date: "Ideathon Day",
      description: "Shortlisted teams present their ideas before the judging panel.",
      details: [
        "10 minutes - Idea presentation",
        "5 minutes - Question & Answer",
        "Use official PPT template",
        "Offline at seminar hall"
      ]
    },
    {
      icon: Award,
      phase: "Stage 4",
      title: "Evaluation & Awards",
      date: "Same Day",
      description: "Final evaluation followed by certificate and prize distribution.",
      details: [
        "Depth of mathematical reasoning",
        "Clarity of explanation",
        "Response to judges' questions",
        "Overall presentation quality"
      ]
    }
  ];

  return (
    <section id="timeline" className="py-20 lg:py-32 bg-background">
      <div className="container lg:pr-96">
        {/* Section header */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
          Stages & Timeline
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
          Your Journey to Victory
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-3xl">
          From registration to recognition — follow the four stages of the ideathon to showcase your mathematical thinking and innovation.
        </p>

        {/* Timeline */}
        <div className="space-y-0">
          {stages.map((stage, index) => (
            <div key={index} className="relative phase-line pl-16 pb-12">
              {/* Circle indicator */}
              <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-accent flex items-center justify-center z-10">
                <stage.icon className="w-5 h-5 text-accent-foreground" />
              </div>

              {/* Content card */}
              <div className="p-6 rounded-2xl bg-card border border-border card-shadow hover:elevated-shadow transition-all duration-300">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                    {stage.phase}
                  </span>
                  <span className="text-sm text-muted-foreground">{stage.date}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {stage.title}
                </h3>
                <p className="text-muted-foreground mb-4">{stage.description}</p>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {stage.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Important note */}
        <div className="mt-8 p-6 rounded-2xl bg-muted/50 border border-border">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Important:</strong> All deadlines are strict; late submissions will not be accepted. The organizing committee reserves the right to adjust timelines if required.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
