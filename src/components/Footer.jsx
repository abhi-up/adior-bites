import React from "react";
import { Instagram, Facebook, Twitter, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-earthy-brown text-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-3 gap-12 mb-12">
        {/* Brand */}
        <div>
          <h2 className="font-display text-3xl font-bold mb-4">ADIOR Bites</h2>
          <p className="opacity-80 leading-relaxed mb-6">
            Add In Your Bites.
            <br />
            Adding health, taste, and purity to your everyday snacking.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-saffron transition-colors">
              <Instagram />
            </a>
            <a href="#" className="hover:text-saffron transition-colors">
              <Facebook />
            </a>
            <a href="#" className="hover:text-saffron transition-colors">
              <Twitter />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg text-saffron mb-4">Quick Links</h3>
          <ul className="space-y-2 opacity-80">
            <li>
              <a href="#home" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#product" className="hover:text-white transition-colors">
                Shop
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg text-saffron mb-4">Contact Us</h3>
          <ul className="space-y-4 opacity-80">
            <li className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 83828 96480</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 89536 99594</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 73185 56833</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={18} />
              <span>bitesadior@gmail.com</span>
            </li>

            <li>
              Plot No: 68, Near Sajjadiya Colony, Sahab Enclave, Alam Nagar,
              Lucknow, <br />
              Uttar Pardesh- 226017
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 text-center opacity-60 text-sm space-y-2">
        <p>FSSAI Lic. No.: 22726750000246</p>
        <p>&copy; {new Date().getFullYear()} ADIOR Bites. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
