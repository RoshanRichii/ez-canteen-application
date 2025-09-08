import { AuthForm } from "@/components/auth/AuthForm";
import Image from "next/image";

export default function LoginPage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center p-8 overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-full -z-10">
        <Image
          src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=2787&auto=format&fit=crop"
          alt="A table with various Indian food dishes"
          fill
          className="object-cover"
          data-ai-hint="indian food dosa"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black/50"></div>
      </div>
      <AuthForm type="login" />
    </main>
  );
}
