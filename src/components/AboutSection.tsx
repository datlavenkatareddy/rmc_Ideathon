import { Brain, Lightbulb, Target, TrendingUp } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Brain,
      title: "Mathematical Thinking",
      description: "Apply mathematical concepts and logical reasoning to solve complex problems."
    },
    {
      icon: Lightbulb,
      title: "Structured Ideation",
      description: "Develop well-defined problem statements with clear assumptions and methodologies."
    },
    {
      icon: Target,
      title: "Real-World Impact",
      description: "Focus on solutions that address real-world, theoretical, or optimization-based challenges."
    },
    {
      icon: TrendingUp,
      title: "Effective Presentation",
      description: "Emphasize clarity of ideas, sound reasoning, and compelling presentation over coding."
    }
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container lg:pr-96">
        <div className="max-w-3xl">
          {/* Section header */}
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            About the Ideathon
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
            Where Mathematics Meets Innovation
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            RMC Mathematics Ideathon 2026 is an academic innovation challenge where students apply mathematical thinking, logical reasoning, and structured ideation to solve real-world and conceptual problems. The event emphasizes clarity of ideas, sound reasoning, and effective presentation over coding.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border card-shadow hover:elevated-shadow transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
