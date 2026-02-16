import { useState } from "react";
import { Youtube, Linkedin, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Subscribed!",
      description: "You'll receive our exclusive updates.",
    });
    setEmail("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[hsl(0,0%,6%)] text-white/60">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl text-white mb-4">
              La Rosa Villanova
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Experience Mediterranean luxury at its finest. 
              Your exclusive retreat awaits.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary hover:text-primary transition-all"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary hover:text-primary transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center border border-white/20 hover:border-primary hover:text-primary transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wider text-sm mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#villas" className="hover:text-primary transition-colors">
                  Villas
                </a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-primary transition-colors">
                  Amenities
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/villa-breeze" className="hover:text-primary transition-colors">
                  La Rosa Breeze
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wider text-sm mb-6">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>info@larosa.co.in</li>
              <li>+91 7093939312</li>
              <li>Available 24/7</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-medium uppercase tracking-wider text-sm mb-6">
              Newsletter
            </h4>
            <p className="text-sm mb-4">
              Subscribe for exclusive offers and updates.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <input
                type="email"
                placeholder="Your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 text-white placeholder-white/50 text-sm focus:border-primary outline-none"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">
            © {currentYear} La Rosa Villanova. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
