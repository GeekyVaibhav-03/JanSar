import { Shield, Phone, Mail, Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                <Shield className="h-5 w-5 text-accent-foreground" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold">Jansarthi</span>
                <span className="text-[10px] font-medium tracking-wider opacity-70">PORTAL</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              A unified platform for all government services. Empowering every Indian citizen with digital access.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Services", "Track Application", "Dashboard", "Help"].map((item) => (
                <Link key={item} to="/" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Helpline</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm opacity-80">
                <Phone className="h-4 w-4" />
                <span>1800-111-555 (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <Mail className="h-4 w-4" />
                <span>help@jansarthi.gov.in</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold">Language</h4>
            <div className="flex flex-wrap gap-2">
              {["English", "हिन्दी", "தமிழ்", "తెలుగు", "বাংলা", "मराठी"].map((lang) => (
                <span
                  key={lang}
                  className="rounded-md border border-primary-foreground/20 px-2.5 py-1 text-xs opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-primary-foreground/10 pt-6">
          <div className="flex items-center gap-2 text-xs opacity-60">
            <Globe className="h-3.5 w-3.5" />
            <span>© 2026 Jansarthi Portal — Government of India</span>
          </div>
        </div>
      </div>

      {/* Bottom tricolor band */}
      <div className="flex h-1">
        <div className="flex-1 bg-saffron" />
        <div className="flex-1 bg-card" />
        <div className="flex-1 bg-green-india" />
      </div>
    </footer>
  );
};

export default Footer;



