import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCreateBusiness, useListCategories } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMetaTags } from "@/hooks/use-meta-tags";
import { Building2, CheckCircle, User, Lock, ArrowRight, ShieldCheck } from "lucide-react";

export default function RegisterPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { role, setRole } = useAuth();
  const { data: categories } = useListCategories();
  const createBusiness = useCreateBusiness();
  const [submitted, setSubmitted] = useState(false);

  const [accountForm, setAccountForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [accountError, setAccountError] = useState("");

  const [form, setForm] = useState({
    name: "", categoryId: "", description: "", address: "",
    phone: "", whatsapp: "", email: "", website: "",
    ownerName: "", ownerEmail: "", ownerPhone: "",
  });

  useMetaTags({ title: "Add Your Business", description: "List your business on Hasanpur Connect" });

  const setField = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const handleAccountCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setAccountError("");
    if (accountForm.password.length < 6) {
      setAccountError("Password must be at least 6 characters.");
      return;
    }
    if (accountForm.password !== accountForm.confirm) {
      setAccountError("Passwords do not match.");
      return;
    }
    setRole("business_owner");
    setForm(p => ({
      ...p,
      ownerName: accountForm.name,
      ownerEmail: accountForm.email,
      ownerPhone: accountForm.phone,
      phone: accountForm.phone,
      email: accountForm.email,
    }));
    toast({ title: "Account created!", description: "Now fill in your business details below." });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.categoryId) {
      toast({ title: "Please select a category", variant: "destructive" });
      return;
    }
    try {
      await createBusiness.mutateAsync({
        body: {
          name: form.name,
          categoryId: Number(form.categoryId),
          description: form.description || undefined,
          address: form.address,
          phone: form.phone || undefined,
          whatsapp: form.whatsapp || undefined,
          email: form.email || undefined,
          website: form.website || undefined,
          ownerName: form.ownerName || undefined,
          ownerEmail: form.ownerEmail || undefined,
          ownerPhone: form.ownerPhone || undefined,
        }
      });
      setSubmitted(true);
    } catch {
      toast({ title: "Error", description: "Could not submit listing. Please try again.", variant: "destructive" });
    }
  };

  if (submitted) {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center px-4">
          <div className="text-center max-w-md space-y-4">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
            <h2 className="text-2xl font-bold">Listing Submitted!</h2>
            <p className="text-muted-foreground">
              Your business listing has been submitted for review. Our team will approve it within 24–48 hours.
            </p>
            <div className="flex gap-3 justify-center pt-4">
              <Link href="/dashboard"><Button>Go to Dashboard</Button></Link>
              <Link href="/"><Button variant="outline">Go to Home</Button></Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const isLoggedIn = role === "business_owner" || role === "admin";

  return (
    <Layout>
      <div className="bg-slate-950 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold text-white">Add Your Business</h1>
          </div>
          <p className="text-slate-400">List your business on Hasanpur's #1 directory — free!</p>

          {!isLoggedIn && (
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary rounded-full px-3 py-1 text-sm font-medium">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">1</span>
                Create Account
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
              <div className="flex items-center gap-2 bg-slate-800 text-slate-400 rounded-full px-3 py-1 text-sm">
                <span className="w-5 h-5 rounded-full bg-slate-700 text-slate-400 flex items-center justify-center text-xs font-bold">2</span>
                Add Listing
              </div>
            </div>
          )}
          {isLoggedIn && (
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/30 text-green-400 rounded-full px-3 py-1 text-sm font-medium">
                <CheckCircle className="w-4 h-4" /> Account Ready
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
              <div className="flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary rounded-full px-3 py-1 text-sm font-medium">
                <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">2</span>
                Add Listing
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-2xl space-y-6">

        {!isLoggedIn && (
          <Card className="border-primary/40 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Step 1: Create Your Account</CardTitle>
              <CardDescription>You need an account to manage your listing, view enquiries, and update your details.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAccountCreate} className="space-y-4">
                <div>
                  <Label>Full Name *</Label>
                  <Input className="mt-1" value={accountForm.name} onChange={e => setAccountForm(p => ({ ...p, name: e.target.value }))} required placeholder="Your full name" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Email *</Label>
                    <Input className="mt-1" type="email" value={accountForm.email} onChange={e => setAccountForm(p => ({ ...p, email: e.target.value }))} required placeholder="your@email.com" />
                  </div>
                  <div>
                    <Label>Phone *</Label>
                    <Input className="mt-1" value={accountForm.phone} onChange={e => setAccountForm(p => ({ ...p, phone: e.target.value }))} required placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label>Password *</Label>
                    <div className="relative mt-1">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input className="pl-10" type="password" value={accountForm.password} onChange={e => setAccountForm(p => ({ ...p, password: e.target.value }))} required placeholder="Min. 6 characters" autoComplete="new-password" />
                    </div>
                  </div>
                  <div>
                    <Label>Confirm Password *</Label>
                    <div className="relative mt-1">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input className="pl-10" type="password" value={accountForm.confirm} onChange={e => setAccountForm(p => ({ ...p, confirm: e.target.value }))} required placeholder="Repeat password" autoComplete="new-password" />
                    </div>
                  </div>
                </div>
                {accountError && <p className="text-sm text-red-500">{accountError}</p>}
                <Button type="submit" className="w-full" size="lg">
                  Create Account & Continue <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </form>
              <p className="text-center text-sm text-muted-foreground mt-4">
                Already have an account?{" "}
                <Link href="/login" className="text-primary hover:underline font-medium">Sign in here</Link>
              </p>
            </CardContent>
          </Card>
        )}

        {isLoggedIn && (
          <>
            {role !== "admin" && (
              <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                <p className="text-sm text-green-700 dark:text-green-400">You're logged in as a business owner. Fill in your business details below.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Step 2: Business Information</CardTitle>
                  <CardDescription>Tell customers about your business</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Business Name *</Label>
                    <Input className="mt-1" value={form.name} onChange={setField("name")} required placeholder="e.g. City Medical Store" />
                  </div>
                  <div>
                    <Label>Category *</Label>
                    <Select value={form.categoryId} onValueChange={v => setForm(p => ({ ...p, categoryId: v }))}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories?.map(cat => (
                          <SelectItem key={cat.id} value={String(cat.id)}>{cat.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Description</Label>
                    <Textarea className="mt-1" value={form.description} onChange={setField("description")} rows={4} placeholder="Describe your business, services, specialties..." />
                  </div>
                  <div>
                    <Label>Address *</Label>
                    <Input className="mt-1" value={form.address} onChange={setField("address")} required placeholder="Full address in Hasanpur" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Details</CardTitle>
                  <CardDescription>How customers can reach you</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Phone Number</Label>
                      <Input className="mt-1" value={form.phone} onChange={setField("phone")} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <Label>WhatsApp Number</Label>
                      <Input className="mt-1" value={form.whatsapp} onChange={setField("whatsapp")} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Email</Label>
                      <Input className="mt-1" type="email" value={form.email} onChange={setField("email")} placeholder="business@email.com" />
                    </div>
                    <div>
                      <Label>Website</Label>
                      <Input className="mt-1" value={form.website} onChange={setField("website")} placeholder="https://your-site.com" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Owner Details</CardTitle>
                  <CardDescription>For our team to contact you about the listing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Owner Name</Label>
                    <Input className="mt-1" value={form.ownerName} onChange={setField("ownerName")} placeholder="Your full name" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Owner Email</Label>
                      <Input className="mt-1" type="email" value={form.ownerEmail} onChange={setField("ownerEmail")} placeholder="owner@email.com" />
                    </div>
                    <div>
                      <Label>Owner Phone</Label>
                      <Input className="mt-1" value={form.ownerPhone} onChange={setField("ownerPhone")} placeholder="+91 98765 43210" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full" disabled={createBusiness.isPending}>
                {createBusiness.isPending ? "Submitting..." : "Submit Listing for Review"}
              </Button>
              <p className="text-xs text-center text-muted-foreground pb-6">
                Your listing will be reviewed and published within 24–48 hours.
              </p>
            </form>
          </>
        )}
      </div>
    </Layout>
  );
}
