import { BookOpen, TrendingUp, PieChart, Calculator, ArrowRight, Clock, Users, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface EducationalArticle {
  id: string;
  title: string;
  description: string;
  category: 'basics' | 'investing' | 'planning' | 'advanced';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  readTime: string;
  imageUrl: string;
  tags: string[];
}

const educationalArticles: EducationalArticle[] = [
  {
    id: 'getting-started',
    title: 'Getting Started with Investing',
    description: 'Learn the basics of investing, from setting goals to choosing your first investment. Perfect for beginners who want to start their wealth-building journey.',
    category: 'basics',
    difficulty: 'beginner',
    readTime: '8 min read',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    tags: ['Goals', 'First Investment', 'Risk Tolerance']
  },
  {
    id: 'building-portfolio',
    title: 'Building a Balanced Portfolio',
    description: 'Understand how to build a balanced portfolio that matches your risk tolerance, time horizon, and financial goals through proper asset allocation.',
    category: 'investing',
    difficulty: 'intermediate',
    readTime: '12 min read',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    tags: ['Asset Allocation', 'Diversification', 'Risk Management']
  },
  {
    id: 'compound-interest',
    title: 'The Magic of Compound Interest',
    description: 'Discover the magic of compound interest and how time can multiply your wealth. Learn why Einstein called it the eighth wonder of the world.',
    category: 'basics',
    difficulty: 'beginner',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    tags: ['Compound Interest', 'Time Value', 'Growth']
  },
  {
    id: 'retirement-planning',
    title: 'Retirement Planning in Your 20s',
    description: 'Why starting early matters and how to plan for retirement even when it seems far away. Learn about retirement accounts and strategies.',
    category: 'planning',
    difficulty: 'beginner',
    readTime: '10 min read',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    tags: ['Retirement', 'Early Planning', 'Long-term Goals']
  },
  {
    id: 'tax-optimization',
    title: 'Tax-Efficient Investing Strategies',
    description: 'Learn how to minimize taxes on your investments through smart account selection, tax-loss harvesting, and strategic planning.',
    category: 'advanced',
    difficulty: 'advanced',
    readTime: '15 min read',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    tags: ['Tax Planning', 'Optimization', 'Advanced Strategies']
  },
  {
    id: 'emergency-fund',
    title: 'Building Your Emergency Fund',
    description: 'Learn why an emergency fund is crucial and how to build one that provides financial security and peace of mind.',
    category: 'basics',
    difficulty: 'beginner',
    readTime: '7 min read',
    imageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400',
    tags: ['Emergency Fund', 'Financial Security', 'Savings']
  }
];

const learningPaths = [
  {
    id: 'beginner-path',
    title: 'Complete Beginner Path',
    description: 'Start from zero and build a solid foundation in personal finance and investing.',
    steps: ['Financial Basics', 'Emergency Fund', 'First Investment', 'Portfolio Building'],
    duration: '4 weeks',
    difficulty: 'beginner' as const
  },
  {
    id: 'investor-path', 
    title: 'Smart Investor Path',
    description: 'Advanced strategies for experienced investors looking to optimize their portfolio.',
    steps: ['Advanced Analysis', 'Tax Optimization', 'Alternative Investments', 'Risk Management'],
    duration: '6 weeks',
    difficulty: 'advanced' as const
  },
  {
    id: 'planning-path',
    title: 'Financial Planning Path',
    description: 'Comprehensive financial planning for life goals and retirement.',
    steps: ['Goal Setting', 'Retirement Planning', 'Insurance Planning', 'Estate Planning'],
    duration: '8 weeks',
    difficulty: 'intermediate' as const
  }
];

export default function EducationalContent() {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-secondary/10 text-secondary';
      case 'intermediate': return 'bg-accent/10 text-accent-foreground';
      case 'advanced': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'basics': return <BookOpen className="h-5 w-5" />;
      case 'investing': return <TrendingUp className="h-5 w-5" />;
      case 'planning': return <PieChart className="h-5 w-5" />;
      case 'advanced': return <Calculator className="h-5 w-5" />;
      default: return <BookOpen className="h-5 w-5" />;
    }
  };

  const scrollToAIAssistant = () => {
    const element = document.getElementById('ai-assistant');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-16 bg-muted" data-testid="educational-content-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="educational-title">
            Learn Finance Fundamentals
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="educational-subtitle">
            Master personal finance and investing with our comprehensive educational content
          </p>
        </div>

        {/* Learning Paths */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Structured Learning Paths
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {learningPaths.map((path) => (
              <Card key={path.id} className="card-hover" data-testid={`learning-path-${path.id}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-lg">{path.title}</CardTitle>
                    <Badge className={getDifficultyColor(path.difficulty)}>
                      {path.difficulty}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{path.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {path.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        Self-paced
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">What you'll learn:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {path.steps.map((step, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button variant="outline" className="w-full" data-testid={`start-path-${path.id}`}>
                      Start Learning Path
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Articles */}
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Featured Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {educationalArticles.map((article) => (
              <Card key={article.id} className="card-hover overflow-hidden" data-testid={`article-${article.id}`}>
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    data-testid={`article-image-${article.id}`}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={getDifficultyColor(article.difficulty)}>
                      {article.difficulty}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2 mb-2">
                    {getCategoryIcon(article.category)}
                    <span className="text-sm text-muted-foreground capitalize">
                      {article.category}
                    </span>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{article.readTime}</span>
                  </div>
                  <CardTitle className="text-xl leading-tight" data-testid={`article-title-${article.id}`}>
                    {article.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4" data-testid={`article-description-${article.id}`}>
                    {article.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {article.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="w-full justify-between p-0 h-auto" data-testid={`read-article-${article.id}`}>
                    Read Article
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
            <CardContent className="p-8">
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Need Personalized Help?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Our AI assistant can provide personalized explanations for any financial concept. 
                  Ask questions tailored to your level and get examples that make sense to you.
                </p>
                <Button onClick={scrollToAIAssistant} size="lg" data-testid="ask-ai-cta">
                  <Star className="mr-2 h-5 w-5" />
                  Ask AI Assistant
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
