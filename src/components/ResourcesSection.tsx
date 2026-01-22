import { Download, FileText, ExternalLink } from "lucide-react";

const PPT_TEMPLATE_URL = "https://docs.google.com/presentation/your-template-url";

const ResourcesSection = () => {
  const handleDownload = () => {
    window.open(PPT_TEMPLATE_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="resources" className="py-20 lg:py-32 bg-muted/30">
      <div className="container lg:pr-96">
        {/* Section header */}
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
          Resources
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
          Get Started
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-3xl">
          Download the official presentation template to structure your idea submission. All final presentations must follow this format.
        </p>

        {/* Download card */}
        <div className="max-w-xl">
          <div className="p-8 rounded-2xl bg-card border border-border card-shadow">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-8 h-8 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  Official PPT Template
                </h3>
                <p className="text-muted-foreground mb-6">
                  Use this template for your final presentation. It includes sections for problem statement, methodology, solution, and impact analysis.
                </p>
                <button
                  onClick={handleDownload}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-all duration-200 group"
                >
                  <Download className="w-5 h-5" />
                  Download Template
                  <ExternalLink className="w-4 h-4 opacity-60" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-12 grid sm:grid-cols-2 gap-6 max-w-3xl">
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h4 className="font-semibold text-foreground mb-3">📝 Presentation Tips</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Keep slides clean and minimal</li>
              <li>• Use visuals to explain mathematical concepts</li>
              <li>• Practice staying within the 10-minute limit</li>
              <li>• Prepare for potential Q&A questions</li>
            </ul>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border">
            <h4 className="font-semibold text-foreground mb-3">💡 Idea Guidelines</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Focus on a well-defined problem</li>
              <li>• Clearly state your assumptions</li>
              <li>• Show mathematical reasoning</li>
              <li>• Highlight real-world impact</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
