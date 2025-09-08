
import { Button } from "@/components/ui/button";
import { Coffee } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center p-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <Image
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=2881&auto=format&fit=crop"
          alt="A vibrant spread of delicious Indian food"
          fill
          className="object-cover"
          data-ai-hint="indian food platter"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
      </div>
      <div className="flex flex-col items-center text-center max-w-2xl text-white">
        <Coffee className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-5xl md:text-7xl font-bold font-headline mb-4">
          EZCanteen
        </h1>
        <p className="text-xl md:text-2xl font-semibold text-white/80 mb-10">
          Your campus food, simplified. Order from North and South canteens with
          a single tap.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button asChild size="lg" className="w-48 transition-transform duration-200 hover:scale-110">
            <Link href="/login">User Login</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-48 transition-transform duration-200 hover:scale-110">
            <Link href="/signup">Sign Up</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-48 bg-transparent hover:bg-white/10 text-white transition-transform duration-200 hover:scale-110">
            <Link href="/admin/login">Admin Login</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
