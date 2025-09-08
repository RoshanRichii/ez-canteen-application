import { AuthForm } from "@/components/auth/AuthForm";

export default function LoginPage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center p-8 overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-full -z-10 bg-background"></div>
      <AuthForm type="login" />
    </main>
  );
}
