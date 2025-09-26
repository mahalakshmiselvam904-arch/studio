import { TipCalculator } from '@/components/app/tip-calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary md:text-5xl">
            TipSplit
          </h1>
          <p className="mt-2 text-muted-foreground">
            Calculate tips and split bills with ease.
          </p>
        </header>
        <TipCalculator />
      </div>
    </main>
  );
}
