import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { name: 'Website', icon: Globe, href: '#' },
    { name: 'Email', icon: Mail, href: 'mailto:info@satecilimus.com' },
    { name: 'Phone', icon: Phone, href: 'tel:+621234567890' },
  ];

  return (
    <footer className="bg-brand-dark text-brand-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-serif text-brand-accent">Warung Sate Cilimus Kuningan</h3>
            <p className="text-gray-300">Menyajikan sate otentik dengan resep turun-temurun sejak 1998. Kualitas dan rasa adalah prioritas kami.</p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-serif text-brand-accent">Kontak & Lokasi</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start"><MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-brand-accent" /><span>Jl. Raya Cilimus No. 123, Kuningan, Jawa Barat</span></li>
              <li className="flex items-center"><Phone className="w-5 h-5 mr-3 text-brand-accent" /><span>+62 123 4567 890</span></li>
              <li className="flex items-center"><Mail className="w-5 h-5 mr-3 text-brand-accent" /><span>info@satecilimus.com</span></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-serif text-brand-accent">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-brand-accent">Tentang Kami</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-brand-accent">Menu</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-brand-accent">Galeri</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-brand-accent">Hubungi Kami</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Warung Sate Cilimus Kuningan. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            {socialLinks.map(link => (
              <a key={link.name} href={link.href} className="text-gray-400 hover:text-brand-accent" aria-label={link.name}>
                <link.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;