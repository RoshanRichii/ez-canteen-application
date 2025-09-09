
"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Lock, Mail, User, Shield } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCanteen } from "@/providers/CanteenProvider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { AdminRole } from "@/lib/data";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

type AuthFormProps = {
  type: "login" | "signup" | "admin-login";
};

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const { login } = useCanteen();
  const { toast } = useToast();
  const [adminRole, setAdminRole] = useState<AdminRole | "">("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const getTitle = () => {
    switch (type) {
      case "login":
        return "Welcome Back";
      case "signup":
        return "Create an Account";
      case "admin-login":
        return "Admin Access";
    }
  };

  const getDescription = () => {
    switch (type) {
      case "login":
        return "Enter your credentials to access your account.";
      case "signup":
        return "Join EZCanteen today.";
      case "admin-login":
        return "Please login to manage the canteens.";
    }
  };

  const getButtonText = () => {
    switch (type) {
      case "login":
        return "Login";
      case "signup":
        return "Sign Up";
      case "admin-login":
        return "Login as Admin";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (type === "admin-login") {
      if (adminRole === "north") {
        if (email === "north123" && password === "north123") {
          login("north");
          router.push("/admin/dashboard");
        } else {
          toast({
            variant: "destructive",
            title: "Invalid Credentials",
            description: "Please check the username and password.",
          });
        }
      } else if (adminRole === "south") {
        if (email === "south123" && password === "south123") {
          login("south");
          router.push("/admin/dashboard");
        } else {
          toast({
            variant: "destructive",
            title: "Invalid Credentials",
            description: "Please check the username and password.",
          });
        }
      } else if (adminRole === "ultimate") {
        // For ultimate admin, we can allow login without specific credentials for now
        login("ultimate");
        router.push("/admin/dashboard");
      }
    } else {
      login("user");
      router.push("/canteens");
    }
  };

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-headline">{getTitle()}</CardTitle>
        <CardDescription>{getDescription()}</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          {type === "signup" && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                placeholder="Full Name"
                className="pl-10"
                required
              />
            </div>
          )}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              id="email"
              type={type === 'admin-login' ? 'text' : 'email'}
              placeholder={type === 'admin-login' ? 'Username' : 'email@example.com'}
              className="pl-10"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              id="password"
              type="password"
              placeholder="Password"
              className="pl-10"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {type === "admin-login" && (
            <div className="relative">
               <Shield className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Select onValueChange={(value) => setAdminRole(value as AdminRole)} value={adminRole} required>
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder="Select Admin Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="north">North Canteen Admin</SelectItem>
                  <SelectItem value="south">South Canteen Admin</SelectItem>
                  <SelectItem value="ultimate">Ultimate Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button type="submit" className="w-full" size="lg" disabled={type === 'admin-login' && !adminRole}>
            {getButtonText()}
          </Button>
          {type === "login" && (
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:underline">
                Sign up
              </Link>
            </p>
          )}
          {type === "signup" && (
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline">
                Login
              </Link>
            </p>
          )}
           {type === 'admin-login' && (
             <Button variant="link" asChild>
                <Link href="/">Back to Home</Link>
             </Button>
           )}
        </CardFooter>
      </form>
    </Card>
  );
}

    
