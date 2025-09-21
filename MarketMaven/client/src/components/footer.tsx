import { ChartLine, Github, Twitter, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const footerLinks = {
    learn: [
      { label: 'Finance Glossary', action: () => scrollToSection('glossary') },
      { label: 'Product Explorer', action: () => scrollToSection('products') },
      { label: 'Investment Basics', href: '#educational' },
      { label: 'Finance Quiz', action: () => scrollToSection('quiz') },
    ],
    tools: [
      { label: 'Stock Lookup', action: () => scrollToSection('stocks') },
      { label: 'AI Assistant', action: () => scrollToSection('ai-assistant') },
      { label: 'Portfolio Tracker', href: '#portfolio' },
      { label: 'Calculators', href: '#calculators' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Mission', href: '#mission' },
      { label: 'Team', href: '#team' },
      { label: 'Careers', href: '#careers' },
    ],
    support: [
      { label: 'Help Center', href: '#help' },
      { label: 'Contact Us', href: '#contact' },
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#twitter', label: 'Twitter' },
    { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
    { icon: Github, href: '#github', label: 'GitHub' },
    { icon: Mail, href: 'mailto:hello@financeassistant.ai', label: 'Email' },
  ];

  return (
    <footer className="bg-card border-t border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <ChartLine className="text-2xl text-primary" data-testid="footer-logo" />
              <span className="text-xl font-bold text-foreground" data-testid="footer-brand">
                Finance Assistant AI
              </span>
            </div>
            <p className="text-muted-foreground mb-6 text-sm" data-testid="footer-description">
              Making finance accessible through AI-powered education and personalized explanations.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                  data-testid={`social-${social.label.toLowerCase()}`}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Learn Section */}
          <div>
            <h4 className="font-semibold text-foreground mb-4" data-testid="footer-learn-title">
              Learn
            </h4>
            <ul className="space-y-3">
              {footerLinks.learn.map((link, index) => (
                <li key={index}>
                  {link.action ? (
                    <button
                      onClick={link.action}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm text-left"
                      data-testid={`footer-learn-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                      data-testid={`footer-learn-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Tools Section */}
          <div>
            <h4 className="font-semibold text-foreground mb-4" data-testid="footer-tools-title">
              Tools
            </h4>
            <ul className="space-y-3">
              {footerLinks.tools.map((link, index) => (
                <li key={index}>
                  {link.action ? (
                    <button
                      onClick={link.action}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm text-left"
                      data-testid={`footer-tools-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                      data-testid={`footer-tools-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Company Section */}
          <div>
            <h4 className="font-semibold text-foreground mb-4" data-testid="footer-company-title">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-testid={`footer-company-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Section */}
          <div>
            <h4 className="font-semibold text-foreground mb-4" data-testid="footer-support-title">
              Support
            </h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    data-testid={`footer-support-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-muted-foreground text-sm" data-testid="footer-copyright">
                &copy; {new Date().getFullYear()} Finance Assistant AI. All rights reserved.
              </p>
              <p className="text-muted-foreground text-xs mt-1" data-testid="footer-disclaimer">
                Educational purposes only. Not financial advice.
              </p>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <span>Made with</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>for financial literacy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
