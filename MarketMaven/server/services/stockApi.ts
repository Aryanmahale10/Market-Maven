import { StockData } from "@shared/schema";

// Since yfinance is a Python library, we'll use a financial API that provides similar data
// In a real implementation, you could use Alpha Vantage, IEX Cloud, or Yahoo Finance API

export async function getStockData(symbol: string): Promise<StockData> {
  try {
    // Using Yahoo Finance API (free tier)
    const response = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      throw new Error(`Stock API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.chart?.result?.[0]) {
      throw new Error(`No data found for symbol: ${symbol}`);
    }

    const result = data.chart.result[0];
    const meta = result.meta;
    const quote = result.indicators?.quote?.[0];

    if (!meta || !quote) {
      throw new Error(`Invalid data format for symbol: ${symbol}`);
    }

    const currentPrice = meta.regularMarketPrice || meta.previousClose || 0;
    const previousClose = meta.previousClose || currentPrice;
    const change = currentPrice - previousClose;
    const changePercent = previousClose !== 0 ? (change / previousClose) * 100 : 0;

    return {
      symbol: symbol.toUpperCase(),
      name: meta.longName || meta.shortName || symbol,
      price: Number(currentPrice.toFixed(2)),
      change: Number(change.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2)),
      marketCap: meta.marketCap ? formatMarketCap(meta.marketCap) : undefined,
      high52w: meta.fiftyTwoWeekHigh ? Number(meta.fiftyTwoWeekHigh.toFixed(2)) : undefined,
      low52w: meta.fiftyTwoWeekLow ? Number(meta.fiftyTwoWeekLow.toFixed(2)) : undefined,
      volume: meta.regularMarketVolume || undefined
    };
  } catch (error) {
    console.error('Stock API error:', error);
    throw new Error(`Failed to fetch stock data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function getTopMovers(): Promise<{ gainers: StockData[]; losers: StockData[] }> {
  try {
    // For demo purposes, using a curated list of popular stocks
    // In production, you'd use a proper API endpoint for market movers
    const popularSymbols = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'NVDA', 'AMZN', 'META', 'NFLX'];
    
    const stockPromises = popularSymbols.map(async (symbol) => {
      try {
        return await getStockData(symbol);
      } catch {
        return null; // Skip failed requests
      }
    });

    const stocks = (await Promise.all(stockPromises)).filter((stock): stock is StockData => stock !== null);
    
    // Sort by change percent
    stocks.sort((a, b) => b.changePercent - a.changePercent);
    
    const gainers = stocks.filter(stock => stock.changePercent > 0).slice(0, 5);
    const losers = stocks.filter(stock => stock.changePercent < 0).slice(-5).reverse();

    return { gainers, losers };
  } catch (error) {
    console.error('Top movers API error:', error);
    return { gainers: [], losers: [] };
  }
}

export async function getStockChart(symbol: string, interval: '1d' | '1wk' | '1mo' = '1d'): Promise<{
  timestamps: number[];
  prices: number[];
}> {
  try {
    const periodMap = {
      '1d': '1d',
      '1wk': '5d', 
      '1mo': '1mo'
    };

    const response = await fetch(
      `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1h&period=${periodMap[interval]}`,
      {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Chart API error: ${response.status}`);
    }

    const data = await response.json();
    const result = data.chart?.result?.[0];

    if (!result) {
      throw new Error(`No chart data found for symbol: ${symbol}`);
    }

    const timestamps = result.timestamp || [];
    const quotes = result.indicators?.quote?.[0];
    const closes = quotes?.close || [];

    // Filter out null values and align timestamps with prices
    const validData = timestamps.map((timestamp: number, index: number) => ({
      timestamp,
      price: closes[index]
    })).filter((item: any) => item.price !== null && item.price !== undefined);

    return {
      timestamps: validData.map((item: any) => item.timestamp * 1000), // Convert to milliseconds
      prices: validData.map((item: any) => Number(item.price.toFixed(2)))
    };
  } catch (error) {
    console.error('Stock chart API error:', error);
    throw new Error(`Failed to fetch chart data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

function formatMarketCap(marketCap: number): string {
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  } else if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  } else if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  }
  return `$${marketCap.toLocaleString()}`;
}
