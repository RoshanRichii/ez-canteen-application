import { Button } from "@/components/ui/button";
import { Coffee } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 bg-background">
      <div className="flex flex-col items-center text-center max-w-2xl">
        <Coffee className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-5xl md:text-7xl font-bold font-headline text-foreground mb-4">
          Canteen Connect
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10">
          Your campus food, simplified. Order from North and South canteens with
          a single tap.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button asChild size="lg" className="w-48">
            <Link href="/login">User Login</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-48">
            <Link href="/signup">Sign Up</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-48">
            <Link href="/admin/login">Admin Login</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
