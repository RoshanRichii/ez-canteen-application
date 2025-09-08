import { AuthForm } from "@/components/auth/AuthForm";
import Image from "next/image";

export default function LoginPage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center p-8 overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-full -z-10 bg-background">
         <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2940&auto=format&fit=crop"
            alt="Background food"
            fill
            className="object-cover opacity-20"
            data-ai-hint="food background"
          />
       </div>
      <AuthForm type="login" />
    </main>
  );
}
