import { Link } from "react-router-dom";
import { Heart, Phone, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" fill="currentColor" />
              </div>
              <p className="font-display text-lg font-bold">Initiative for the Needy</p>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Giving hope to the less fortunate in society through the "Little Lights" April Holiday Program.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/about", label: "About Us" },
                { to: "/program", label: "Little Lights Program" },
                { to: "/get-involved", label: "Get Involved" },
                { to: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm opacity-70">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" />
                <a href="tel:0721286516" className="hover:opacity-100 transition-opacity">0721 286 516</a>
              </li>
              <li className="flex items-start gap-2 text-sm opacity-70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Kiganjo Corner 3, Kwa Kamande Stage, Next to Gamoyoni Driving School</span>
              </li>
            </ul>
          </div>

          {/* Donate */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">Donate Now</h3>
            <div className="bg-primary/20 rounded-xl p-4">
              <p className="text-sm font-semibold mb-1">M-Pesa Paybill</p>
              <p className="text-2xl font-bold text-accent">247247</p>
              <p className="text-sm font-semibold mt-3 mb-1">Account Number</p>
              <p className="text-2xl font-bold text-accent">286516</p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm opacity-50">
            © {new Date().getFullYear()} Initiative for the Needy. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Facebook", "Twitter", "Instagram"].map((social) => (
              <a key={social} href="#" className="text-sm opacity-50 hover:opacity-100 transition-opacity">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
