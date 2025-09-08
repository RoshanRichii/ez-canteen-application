import { Button } from "@/components/ui/button";
import { Coffee } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center p-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <video
          autoPlay={true}
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="https://picsum.photos/1920/1080"
        >
          {/* 
            You need to add your own video file to the `public` folder 
            and name it `background-video.mp4` for it to work.
          */}
          <source src="/background-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
      </div>
      <div className="flex flex-col items-center text-center max-w-2xl text-white">
        <Coffee className="w-20 h-20 text-primary mb-6" />
        <h1 className="text-5xl md:text-7xl font-bold font-headline mb-4">
          EZCanteen
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-10">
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
          <Button asChild size="lg" variant="outline" className="w-48 bg-transparent hover:bg-white/10 text-white">
            <Link href="/admin/login">Admin Login</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
