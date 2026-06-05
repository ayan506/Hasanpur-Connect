import { useState } from "react";
import { useLocation, Link } from "wouter";
import {
  useListBusinesses, useUpdateBusinessStatus, useDeleteBusiness,
  useListCategories, useCreateCategory, useUpdateCategory, useDeleteCategory,
  useListReviews, useUpdateReviewStatus, useDeleteReview,
  useListBlogPosts, useCreateBlogPost, useUpdateBlogPost, useDeleteBlogPost,
  useGetAnalyticsSummary, useListEnquiries, useListWebDevEnquiries,
  useListUsers, useUpdateUserRole, useGetSettings, useUpdateSettings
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useMetaTags } from "@/hooks/use-meta-tags";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Building2, Users, Star, BookOpen, Settings, LogOut, Check, X,
  Trash2, Plus, Eye, TrendingUp, MessageSquare, Globe, Crown, ShieldCheck, Inbox
} from "lucide-react";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { role, logout } = useAuth();
  const { toast } = useToast();

  useMetaTags({ title: "Admin Panel", description: "Hasanpur Connect Admin" });

  if (role !== "admin") {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center text-center px-4">
          <div>
            <ShieldCheck className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-30" />
            <h2 className="text-2xl font-bold mb-2">Admin Access Only</h2>
            <p className="text-muted-foreground mb-4">You need admin credentials to access this panel.</p>
            <Link href="/login"><Button>Login as Admin</Button></Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-slate-950 py-8">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
            <p className="text-slate-400 text-sm">Manage all platform content</p>
          </div>
          <Button variant="outline" onClick={() => { logout(); setLocation("/"); }}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </div>
      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="businesses">
          <TabsList className="flex-wrap h-auto gap-1 mb-6">
            <TabsTrigger value="businesses" className="text-xs sm:text-sm"><Building2 className="w-3 h-3 mr-1" />Businesses</TabsTrigger>
            <TabsTrigger value="categories" className="text-xs sm:text-sm">Categories</TabsTrigger>
            <TabsTrigger value="reviews" className="text-xs sm:text-sm"><Star className="w-3 h-3 mr-1" />Reviews</TabsTrigger>
            <TabsTrigger value="blog" className="text-xs sm:text-sm"><BookOpen className="w-3 h-3 mr-1" />Blog</TabsTrigger>
            <TabsTrigger value="enquiries" className="text-xs sm:text-sm"><Inbox className="w-3 h-3 mr-1" />Enquiries</TabsTrigger>
            <TabsTrigger value="webdev" className="text-xs sm:text-sm"><Globe className="w-3 h-3 mr-1" />Web Dev Leads</TabsTrigger>
            <TabsTrigger value="users" className="text-xs sm:text-sm"><Users className="w-3 h-3 mr-1" />Users</TabsTrigger>
            <TabsTrigger value="analytics" className="text-xs sm:text-sm"><TrendingUp className="w-3 h-3 mr-1" />Analytics</TabsTrigger>
            <TabsTrigger value="settings" className="text-xs sm:text-sm"><Settings className="w-3 h-3 mr-1" />Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="businesses"><BusinessesTab /></TabsContent>
          <TabsContent value="categories"><CategoriesTab /></TabsContent>
          <TabsContent value="reviews"><ReviewsTab /></TabsContent>
          <TabsContent value="blog"><BlogTab /></TabsContent>
          <TabsContent value="enquiries"><EnquiriesTab /></TabsContent>
          <TabsContent value="webdev"><WebDevTab /></TabsContent>
          <TabsContent value="users"><UsersTab /></TabsContent>
          <TabsContent value="analytics"><AnalyticsTab /></TabsContent>
          <TabsContent value="settings"><SettingsTab /></TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

function BusinessesTab() {
  const { toast } = useToast();
  const { data: businessList, refetch } = useListBusinesses({ limit: 100 });
  const updateStatus = useUpdateBusinessStatus();
  const deleteBusiness = useDeleteBusiness();
  const [filter, setFilter] = useState("all");

  const filtered = (businessList?.businesses || []).filter(b => filter === "all" || b.status === filter);

  const handleStatus = async (slug: string, status: string) => {
    await updateStatus.mutateAsync({ slug, body: { status } });
    toast({ title: `Business ${status}` });
    refetch();
  };

  const handleDelete = async (slug: string) => {
    if (!confirm("Delete this business?")) return;
    await deleteBusiness.mutateAsync({ slug });
    toast({ title: "Business deleted" });
    refetch();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-muted-foreground">{filtered.length} businesses</p>
        <div className="flex gap-2 flex-wrap">
          {["all", "pending", "approved", "rejected", "suspended"].map(s => (
            <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="capitalize">{s}</Button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {filtered.map(b => (
          <Card key={b.id}>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link href={`/business/${b.slug}`} className="font-semibold hover:text-primary truncate">{b.name}</Link>
                    <Badge variant={b.status === "approved" ? "default" : b.status === "pending" ? "secondary" : "destructive"} className="text-xs">{b.status}</Badge>
                    {b.isPremium && <Badge className="bg-amber-500 text-white border-none text-xs"><Crown className="w-3 h-3 mr-1" />Premium</Badge>}
                    {b.isVerified && <Badge className="bg-blue-500 text-white border-none text-xs"><ShieldCheck className="w-3 h-3 mr-1" />Verified</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 truncate">{b.categoryName} • {b.address}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  {b.status !== "approved" && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleStatus(b.slug, "approved")}>
                      <Check className="w-3 h-3 mr-1" />Approve
                    </Button>
                  )}
                  {b.status === "approved" && (
                    <Button size="sm" variant="outline" onClick={() => handleStatus(b.slug, "suspended")}>Suspend</Button>
                  )}
                  {b.status !== "rejected" && b.status !== "approved" && (
                    <Button size="sm" variant="outline" className="text-red-500" onClick={() => handleStatus(b.slug, "rejected")}>
                      <X className="w-3 h-3 mr-1" />Reject
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDelete(b.slug)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function CategoriesTab() {
  const { toast } = useToast();
  const { data: categories, refetch } = useListCategories();
  const createCategory = useCreateCategory();
  const deleteCategory = useDeleteCategory();
  const [form, setForm] = useState({ name: "", slug: "", description: "", icon: "Building" });
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createCategory.mutateAsync({ body: form });
    toast({ title: "Category created!" });
    setForm({ name: "", slug: "", description: "", icon: "Building" });
    setDialogOpen(false);
    refetch();
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{categories?.length} categories</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="w-4 h-4 mr-2" />Add Category</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Category</DialogTitle></DialogHeader>
            <form onSubmit={handleCreate} className="space-y-3">
              <div><Label>Name *</Label><Input className="mt-1" value={form.name} onChange={e => { setForm(p => ({ ...p, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })); }} required /></div>
              <div><Label>Slug *</Label><Input className="mt-1" value={form.slug} onChange={e => setForm(p => ({ ...p, slug: e.target.value }))} required /></div>
              <div><Label>Description</Label><Input className="mt-1" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} /></div>
              <div><Label>Icon (Lucide name)</Label><Input className="mt-1" value={form.icon} onChange={e => setForm(p => ({ ...p, icon: e.target.value }))} placeholder="e.g. Building, Stethoscope" /></div>
              <Button type="submit" className="w-full" disabled={createCategory.isPending}>Create Category</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {categories?.map(cat => (
          <Card key={cat.id}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="font-semibold">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{cat.businessCount} businesses</p>
              </div>
              <Button size="icon" variant="ghost" className="text-destructive" onClick={async () => {
                if (!confirm("Delete category?")) return;
                await deleteCategory.mutateAsync({ slug: cat.slug });
                toast({ title: "Category deleted" });
                refetch();
              }}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ReviewsTab() {
  const { toast } = useToast();
  const { data: reviews, refetch } = useListReviews({ limit: 100 });
  const updateStatus = useUpdateReviewStatus();
  const deleteReview = useDeleteReview();
  const [filter, setFilter] = useState("all");

  const filtered = reviews?.filter(r => filter === "all" || r.status === filter) || [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <p className="text-sm text-muted-foreground">{filtered.length} reviews</p>
        <div className="flex gap-2">
          {["all", "pending", "approved", "rejected"].map(s => (
            <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="capitalize">{s}</Button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {filtered.map(r => (
          <Card key={r.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold">{r.reviewerName}</span>
                    <Badge variant={r.status === "approved" ? "default" : r.status === "pending" ? "secondary" : "destructive"} className="text-xs">{r.status}</Badge>
                    <div className="flex text-amber-500">
                      {Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{r.content}</p>
                  <p className="text-xs text-muted-foreground mt-1">Business ID: {r.businessId}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  {r.status !== "approved" && (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white" onClick={async () => { await updateStatus.mutateAsync({ id: r.id, body: { status: "approved" } }); toast({ title: "Review approved" }); refetch(); }}>
                      <Check className="w-3 h-3" />
                    </Button>
                  )}
                  {r.status !== "rejected" && (
                    <Button size="sm" variant="outline" className="text-red-500" onClick={async () => { await updateStatus.mutateAsync({ id: r.id, body: { status: "rejected" } }); toast({ title: "Review rejected" }); refetch(); }}>
                      <X className="w-3 h-3" />
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={async () => { if (!confirm("Delete review?")) return; await deleteReview.mutateAsync({ id: r.id }); toast({ title: "Deleted" }); refetch(); }}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function BlogTab() {
  const { toast } = useToast();
  const { data, refetch } = useListBlogPosts({ limit: 50 });
  const createPost = useCreateBlogPost();
  const updatePost = useUpdateBlogPost();
  const deletePost = useDeleteBlogPost();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ title: "", slug: "", content: "", excerpt: "", category: "", status: "draft" as "draft" | "published", authorName: "Admin" });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await createPost.mutateAsync({ body: form });
    toast({ title: "Post created!" });
    setForm({ title: "", slug: "", content: "", excerpt: "", category: "", status: "draft", authorName: "Admin" });
    setDialogOpen(false);
    refetch();
  };

  const posts = data?.posts || [];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{posts.length} posts</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm"><Plus className="w-4 h-4 mr-2" />New Post</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Create Blog Post</DialogTitle></DialogHeader>
            <form onSubmit={handleCreate} className="space-y-3">
              <div><Label>Title *</Label><Input className="mt-1" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-") }))} required /></div>
              <div><Label>Slug *</Label><Input className="mt-1" value={form.slug} onChange={set("slug")} required /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Category</Label><Input className="mt-1" value={form.category} onChange={set("category")} placeholder="e.g. Business Guide" /></div>
                <div><Label>Author</Label><Input className="mt-1" value={form.authorName} onChange={set("authorName")} /></div>
              </div>
              <div><Label>Excerpt</Label><Textarea className="mt-1" rows={2} value={form.excerpt} onChange={set("excerpt")} placeholder="Short summary..." /></div>
              <div><Label>Content *</Label><Textarea className="mt-1" rows={8} value={form.content} onChange={set("content")} required placeholder="Full article content..." /></div>
              <div>
                <Label>Status</Label>
                <Select value={form.status} onValueChange={v => setForm(p => ({ ...p, status: v as "draft" | "published" }))}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={createPost.isPending}>Create Post</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-3">
        {posts.map(p => (
          <Card key={p.id}>
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold truncate">{p.title}</span>
                  <Badge variant={p.status === "published" ? "default" : "secondary"} className="text-xs">{p.status}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{p.category} • {p.authorName}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button size="sm" variant="outline" onClick={async () => {
                  const newStatus = p.status === "published" ? "draft" : "published";
                  await updatePost.mutateAsync({ slug: p.slug, body: { ...p, status: newStatus } });
                  toast({ title: `Post ${newStatus}` });
                  refetch();
                }}>
                  {p.status === "published" ? "Unpublish" : "Publish"}
                </Button>
                <Button size="sm" variant="ghost" className="text-destructive" onClick={async () => {
                  if (!confirm("Delete post?")) return;
                  await deletePost.mutateAsync({ slug: p.slug });
                  toast({ title: "Deleted" });
                  refetch();
                }}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function EnquiriesTab() {
  const { data: enquiries } = useListEnquiries({ limit: 100 });
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{enquiries?.length || 0} enquiries received</p>
      {!enquiries?.length ? (
        <p className="text-center py-8 text-muted-foreground">No enquiries yet</p>
      ) : enquiries.map(e => (
        <Card key={e.id}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{e.name}</p>
                <p className="text-sm text-muted-foreground">{e.phone}{e.email && ` • ${e.email}`}</p>
                {e.message && <p className="text-sm mt-2">{e.message}</p>}
                <p className="text-xs text-muted-foreground mt-2">Business ID: {e.businessId}</p>
              </div>
              <p className="text-xs text-muted-foreground shrink-0">{new Date(e.createdAt).toLocaleDateString("en-IN")}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function WebDevTab() {
  const { data: leads } = useListWebDevEnquiries({ limit: 100 });
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{leads?.length || 0} web dev leads</p>
      {!leads?.length ? (
        <p className="text-center py-8 text-muted-foreground">No web dev leads yet</p>
      ) : leads.map(l => (
        <Card key={l.id}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{l.name}</p>
                <p className="text-sm text-muted-foreground">{l.phone}{l.email && ` • ${l.email}`}</p>
                {l.businessType && <p className="text-sm mt-1">Type: {l.businessType}</p>}
                {l.message && <p className="text-sm mt-1">{l.message}</p>}
              </div>
              <Badge variant="secondary" className="shrink-0">{l.status}</Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function UsersTab() {
  const { toast } = useToast();
  const { data: users, refetch } = useListUsers({ limit: 100 });
  const updateRole = useUpdateUserRole();

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">{users?.length || 0} users</p>
      {!users?.length ? (
        <p className="text-center py-8 text-muted-foreground">No users yet</p>
      ) : users.map(u => (
        <Card key={u.id}>
          <CardContent className="p-4 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold">{u.name || u.email}</p>
              <p className="text-sm text-muted-foreground">{u.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="capitalize">{u.role}</Badge>
              <Select value={u.role} onValueChange={async (val) => {
                await updateRole.mutateAsync({ id: u.id, body: { role: val } });
                toast({ title: "Role updated" });
                refetch();
              }}>
                <SelectTrigger className="w-36 h-8 text-xs"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="visitor">Visitor</SelectItem>
                  <SelectItem value="business_owner">Business Owner</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function AnalyticsTab() {
  const { data: analytics } = useGetAnalyticsSummary();
  if (!analytics) return <div className="py-8 text-center text-muted-foreground">Loading analytics...</div>;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Businesses", value: analytics.totalBusinesses, icon: Building2 },
          { label: "Total Views", value: analytics.totalViews, icon: Eye },
          { label: "Total Enquiries", value: analytics.totalEnquiries, icon: MessageSquare },
          { label: "Total Reviews", value: analytics.totalReviews, icon: Star },
        ].map(item => (
          <Card key={item.label}>
            <CardContent className="p-4 text-center">
              <item.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      {analytics.topCategories?.length > 0 && (
        <Card>
          <CardHeader><CardTitle>Top Categories</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.topCategories.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between">
                  <span className="text-sm">{cat.name}</span>
                  <span className="text-sm font-bold">{cat.count} businesses</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function SettingsTab() {
  const { toast } = useToast();
  const { data: settings, refetch } = useGetSettings();
  const updateSettings = useUpdateSettings();
  const [form, setForm] = useState<Record<string, string | boolean>>({});

  const current = { ...settings, ...form };
  const set = (k: string, v: string | boolean) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    await updateSettings.mutateAsync({ body: current as Record<string, string> });
    toast({ title: "Settings saved!" });
    setForm({});
    refetch();
  };

  if (!settings) return <div className="py-8 text-center text-muted-foreground">Loading settings...</div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <Card>
        <CardHeader><CardTitle>Site Information</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div><Label>Site Name</Label><Input className="mt-1" defaultValue={settings.siteName || ""} onChange={e => set("siteName", e.target.value)} /></div>
          <div><Label>Tagline</Label><Input className="mt-1" defaultValue={settings.siteTagline || ""} onChange={e => set("siteTagline", e.target.value)} /></div>
          <div><Label>Address</Label><Input className="mt-1" defaultValue={settings.address || ""} onChange={e => set("address", e.target.value)} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Contact Phone</Label><Input className="mt-1" defaultValue={settings.contactPhone || ""} onChange={e => set("contactPhone", e.target.value)} /></div>
            <div><Label>Contact Email</Label><Input className="mt-1" defaultValue={settings.contactEmail || ""} onChange={e => set("contactEmail", e.target.value)} /></div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Announcement Banner</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Switch defaultChecked={!!settings.announcementEnabled} onCheckedChange={v => set("announcementEnabled", v)} />
            <Label>Enable Announcement</Label>
          </div>
          <div><Label>Announcement Text</Label><Input className="mt-1" defaultValue={settings.announcementText || ""} onChange={e => set("announcementText", e.target.value)} /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Social Media Links</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div><Label>Facebook URL</Label><Input className="mt-1" defaultValue={settings.facebookUrl || ""} onChange={e => set("facebookUrl", e.target.value)} /></div>
          <div><Label>Instagram URL</Label><Input className="mt-1" defaultValue={settings.instagramUrl || ""} onChange={e => set("instagramUrl", e.target.value)} /></div>
          <div><Label>WhatsApp Number</Label><Input className="mt-1" defaultValue={settings.whatsappNumber || ""} onChange={e => set("whatsappNumber", e.target.value)} placeholder="+91 98765 43210" /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Developer Credit</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <Switch defaultChecked={!!settings.developerCreditEnabled} onCheckedChange={v => set("developerCreditEnabled", v)} />
            <Label>Show Developer Credit in Footer</Label>
          </div>
          <div><Label>Developer Name</Label><Input className="mt-1" defaultValue={settings.developerName || ""} onChange={e => set("developerName", e.target.value)} /></div>
          <div><Label>Developer Website URL</Label><Input className="mt-1" defaultValue={settings.developerUrl || ""} onChange={e => set("developerUrl", e.target.value)} /></div>
          <div><Label>Footer Text</Label><Input className="mt-1" defaultValue={settings.footerText || ""} onChange={e => set("footerText", e.target.value)} /></div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="w-full" size="lg" disabled={updateSettings.isPending}>
        {updateSettings.isPending ? "Saving..." : "Save All Settings"}
      </Button>
    </div>
  );
}
