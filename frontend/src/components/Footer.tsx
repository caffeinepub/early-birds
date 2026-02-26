import { SiInstagram, SiTiktok, SiX, SiYoutube } from 'react-icons/si';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const socialLinks = [
  { icon: <SiInstagram size={20} />, label: 'Instagram', href: '#', color: 'hover:bg-brand-hotpink' },
  { icon: <SiTiktok size={20} />, label: 'TikTok', href: '#', color: 'hover:bg-brand-dark' },
  { icon: <SiX size={20} />, label: 'X (Twitter)', href: '#', color: 'hover:bg-brand-teal' },
  { icon: <SiYoutube size={20} />, label: 'YouTube', href: '#', color: 'hover:bg-brand-coral' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Size Guide', href: '#' },
  { label: 'Returns Policy', href: '#' },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'early-birds');

  return (
    <footer id="contact" className="bg-brand-dark relative overflow-hidden">
      {/* Rainbow top border */}
      <div className="h-2 gradient-rainbow w-full" />

      {/* Newsletter section */}
      <div className="bg-brand-coral py-12 relative overflow-hidden">
        <div className="absolute inset-0 stripe-pattern opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl text-white mb-1">
                Stay in the Loop! 📬
              </h3>
              <p className="font-body text-white/80">
                Get early access to new kids' drops, exclusive family deals & style inspiration
              </p>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-64 px-4 py-3 rounded-full font-body text-brand-dark bg-white focus:outline-none focus:ring-2 focus:ring-brand-yellow"
              />
              <button className="bg-brand-dark text-white px-6 py-3 rounded-full font-bold hover:bg-brand-orange transition-colors whitespace-nowrap shadow-brand">
                Subscribe 🎉
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-coral shadow-brand">
                <img
                  src="/assets/generated/early-birds-logo.dim_300x300.png"
                  alt="Early Birds Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display text-2xl text-white">Early Birds</span>
            </div>
            <p className="font-body text-white/60 text-sm leading-relaxed mb-5">
              The freshest kids' clothing brand for ages 3–14. Dress bright, play hard, and let every child shine! 🌈
            </p>
            {/* Social links */}
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-10 h-10 bg-white/10 ${social.color} text-white rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 hover:shadow-brand`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-xl text-brand-yellow mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="font-body text-white/60 hover:text-brand-lime transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display text-xl text-brand-yellow mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-brand-coral mt-0.5 shrink-0" />
                <span className="font-body text-white/60 text-sm">hello@earlybirds.style</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-brand-lime mt-0.5 shrink-0" />
                <span className="font-body text-white/60 text-sm">+1 (800) EARLY-BIRDS</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-hotpink mt-0.5 shrink-0" />
                <span className="font-body text-white/60 text-sm">
                  123 Fashion Street,<br />
                  Style City, SC 10001
                </span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-xl text-brand-yellow mb-4">Store Hours</h4>
            <ul className="space-y-2 font-body text-sm text-white/60">
              <li className="flex justify-between gap-4">
                <span>Mon – Fri</span>
                <span className="text-white/80">9am – 8pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span className="text-white/80">10am – 6pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span className="text-white/80">11am – 5pm</span>
              </li>
            </ul>

            <div className="mt-6 bg-brand-lime/20 border border-brand-lime/30 rounded-2xl p-4">
              <p className="font-body text-brand-lime text-sm font-bold">🟢 Online Store</p>
              <p className="font-body text-white/60 text-xs mt-1">Open 24/7 — Shop anytime!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-white/40 text-sm">
            © {new Date().getFullYear()} Early Birds. All rights reserved. Kids' Fashion for Ages 3–14.
          </p>
          <p className="font-body text-white/40 text-sm flex items-center gap-1">
            Built with <Heart size={13} className="text-brand-coral fill-brand-coral" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-coral hover:text-brand-orange transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
