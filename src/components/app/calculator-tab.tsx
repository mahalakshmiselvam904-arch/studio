'use client';

import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import {
  Minus,
  Percent,
  Plus,
  RefreshCw,
  Users,
  Wallet,
} from 'lucide-react';
import React, { useMemo } from 'react';
import type { TipHistoryEntry } from '@/hooks/use-tip-history';
import { useTipHistory } from '@/hooks/use-tip-history';
import { useToast } from '@/hooks/use-toast';

interface CalculatorTabProps {
  bill: string;
  setBill: (value: string) => void;
  tipPercentage: number;
  setTipPercentage: (value: number) => void;
  customTipPercentage: string;
  setCustomTipPercentage: (value: string) => void;
  numberOfPeople: number;
  setNumberOfPeople: (value: number) => void;
  roundUp: boolean;
  setRoundUp: (value: boolean) => void;
  history: TipHistoryEntry[];
  setHistory: React.Dispatch<React.SetStateAction<TipHistoryEntry[]>>;
}

export function CalculatorTab({
  bill,
  setBill,
  tipPercentage,
  setTipPercentage,
  customTipPercentage,
  setCustomTipPercentage,
  numberOfPeople,
  setNumberOfPeople,
  roundUp,
  setRoundUp,
  setHistory,
}: CalculatorTabProps) {
  const tipPresets = [15, 18, 20, 25];
  const { addTipToHistory } = useTipHistory(setHistory);
  const { toast } = useToast();

  const billAmount = parseFloat(bill) || 0;
  const isCustomTip = !tipPresets.includes(tipPercentage) || customTipPercentage !== '';
  const finalTipPercentage = isCustomTip
    ? parseFloat(customTipPercentage) || 0
    : tipPercentage;

  const { totalTip, totalBill, tipPerPerson, totalPerPerson } = useMemo(() => {
    const tip = billAmount * (finalTipPercentage / 100);
    const total = billAmount + tip;
    let tipPer = numberOfPeople > 0 ? tip / numberOfPeople : 0;
    let totalPer = numberOfPeople > 0 ? total / numberOfPeople : 0;

    if (roundUp && numberOfPeople > 0) {
      totalPer = Math.ceil(totalPer);
      tipPer = totalPer - billAmount / numberOfPeople;
    }

    return {
      totalTip: tip,
      totalBill: total,
      tipPerPerson: tipPer,
      totalPerPerson: totalPer,
    };
  }, [billAmount, finalTipPercentage, numberOfPeople, roundUp]);

  const handleReset = () => {
    setBill('');
    setTipPercentage(20);
    setCustomTipPercentage('');
    setNumberOfPeople(1);
    setRoundUp(false);
  };

  const handleSave = () => {
    if (billAmount <= 0) {
      toast({
        variant: 'destructive',
        title: 'Invalid Bill',
        description: 'Please enter a valid bill amount to save.',
      });
      return;
    }
    const newEntry = {
      bill: billAmount,
      tipPercentage: finalTipPercentage,
      numberOfPeople,
      totalPerPerson,
      date: new Date().toISOString(),
    };
    addTipToHistory(newEntry);
    toast({
      title: 'Saved!',
      description: 'Your tip has been saved to history.',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="bill" className="flex items-center">
                <Wallet className="mr-2 h-4 w-4" />
                Bill Amount
              </Label>
              <Input
                id="bill"
                type="number"
                placeholder="0.00"
                value={bill}
                onChange={(e) => setBill(e.target.value)}
                className="h-14 text-2xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tip" className="flex items-center">
                <Percent className="mr-2 h-4 w-4" />
                Select Tip %
              </Label>
              <div className="grid grid-cols-3 gap-2">
                {tipPresets.map((p) => (
                  <Button
                    key={p}
                    variant={
                      tipPercentage === p && !isCustomTip ? 'default' : 'secondary'
                    }
                    onClick={() => {
                      setTipPercentage(p);
                      setCustomTipPercentage('');
                    }}
                  >
                    {p}%
                  </Button>
                ))}
                <Input
                  id="tip"
                  type="number"
                  placeholder="Custom"
                  value={customTipPercentage}
                  onFocus={() => setTipPercentage(0)}
                  onChange={(e) => {
                    setCustomTipPercentage(e.target.value);
                    setTipPercentage(0);
                  }}
                  className="text-center"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="people" className="flex items-center">
                <Users className="mr-2 h-4 w-4" />
                Number of People
              </Label>
              <div className="flex items-center justify-between rounded-md border p-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setNumberOfPeople(Math.max(1, numberOfPeople - 1))
                  }
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-xl font-bold">{numberOfPeople}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setNumberOfPeople(numberOfPeople + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Label htmlFor="round-up" className="font-medium">
                Round up total per person?
              </Label>
              <Switch
                id="round-up"
                checked={roundUp}
                onCheckedChange={setRoundUp}
              />
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg bg-accent p-6 text-accent-foreground">
            <div>
              <div className="mb-4 flex items-baseline justify-between">
                <div>
                  <p className="text-lg">Tip Amount</p>
                  <p className="text-sm opacity-80">/ person</p>
                </div>
                <p className="text-3xl font-bold">
                  {formatCurrency(tipPerPerson)}
                </p>
              </div>
              <div className="mb-8 flex items-baseline justify-between">
                <div>
                  <p className="text-lg">Total</p>
                  <p className="text-sm opacity-80">/ person</p>
                </div>
                <p className="text-4xl font-bold">
                  {formatCurrency(totalPerPerson)}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm opacity-80">
                <span>Total Tip</span>
                <span>{formatCurrency(totalTip)}</span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total Bill</span>
                <span>{formatCurrency(totalBill)}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2">
              <Button
                variant="secondary"
                onClick={handleReset}
                className="w-full"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Reset
              </Button>
              <Button
                onClick={handleSave}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Save Tip
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
