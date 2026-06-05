import { Link } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Search, Menu, User, MapPin } from "lucide-react";
import { useGetSettings } from "@workspace/api-client-react";

export default function Header() {
  const { role, logout } = useAuth();
  const { data: settings } = useGetSettings();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {settings?.announcementEnabled && settings.announcementText && (
        <div className="bg-primary text-primary-foreground px-4 py-2 text-center text-sm font-medium">
          {settings.announcementText}
        </div>
      )}
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl text-primary tracking-tight">
              {settings?.siteName || "Hasanpur Connect"}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">Home</Link>
            <Link href="/search" className="text-sm font-medium hover:text-primary transition-colors">Businesses</Link>
            <Link href="/blog" className="text-sm font-medium hover:text-primary transition-colors">Blog</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Search className="h-5 w-5" />
          </Button>
          
          <div className="hidden md:flex items-center gap-2">
            {role ? (
              <>
                <Link href={role === "admin" ? "/admin" : "/dashboard"}>
                  <Button variant="ghost">Dashboard</Button>
                </Link>
                <Button variant="outline" onClick={logout}>Logout</Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link href="/register">
                  <Button>Add Business</Button>
                </Link>
              </>
            )}
          </div>
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
