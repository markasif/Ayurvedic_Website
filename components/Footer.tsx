import Link from "next/link"
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-white border-t border-white/10">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold text-white tracking-wide">True Health</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Combining ancient Ayurvedic wisdom with modern holistic care for your complete well-being.
            </p>
            <div className="flex gap-4">
                <Link href="#" className="p-2.5 bg-white/10 rounded-full text-white hover:bg-accent hover:text-white transition-all duration-300">
                    <Facebook className="h-4 w-4" />
                </Link>
                <Link href="#" className="p-2.5 bg-white/10 rounded-full text-white hover:bg-accent hover:text-white transition-all duration-300">
                    <Instagram className="h-4 w-4" />
                </Link>
                <Link href="#" className="p-2.5 bg-white/10 rounded-full text-white hover:bg-accent hover:text-white transition-all duration-300">
                    <Twitter className="h-4 w-4" />
                </Link>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-serif font-semibold text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/about" className="hover:text-accent transition-colors flex items-center gap-2">About Us</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors flex items-center gap-2">Services</Link></li>
              <li><Link href="/team" className="hover:text-accent transition-colors flex items-center gap-2">Experts</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors flex items-center gap-2">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-serif font-semibold text-white">Therapies</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/services" className="hover:text-accent transition-colors">Panchakarma</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Naturopathy</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Yoga Therapy</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Counselling</Link></li>
            </ul>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-6">
            <h4 className="text-lg font-serif font-semibold text-white">Contact Us</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/70">
              <li className="flex items-start gap-3">
                <div className="p-2 bg-white/10 rounded-lg shrink-0">
                  <MapPin className="h-4 w-4 text-accent" />
                </div>
                <span className="leading-relaxed">123 Healing Path, Wellness Valley,<br />Bangalore - 560001</span>
              </li>
              <li className="flex items-center gap-3">
                 <div className="p-2 bg-white/10 rounded-lg shrink-0">
                  <Phone className="h-4 w-4 text-accent" />
                </div>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                 <div className="p-2 bg-white/10 rounded-lg shrink-0">
                  <Mail className="h-4 w-4 text-accent" />
                </div>
                <span>care@truehealth.com</span>
              </li>
            </ul>
            
            {/* Embedded Map */}
            <div className="mt-4 w-full h-32 rounded-xl overflow-hidden border border-white/20 shadow-lg grayscale hover:grayscale-0 transition-all duration-500">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15553.799738870198!2d77.58473775000001!3d12.971932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1703649642010!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0 }} 
                 allowFullScreen 
                 loading="lazy" 
                 referrerPolicy="no-referrer-when-downgrade"
               />
            </div>
            <a href="https://maps.google.com" target="_blank" className="text-xs text-accent hover:underline block mt-2 text-center">View on Google Maps</a>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} True Health Ayurvedic Hospital. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
