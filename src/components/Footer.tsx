const Footer = () => {
  return (
    <footer className="py-12 bg-primary text-primary-foreground">
      <div className="container lg:pr-96">
        <div className="text-center lg:text-left">
          <h3 className="font-display text-2xl font-bold mb-2">
            RMC Mathematics Ideathon 2026
          </h3>
          <p className="text-primary-foreground/70 mb-6">
            Create. Compete. Conquer.
          </p>
          <div className="border-t border-primary-foreground/10 pt-6">
            <p className="text-sm text-primary-foreground/60">
              © 2026 RMC Mathematics Ideathon. All rights reserved.
            </p>
            <p className="text-xs text-primary-foreground/40 mt-2">
              The organizing committee reserves the right to modify timelines, rules, or formats if required.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
