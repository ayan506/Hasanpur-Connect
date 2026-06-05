import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Lock, User, ShieldCheck } from "lucide-react";
import { useMetaTags } from "@/hooks/use-meta-tags";

export default function LoginPage() {
  const [, setLocation] = useLocation();
  const { setRole } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useMetaTags({ title: "Login", description: "Login to Hasanpur Connect" });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (username === "admin" && password === "admin123") {
      setRole("admin");
      setLocation("/admin");
    } else if (username === "owner" && password === "owner123") {
      setRole("business_owner");
      setLocation("/dashboard");
    } else if (username.length >= 3 && password.length >= 3) {
      setRole("visitor");
      setLocation("/");
    } else {
      setError("Invalid credentials. Try admin/admin123 or owner/owner123");
    }
  };

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">Hasanpur Connect</span>
            </div>
            <p className="text-muted-foreground text-sm">Sign in to manage your business listing</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>Enter your credentials to continue</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="username">Username</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="username" className="pl-10" value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter username" required />
                  </div>
                </div>
                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="password" className="pl-10" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" required />
                  </div>
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full">Sign In</Button>
              </form>
            </CardContent>
          </Card>

          <Card className="bg-muted/40">
            <CardContent className="p-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Demo Credentials</p>
              <div className="flex items-center gap-2 text-sm">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span><strong>Admin:</strong> admin / admin123</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-blue-500" />
                <span><strong>Business Owner:</strong> owner / owner123</span>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground">
            Want to list your business?{" "}
            <a href="/register" className="text-primary hover:underline font-medium">Register here</a>
          </p>
        </div>
      </div>
    </Layout>
  );
}
