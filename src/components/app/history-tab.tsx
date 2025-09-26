'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { History, Trash2 } from 'lucide-react';
import type { TipHistoryEntry } from '@/hooks/use-tip-history';
import { useTipHistory } from '@/hooks/use-tip-history';
import { format } from 'date-fns';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface HistoryTabProps {
  history: TipHistoryEntry[];
  setHistory: React.Dispatch<React.SetStateAction<TipHistoryEntry[]>>;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export function HistoryTab({ history, setHistory }: HistoryTabProps) {
  const { clearHistory } = useTipHistory(setHistory);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Tip History</CardTitle>
          <CardDescription>
            A log of your saved tip calculations.
          </CardDescription>
        </div>
        {history.length > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="icon">
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete all your tip history. This action
                  cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={clearHistory}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          {history.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center p-8 text-center text-muted-foreground">
              <History className="mb-4 h-16 w-16" />
              <p className="font-semibold">No History Yet</p>
              <p className="text-sm">
                Save a calculation from the calculator tab to see it here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((entry) => (
                <Card key={entry.id} className="bg-secondary">
                  <CardContent className="grid grid-cols-2 gap-x-4 gap-y-2 p-4 text-sm">
                    <div className="col-span-2 font-semibold">
                      {format(
                        new Date(entry.date),
                        "MMMM d, yyyy 'at' h:mm a"
                      )}
                    </div>
                    <div>
                      <p className="text-muted-foreground">Total / Person</p>
                      <p className="text-lg font-bold text-primary">
                        {formatCurrency(entry.totalPerPerson)}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Bill</p>
                      <p>{formatCurrency(entry.bill)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Tip %</p>
                      <p>{entry.tipPercentage}%</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">People</p>
                      <p>{entry.numberOfPeople}</p>
                    </div>
                    {entry.location && (
                      <div className="col-span-2 text-xs text-muted-foreground">
                        Lat: {entry.location.latitude.toFixed(4)}, Lon:{' '}
                        {entry.location.longitude.toFixed(4)}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
