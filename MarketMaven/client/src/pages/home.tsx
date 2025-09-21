import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Glossary from "@/components/glossary";
import AIAssistant from "@/components/ai-assistant";
import ProductsExplorer from "@/components/products-explorer";
import StockLookup from "@/components/stock-lookup";
import FinanceQuiz from "@/components/finance-quiz";
import EducationalContent from "@/components/educational-content";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <Hero />
        <Glossary />
        <AIAssistant />
        <ProductsExplorer />
        <StockLookup />
        <FinanceQuiz />
        <EducationalContent />
      </main>
      <Footer />
    </div>
  );
}
