import { useState, useMemo } from "react";
import { Search, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { glossaryTerms, glossaryCategories } from "@/data/glossary";

export default function Glossary() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter(term => {
      const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           term.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || term.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const scrollToAIAssistant = () => {
    const element = document.getElementById('ai-assistant');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      investing: 'bg-secondary/10 text-secondary',
      banking: 'bg-primary/10 text-primary',
      insurance: 'bg-destructive/10 text-destructive',
      economics: 'bg-accent/10 text-accent-foreground',
      metrics: 'bg-purple-100 text-purple-800',
      strategy: 'bg-green-100 text-green-800'
    };
    return colors[category as keyof typeof colors] || 'bg-muted text-muted-foreground';
  };

  return (
    <section id="glossary" className="py-16 bg-background" data-testid="glossary-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="glossary-title">
            Finance Glossary
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="glossary-subtitle">
            Master 50+ essential finance terms with simple explanations
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="glossary-search"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {glossaryCategories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "secondary"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="text-sm"
                data-testid={`category-filter-${category.id}`}
              >
                {category.label} ({category.count})
              </Button>
            ))}
          </div>
        </div>

        {/* Glossary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {filteredTerms.map((term) => (
            <Card key={term.id} className="card-hover" data-testid={`glossary-term-${term.id}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground" data-testid={`term-name-${term.id}`}>
                    {term.term}
                  </h3>
                  <Badge className={getCategoryColor(term.category)} data-testid={`term-category-${term.id}`}>
                    {term.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm mb-4" data-testid={`term-definition-${term.id}`}>
                  {term.definition}
                </p>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={scrollToAIAssistant}
                  className="text-primary hover:text-primary/80 text-sm font-medium p-0 h-auto"
                  data-testid={`ask-ai-${term.id}`}
                >
                  <MessageCircle className="mr-1 h-3 w-3" />
                  Ask AI to Explain
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredTerms.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground" data-testid="no-results">
              No terms found matching your search criteria.
            </p>
          </div>
        )}

        <div className="text-center">
          <p className="text-muted-foreground mb-4" data-testid="total-terms">
            Showing {filteredTerms.length} of {glossaryTerms.length} terms
          </p>
        </div>
      </div>
    </section>
  );
}
