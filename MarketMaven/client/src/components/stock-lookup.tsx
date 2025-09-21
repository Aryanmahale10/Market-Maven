import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Search, TrendingUp, TrendingDown, Loader2, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { StockData } from "@shared/schema";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StockLookup() {
  const [stockSymbol, setStockSymbol] = useState("");
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);
  const [chartInterval, setChartInterval] = useState<'1d' | '1wk' | '1mo'>('1d');
  const { toast } = useToast();

  // Fetch market movers
  const { data: marketMovers, isLoading: isLoadingMovers } = useQuery({
    queryKey: ['/api/stocks/market/movers'],
    refetchInterval: 300000, // Refresh every 5 minutes
  });

  // Stock search mutation
  const stockSearchMutation = useMutation({
    mutationFn: async (symbol: string) => {
      const response = await apiRequest('GET', `/api/stocks/${symbol.toUpperCase()}`);
      return response.json();
    },
    onSuccess: (data: StockData) => {
      setSelectedStock(data);
      setStockSymbol("");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to fetch stock data. Please check the symbol and try again.",
        variant: "destructive",
      });
      console.error('Stock search error:', error);
    }
  });

  // Chart data query
  const { data: chartData, isLoading: isLoadingChart } = useQuery({
    queryKey: ['/api/stocks', selectedStock?.symbol, 'chart', chartInterval],
    enabled: !!selectedStock,
    refetchInterval: 60000, // Refresh every minute
  });

  const handleStockSearch = () => {
    const symbol = stockSymbol.trim().toUpperCase();
    if (!symbol) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid stock symbol.",
        variant: "destructive",
      });
      return;
    }
    stockSearchMutation.mutate(symbol);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleStockSearch();
    }
  };

  const formatChartData = (data: { timestamps: number[]; prices: number[] }) => {
    if (!data || !data.timestamps || !data.prices) return [];
    
    return data.timestamps.map((timestamp, index) => ({
      time: new Date(timestamp).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        ...(chartInterval === '1mo' && { month: 'short', day: 'numeric' })
      }),
      price: data.prices[index],
      timestamp
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const formatChange = (change: number, changePercent: number) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)} (${sign}${changePercent.toFixed(2)}%)`;
  };

  return (
    <section id="stocks" className="py-16 bg-muted" data-testid="stock-lookup-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="stock-lookup-title">
            Stock Price Lookup
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="stock-lookup-subtitle">
            Get real-time stock prices and performance data
          </p>
        </div>

        {/* Stock Search */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex gap-4 mb-6">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Enter stock symbol (e.g., AAPL, GOOGL)"
                  value={stockSymbol}
                  onChange={(e) => setStockSymbol(e.target.value.toUpperCase())}
                  onKeyPress={handleKeyPress}
                  disabled={stockSearchMutation.isPending}
                  className="text-lg"
                  data-testid="stock-search-input"
                />
              </div>
              <Button
                onClick={handleStockSearch}
                disabled={stockSearchMutation.isPending || !stockSymbol.trim()}
                className="px-8"
                data-testid="stock-search-button"
              >
                {stockSearchMutation.isPending ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Search className="mr-2 h-4 w-4" />
                )}
                Search
              </Button>
            </div>

            {/* Stock Data Display */}
            {selectedStock && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Stock Info */}
                <div>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-1" data-testid="stock-name">
                      {selectedStock.name} ({selectedStock.symbol})
                    </h3>
                    <p className="text-muted-foreground">Stock Exchange</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Current Price</span>
                      <span className="text-2xl font-bold text-foreground" data-testid="stock-price">
                        {formatPrice(selectedStock.price)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Change</span>
                      <span 
                        className={`font-semibold ${selectedStock.change >= 0 ? 'text-secondary' : 'text-destructive'}`}
                        data-testid="stock-change"
                      >
                        {formatChange(selectedStock.change, selectedStock.changePercent)}
                      </span>
                    </div>
                    {selectedStock.marketCap && (
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Market Cap</span>
                        <span className="text-foreground" data-testid="stock-market-cap">
                          {selectedStock.marketCap}
                        </span>
                      </div>
                    )}
                    {selectedStock.high52w && (
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">52W High</span>
                        <span className="text-foreground" data-testid="stock-52w-high">
                          {formatPrice(selectedStock.high52w)}
                        </span>
                      </div>
                    )}
                    {selectedStock.low52w && (
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">52W Low</span>
                        <span className="text-foreground" data-testid="stock-52w-low">
                          {formatPrice(selectedStock.low52w)}
                        </span>
                      </div>
                    )}
                    {selectedStock.volume && (
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Volume</span>
                        <span className="text-foreground" data-testid="stock-volume">
                          {selectedStock.volume.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Chart */}
                <div>
                  <div className="mb-4 flex gap-2">
                    {(['1d', '1wk', '1mo'] as const).map((interval) => (
                      <Button
                        key={interval}
                        variant={chartInterval === interval ? "default" : "outline"}
                        size="sm"
                        onClick={() => setChartInterval(interval)}
                        data-testid={`chart-interval-${interval}`}
                      >
                        {interval.toUpperCase()}
                      </Button>
                    ))}
                  </div>
                  <div className="h-64 bg-card rounded-lg border p-4" data-testid="stock-chart">
                    {isLoadingChart ? (
                      <div className="h-full flex items-center justify-center">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                      </div>
                    ) : chartData ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={formatChartData(chartData)}>
                          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                          <XAxis 
                            dataKey="time" 
                            tick={{ fontSize: 12 }}
                            interval="preserveStartEnd"
                          />
                          <YAxis 
                            tick={{ fontSize: 12 }}
                            domain={['auto', 'auto']}
                            tickFormatter={(value) => `$${value.toFixed(2)}`}
                          />
                          <Tooltip 
                            formatter={(value: number) => [formatPrice(value), 'Price']}
                            labelStyle={{ color: 'hsl(var(--foreground))' }}
                            contentStyle={{ 
                              backgroundColor: 'hsl(var(--card))',
                              border: '1px solid hsl(var(--border))',
                              borderRadius: 'var(--radius)'
                            }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="price" 
                            stroke="hsl(var(--primary))" 
                            strokeWidth={2}
                            dot={false}
                            activeDot={{ r: 4, fill: 'hsl(var(--primary))' }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-center">
                          <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                          <p className="text-muted-foreground">Chart data unavailable</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Gainers & Losers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card data-testid="top-gainers">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="mr-2 h-5 w-5 text-secondary" />
                Top Gainers
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingMovers ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
              ) : marketMovers?.gainers?.length > 0 ? (
                <div className="space-y-3">
                  {marketMovers.gainers.map((stock: StockData) => (
                    <div key={stock.symbol} className="flex justify-between items-center py-2" data-testid={`gainer-${stock.symbol}`}>
                      <div>
                        <div className="font-medium text-foreground">{stock.symbol}</div>
                        <div className="text-sm text-muted-foreground truncate">{stock.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground">{formatPrice(stock.price)}</div>
                        <div className="text-sm text-secondary">+{stock.changePercent.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No gainers data available
                </div>
              )}
            </CardContent>
          </Card>

          <Card data-testid="top-losers">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingDown className="mr-2 h-5 w-5 text-destructive" />
                Top Losers
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoadingMovers ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin" />
                </div>
              ) : marketMovers?.losers?.length > 0 ? (
                <div className="space-y-3">
                  {marketMovers.losers.map((stock: StockData) => (
                    <div key={stock.symbol} className="flex justify-between items-center py-2" data-testid={`loser-${stock.symbol}`}>
                      <div>
                        <div className="font-medium text-foreground">{stock.symbol}</div>
                        <div className="text-sm text-muted-foreground truncate">{stock.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-foreground">{formatPrice(stock.price)}</div>
                        <div className="text-sm text-destructive">{stock.changePercent.toFixed(2)}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No losers data available
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
