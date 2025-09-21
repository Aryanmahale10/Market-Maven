import { useState } from "react";
import { Menu, X, ChartLine, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleAIAssistantClick = () => {
    scrollToSection('ai-assistant');
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <ChartLine className="text-2xl text-primary" data-testid="logo-icon" />
            <span className="text-xl font-bold text-foreground" data-testid="brand-name">
              Finance Assistant AI
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')} 
              className="text-primary font-medium border-b-2 border-primary pb-4"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('glossary')} 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-glossary"
            >
              Glossary
            </button>
            <button 
              onClick={() => scrollToSection('products')} 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-products"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection('stocks')} 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-stocks"
            >
              Stock Lookup
            </button>
            <button 
              onClick={() => scrollToSection('quiz')} 
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="nav-quiz"
            >
              Quiz
            </button>
            <Button 
              onClick={handleAIAssistantClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="nav-ai-assistant"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              AI Assistant
            </Button>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button
                onClick={() => scrollToSection('home')}
                className="block px-3 py-2 text-primary font-medium w-full text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('glossary')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground w-full text-left"
                data-testid="mobile-nav-glossary"
              >
                Glossary
              </button>
              <button
                onClick={() => scrollToSection('products')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground w-full text-left"
                data-testid="mobile-nav-products"
              >
                Products
              </button>
              <button
                onClick={() => scrollToSection('stocks')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground w-full text-left"
                data-testid="mobile-nav-stocks"
              >
                Stock Lookup
              </button>
              <button
                onClick={() => scrollToSection('quiz')}
                className="block px-3 py-2 text-muted-foreground hover:text-foreground w-full text-left"
                data-testid="mobile-nav-quiz"
              >
                Quiz
              </button>
              <Button
                onClick={handleAIAssistantClick}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-2"
                data-testid="mobile-nav-ai-assistant"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                AI Assistant
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
