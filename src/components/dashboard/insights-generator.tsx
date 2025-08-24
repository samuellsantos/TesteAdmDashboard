'use client';

import * as React from 'react';
import { Sparkles } from 'lucide-react';
import { getInsightsAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export function InsightsGenerator() {
  const [insights, setInsights] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const { toast } = useToast();

  const handleGenerateInsights = async () => {
    setLoading(true);
    setInsights('');
    
    // In a real app, this data would be fetched and summarized dynamically.
    const dataSummary = `
      - Total Revenue: $45,231.89 (+20.1% from last month)
      - Subscriptions: 2,350 (+180.1% from last month)
      - Sales: 12,234 (+19% from last month)
      - Active Users: 573
      - Revenue over past 12 months shows a steady increase, with a peak in December.
      - Recent sales are strong, with high-value purchases from new customers.
    `;

    const result = await getInsightsAction(dataSummary);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.insights) {
      setInsights(result.insights);
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Insights</CardTitle>
        <CardDescription>
          Get AI-powered insights and recommendations based on your data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGenerateInsights} disabled={loading} className="w-full">
          <Sparkles className="mr-2 h-4 w-4" />
          {loading ? 'Generating...' : 'Generate Insights'}
        </Button>
        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {insights && !loading && (
          <div className="text-sm text-card-foreground rounded-md border bg-muted/50 p-4">
            <p>{insights}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
