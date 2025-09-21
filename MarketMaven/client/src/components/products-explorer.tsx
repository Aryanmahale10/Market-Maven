import { useState } from "react";
import { ChartLine, PiggyBank, Shield, TrendingUp, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { financialProducts, comparisonMatrix } from "@/data/products";

export default function ProductsExplorer() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'investment' | 'savings' | 'insurance'>('all');

  const filteredProducts = selectedCategory === 'all' 
    ? financialProducts 
    : financialProducts.filter(product => product.category === selectedCategory);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-secondary/10 text-secondary';
      case 'medium': return 'bg-accent/10 text-accent-foreground';
      case 'high': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const ProductCard = ({ product }: { product: typeof financialProducts[0] }) => (
    <Card className="card-hover h-full" data-testid={`product-card-${product.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <CardTitle className="text-lg" data-testid={`product-name-${product.id}`}>
            {product.name}
          </CardTitle>
          <Badge className={getRiskColor(product.riskLevel)} data-testid={`product-risk-${product.id}`}>
            {product.riskLevel} risk
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground" data-testid={`product-description-${product.id}`}>
          {product.description}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Returns:</span>
              <div className="font-medium text-foreground" data-testid={`product-returns-${product.id}`}>
                {product.expectedReturns}
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Liquidity:</span>
              <div className="font-medium text-foreground" data-testid={`product-liquidity-${product.id}`}>
                {product.liquidity}
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Lock-in:</span>
              <div className="font-medium text-foreground" data-testid={`product-lockin-${product.id}`}>
                {product.lockInPeriod}
              </div>
            </div>
            <div>
              <span className="text-muted-foreground">Min. Investment:</span>
              <div className="font-medium text-foreground" data-testid={`product-min-investment-${product.id}`}>
                {product.minInvestment}
              </div>
            </div>
          </div>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="w-full" data-testid={`product-details-${product.id}`}>
                <Info className="mr-2 h-4 w-4" />
                View Details
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{product.name}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6">
                <p className="text-muted-foreground">{product.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2">Key Features</h4>
                    <div className="space-y-2 text-sm">
                      <div>Risk Level: <Badge className={getRiskColor(product.riskLevel)}>{product.riskLevel}</Badge></div>
                      <div>Expected Returns: <span className="font-medium">{product.expectedReturns}</span></div>
                      <div>Liquidity: <span className="font-medium">{product.liquidity}</span></div>
                      <div>Lock-in Period: <span className="font-medium">{product.lockInPeriod}</span></div>
                      <div>Min Investment: <span className="font-medium">{product.minInvestment}</span></div>
                      <div>Tax Benefits: <Badge variant={product.taxBenefits ? "default" : "secondary"}>
                        {product.taxBenefits ? "Yes" : "No"}
                      </Badge></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Suitable For</h4>
                    <ul className="text-sm space-y-1">
                      {product.suitableFor.map((item, index) => (
                        <li key={index} className="text-muted-foreground">• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold mb-2 text-secondary">Pros</h4>
                    <ul className="text-sm space-y-1">
                      {product.pros.map((pro, index) => (
                        <li key={index} className="text-muted-foreground">+ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-destructive">Cons</h4>
                    <ul className="text-sm space-y-1">
                      {product.cons.map((con, index) => (
                        <li key={index} className="text-muted-foreground">- {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <section id="products" className="py-16 bg-background" data-testid="products-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="products-title">
            Financial Products Explorer
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="products-subtitle">
            Compare and understand different investment options
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="overview" data-testid="tab-overview">Product Overview</TabsTrigger>
            <TabsTrigger value="comparison" data-testid="tab-comparison">Detailed Comparison</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Product Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="card-hover" data-testid="category-investment">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mr-4">
                      <ChartLine className="text-secondary text-xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Investment Products</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">Stocks, Mutual Funds, ETFs, and SIPs</p>
                  <Button 
                    variant="ghost" 
                    onClick={() => setSelectedCategory('investment')}
                    className="text-primary hover:text-primary/80 font-medium p-0 h-auto"
                  >
                    Explore Products →
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-hover" data-testid="category-savings">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mr-4">
                      <PiggyBank className="text-accent-foreground text-xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Savings Products</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">Fixed Deposits, Savings Accounts, PPF</p>
                  <Button 
                    variant="ghost" 
                    onClick={() => setSelectedCategory('savings')}
                    className="text-primary hover:text-primary/80 font-medium p-0 h-auto"
                  >
                    Explore Products →
                  </Button>
                </CardContent>
              </Card>

              <Card className="card-hover" data-testid="category-insurance">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mr-4">
                      <Shield className="text-destructive text-xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">Insurance Products</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">Life, Health, Term Insurance</p>
                  <Button 
                    variant="ghost" 
                    onClick={() => setSelectedCategory('insurance')}
                    className="text-primary hover:text-primary/80 font-medium p-0 h-auto"
                  >
                    Explore Products →
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 justify-center mb-8">
              {(['all', 'investment', 'savings', 'insurance'] as const).map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`filter-${category}`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="comparison">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Investment Product Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full" data-testid="comparison-table">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Criteria</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Fixed Deposit</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Mutual Fund SIP</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">Direct Stocks</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">PPF</th>
                        <th className="text-left py-3 px-4 font-medium text-muted-foreground">NPS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonMatrix.map((row, index) => (
                        <tr key={index} className="border-b border-border">
                          <td className="py-3 px-4 font-medium text-foreground">{row.category}</td>
                          <td className="py-3 px-4 text-foreground">{row.fixedDeposit}</td>
                          <td className="py-3 px-4 text-foreground">{row.mutualFundSIP}</td>
                          <td className="py-3 px-4 text-foreground">{row.directStocks}</td>
                          <td className="py-3 px-4 text-foreground">{row.ppf}</td>
                          <td className="py-3 px-4 text-foreground">{row.nps}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
