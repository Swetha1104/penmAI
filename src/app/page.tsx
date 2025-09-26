import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function WelcomePage() {
  return (
    <main className="flex h-full flex-col items-center justify-center bg-background p-8">
      <div className="flex flex-col items-center justify-center text-center">
        <div className="mb-8 flex items-center gap-4">
          <ShieldCheck className="h-16 w-16 text-primary" />
          <h1 className="font-headline text-6xl font-bold tracking-tight text-primary">
            HelpMate
          </h1>
        </div>
        <p className="mb-12 max-w-md text-2xl font-light text-foreground/80">
          Your Safety, Our Priority
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <Button asChild size="lg" className="h-14 rounded-full px-12 text-lg">
            <Link href="/login">Login</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-14 rounded-full border-2 px-12 text-lg"
          >
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
