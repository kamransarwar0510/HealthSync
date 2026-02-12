import { Heart, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-heading text-xl font-bold text-foreground">Heal<span className="text-primary">Sync</span></span>
            </div>
            <p className="text-sm text-muted-foreground">
              Providing world-class healthcare with compassion and excellence since 2001.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold text-foreground">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {["Home", "Departments", "Doctors", "Reviews"].map((l) => (
                <Link key={l} to={`/${l === "Home" ? "" : l.toLowerCase()}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {l}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold text-foreground">Services</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span>Emergency Care</span>
              <span>Surgery</span>
              <span>Lab Tests</span>
              <span>Pharmacy</span>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold text-foreground">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +1 (800) 555-0123</span>
              <span className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hello@healsync.care</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> 123 Health Ave, NY</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          © 2026 HealSync. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
