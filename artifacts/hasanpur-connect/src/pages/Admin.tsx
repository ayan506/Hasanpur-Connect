import { useState } from "react";
import { useLocation, Link } from "wouter";
import {
  useListBusinesses, useUpdateBusinessStatus, useDeleteBusiness,
  useListCategories, useCreateCategory, useUpdateCategory, useDeleteCategory,
  useListReviews, useUpdateReviewStatus, useDeleteReview,
  useListBlogPosts, useCreateBlogPost, useUpdateBlogPost, useDeleteBlogPost,
  useGetAnalyticsSummary, useListEnquiries, useListWebDevEnquiries,
  useListUsers, useUpdateUserRole, useGetSettings, useUpdateSettings,
  useListAllPopups, useCreatePopup, useUpdatePopup, useDeletePopup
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
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useMetaTags } from "@/hooks/use-meta-tags";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  Building2, Users, Star, BookOpen, Settings, LogOut, CheckCircle, XCircle,
  Trash2, Plus, Eye, TrendingUp, MessageSquare, Globe, Crown, ShieldCheck,
  Inbox, BarChart3, FileText, Clock, Check, X, MapPin, Bookmark, Megaphone,
  Zap, Layers, Edit2
} from "lucide-react";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { role, logout } = useAuth();

  useMetaTags({ title: "Admin Panel — Hasanpur Connect", description: "Admin dashboard" });

  if (role !== "admin") {
    return (
      <Layout>
        <div className="min-h-[80vh] flex items-center justify-center text-center px-4">
          <div className="space-y-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
              <ShieldCheck className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold">Admin Access Only</h2>
            <p className="text-muted-foreground">You need admin credentials to access this panel.</p>
            <Link href="/login"><Button size="lg">Login as Admin</Button></Link>
          </div>
        </div>
      </Layout>
    );
  }

  const { data: analytics } = useGetAnalyticsSummary();

  const statCards = [
    { label: "Total Businesses", value: analytics?.totalBusinesses ?? 0, icon: Building2, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-900/20" },
    { label: "Total Visitors", value: (analytics as any)?.totalViews ?? 0, icon: Eye, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-900/20" },
    { label: "Total Enquiries", value: analytics?.totalEnquiries ?? 0, icon: MessageSquare, color: "text-green-500", bg: "bg-green-50 dark:bg-green-900/20" },
    { label: "Total Reviews", value: analytics?.totalReviews ?? 0, icon: Star, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-900/20" },
    { label: "Premium", value: analytics?.premiumBusinesses ?? 0, icon: Crown, color: "text-orange-500", bg: "bg-orange-50 dark:bg-orange-900/20" },
    { label: "Verified", value: analytics?.verifiedBusinesses ?? 0, icon: ShieldCheck, color: "text-cyan-500", bg: "bg-cyan-50 dark:bg-cyan-900/20" },
    { label: "Pending", value: analytics?.pendingBusinesses ?? 0, icon: Clock, color: "text-yellow-500", bg: "bg-yellow-50 dark:bg-yellow-900/20" },
    { label: "Blog Posts", value: analytics?.totalBlogPosts ?? 0, icon: FileText, color: "text-pink-500", bg: "bg-pink-50 dark:bg-pink-900/20" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="bg-white dark:bg-slate-900 border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="font-bold text-primary hidden sm:block">Hasanpur Connect</span>
            </Link>
            <Separator orientation="vertical" className="h-5" />
            <span className="text-sm font-semibold text-foreground">Admin Panel</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/">
              <Button variant="ghost" size="sm">View Site</Button>
            </Link>
            <Button variant="outline" size="sm" onClick={() => { logout(); setLocation("/"); }}>
              <LogOut className="w-4 h-4 mr-1.5" /> Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {statCards.map(s => (
            <Card key={s.label} className="border-0 shadow-sm">
              <CardContent className={`p-3 flex flex-col items-center text-center rounded-lg ${s.bg}`}>
                <s.icon className={`w-5 h-5 mb-1 ${s.color}`} />
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="businesses" className="space-y-4">
          <div className="overflow-x-auto">
            <TabsList className="inline-flex h-9">
              <TabsTrigger value="businesses" className="text-xs px-3"><Building2 className="w-3 h-3 mr-1" />Businesses</TabsTrigger>
              <TabsTrigger value="reviews" className="text-xs px-3"><Star className="w-3 h-3 mr-1" />Reviews</TabsTrigger>
              <TabsTrigger value="enquiries" className="text-xs px-3"><Inbox className="w-3 h-3 mr-1" />Enquiries</TabsTrigger>
              <TabsTrigger value="blog" className="text-xs px-3"><BookOpen className="w-3 h-3 mr-1" />Blog</TabsTrigger>
              <TabsTrigger value="categories" className="text-xs px-3"><Layers className="w-3 h-3 mr-1" />Categories</TabsTrigger>
              <TabsTrigger value="popups" className="text-xs px-3"><Megaphone className="w-3 h-3 mr-1" />Popups</TabsTrigger>
              <TabsTrigger value="webdev" className="text-xs px-3"><Globe className="w-3 h-3 mr-1" />Web Dev</TabsTrigger>
              <TabsTrigger value="users" className="text-xs px-3"><Users className="w-3 h-3 mr-1" />Users</TabsTrigger>
              <TabsTrigger value="analytics" className="text-xs px-3"><BarChart3 className="w-3 h-3 mr-1" />Analytics</TabsTrigger>
              <TabsTrigger value="settings" className="text-xs px-3"><Settings className="w-3 h-3 mr-1" />Settings</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="businesses"><BusinessesTab /></TabsContent>
          <TabsContent value="reviews"><ReviewsTab /></TabsContent>
          <TabsContent value="enquiries"><EnquiriesTab /></TabsContent>
          <TabsContent value="blog"><BlogTab /></TabsContent>
          <TabsContent value="categories"><CategoriesTab /></TabsContent>
          <TabsContent value="popups"><PopupsTab /></TabsContent>
          <TabsContent value="webdev"><WebDevTab /></TabsContent>
          <TabsContent value="users"><UsersTab /></TabsContent>
          <TabsContent value="analytics"><AnalyticsTab /></TabsContent>
          <TabsContent value="settings"><SettingsTab /></TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    approved: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    pending: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    rejected: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
    suspended: "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-400",
    published: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    draft: "bg-slate-100 text-slate-600 dark:bg-slate-900/30 dark:text-slate-400",
  };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${map[status] || "bg-muted text-muted-foreground"}`}>{status}</span>;
}

function BusinessesTab() {
  const { toast } = useToast();
  const { data: businessList, refetch } = useListBusinesses({ limit: 100 });
  const updateStatus = useUpdateBusinessStatus();
  const deleteBusiness = useDeleteBusiness();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const all = businessList?.businesses || [];
  const filtered = all
    .filter(b => filter === "all" || b.status === filter)
    .filter(b => !search || b.name.toLowerCase().includes(search.toLowerCase()));

  const handleStatus = async (id: number, status: string) => {
    try {
      await updateStatus.mutateAsync({ id, data: { status } });
      toast({ title: `Business ${status}` });
      refetch();
    } catch { toast({ title: "Failed to update", variant: "destructive" }); }
  };

  const handleTogglePremium = async (id: number, current: boolean | null) => {
    try {
      const b = all.find(x => x.id === id);
      await updateStatus.mutateAsync({ id, data: { status: b?.status || "approved", isPremium: !current } });
      toast({ title: current ? "Premium removed" : "Marked as Premium" });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const handleToggleVerified = async (id: number, current: boolean | null) => {
    try {
      const b = all.find(x => x.id === id);
      await updateStatus.mutateAsync({ id, data: { status: b?.status || "approved", isVerified: !current } });
      toast({ title: current ? "Verified badge removed" : "Marked as Verified" });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteBusiness.mutateAsync({ id });
      toast({ title: "Business deleted" });
      refetch();
    } catch { toast({ title: "Failed to delete", variant: "destructive" }); }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <Input placeholder="Search businesses..." value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-8 text-sm" />
        <div className="flex gap-1.5 flex-wrap">
          {["all", "pending", "approved", "rejected", "suspended"].map(s => (
            <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="h-7 text-xs capitalize px-3">
              {s} {s === "pending" && all.filter(b => b.status === "pending").length > 0 && <span className="ml-1 bg-amber-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">{all.filter(b => b.status === "pending").length}</span>}
            </Button>
          ))}
        </div>
      </div>

      <div className="text-xs text-muted-foreground">{filtered.length} businesses</div>

      <div className="space-y-2">
        {filtered.length === 0 && <p className="text-center py-10 text-muted-foreground text-sm">No businesses found</p>}
        {filtered.map(b => (
          <Card key={b.id} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link href={`/business/${b.slug}`} className="font-semibold hover:text-primary transition-colors">{b.name}</Link>
                    <StatusBadge status={b.status} />
                    {b.isPremium && <span className="flex items-center gap-1 text-xs text-amber-600 font-medium"><Crown className="w-3 h-3" />Premium</span>}
                    {b.isVerified && <span className="flex items-center gap-1 text-xs text-blue-600 font-medium"><ShieldCheck className="w-3 h-3" />Verified</span>}
                  </div>
                  <p className="text-xs text-muted-foreground">{b.categoryName} • {b.address}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{b.viewCount ?? 0} views</span>
                    {b.averageRating && <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-current text-amber-500" />{b.averageRating.toFixed(1)} ({b.reviewCount})</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap shrink-0">
                  {b.status === "pending" && (
                    <Button size="sm" className="h-7 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5" onClick={() => handleStatus(b.id, "approved")}>
                      <Check className="w-3 h-3 mr-1" />Approve
                    </Button>
                  )}
                  {b.status === "pending" && (
                    <Button size="sm" variant="outline" className="h-7 text-xs px-2.5 text-red-500 border-red-200" onClick={() => handleStatus(b.id, "rejected")}>
                      <X className="w-3 h-3 mr-1" />Reject
                    </Button>
                  )}
                  {b.status === "approved" && (
                    <Button size="sm" variant="outline" className="h-7 text-xs px-2.5" onClick={() => handleStatus(b.id, "suspended")}>Suspend</Button>
                  )}
                  {(b.status === "rejected" || b.status === "suspended") && (
                    <Button size="sm" className="h-7 bg-green-600 hover:bg-green-700 text-white text-xs px-2.5" onClick={() => handleStatus(b.id, "approved")}>
                      Re-approve
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className={`h-7 text-xs px-2.5 ${b.isPremium ? "border-amber-400 text-amber-600" : ""}`} onClick={() => handleTogglePremium(b.id, b.isPremium)}>
                    <Crown className="w-3 h-3 mr-1" />{b.isPremium ? "Remove" : "Add"}
                  </Button>
                  <Button size="sm" variant="outline" className={`h-7 text-xs px-2.5 ${b.isVerified ? "border-blue-400 text-blue-600" : ""}`} onClick={() => handleToggleVerified(b.id, b.isVerified)}>
                    <ShieldCheck className="w-3 h-3 mr-1" />{b.isVerified ? "Unverify" : "Verify"}
                  </Button>
                  <Button size="sm" variant="outline" className={`h-7 text-xs px-2.5 ${(b as any).isFeatured ? "border-purple-400 text-purple-600" : ""}`} onClick={async () => {
                    try {
                      await updateStatus.mutateAsync({ id: b.id, data: { status: b.status || "approved", isFeatured: !(b as any).isFeatured } });
                      toast({ title: (b as any).isFeatured ? "Removed from featured" : "Marked as Featured" });
                      refetch();
                    } catch { toast({ title: "Failed", variant: "destructive" }); }
                  }}>
                    <Bookmark className="w-3 h-3 mr-1" />{(b as any).isFeatured ? "Unfeature" : "Feature"}
                  </Button>
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(b.id, b.name)}>
                    <Trash2 className="w-3.5 h-3.5" />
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
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();
  const [form, setForm] = useState({ name: "", slug: "", description: "", icon: "Building" });
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCategory.mutateAsync({ data: form });
      toast({ title: "Category created!" });
      setForm({ name: "", slug: "", description: "", icon: "Building" });
      setDialogOpen(false);
      refetch();
    } catch { toast({ title: "Failed to create", variant: "destructive" }); }
  };

  const handleToggleFeatured = async (id: number, current: boolean) => {
    try {
      await updateCategory.mutateAsync({ id, data: { isFeatured: !current } as any });
      toast({ title: current ? "Removed from featured" : "Marked as Featured" });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Delete category "${name}"?`)) return;
    try {
      await deleteCategory.mutateAsync({ id });
      toast({ title: "Category deleted" });
      refetch();
    } catch { toast({ title: "Failed to delete", variant: "destructive" }); }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">{categories?.length ?? 0} categories</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8"><Plus className="w-3.5 h-3.5 mr-1.5" />Add Category</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add Category</DialogTitle></DialogHeader>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <Label className="text-xs">Name *</Label>
                <Input className="mt-1 h-8" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") }))} required />
              </div>
              <div>
                <Label className="text-xs">Slug *</Label>
                <Input className="mt-1 h-8" value={form.slug} onChange={e => setForm(p => ({ ...p, slug: e.target.value }))} required />
              </div>
              <div>
                <Label className="text-xs">Description</Label>
                <Input className="mt-1 h-8" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
              </div>
              <div>
                <Label className="text-xs">Icon (Lucide name)</Label>
                <Input className="mt-1 h-8" value={form.icon} onChange={e => setForm(p => ({ ...p, icon: e.target.value }))} placeholder="e.g. Building, Stethoscope, Utensils" />
              </div>
              <Button type="submit" className="w-full" disabled={createCategory.isPending}>
                {createCategory.isPending ? "Creating..." : "Create Category"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {categories?.map(cat => (
          <Card key={cat.id} className={`border-0 shadow-sm ${(cat as any).isFeatured ? "ring-2 ring-purple-400/40" : ""}`}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <p className="font-semibold text-sm">{cat.name}</p>
                    {(cat as any).isFeatured && <span className="text-xs text-purple-600 font-medium">★ Featured</span>}
                  </div>
                  <p className="text-xs text-muted-foreground">{cat.businessCount} businesses • /{cat.slug}</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <Button
                  size="sm"
                  variant="outline"
                  className={`h-7 text-xs flex-1 ${(cat as any).isFeatured ? "border-purple-400 text-purple-600" : ""}`}
                  onClick={() => handleToggleFeatured(cat.id, !!(cat as any).isFeatured)}
                >
                  <Bookmark className="w-3 h-3 mr-1" />{(cat as any).isFeatured ? "Unfeature" : "Feature"}
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(cat.id, cat.name)}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PopupsTab() {
  const { toast } = useToast();
  const { data: popups, refetch } = useListAllPopups();
  const createPopup = useCreatePopup();
  const updatePopup = useUpdatePopup();
  const deletePopup = useDeletePopup();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const emptyForm = { title: "", description: "", type: "promotional", imageUrl: "", buttonText: "", buttonUrl: "", bgColor: "#ffffff", isEnabled: true, scheduleStart: "", scheduleEnd: "" };
  const [form, setForm] = useState<typeof emptyForm>(emptyForm);

  const setF = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const openEdit = (p: any) => {
    setEditingId(p.id);
    setForm({
      title: p.title || "",
      description: p.description || "",
      type: p.type || "promotional",
      imageUrl: p.imageUrl || "",
      buttonText: p.buttonText || "",
      buttonUrl: p.buttonUrl || "",
      bgColor: p.bgColor || "#ffffff",
      isEnabled: !!p.isEnabled,
      scheduleStart: p.scheduleStart || "",
      scheduleEnd: p.scheduleEnd || "",
    });
    setDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      scheduleStart: form.scheduleStart || null,
      scheduleEnd: form.scheduleEnd || null,
    };
    try {
      if (editingId) {
        await updatePopup.mutateAsync({ id: editingId, data: payload as any });
        toast({ title: "Popup updated!" });
      } else {
        await createPopup.mutateAsync({ data: payload as any });
        toast({ title: "Popup created!" });
      }
      setForm(emptyForm);
      setEditingId(null);
      setDialogOpen(false);
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete popup "${title}"?`)) return;
    try {
      await deletePopup.mutateAsync({ id });
      toast({ title: "Popup deleted" });
      refetch();
    } catch { toast({ title: "Failed to delete", variant: "destructive" }); }
  };

  const handleToggle = async (p: any) => {
    try {
      await updatePopup.mutateAsync({ id: p.id, data: { ...p, isEnabled: !p.isEnabled } });
      toast({ title: p.isEnabled ? "Popup disabled" : "Popup enabled" });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const typeOptions = ["promotional", "offer", "business_registration", "webdev", "announcement"];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm font-medium">Popup Management</p>
          <p className="text-xs text-muted-foreground">Create and manage promotional popups shown to visitors</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={open => { setDialogOpen(open); if (!open) { setEditingId(null); setForm(emptyForm); } }}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8"><Plus className="w-3.5 h-3.5 mr-1.5" />New Popup</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editingId ? "Edit Popup" : "Create Popup"}</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-3 mt-2">
              <div>
                <Label className="text-xs">Title *</Label>
                <Input className="mt-1 h-8" value={form.title} onChange={setF("title")} required placeholder="e.g. Special Offer This Week!" />
              </div>
              <div>
                <Label className="text-xs">Description</Label>
                <Textarea className="mt-1 text-sm" rows={3} value={form.description} onChange={setF("description")} placeholder="Brief description of the offer or announcement..." />
              </div>
              <div>
                <Label className="text-xs">Type</Label>
                <Select value={form.type} onValueChange={v => setForm(p => ({ ...p, type: v }))}>
                  <SelectTrigger className="mt-1 h-8 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {typeOptions.map(t => <SelectItem key={t} value={t} className="capitalize">{t.replace(/_/g, " ")}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs">Image URL</Label>
                <Input className="mt-1 h-8" value={form.imageUrl} onChange={setF("imageUrl")} placeholder="https://..." />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label className="text-xs">Button Text</Label><Input className="mt-1 h-8" value={form.buttonText} onChange={setF("buttonText")} placeholder="Learn More" /></div>
                <div><Label className="text-xs">Button URL</Label><Input className="mt-1 h-8" value={form.buttonUrl} onChange={setF("buttonUrl")} placeholder="https://..." /></div>
              </div>
              <div>
                <Label className="text-xs">Background Color</Label>
                <div className="flex items-center gap-2 mt-1">
                  <input type="color" value={form.bgColor} onChange={e => setForm(p => ({ ...p, bgColor: e.target.value }))} className="h-8 w-12 rounded border cursor-pointer" />
                  <Input className="h-8 flex-1 text-sm" value={form.bgColor} onChange={setF("bgColor")} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label className="text-xs">Schedule Start</Label><Input className="mt-1 h-8" type="datetime-local" value={form.scheduleStart} onChange={setF("scheduleStart")} /></div>
                <div><Label className="text-xs">Schedule End</Label><Input className="mt-1 h-8" type="datetime-local" value={form.scheduleEnd} onChange={setF("scheduleEnd")} /></div>
              </div>
              <div className="flex items-center gap-3 py-1">
                <Switch checked={form.isEnabled} onCheckedChange={v => setForm(p => ({ ...p, isEnabled: v }))} />
                <Label className="text-sm">Enable this popup</Label>
              </div>
              <Button type="submit" className="w-full" disabled={createPopup.isPending || updatePopup.isPending}>
                {createPopup.isPending || updatePopup.isPending ? "Saving..." : editingId ? "Update Popup" : "Create Popup"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {!popups?.length ? (
        <div className="text-center py-12 text-muted-foreground">
          <Megaphone className="w-10 h-10 mx-auto mb-3 opacity-20" />
          <p className="text-sm">No popups created yet</p>
          <p className="text-xs mt-1">Create a popup to show visitors promotions, offers, or announcements</p>
        </div>
      ) : (
        <div className="space-y-2">
          {popups.map((p: any) => (
            <Card key={p.id} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {p.imageUrl && (
                    <img src={p.imageUrl} alt={p.title} className="w-14 h-14 rounded-lg object-cover shrink-0 border" />
                  )}
                  {!p.imageUrl && (
                    <div className="w-14 h-14 rounded-lg shrink-0 border flex items-center justify-center" style={{ backgroundColor: p.bgColor || "#f0f0f0" }}>
                      <Megaphone className="w-6 h-6 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="font-semibold text-sm">{p.title}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.isEnabled ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                        {p.isEnabled ? "Active" : "Disabled"}
                      </span>
                      <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full text-xs capitalize">{p.type?.replace(/_/g, " ")}</span>
                    </div>
                    {p.description && <p className="text-xs text-muted-foreground line-clamp-1">{p.description}</p>}
                    {(p.scheduleStart || p.scheduleEnd) && (
                      <p className="text-xs text-muted-foreground mt-1">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {p.scheduleStart && `From ${new Date(p.scheduleStart).toLocaleDateString("en-IN")}`}
                        {p.scheduleEnd && ` to ${new Date(p.scheduleEnd).toLocaleDateString("en-IN")}`}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Switch checked={!!p.isEnabled} onCheckedChange={() => handleToggle(p)} />
                    <Button size="sm" variant="outline" className="h-7 w-7 p-0" onClick={() => openEdit(p)}>
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(p.id, p.title)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewsTab() {
  const { toast } = useToast();
  const { data: reviews, refetch } = useListReviews({});
  const updateStatus = useUpdateReviewStatus();
  const deleteReview = useDeleteReview();
  const [filter, setFilter] = useState("pending");

  const filtered = (reviews || []).filter(r => filter === "all" || r.status === filter);

  const handleStatus = async (id: number, status: string) => {
    try {
      await updateStatus.mutateAsync({ id, data: { status } });
      toast({ title: `Review ${status}` });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this review?")) return;
    try {
      await deleteReview.mutateAsync({ id });
      toast({ title: "Review deleted" });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const pendingCount = (reviews || []).filter(r => r.status === "pending").length;

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 flex-wrap">
        {["pending", "approved", "rejected", "all"].map(s => (
          <Button key={s} size="sm" variant={filter === s ? "default" : "outline"} onClick={() => setFilter(s)} className="h-7 text-xs capitalize px-3">
            {s} {s === "pending" && pendingCount > 0 && <span className="ml-1 bg-amber-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">{pendingCount}</span>}
          </Button>
        ))}
      </div>
      <div className="text-xs text-muted-foreground">{filtered.length} reviews</div>
      <div className="space-y-2">
        {filtered.length === 0 && <p className="text-center py-10 text-muted-foreground text-sm">No reviews found</p>}
        {filtered.map(r => (
          <Card key={r.id} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">{r.reviewerName}</span>
                    <StatusBadge status={r.status} />
                    <div className="flex text-amber-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < r.rating ? "fill-current" : "opacity-20"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{r.content}</p>
                  <p className="text-xs text-muted-foreground/60">Business #{r.businessId} • {new Date(r.createdAt).toLocaleDateString("en-IN")}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  {r.status !== "approved" && (
                    <Button size="sm" className="h-7 bg-green-600 hover:bg-green-700 text-white text-xs px-2" onClick={() => handleStatus(r.id, "approved")}>
                      <Check className="w-3 h-3" />
                    </Button>
                  )}
                  {r.status !== "rejected" && (
                    <Button size="sm" variant="outline" className="h-7 text-xs px-2 text-red-500 border-red-200" onClick={() => handleStatus(r.id, "rejected")}>
                      <X className="w-3 h-3" />
                    </Button>
                  )}
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(r.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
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
  const [form, setForm] = useState({ title: "", content: "", excerpt: "", category: "", status: "draft" as "draft" | "published" });

  const setF = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }));

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createPost.mutateAsync({ data: form });
      toast({ title: "Post created!" });
      setForm({ title: "", content: "", excerpt: "", category: "", status: "draft" });
      setDialogOpen(false);
      refetch();
    } catch { toast({ title: "Failed to create", variant: "destructive" }); }
  };

  const handleToggleStatus = async (post: { id: number; status: string; title: string; slug: string; content?: string | null }) => {
    const newStatus = post.status === "published" ? "draft" : "published";
    try {
      await updatePost.mutateAsync({ id: post.id, data: { title: post.title, content: post.content ?? "", status: newStatus } });
      toast({ title: `Post ${newStatus}` });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return;
    try {
      await deletePost.mutateAsync({ id });
      toast({ title: "Post deleted" });
      refetch();
    } catch { toast({ title: "Failed", variant: "destructive" }); }
  };

  const posts = data?.posts || [];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">{posts.length} posts</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="h-8"><Plus className="w-3.5 h-3.5 mr-1.5" />New Post</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>Create Blog Post</DialogTitle></DialogHeader>
            <form onSubmit={handleCreate} className="space-y-3">
              <div>
                <Label className="text-xs">Title *</Label>
                <Input className="mt-1 h-8" value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required />
              </div>
              <div>
                <Label className="text-xs">Category</Label>
                <Input className="mt-1 h-8" value={form.category} onChange={setF("category")} placeholder="e.g. Business Guide" />
              </div>
              <div>
                <Label className="text-xs">Excerpt</Label>
                <Textarea className="mt-1" rows={2} value={form.excerpt} onChange={setF("excerpt")} placeholder="Short summary..." />
              </div>
              <div>
                <Label className="text-xs">Content *</Label>
                <Textarea className="mt-1" rows={8} value={form.content} onChange={setF("content")} required placeholder="Full article content..." />
              </div>
              <div>
                <Label className="text-xs">Status</Label>
                <Select value={form.status} onValueChange={v => setForm(p => ({ ...p, status: v as "draft" | "published" }))}>
                  <SelectTrigger className="mt-1 h-8 text-sm"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="published">Published</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={createPost.isPending}>{createPost.isPending ? "Creating..." : "Create Post"}</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-2">
        {posts.length === 0 && <p className="text-center py-10 text-muted-foreground text-sm">No blog posts yet</p>}
        {posts.map(p => (
          <Card key={p.id} className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm truncate">{p.title}</span>
                  <StatusBadge status={p.status} />
                </div>
                <p className="text-xs text-muted-foreground">{p.category} • {new Date(p.createdAt).toLocaleDateString("en-IN")}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Link href={`/blog/${p.slug}`}>
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Eye className="w-3.5 h-3.5" /></Button>
                </Link>
                <Button size="sm" variant="outline" className="h-7 text-xs px-2.5" onClick={() => handleToggleStatus(p)}>
                  {p.status === "published" ? "Unpublish" : "Publish"}
                </Button>
                <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10" onClick={() => handleDelete(p.id, p.title)}>
                  <Trash2 className="w-3.5 h-3.5" />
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
  const { data: enquiries } = useListEnquiries({});
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">{enquiries?.length || 0} enquiries received</p>
      {!enquiries?.length ? (
        <div className="text-center py-12 text-muted-foreground">
          <Inbox className="w-10 h-10 mx-auto mb-3 opacity-20" />
          <p className="text-sm">No enquiries yet</p>
        </div>
      ) : enquiries.map(e => (
        <Card key={e.id} className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-semibold text-sm">{e.name}</p>
                <p className="text-xs text-muted-foreground">{e.phone}{e.email && ` • ${e.email}`}</p>
                {e.message && <p className="text-sm mt-1">{e.message}</p>}
                <p className="text-xs text-muted-foreground/60">Business #{e.businessId}</p>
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
  const { data: leads } = useListWebDevEnquiries();
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">{leads?.length || 0} web dev leads</p>
      {!leads?.length ? (
        <div className="text-center py-12 text-muted-foreground">
          <Globe className="w-10 h-10 mx-auto mb-3 opacity-20" />
          <p className="text-sm">No web dev enquiries yet</p>
        </div>
      ) : leads.map(l => (
        <Card key={l.id} className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-semibold text-sm">{l.name}</p>
                <p className="text-xs text-muted-foreground">{l.phone}</p>
                {l.businessType && <p className="text-xs">Type: {l.businessType}</p>}
                {l.message && <p className="text-sm mt-1">{l.message}</p>}
              </div>
              <p className="text-xs text-muted-foreground shrink-0">{new Date(l.createdAt).toLocaleDateString("en-IN")}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function UsersTab() {
  const { toast } = useToast();
  const { data: users, refetch } = useListUsers();
  const updateRole = useUpdateUserRole();

  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">{users?.length || 0} registered users</p>
      {!users?.length ? (
        <div className="text-center py-12 text-muted-foreground">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-20" />
          <p className="text-sm">No users yet</p>
        </div>
      ) : users.map(u => (
        <Card key={u.id} className="border-0 shadow-sm">
          <CardContent className="p-4 flex items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="font-semibold text-sm">{u.name || u.email}</p>
              <p className="text-xs text-muted-foreground">{u.email}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={u.role} />
              <Select value={u.role} onValueChange={async val => {
                try {
                  await updateRole.mutateAsync({ id: String(u.id), data: { role: val } });
                  toast({ title: "Role updated" });
                  refetch();
                } catch { toast({ title: "Failed", variant: "destructive" }); }
              }}>
                <SelectTrigger className="w-36 h-7 text-xs"><SelectValue /></SelectTrigger>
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
  const analyticsAny = analytics as any;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[
          { label: "Total Businesses", value: analytics?.totalBusinesses ?? 0, icon: Building2, color: "text-blue-500" },
          { label: "Total Visitors", value: analyticsAny?.totalViews ?? 0, icon: Eye, color: "text-purple-500" },
          { label: "Total Enquiries", value: analytics?.totalEnquiries ?? 0, icon: MessageSquare, color: "text-green-500" },
          { label: "Total Reviews", value: analytics?.totalReviews ?? 0, icon: Star, color: "text-amber-500" },
          { label: "Premium Listings", value: analytics?.premiumBusinesses ?? 0, icon: Crown, color: "text-orange-500" },
          { label: "Pending Approval", value: analytics?.pendingBusinesses ?? 0, icon: Clock, color: "text-yellow-500" },
        ].map(item => (
          <Card key={item.label} className="border-0 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <item.icon className={`w-8 h-8 ${item.color} shrink-0`} />
              <div>
                <p className="text-2xl font-bold">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {(analytics?.topCategories?.length ?? 0) > 0 && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3"><CardTitle className="text-sm font-semibold">Top Categories by Listings</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {analytics!.topCategories.map((cat) => (
              <div key={cat.categoryId} className="flex items-center justify-between">
                <span className="text-sm">{cat.categoryName}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 bg-muted rounded-full h-2 overflow-hidden">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${Math.min(100, (cat.count / (analytics?.totalBusinesses || 1)) * 100)}%` }} />
                  </div>
                  <span className="text-sm font-semibold w-6 text-right">{cat.count}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {(analytics?.mostViewedBusinesses?.length ?? 0) > 0 && (
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3"><CardTitle className="text-sm font-semibold">Most Viewed Businesses</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {analytics!.mostViewedBusinesses!.map(b => (
              <div key={b.id} className="flex items-center justify-between">
                <Link href={`/business/${b.slug}`} className="text-sm hover:text-primary">{b.name}</Link>
                <span className="text-sm font-semibold flex items-center gap-1 text-muted-foreground"><Eye className="w-3.5 h-3.5" />{b.viewCount ?? 0}</span>
              </div>
            ))}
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
  const [localChanges, setLocalChanges] = useState<Record<string, string | boolean>>({});
  const [saving, setSaving] = useState(false);

  const val = (key: string) => {
    if (key in localChanges) return localChanges[key];
    return (settings as any)?.[key] ?? "";
  };
  const setVal = (k: string, v: string | boolean) => setLocalChanges(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const merged = { ...settings, ...localChanges } as any;
      await updateSettings.mutateAsync({ data: merged });
      toast({ title: "Settings saved!" });
      setLocalChanges({});
      refetch();
    } catch {
      toast({ title: "Failed to save settings", variant: "destructive" });
    } finally { setSaving(false); }
  };

  if (!settings) return <div className="py-10 text-center text-muted-foreground text-sm">Loading settings...</div>;

  const Field = ({ label, k, type = "text", placeholder = "" }: { label: string; k: string; type?: string; placeholder?: string }) => (
    <div>
      <Label className="text-xs">{label}</Label>
      <Input className="mt-1 h-8 text-sm" type={type} value={String(val(k))} onChange={e => setVal(k, e.target.value)} placeholder={placeholder} />
    </div>
  );

  const Toggle = ({ label, k, hint }: { label: string; k: string; hint?: string }) => (
    <div className="flex items-start gap-3">
      <Switch checked={Boolean(val(k))} onCheckedChange={v => setVal(k, v)} className="mt-0.5" />
      <div>
        <Label className="text-sm font-medium leading-none">{label}</Label>
        {hint && <p className="text-xs text-muted-foreground mt-0.5">{hint}</p>}
      </div>
    </div>
  );

  return (
    <div className="space-y-4 max-w-2xl">
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3"><CardTitle className="text-sm">Site Information</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Site Name" k="siteName" />
          <Field label="Tagline" k="siteTagline" />
          <Field label="Contact Phone" k="contactPhone" />
          <Field label="Contact Email" k="contactEmail" type="email" />
          <div className="sm:col-span-2"><Field label="Address" k="address" /></div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3"><CardTitle className="text-sm">Social Media</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Field label="Facebook URL" k="facebookUrl" placeholder="https://facebook.com/..." />
          <Field label="Instagram URL" k="instagramUrl" placeholder="https://instagram.com/..." />
          <Field label="WhatsApp Number" k="whatsappNumber" placeholder="+91 98765 43210" />
          <Field label="YouTube URL" k="youtubeUrl" placeholder="https://youtube.com/..." />
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2"><Megaphone className="w-4 h-4" /> Announcement Banner</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Toggle label="Show Announcement Banner" k="announcementEnabled" hint="Displays a bar at the top of every page" />
          <div>
            <Label className="text-xs">Type</Label>
            <Select value={String(val("announcementType") || "text")} onValueChange={v => setVal("announcementType", v)}>
              <SelectTrigger className="mt-1 h-8 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="image">Image</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Field label="Announcement Text" k="announcementText" placeholder="e.g. New businesses added! Browse now." />
          <Field label="Image URL (for image type)" k="announcementImage" placeholder="https://example.com/banner.png" />
          <Field label="Link URL (optional)" k="announcementLink" placeholder="https://hasanpurconnect.com/..." />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs">Background Color</Label>
              <div className="flex items-center gap-2 mt-1">
                <input type="color" value={String(val("announcementBgColor") || "#1e40af")} onChange={e => setVal("announcementBgColor", e.target.value)} className="h-8 w-10 rounded border cursor-pointer" />
                <Input className="h-8 text-sm flex-1" value={String(val("announcementBgColor") || "#1e40af")} onChange={e => setVal("announcementBgColor", e.target.value)} />
              </div>
            </div>
            <div>
              <Label className="text-xs">Text Color</Label>
              <div className="flex items-center gap-2 mt-1">
                <input type="color" value={String(val("announcementTextColor") || "#ffffff")} onChange={e => setVal("announcementTextColor", e.target.value)} className="h-8 w-10 rounded border cursor-pointer" />
                <Input className="h-8 text-sm flex-1" value={String(val("announcementTextColor") || "#ffffff")} onChange={e => setVal("announcementTextColor", e.target.value)} />
              </div>
            </div>
          </div>
          <div>
            <Label className="text-xs">Position</Label>
            <Select value={String(val("announcementPosition") || "top")} onValueChange={v => setVal("announcementPosition", v)}>
              <SelectTrigger className="mt-1 h-8 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="top">Top (above header)</SelectItem>
                <SelectItem value="bottom">Bottom (fixed footer)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Start Date (optional)" k="announcementStartDate" type="datetime-local" />
            <Field label="End Date (optional)" k="announcementEndDate" type="datetime-local" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2"><Zap className="w-4 h-4" /> Marquee / Ticker</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Toggle label="Enable Marquee Ticker" k="marqueeEnabled" hint="Scrolling text bar shown below the header" />
          <div>
            <Label className="text-xs">Marquee Text</Label>
            <Textarea className="mt-1 text-sm" value={String(val("marqueeText"))} onChange={e => setVal("marqueeText", e.target.value)} rows={2} placeholder="e.g. Welcome to Hasanpur Connect! Browse 200+ local businesses." />
          </div>
          <div>
            <Label className="text-xs">Scroll Speed</Label>
            <Select value={String(val("marqueeSpeed") || "normal")} onValueChange={v => setVal("marqueeSpeed", v)}>
              <SelectTrigger className="mt-1 h-8 text-sm"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="slow">Slow</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="fast">Fast</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-3"><CardTitle className="text-sm">Developer Credit</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          <Toggle label="Show Developer Credit in Footer" k="developerCreditEnabled" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field label="Developer Name" k="developerName" placeholder="Your Name / Company" />
            <Field label="Developer Website" k="developerUrl" placeholder="https://yourwebsite.com" type="url" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Toggle label="Open link in new tab" k="developerLinkNewTab" />
            <Toggle label="Add nofollow attribute" k="developerLinkNofollow" />
          </div>
          <Field label="Footer Copyright Text" k="footerText" placeholder={`© ${new Date().getFullYear()} Hasanpur Connect. All Rights Reserved.`} />
        </CardContent>
      </Card>

      {Object.keys(localChanges).length > 0 && (
        <div className="sticky bottom-4">
          <Card className="border-primary shadow-lg">
            <CardContent className="p-3 flex items-center justify-between gap-3">
              <p className="text-sm font-medium">{Object.keys(localChanges).length} unsaved change(s)</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setLocalChanges({})}>Discard</Button>
                <Button size="sm" onClick={handleSave} disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      {Object.keys(localChanges).length === 0 && (
        <Button onClick={handleSave} className="w-full" disabled={saving}>{saving ? "Saving..." : "Save All Settings"}</Button>
      )}
    </div>
  );
}
