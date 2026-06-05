import { useState } from "react";
import { useLocation, Link } from "wouter";
import { useCreateBusiness, useListCategories } from "@workspace/api-client-react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMetaTags } from "@/hooks/use-meta-tags";
import { Building2, CheckCircle } from "lucide-react";

export default function RegisterPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { data: categories } = useListCategories();
  const createBusiness = useCreateBusiness();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "", categoryId: "", description: "", address: "",
    phone: "", whatsapp: "", email: "", website: "",
    ownerName: "", ownerEmail: "", ownerPhone: "",
  });

  useMetaTags({ title: "Add Your Business", description: "List your business on Hasanpur Connect" });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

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
          description: form.description,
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
              Your business listing has been submitted for review. Our team will approve it within 24-48 hours.
            </p>
            <div className="flex gap-3 justify-center pt-4">
              <Link href="/"><Button variant="outline">Go to Home</Button></Link>
              <Button onClick={() => setSubmitted(false)}>Add Another</Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-slate-950 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold text-white">Add Your Business</h1>
          </div>
          <p className="text-slate-400">List your business on Hasanpur's #1 directory — free!</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Business Information</CardTitle>
              <CardDescription>Basic details about your business</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Business Name *</Label>
                <Input className="mt-1" value={form.name} onChange={set("name")} required placeholder="e.g. City Medical Store" />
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
                <Textarea className="mt-1" value={form.description} onChange={set("description")} rows={4} placeholder="Describe your business, services, specialties..." />
              </div>
              <div>
                <Label>Address *</Label>
                <Input className="mt-1" value={form.address} onChange={set("address")} required placeholder="Full address in Hasanpur" />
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
                  <Input className="mt-1" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" />
                </div>
                <div>
                  <Label>WhatsApp Number</Label>
                  <Input className="mt-1" value={form.whatsapp} onChange={set("whatsapp")} placeholder="+91 98765 43210" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Email</Label>
                  <Input className="mt-1" type="email" value={form.email} onChange={set("email")} placeholder="business@email.com" />
                </div>
                <div>
                  <Label>Website</Label>
                  <Input className="mt-1" value={form.website} onChange={set("website")} placeholder="https://your-site.com" />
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
                <Input className="mt-1" value={form.ownerName} onChange={set("ownerName")} placeholder="Your full name" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Owner Email</Label>
                  <Input className="mt-1" type="email" value={form.ownerEmail} onChange={set("ownerEmail")} placeholder="owner@email.com" />
                </div>
                <div>
                  <Label>Owner Phone</Label>
                  <Input className="mt-1" value={form.ownerPhone} onChange={set("ownerPhone")} placeholder="+91 98765 43210" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full" disabled={createBusiness.isPending}>
            {createBusiness.isPending ? "Submitting..." : "Submit Listing for Review"}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Your listing will be reviewed and published within 24-48 hours. For faster approval, contact us on WhatsApp.
          </p>
        </form>
      </div>
    </Layout>
  );
}
