import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUtensils, faMapMarkerAlt, faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faFacebook, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { businessInfo, contactInfo, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-white/60 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-lg text-primary mb-3">
              <FontAwesomeIcon icon={faUtensils} className="size-5" />
              <span>{businessInfo.name}</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              {businessInfo.tagline}
            </p>
            <div className="flex gap-3">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><FontAwesomeIcon icon={faInstagram} className="size-4" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><FontAwesomeIcon icon={faFacebook} className="size-4" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><FontAwesomeIcon icon={faTiktok} className="size-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-3">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services/private-events" className="text-muted-foreground hover:text-primary transition-colors">Private Events</Link></li>
              <li><Link href="/services/corporate-catering" className="text-muted-foreground hover:text-primary transition-colors">Corporate Catering</Link></li>
              <li><Link href="/services/food-truck-catering" className="text-muted-foreground hover:text-primary transition-colors">Food Truck Catering</Link></li>
              <li><Link href="/services/meal-prep" className="text-muted-foreground hover:text-primary transition-colors">Meal Prep</Link></li>
              <li><Link href="/services/festival-fairs" className="text-muted-foreground hover:text-primary transition-colors">Festival & Fairs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><FontAwesomeIcon icon={faMapMarkerAlt} className="size-3 text-primary" />{contactInfo.address}</li>
              <li className="flex items-center gap-2"><FontAwesomeIcon icon={faPhone} className="size-3 text-primary" />{contactInfo.phone}</li>
              <li className="flex items-center gap-2"><FontAwesomeIcon icon={faEnvelope} className="size-3 text-primary" />{contactInfo.email}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-6 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
