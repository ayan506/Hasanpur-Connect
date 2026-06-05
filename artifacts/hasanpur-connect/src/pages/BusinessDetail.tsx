import { useParams, Link } from "wouter";
import { useState } from "react";
import {
  useGetBusiness, useListReviews, useSubmitReview,
  useListProducts, useSubmitEnquiry, useTrackEvent
} from "@workspace/api-client-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useMetaTags } from "@/hooks/use-meta-tags";
import {
  MapPin, Phone, Globe, MessageCircle, Star, ShieldCheck, Crown,
  ChevronRight, Clock, Send, Package, ThumbsUp, ChevronDown, ChevronUp
} from "lucide-react";
import { useEffect } from "react";

export default function BusinessDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { toast } = useToast();
  const { data: business, isLoading } = useGetBusiness(slug!);
  const { data: reviews } = useListReviews({ businessSlug: slug, status: "approved" });
  const { data: products } = useListProducts({ businessSlug: slug });
  const submitReview = useSubmitReview();
  const submitEnquiry = useSubmitEnquiry();
  const trackEvent = useTrackEvent();

  const [reviewForm, setReviewForm] = useState({ reviewer_name: "", rating: 5, content: "" });
  const [enquiryForm, setEnquiryForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [showAllReviews, setShowAllReviews] = useState(false);

  useMetaTags({
    title: business?.name || "Business",
    description: business?.description || `View details for ${business?.name} in Hasanpur`,
  });

  useEffect(() => {
    if (slug) {
      trackEvent.mutate({ body: { businessSlug: slug, eventType: "view" } });
    }
  }, [slug]);

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitReview.mutateAsync({ body: { businessSlug: slug!, ...reviewForm } });
      toast({ title: "Review submitted!", description: "Your review is pending approval." });
      setReviewForm({ reviewer_name: "", rating: 5, content: "" });
    } catch {
      toast({ title: "Error", description: "Could not submit review.", variant: "destructive" });
    }
  };

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitEnquiry.mutateAsync({ body: { businessSlug: slug!, ...enquiryForm } });
      toast({ title: "Enquiry sent!", description: "The business will contact you soon." });
      setEnquiryForm({ name: "", phone: "", email: "", message: "" });
    } catch {
      toast({ title: "Error", description: "Could not send enquiry.", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12">
          <div className="h-64 rounded-2xl bg-muted animate-pulse mb-6" />
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div className="h-8 w-1/2 bg-muted animate-pulse rounded" />
              <div className="h-4 bg-muted animate-pulse rounded" />
              <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
            </div>
            <div className="h-48 bg-muted animate-pulse rounded-xl" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!business) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center text-muted-foreground">
          <p className="text-2xl font-bold mb-2">Business not found</p>
          <Link href="/search"><Button className="mt-4">Browse Businesses</Button></Link>
        </div>
      </Layout>
    );
  }

  const displayedReviews = showAllReviews ? (reviews || []) : (reviews || []).slice(0, 3);

  return (
    <Layout>
      {(business.coverImage || business.logo) && (
        <div className="w-full h-56 md:h-80 overflow-hidden bg-muted">
          <img src={business.coverImage || business.logo!} alt={business.name} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/search" className="hover:text-primary">Businesses</Link>
          <ChevronRight className="w-4 h-4" />
          {business.categoryName && (
            <>
              <Link href={`/category/${business.categoryId}`} className="hover:text-primary">{business.categoryName}</Link>
              <ChevronRight className="w-4 h-4" />
            </>
          )}
          <span className="text-foreground font-medium truncate">{business.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap items-start gap-3 mb-3">
                {business.isPremium && (
                  <Badge className="bg-amber-500 text-white border-none">
                    <Crown className="w-3 h-3 mr-1" /> Premium
                  </Badge>
                )}
                {business.isVerified && (
                  <Badge className="bg-blue-500 text-white border-none">
                    <ShieldCheck className="w-3 h-3 mr-1" /> Verified
                  </Badge>
                )}
                {business.categoryName && (
                  <Badge variant="outline">{business.categoryName}</Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold mb-2">{business.name}</h1>
              <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                {business.averageRating != null && (
                  <span className="flex items-center gap-1 text-amber-500 font-medium">
                    <Star className="w-4 h-4 fill-current" />
                    {business.averageRating.toFixed(1)}
                    <span className="text-muted-foreground font-normal">({business.reviewCount} reviews)</span>
                  </span>
                )}
                {business.address && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" /> {business.address}
                  </span>
                )}
              </div>
            </div>

            {business.description && (
              <Card>
                <CardHeader><CardTitle>About</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{business.description}</p>
                </CardContent>
              </Card>
            )}

            {products && products.length > 0 && (
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Package className="w-5 h-5" /> Products & Services</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {products.map(p => (
                      <div key={p.id} className="border rounded-lg p-4 hover:border-primary/40 transition-colors">
                        {p.image && <img src={p.image} alt={p.name} className="w-full h-32 object-cover rounded-md mb-3" />}
                        <h3 className="font-semibold">{p.name}</h3>
                        {p.description && <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{p.description}</p>}
                        {p.price && (
                          <p className="mt-2 font-bold text-primary">
                            ₹{p.price}{p.unit ? ` / ${p.unit}` : ""}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5" />
                  Reviews ({reviews?.length || 0})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {displayedReviews.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No reviews yet. Be the first to review!</p>
                ) : (
                  displayedReviews.map(r => (
                    <div key={r.id} className="border-b pb-4 last:border-0">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">{r.reviewerName}</span>
                        <div className="flex items-center gap-1 text-amber-500">
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{r.content}</p>
                    </div>
                  ))
                )}
                {(reviews?.length || 0) > 3 && (
                  <Button variant="ghost" size="sm" onClick={() => setShowAllReviews(!showAllReviews)} className="w-full">
                    {showAllReviews ? <><ChevronUp className="w-4 h-4 mr-2" /> Show Less</> : <><ChevronDown className="w-4 h-4 mr-2" /> Show All {reviews?.length} Reviews</>}
                  </Button>
                )}

                <Separator />
                <div>
                  <h3 className="font-semibold mb-4">Write a Review</h3>
                  <form onSubmit={handleReview} className="space-y-4">
                    <div>
                      <Label>Your Name</Label>
                      <Input className="mt-1" value={reviewForm.reviewer_name} onChange={e => setReviewForm(p => ({ ...p, reviewer_name: e.target.value }))} required placeholder="Enter your name" />
                    </div>
                    <div>
                      <Label>Rating</Label>
                      <div className="flex items-center gap-2 mt-1">
                        {[1, 2, 3, 4, 5].map(n => (
                          <button key={n} type="button" onClick={() => setReviewForm(p => ({ ...p, rating: n }))}>
                            <Star className={`w-6 h-6 ${n <= reviewForm.rating ? "text-amber-500 fill-current" : "text-muted-foreground"}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <Label>Your Review</Label>
                      <Textarea className="mt-1" value={reviewForm.content} onChange={e => setReviewForm(p => ({ ...p, content: e.target.value }))} required placeholder="Share your experience..." rows={3} />
                    </div>
                    <Button type="submit" disabled={submitReview.isPending}>
                      {submitReview.isPending ? "Submitting..." : "Submit Review"}
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-5 space-y-3">
                {business.phone && (
                  <a href={`tel:${business.phone}`} className="block" onClick={() => trackEvent.mutate({ body: { businessSlug: slug!, eventType: "call_click" } })}>
                    <Button className="w-full" size="lg">
                      <Phone className="mr-2 w-4 h-4" /> Call Now
                    </Button>
                  </a>
                )}
                {business.whatsapp && (
                  <a href={`https://wa.me/${business.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent.mutate({ body: { businessSlug: slug!, eventType: "whatsapp_click" } })}>
                    <Button className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white" size="lg">
                      <MessageCircle className="mr-2 w-4 h-4" /> WhatsApp
                    </Button>
                  </a>
                )}
                {business.website && (
                  <a href={business.website} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent.mutate({ body: { businessSlug: slug!, eventType: "website_click" } })}>
                    <Button variant="outline" className="w-full" size="lg">
                      <Globe className="mr-2 w-4 h-4" /> Visit Website
                    </Button>
                  </a>
                )}
              </CardContent>
            </Card>

            {business.address && (
              <Card>
                <CardContent className="p-5 space-y-2">
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-sm text-muted-foreground flex items-start gap-2">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                    {business.address}
                  </p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader><CardTitle className="text-base">Send Enquiry</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={handleEnquiry} className="space-y-3">
                  <Input value={enquiryForm.name} onChange={e => setEnquiryForm(p => ({ ...p, name: e.target.value }))} required placeholder="Your Name" />
                  <Input value={enquiryForm.phone} onChange={e => setEnquiryForm(p => ({ ...p, phone: e.target.value }))} required placeholder="Phone Number" />
                  <Input value={enquiryForm.email} onChange={e => setEnquiryForm(p => ({ ...p, email: e.target.value }))} placeholder="Email (optional)" type="email" />
                  <Textarea value={enquiryForm.message} onChange={e => setEnquiryForm(p => ({ ...p, message: e.target.value }))} placeholder="Your message..." rows={3} />
                  <Button type="submit" className="w-full" disabled={submitEnquiry.isPending}>
                    <Send className="mr-2 w-4 h-4" />
                    {submitEnquiry.isPending ? "Sending..." : "Send Enquiry"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
