'use client'

import Link from 'next/link'
import { Mail, Phone, MessageCircle, Instagram } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-secondary rounded-md flex items-center justify-center">
                <span className="text-secondary-foreground font-bold">L</span>
              </div>
              <h2 className="text-lg font-bold">LURA</h2>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Premium egg exporter delivering quality products with reliable logistics and professional service worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-6 text-base uppercase tracking-wider text-secondary">Navigation</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>
                <Link href="/" onClick={() => window.scrollTo(0, 0)} className="hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={() => window.scrollTo(0, 0)} className="hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" onClick={() => window.scrollTo(0, 0)} className="hover:text-secondary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => window.scrollTo(0, 0)} className="hover:text-secondary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bold mb-6 text-base uppercase tracking-wider text-secondary">Legal</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>
                <Link href="/about#privacy" onClick={() => window.scrollTo(0, 0)} className="hover:text-secondary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/about#terms" onClick={() => window.scrollTo(0, 0)} className="hover:text-secondary transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-6 text-base uppercase tracking-wider text-secondary">Contact Us</h3>
            <ul className="space-y-4 text-sm text-primary-foreground/80">
              <li>
                <a
                  href="mailto:luraimportexportcompany@gmail.com"
                  className="hover:text-secondary transition-colors flex items-center gap-3"
                >
                  <Mail className="w-5 h-5 flex-shrink-0 text-secondary" />
                  <span className="break-all">luraimportexportcompany@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919952891947"
                  className="hover:text-secondary transition-colors flex items-center gap-3"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 text-secondary" />
                  <span>+91 9952891947</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/8870594749"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors flex items-center gap-3"
                >
                  <MessageCircle className="w-5 h-5 flex-shrink-0 text-secondary" />
                  <span>+91 8870594749</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 my-12" />

        {/* Social Links & Developer Credit */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/bkb_incorporation/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary-foreground/10 hover:bg-secondary/30 transition-all duration-300"
              aria-label="BKB Incorporation Instagram"
            >
              <Instagram className="w-5 h-5 text-secondary" />
            </a>
            <a
              href="https://www.instagram.com/brandsparksm/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary-foreground/10 hover:bg-secondary/30 transition-all duration-300"
              aria-label="Brandspark Instagram"
            >
              <Instagram className="w-5 h-5 text-secondary" />
            </a>
          </div>

          {/* Developer Credit */}
          <p className="text-primary-foreground/80 text-sm text-center md:text-right leading-relaxed">
            <span>Developed by </span>
            <a
              href="https://www.instagram.com/bkb_incorporation/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors font-semibold"
            >
              BKB Incorporation
            </a>
            <span> in association with </span>
            <a
              href="https://www.instagram.com/brandsparksm/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-accent transition-colors font-semibold"
            >
              Brandspark
            </a>
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/10 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
          <p>© {currentYear} Lura Import Export Company. All rights reserved.</p>
          <p>Premium Egg Exporter | Quality Guaranteed</p>
        </div>
      </div>
    </footer>
  )
}
