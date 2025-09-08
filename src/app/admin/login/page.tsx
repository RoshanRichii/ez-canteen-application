import { AuthForm } from "@/components/auth/AuthForm";

export default function AdminLoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <AuthForm type="admin-login" />
    </main>
  );
}
