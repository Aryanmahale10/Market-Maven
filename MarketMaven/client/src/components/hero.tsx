import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="gradient-bg py-20" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6" data-testid="hero-title">
          Make Finance <span className="text-accent">Accessible</span>
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto" data-testid="hero-description">
          Your personal AI-powered finance assistant. Learn concepts, track markets, explore products, and get personalized explanations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={() => scrollToSection('glossary')}
            className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
            data-testid="cta-start-learning"
          >
            Start Learning
          </Button>
          <Button 
            onClick={() => scrollToSection('products')}
            variant="outline"
            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors bg-transparent"
            data-testid="cta-explore-features"
          >
            Explore Features
          </Button>
        </div>
      </div>
    </section>
  );
}
