'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { suggestTipPercentage } from '@/ai/flows/ai-suggested-tip';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

interface AiSuggesterTabProps {
  applySuggestedTip: (percentage: number) => void;
}

export function AiSuggesterTab({ applySuggestedTip }: AiSuggesterTabProps) {
  const [serviceDescription, setServiceDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<{
    percentage: number;
    reasoning: string;
  } | null>(null);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!serviceDescription.trim()) {
      toast({
        variant: 'destructive',
        title: 'Empty Description',
        description: 'Please describe the service you received.',
      });
      return;
    }

    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestTipPercentage({ serviceDescription });
      setSuggestion({
        percentage: result.suggestedTipPercentage,
        reasoning: result.reasoning,
      });
    } catch (error) {
      console.error('AI suggestion failed:', error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Could not get a suggestion. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (suggestion) {
      applySuggestedTip(suggestion.percentage);
      toast({
        title: 'Tip Applied!',
        description: `${suggestion.percentage}% has been set in the calculator.`,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Tip Suggester</CardTitle>
        <CardDescription>
          Not sure how much to tip? Describe your service experience and let our
          AI suggest a fair tip percentage.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="e.g., 'The waiter was very friendly and the food arrived quickly.'"
          value={serviceDescription}
          onChange={(e) => setServiceDescription(e.target.value)}
          rows={4}
          disabled={isLoading}
        />
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full"
          variant="secondary"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Get Suggestion
        </Button>

        {suggestion && (
          <Alert className="bg-secondary">
            <Sparkles className="h-4 w-4" />
            <AlertTitle className="text-2xl font-bold text-primary">
              {suggestion.percentage}%
            </AlertTitle>
            <AlertDescription>{suggestion.reasoning}</AlertDescription>
            <div className="mt-4">
              <Button onClick={handleApply} className="w-full">
                Apply to Calculator
              </Button>
            </div>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
