import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, BookOpen } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-academia text-paper mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-paper" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold">Academia Clothier</h2>
                <p className="text-xs text-paper/60 tracking-widest uppercase">Est. 2024</p>
              </div>
            </div>
            <p className="text-paper/70 text-sm leading-relaxed mb-4">
              Curating timeless pieces for the modern scholar. Where classic elegance meets contemporary refinement.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2 text-paper/70">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                <span>123 Oxford Street, London, UK</span>
              </div>
              <div className="flex items-center gap-2 text-paper/70">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                <span>+44 20 1234 5678</span>
              </div>
              <div className="flex items-center gap-2 text-paper/70">
                <Mail className="w-4 h-4" strokeWidth={1.5} />
                <span>contact@academiaclothier.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="#" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Customer Care</h3>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="#" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link to="#" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link to="#" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link to="#" className="text-paper/70 hover:text-paper text-sm transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-paper/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-paper/60 text-sm">
            © {currentYear} Academia Clothier. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="#" className="text-paper/60 hover:text-paper transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-paper/60 hover:text-paper transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
