'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator, History, Sparkles } from 'lucide-react';
import { CalculatorTab } from '@/components/app/calculator-tab';
import { AiSuggesterTab } from '@/components/app/ai-suggester-tab';
import { HistoryTab } from '@/components/app/history-tab';
import type { TipHistoryEntry } from '@/hooks/use-tip-history';

export function TipCalculator() {
  const [bill, setBill] = useState('');
  const [tipPercentage, setTipPercentage] = useState(20);
  const [customTipPercentage, setCustomTipPercentage] = useState('');
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [roundUp, setRoundUp] = useState(false);
  const [activeTab, setActiveTab] = useState('calculator');
  const [history, setHistory] = useState<TipHistoryEntry[]>([]);

  const applySuggestedTip = (percentage: number) => {
    setTipPercentage(percentage);
    setCustomTipPercentage(String(percentage));
    setActiveTab('calculator');
  };

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="calculator">
          <Calculator className="mr-2 h-4 w-4" />
          Calculator
        </TabsTrigger>
        <TabsTrigger value="ai-suggester">
          <Sparkles className="mr-2 h-4 w-4" />
          AI Suggestion
        </TabsTrigger>
        <TabsTrigger value="history">
          <History className="mr-2 h-4 w-4" />
          History
        </TabsTrigger>
      </TabsList>
      <TabsContent value="calculator">
        <CalculatorTab
          bill={bill}
          setBill={setBill}
          tipPercentage={tipPercentage}
          setTipPercentage={setTipPercentage}
          customTipPercentage={customTipPercentage}
          setCustomTipPercentage={setCustomTipPercentage}
          numberOfPeople={numberOfPeople}
          setNumberOfPeople={setNumberOfPeople}
          roundUp={roundUp}
          setRoundUp={setRoundUp}
          history={history}
          setHistory={setHistory}
        />
      </TabsContent>
      <TabsContent value="ai-suggester">
        <AiSuggesterTab applySuggestedTip={applySuggestedTip} />
      </TabsContent>
      <TabsContent value="history">
        <HistoryTab history={history} setHistory={setHistory} />
      </TabsContent>
    </Tabs>
  );
}
