import { Users, FileCheck, Presentation, AlertTriangle, Gavel, Shield } from "lucide-react";

const RulesSection = () => {
  const ruleCategories = [
    {
      icon: Users,
      title: "Eligibility & Team Rules",
      rules: [
        "Open to undergraduate students only",
        "Team size: minimum 1, maximum 4 members",
        "Each participant can be part of only one team",
        "Team composition cannot be changed after submission deadline",
        "Cross-department teams are permitted"
      ]
    },
    {
      icon: FileCheck,
      title: "Submission Guidelines",
      rules: [
        "All ideas must be original and created by the team",
        "Plagiarism or copied content leads to immediate disqualification",
        "Proper references must be cited if external concepts are used",
        "Submissions only through official registration form",
        "Late or incomplete submissions will not be considered",
        "Must follow the official PPT template"
      ]
    },
    {
      icon: Presentation,
      title: "Presentation Rules",
      rules: [
        "Total time: 15 minutes per team",
        "10 minutes for idea presentation",
        "5 minutes for Q&A with judges",
        "Exceeding time limit may result in score penalties",
        "Presentations must be clear, concise, and logically structured"
      ]
    },
    {
      icon: Shield,
      title: "Problem & Solution Guidelines",
      rules: [
        "Problem statement must be clearly defined and relevant",
        "Solutions based on mathematical reasoning or modeling",
        "Include logical assumptions and structured analysis",
        "Coding or software implementation is not mandatory",
        "No extra advantage for coding-based solutions"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Disqualification Criteria",
      rules: [
        "Plagiarism detected in submission",
        "Violation of event rules",
        "False information provided during registration",
        "Unethical behavior observed",
        "Misconduct, misrepresentation, or disruption"
      ]
    },
    {
      icon: Gavel,
      title: "Judges' Decision & Rights",
      rules: [
        "Decision of the judging panel is final and binding",
        "No appeals or reconsiderations will be entertained",
        "Organizing committee may modify rules or timelines",
        "Committee reserves right to disqualify violating teams",
        "Updates will be communicated officially"
      ]
    }
  ];

  return (
    <section id="rules" className="py-20 lg:py-32 bg-muted/30">
      <div className="container lg:pr-96">
        {/* Section header */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
          Rules & Guidelines
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
          Play Fair, Win Fair
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-3xl">
          Review all rules and guidelines carefully before participating. Adherence to these rules ensures a fair and professional competition for everyone.
        </p>

        {/* Rules grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {ruleCategories.map((category, index) => (
            <div 
              key={index}
              className="p-6 rounded-2xl bg-card border border-border card-shadow"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>
              <ul className="space-y-3">
                {category.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Code of conduct */}
        <div className="mt-12 p-8 rounded-2xl bg-primary text-primary-foreground">
          <h3 className="font-display text-xl font-semibold mb-4">Code of Conduct</h3>
          <p className="text-primary-foreground/80 leading-relaxed">
            All participants are expected to maintain professional behavior throughout the event. 
            Respect towards judges, organizers, and fellow participants is mandatory. 
            Any form of misconduct, misrepresentation, or disruption will lead to immediate disqualification.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RulesSection;
