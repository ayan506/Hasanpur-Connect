import { Link } from "wouter";
import { useGetSettings } from "@workspace/api-client-react";
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  const { data: settings } = useGetSettings();

  return (
    <footer className="bg-slate-950 text-slate-200 py-12 pb-24 md:pb-12 border-t border-slate-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl text-white">
                {settings?.siteName || "Hasanpur Connect"}
              </span>
            </div>
            <p className="text-sm text-slate-400">
              {settings?.siteTagline || "The premium local business directory for Hasanpur."}
            </p>
            <div className="flex items-center gap-4 pt-2">
              {settings?.facebookUrl && (
                <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
              )}
              {settings?.instagramUrl && (
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {settings?.twitterUrl && (
                <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
              )}
              {settings?.youtubeUrl && (
                <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/search" className="text-sm text-slate-400 hover:text-primary transition-colors">Browse Businesses</Link></li>
              <li><Link href="/blog" className="text-sm text-slate-400 hover:text-primary transition-colors">Local Blog</Link></li>
              <li><Link href="/register" className="text-sm text-slate-400 hover:text-primary transition-colors">Add Your Business</Link></li>
              <li><Link href="/login" className="text-sm text-slate-400 hover:text-primary transition-colors">Business Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link href="/category/restaurants" className="text-sm text-slate-400 hover:text-primary transition-colors">Restaurants & Food</Link></li>
              <li><Link href="/category/hospitals" className="text-sm text-slate-400 hover:text-primary transition-colors">Hospitals & Clinics</Link></li>
              <li><Link href="/category/education" className="text-sm text-slate-400 hover:text-primary transition-colors">Schools & Colleges</Link></li>
              <li><Link href="/category/shopping" className="text-sm text-slate-400 hover:text-primary transition-colors">Shopping & Retail</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <ul className="space-y-3">
              {settings?.address && (
                <li className="flex items-start gap-3 text-sm text-slate-400">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                  <span>{settings.address}</span>
                </li>
              )}
              {settings?.contactPhone && (
                <li className="flex items-center gap-3 text-sm text-slate-400">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{settings.contactPhone}</span>
                </li>
              )}
              {settings?.contactEmail && (
                <li className="flex items-center gap-3 text-sm text-slate-400">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{settings.contactEmail}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            {settings?.footerText || `© ${new Date().getFullYear()} Hasanpur Connect. All rights reserved.`}
          </p>
          
          {settings?.developerCreditEnabled && settings.developerName && (
            <p className="text-sm text-slate-500">
              Developed by{" "}
              {settings.developerUrl ? (
                <a 
                  href={settings.developerUrl} 
                  className="text-primary hover:underline"
                  target={settings.developerLinkNewTab ? "_blank" : undefined}
                  rel={settings.developerLinkNofollow ? "nofollow" : undefined}
                >
                  {settings.developerName}
                </a>
              ) : (
                <span className="text-primary">{settings.developerName}</span>
              )}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
