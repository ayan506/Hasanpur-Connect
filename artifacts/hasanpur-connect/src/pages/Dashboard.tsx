import { useState } from "react";
import { useLocation, Link } from "wouter";
import {
  useListBusinesses, useListEnquiries, useListReviews, useGetBusinessAnalytics,
  useCreateProduct, useDeleteProduct, useListProducts
} from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { useMetaTags } from "@/hooks/use-meta-tags";
import {
  Building2, Eye, Phone, MessageCircle, Star, Package, Inbox,
  Plus, Trash2, TrendingUp, LogOut, ShieldCheck, Crown
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { role, logout } = useAuth();
  const { toast } = useToast();

  useMetaTags({ title: "Business Dashboard", description: "Manage your business listing" });

  if (!role || role === "visitor") {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center text-center px-4">
          <div>
            <Building2 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
            <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-4">You need to be logged in as a business owner.</p>
            <Link href="/login"><Button>Login</Button></Link>
          </div>
        </div>
      </Layout>
    );
  }

  const { data: businessList } = useListBusinesses({ limit: 5 });
  const myBusiness = businessList?.businesses?.[0];

  const { data: enquiries } = useListEnquiries({ businessSlug: myBusiness?.slug, limit: 20 });
  const { data: reviews } = useListReviews({ businessSlug: myBusiness?.slug, limit: 20 });
  const { data: analytics } = useGetBusinessAnalytics(myBusiness?.slug || "");
  const { data: products, refetch: refetchProducts } = useListProducts({ businessSlug: myBusiness?.slug });
  const createProduct = useCreateProduct();
  const deleteProduct = useDeleteProduct();

  const [productForm, setProductForm] = useState({ name: "", description: "", price: "", unit: "" });
  const [productDialogOpen, setProductDialogOpen] = useState(false);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!myBusiness) return;
    try {
      await createProduct.mutateAsync({
        body: {
          businessSlug: myBusiness.slug,
          name: productForm.name,
          description: productForm.description || undefined,
          price: productForm.price || undefined,
          unit: productForm.unit || undefined,
        }
      });
      toast({ title: "Product added!" });
      setProductForm({ name: "", description: "", price: "", unit: "" });
      setProductDialogOpen(false);
      refetchProducts();
    } catch {
      toast({ title: "Error adding product", variant: "destructive" });
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      await deleteProduct.mutateAsync({ id });
      toast({ title: "Product deleted" });
      refetchProducts();
    } catch {
      toast({ title: "Error deleting product", variant: "destructive" });
    }
  };

  return (
    <Layout>
      <div className="bg-slate-950 py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white">Business Dashboard</h1>
              <p className="text-slate-400 text-sm mt-1">Manage your listing, products, and enquiries</p>
            </div>
            <Button variant="outline" onClick={() => { logout(); setLocation("/"); }}>
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!myBusiness ? (
          <Card className="text-center py-12">
            <CardContent>
              <Building2 className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-30" />
              <p className="text-lg font-semibold mb-2">No business listing found</p>
              <p className="text-muted-foreground text-sm mb-4">Submit your business to get started</p>
              <Link href="/register"><Button>Add Your Business</Button></Link>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="p-4 text-center">
                  <Eye className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-2xl font-bold">{analytics?.totalViews ?? 0}</p>
                  <p className="text-xs text-muted-foreground">Total Views</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Phone className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="text-2xl font-bold">{analytics?.totalCallClicks ?? 0}</p>
                  <p className="text-xs text-muted-foreground">Call Clicks</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 text-[#25D366]" />
                  <p className="text-2xl font-bold">{analytics?.totalWhatsappClicks ?? 0}</p>
                  <p className="text-xs text-muted-foreground">WhatsApp Clicks</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Inbox className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                  <p className="text-2xl font-bold">{enquiries?.length ?? 0}</p>
                  <p className="text-xs text-muted-foreground">Enquiries</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-6">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl font-bold">{myBusiness.name}</h2>
                      {myBusiness.isPremium && <Badge className="bg-amber-500 text-white border-none text-xs"><Crown className="w-3 h-3 mr-1" />Premium</Badge>}
                      {myBusiness.isVerified && <Badge className="bg-blue-500 text-white border-none text-xs"><ShieldCheck className="w-3 h-3 mr-1" />Verified</Badge>}
                    </div>
                    <Badge variant={myBusiness.status === "approved" ? "default" : myBusiness.status === "pending" ? "secondary" : "destructive"}>
                      {myBusiness.status}
                    </Badge>
                  </div>
                  <Link href={`/business/${myBusiness.slug}`}>
                    <Button variant="outline" size="sm">View Listing</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="enquiries">
              <TabsList className="mb-6 flex-wrap h-auto">
                <TabsTrigger value="enquiries">Enquiries ({enquiries?.length ?? 0})</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({reviews?.length ?? 0})</TabsTrigger>
                <TabsTrigger value="products">Products ({products?.length ?? 0})</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="enquiries">
                <div className="space-y-3">
                  {!enquiries?.length ? (
                    <p className="text-center text-muted-foreground py-8">No enquiries yet</p>
                  ) : enquiries.map(e => (
                    <Card key={e.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="font-semibold">{e.name}</p>
                            <p className="text-sm text-muted-foreground">{e.phone} {e.email && `• ${e.email}`}</p>
                            {e.message && <p className="text-sm mt-2">{e.message}</p>}
                          </div>
                          <p className="text-xs text-muted-foreground shrink-0">
                            {new Date(e.createdAt).toLocaleDateString("en-IN")}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="reviews">
                <div className="space-y-3">
                  {!reviews?.length ? (
                    <p className="text-center text-muted-foreground py-8">No reviews yet</p>
                  ) : reviews.map(r => (
                    <Card key={r.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold">{r.reviewerName}</p>
                            <div className="flex items-center gap-1 text-amber-500 my-1">
                              {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                            </div>
                            <p className="text-sm text-muted-foreground">{r.content}</p>
                          </div>
                          <Badge variant={r.status === "approved" ? "default" : "secondary"}>{r.status}</Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="products">
                <div className="flex justify-between items-center mb-4">
                  <p className="text-sm text-muted-foreground">{products?.length || 0} products listed</p>
                  <Dialog open={productDialogOpen} onOpenChange={setProductDialogOpen}>
                    <DialogTrigger asChild>
                      <Button size="sm"><Plus className="w-4 h-4 mr-2" />Add Product</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Add Product / Service</DialogTitle></DialogHeader>
                      <form onSubmit={handleAddProduct} className="space-y-4">
                        <div>
                          <Label>Name *</Label>
                          <Input className="mt-1" value={productForm.name} onChange={e => setProductForm(p => ({ ...p, name: e.target.value }))} required placeholder="Product/service name" />
                        </div>
                        <div>
                          <Label>Description</Label>
                          <Textarea className="mt-1" value={productForm.description} onChange={e => setProductForm(p => ({ ...p, description: e.target.value }))} placeholder="Brief description" rows={2} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Price (₹)</Label>
                            <Input className="mt-1" value={productForm.price} onChange={e => setProductForm(p => ({ ...p, price: e.target.value }))} placeholder="e.g. 500" />
                          </div>
                          <div>
                            <Label>Unit</Label>
                            <Input className="mt-1" value={productForm.unit} onChange={e => setProductForm(p => ({ ...p, unit: e.target.value }))} placeholder="e.g. per kg, per hour" />
                          </div>
                        </div>
                        <Button type="submit" className="w-full" disabled={createProduct.isPending}>
                          {createProduct.isPending ? "Adding..." : "Add Product"}
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {!products?.length ? (
                    <p className="col-span-2 text-center text-muted-foreground py-8">No products yet. Add your first product!</p>
                  ) : products.map(p => (
                    <Card key={p.id}>
                      <CardContent className="p-4 flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <p className="font-semibold">{p.name}</p>
                          {p.description && <p className="text-sm text-muted-foreground line-clamp-2">{p.description}</p>}
                          {p.price && <p className="text-sm font-bold text-primary mt-1">₹{p.price}{p.unit ? ` / ${p.unit}` : ""}</p>}
                        </div>
                        <Button variant="ghost" size="icon" className="text-destructive shrink-0" onClick={() => handleDeleteProduct(p.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="analytics">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader><CardTitle className="text-base flex items-center gap-2"><TrendingUp className="w-4 h-4" />Activity Summary</CardTitle></CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { label: "Total Views", value: analytics?.totalViews ?? 0 },
                        { label: "Call Clicks", value: analytics?.totalCallClicks ?? 0 },
                        { label: "WhatsApp Clicks", value: analytics?.totalWhatsappClicks ?? 0 },
                        { label: "Website Clicks", value: analytics?.totalWebsiteClicks ?? 0 },
                        { label: "Enquiries", value: analytics?.totalEnquiries ?? 0 },
                      ].map(item => (
                        <div key={item.label} className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{item.label}</span>
                          <span className="font-bold">{item.value}</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-base">Reviews Summary</CardTitle></CardHeader>
                    <CardContent>
                      {myBusiness.averageRating != null ? (
                        <div className="text-center py-4">
                          <div className="text-5xl font-bold text-primary">{myBusiness.averageRating.toFixed(1)}</div>
                          <div className="flex items-center justify-center gap-1 text-amber-500 my-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`w-5 h-5 ${i < Math.round(myBusiness.averageRating!) ? "fill-current" : ""}`} />
                            ))}
                          </div>
                          <p className="text-sm text-muted-foreground">{myBusiness.reviewCount} reviews</p>
                        </div>
                      ) : (
                        <p className="text-center text-muted-foreground py-4">No reviews yet</p>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </Layout>
  );
}
