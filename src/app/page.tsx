import { BudgetTracker } from '@/components/app/budget-tracker';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-6xl">
        <header className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl">
            Budget Tracker
          </h1>
          <p className="mt-2 text-muted-foreground">
            Keep track of your income and expenses with ease.
          </p>
        </header>
        <BudgetTracker />
      </div>
    </main>
  );
}
